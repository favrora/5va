import { readdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { getReleaseSettings } from '../release-config.mjs';
import { postalCodes } from '../src/data/territory.ts';
import { copyrightYear } from '../src/data/calendar.ts';
import { business, googleReviewSummary } from '../src/data/business.ts';
import { services } from '../src/data/content.ts';
import { articles } from '../src/data/journal.ts';
import { journalPages, journalTopics } from '../src/data/journal-archive.ts';
import { pageDates } from '../src/data/page-dates.ts';
import { routes } from '../src/data/routes.ts';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { shareImages } from '../src/data/share-images.ts';
if (existsSync('.env')) process.loadEnvFile('.env');
const release = getReleaseSettings();
const expectedPostalCodes = [...postalCodes].sort();
const dist = resolve('dist');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory() ? walk(join(dir, entry.name)) : join(dir, entry.name),
      ),
    )
  ).flat();
}
const files = await walk(dist);
const pages = files.filter((file) => file.endsWith('.html'));
const articlesByPath = new Map(
  articles.map((article) => [`/blog/${article.slug}/index.html`, article]),
);
const archivePagesByPath = new Map(
  [...journalPages, ...journalTopics.flatMap(({ pages }) => pages)].map((page) => [
    page.path,
    page,
  ]),
);
const publicRoutes = new Set(routes);
const titles = new Set();
const descriptions = new Set();
const canonicalURLs = [];
const shareURLs = new Set();
for (const [name, size] of [
  ['favicon-32.png', 32],
  ['favicon-48.png', 48],
  ['apple-touch-icon.png', 180],
]) {
  const { format, width, height, hasAlpha } = await sharp(join(dist, name)).metadata();
  assert.deepEqual(
    { format, width, height, hasAlpha },
    { format: 'png', width: size, height: size, hasAlpha: true },
    name,
  );
}
let internalLinks = 0;
let schemas = 0;
let images = 0;
const inlineScripts = new Set();
let largestPageJavaScript = 0;
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const label = file.slice(dist.length);
  const hasCostCalculator = label === '/blog/appliance-repair-or-replace/index.html';
  assert.doesNotMatch(
    html,
    /<(?:form|textarea|select)(?:\s|>)/i,
    `${label}: customer contact must stay phone-only`,
  );
  for (const [input] of html.matchAll(/<input\b[^>]*>/gi)) {
    assert.ok(
      (hasCostCalculator && html.includes('id="repair-or-replace-calculator"')) ||
        (input.includes('type="search"') &&
          input.includes('autocomplete="off"') &&
          ((input.includes(' id="guide-search"') &&
            archivePagesByPath.has(label.replace(/index\.html$/, ''))) ||
            (input.includes(' id="coverage-lookup"') &&
              [
                '/index.html',
                '/service-areas/index.html',
                '/contact/index.html',
                ...services.map((s) => '/services/' + s.slug + '/index.html'),
                '/service-areas/montgomery-county/index.html',
                '/service-areas/pennsylvania/index.html',
              ].includes(label)))),
      `${label}: unexpected input`,
    );
    assert.doesNotMatch(input, /\sname=/i, `${label}: local controls must not submit`);
  }
  for (const phone of html.matchAll(/href="(tel:[^"]+)"/g))
    assert.equal(phone[1], 'tel:+12677048588', `${label}: incorrect phone action`);
  assert.match(html, /href="tel:\+12677048588"/, `${label}: a direct call action is required`);
  assert.ok(!html.includes('brand-dot'), `${label}: no dot in the wordmark`);
  assert.doesNotMatch(html, /class="[^"]*\beyebrow\b/, `${label}: no labels above headings`);
  assert.doesNotMatch(
    html,
    /handyman|drywall|carpentry|furniture assembly|HomeAndConstructionBusiness/i,
    `${label}: obsolete business scope`,
  );
  assert.match(html, /No appliance sales/, `${label}: sales exclusion missing`);
  assert.match(html, /No retail parts sales/, `${label}: parts exclusion missing`);
  assert.match(html, /No commercial repairs/, `${label}: commercial exclusion missing`);
  assert.doesNotMatch(
    html,
    /AggregateRating|api\/place|maps\.googleapis\.com|PUBLIC_REVIEWS_ENDPOINT/,
    `${label}: no self-serving review schema or paid Maps integration`,
  );
  for (const heading of html.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/g)) {
    const text = heading[1].replace(/<[^>]*>/g, ' ').trim();
    assert.ok(!text.includes('.'), `${label}: heading ends in a period: ${text}`);
  }
  assert.doesNotMatch(html, /\d+ min read/, `${label}: reading time is not displayed`);

  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${label}: exactly one H1 required`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `${label}: title missing`);
  assert.ok(!titles.has(title), `${label}: duplicate title`);
  assert.ok(!/\.$/.test(title.trim()), `${label}: title ends in a period`);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description, `${label}: description missing`);
  assert.ok(!descriptions.has(description), `${label}: duplicate description`);
  descriptions.add(description);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, `${label}: canonical missing`);
  assert.equal(
    new URL(canonical).origin,
    release.site,
    `${label}: canonical origin differs from this build`,
  );
  assert.match(
    html,
    release.isProduction && !label.includes('404')
      ? /name="robots" content="index, follow, max-image-preview:large"/
      : /name="robots" content="noindex, nofollow"/,
    `${label}: incorrect indexing policy`,
  );
  if (!label.includes('404')) canonicalURLs.push(canonical);
  assert.ok(/<html lang="en"/.test(html), `${label}: English locale missing`);
  assert.ok(
    !/929.?933.?0929|lorem ipsum|TODO:|yourdomain\.com/i.test(html),
    `${label}: old phone or placeholder`,
  );
  const pageSchemas = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(match[1]);
    assert.equal(data['@context'], 'https://schema.org', `${label}: invalid schema context`);
    pageSchemas.push(data);
    schemas++;
  }
  const publicPath = new URL(canonical).pathname;
  const meta = (name, attribute = 'property') =>
    html.match(new RegExp(`<meta ${attribute}="${name}" content="([^"]+)"`))?.[1];
  const shareImage = shareImages.get(label.endsWith('/404.html') ? '/404.html' : publicPath);
  assert.ok(shareImage, `${label}: expected a unique share image`);
  const shareUrl = meta('og:image');
  assert.equal(shareUrl, new URL(shareImage.src, canonical).href, `${label}: social image URL`);
  assert.ok(!shareURLs.has(shareUrl), `${label}: duplicate share image`);
  shareURLs.add(shareUrl);
  assert.ok(meta('og:title')?.trim(), `${label}: missing social title`);
  assert.equal(
    meta('og:title'),
    meta('twitter:title', 'name'),
    `${label}: consistent social title`,
  );
  assert.equal(meta('og:description'), description, `${label}: accurate social description`);
  assert.equal(meta('twitter:description', 'name'), description);
  assert.equal(meta('og:url'), canonical, `${label}: social canonical URL`);
  assert.equal(meta('twitter:card', 'name'), 'summary_large_image');
  assert.equal(meta('twitter:image', 'name'), shareUrl, `${label}: consistent social image`);
  assert.ok(meta('og:image:alt')?.trim(), `${label}: descriptive social image alt is required`);
  assert.equal(meta('twitter:image:alt', 'name'), meta('og:image:alt'));
  assert.equal(meta('og:image:type'), 'image/jpeg');
  const imageFile = join(dist, shareImage.src);
  const { format, width, height } = await sharp(imageFile).metadata();
  assert.ok((await stat(imageFile)).size <= 150000, `${label}: share image exceeds 150KB`);
  assert.deepEqual(
    { format, width, height },
    { format: 'jpeg', width: shareImage.width, height: shareImage.height },
  );
  assert.equal(meta('og:image:width'), String(width));
  assert.equal(meta('og:image:height'), String(height));
  assert.equal(meta('og:type'), articlesByPath.has(label) ? 'article' : 'website');
  const archivePage = archivePagesByPath.get(publicPath);
  if (archivePage) {
    const itemList = pageSchemas.find((data) => data['@type'] === 'ItemList');
    const guideLinks = [
      ...html.matchAll(/<a\b[^>]*class="[^"]*\bstory-card\b[^"]*"[^>]*href="([^"]+)"/g),
    ].map((match) => match[1]);
    const expectedGuideLinks = archivePage.articles.map(({ slug }) => `/blog/${slug}/`);
    assert.deepEqual(guideLinks, expectedGuideLinks, `${label}: incorrect guides on this page`);
    assert.equal(itemList?.['@id'], `${canonical}#guides`);
    assert.equal(itemList?.numberOfItems, guideLinks.length);
    assert.deepEqual(
      itemList?.itemListElement.map(({ position, url }) => [position, url]),
      guideLinks.map((href, index) => [index + 1, new URL(href, canonical).href]),
    );
    const collection = pageSchemas.find((data) => data['@type'] === 'CollectionPage');
    assert.equal(collection?.mainEntity?.['@id'], itemList['@id']);
    const breadcrumb = pageSchemas.find((data) => data['@type'] === 'BreadcrumbList');
    assert.ok(
      breadcrumb?.itemListElement.every(({ item }) => publicRoutes.has(new URL(item).pathname)),
      `${label}: breadcrumbs must resolve to real pages`,
    );
    assert.equal(breadcrumb.itemListElement.at(-1).item, canonical);
    const previous = archivePage.pageLinks[archivePage.current - 2];
    const next = archivePage.pageLinks[archivePage.current];
    assert.equal(html.match(/href="([^"]+)" rel="prev"/)?.[1], previous, `${label}: previous page`);
    assert.equal(html.match(/href="([^"]+)" rel="next"/)?.[1], next, `${label}: next page`);
    if (archivePage.current > 1) {
      assert.ok(html.includes(`href="${archivePage.pageLinks[0]}"`), `${label}: collection start`);
    }
    if (publicPath === '/blog/') {
      const topicLinks = [...html.matchAll(/<a\b[^>]*class="topic-tile"[^>]*href="([^"]+)"/g)].map(
        (match) => match[1],
      );
      assert.deepEqual(
        topicLinks,
        journalTopics.filter(({ slug }) => slug !== 'repair-planning').map(({ path }) => path),
        'Every appliance tile must link to a real topic or its single guide',
      );
    }
  }
  const webPage = pageSchemas.find((data) => data['@id'] === `${canonical}#webpage`);
  const article = articlesByPath.get(label);
  if (article) {
    const structured = pageSchemas.find((data) => data['@type'] === 'Article');
    assert.ok(structured, `${label}: missing Article structured data`);
    assert.equal(structured['@id'], `${canonical}#article`);
    assert.equal(structured.mainEntityOfPage['@id'], webPage['@id']);
    assert.equal(webPage.mainEntity['@id'], structured['@id']);
    assert.equal(structured.isPartOf['@id'], `${release.site}/blog/#webpage`);
    assert.equal(structured.author['@id'], `${release.site}/#business`);
    assert.equal(structured.publisher['@id'], structured.author['@id']);
    assert.equal(structured.datePublished, article.publishedOn);
    const dateLine = html.match(/<p class="guide-byline"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    assert.equal((dateLine.match(/<time\b/g) ?? []).length, 1, label + ' one visible date');
    assert.ok(
      dateLine.includes('datetime="' + structured.dateModified + '"') &&
        dateLine.includes('<svg') &&
        !dateLine.includes('<a '),
      label + ' article date and clock',
    );
    assert.equal(structured.abstract, article.takeaway);
    assert.deepEqual(
      structured.hasPart.map((part) => part.name),
      article.sections.map((s) => s.heading),
    );
    const anchors = structured.hasPart.map((part) => part.url);
    assert.equal(new Set(anchors).size, article.sections.length);
    for (const target of anchors) {
      const anchor = new URL(target).hash;
      assert.equal(target, canonical + anchor);
      assert.ok(
        anchor &&
          html.includes('id="' + anchor.slice(1) + '"') &&
          html.includes('href="' + anchor + '"'),
        label + ' missing navigation to ' + anchor,
      );
    }
    assert.equal(structured.dateModified, article.updatedOn ?? article.publishedOn);
    assert.equal(structured.image.url, new URL(article.image, release.site).href);
    assert.equal(structured.image.caption, article.imageAlt, `${label}: image caption`);
    assert.equal(
      webPage.primaryImageOfPage.url,
      structured.image.url,
      `${label}: article image is the cover`,
    );
    assert.equal(webPage.primaryImageOfPage.caption, article.imageAlt);
    assert.deepEqual(structured.keywords, [article.primaryKeyword]);
    assert.deepEqual(
      structured.citation,
      article.sources.map(({ url }) => url),
    );
    assert.deepEqual(
      structured.about.map((service) => service['@id']),
      article.relatedServices.map((slug) => `${release.site}/services/${slug}/#service`),
    );
  }
  const company = pageSchemas.find((data) => data['@type'] === 'LocalBusiness');
  assert.ok(company, `${label}: shared business identity missing`);
  assert.equal(company['@id'], `${release.site}/#business`);
  assert.equal(company.telephone, '+1-267-704-8588');
  assert.ok(
    !company.address && !company.geo,
    `${label}: do not publish a home address or coordinates`,
  );
  assert.deepEqual(company.sameAs, [business.mapsUrl]);
  assert.equal(company.hasMap, business.mapsUrl);
  assert.equal(company.subjectOf.isBasedOn, business.mapsUrl);
  if (publicPath !== '/' && !label.endsWith('/404.html')) {
    const crumbs = pageSchemas.find((schema) => schema['@type'] === 'BreadcrumbList');
    assert.equal(crumbs?.['@id'], canonical + '#breadcrumb', label);
    assert.equal(webPage.breadcrumb?.['@id'], crumbs['@id'], label);
  }
  assert.equal(company.subjectOf['@id'], `${release.site}/reviews/#webpage`);
  if (label === '/index.html' || label === '/services/index.html') {
    const catalog = company.hasOfferCatalog;
    assert.equal(catalog['@type'], 'OfferCatalog');
    assert.equal(catalog.numberOfItems, services.length);
    assert.deepEqual(
      catalog.itemListElement.map((offer) => [
        offer['@type'],
        offer.itemOffered['@type'],
        offer.itemOffered['@id'],
        offer.itemOffered.url,
        offer.itemOffered.name,
        offer.itemOffered.provider['@id'],
      ]),
      services.map(({ slug, title }) => {
        const url = `${release.site}/services/${slug}/`;
        return ['Offer', 'Service', `${url}#service`, url, title, company['@id']];
      }),
      `${label}: the catalog must match the eight published service pages`,
    );
  }
  if (label === '/reviews/index.html') {
    const reviewPage = pageSchemas.find((data) => data['@id'] === `${canonical}#webpage`);
    assert.equal(reviewPage['@type'], 'CollectionPage');
    assert.equal(reviewPage.relatedLink, business.mapsUrl);
    assert.ok(reviewPage.description.includes(`${business.reviewCount} Google reviews`));
  }
  if (!label.includes('404')) {
    const ratings = [...html.matchAll(/\sdata-google-rating\b[^>]*>([\d.]+)</g)];
    assert.ok(
      ratings.length && ratings.every(([, rating]) => rating === business.rating),
      label + ' rating snapshot mismatch',
    );
    const reviewCounts = [
      ...html.matchAll(/<span\b[^>]*\sdata-review-count(?=\s|>)[^>]*>(\d+)<\/span>/g),
    ];
    assert.ok(
      reviewCounts.length > 0 &&
        reviewCounts.every(([, count]) => Number(count) === business.reviewCount),
      `${label}: visible review count must match the Google snapshot`,
    );
  }
  assert.equal(company.subjectOf.description, googleReviewSummary);
  for (const data of [webPage, pageSchemas.find((s) => s['@type'] === 'WebSite')]) {
    assert.equal(data.copyrightYear, copyrightYear());
    assert.equal(data.copyrightHolder['@id'], company['@id']);
  }
  assert.ok(
    html.includes('data-copyright-year') && html.includes('>' + copyrightYear() + '</span>'),
  );
  for (const data of pageSchemas.filter(
    (s) => s['@type'] === 'LocalBusiness' || s['@type'] === 'Service',
  )) {
    assert.deepEqual(
      data.areaServed.map((a) => a.address.postalCode).sort(),
      expectedPostalCodes,
      label,
    );
    assert.ok(
      data.areaServed.every(
        (a) => a.address.addressRegion === 'PA' && a.address.addressCountry === 'US',
      ),
    );
  }
  for (const [paragraph] of html.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/g)) {
    assert.doesNotMatch(
      paragraph,
      /[A-Za-z0-9]<a\s[^>]*>[A-Za-z0-9]|[A-Za-z0-9]<\/a>[A-Za-z0-9]/,
      label + ' missing space beside a link',
    );
  }
  const copy = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  for (const zip of copy.match(/\b(?:08|18|19)\d{3}\b/g) ?? []) {
    assert.ok(expectedPostalCodes.includes(zip), label + ' unexpected ZIP ' + zip);
  }
  assert.doesNotMatch(
    copy,
    /(?:throughout|across|all (?:of )?)\s*Montgomery County|Levittown|Feasterville|Northeast Philadelphia|Philadelphia ZIP|PA\/NJ/i,
  );
  if (['/service-areas/index.html', '/contact/index.html'].includes(label)) {
    assert.deepEqual(
      [...html.matchAll(/id="zip-(\d{5})"/g)].map((m) => m[1]),
      expectedPostalCodes,
    );
  }
  if (label === '/service-areas/index.html') {
    const directory = pageSchemas.find((s) => s['@type'] === 'ItemList');
    assert.equal(directory.numberOfItems, expectedPostalCodes.length);
    assert.deepEqual(
      directory.itemListElement.map((item) => item.url),
      expectedPostalCodes.map((zip) => canonical + '#zip-' + zip),
    );
  }
  const hours = company.openingHoursSpecification;
  assert.equal(hours.length, 1);
  assert.deepEqual(hours[0].dayOfWeek, [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]);
  assert.equal(hours[0].opens, '07:00');
  assert.equal(hours[0].closes, '20:00');
  assert.ok(
    pageSchemas.some(
      (data) => data['@type'] === 'WebSite' && data['@id'] === `${release.site}/#website`,
    ),
    `${label}: site identity missing`,
  );
  assert.ok(
    pageSchemas.some(
      (data) =>
        ['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage'].includes(data['@type']) &&
        data.url === canonical,
    ),
    `${label}: page identity missing`,
  );
  for (const match of html.matchAll(/(?:href|src)="(\/[^"\s]*)"/g)) {
    const url = new URL(match[1], 'http://localhost');
    if (url.pathname.startsWith('/api/')) continue;
    const target = join(
      dist,
      decodeURIComponent(url.pathname),
      url.pathname.endsWith('/') ? 'index.html' : '',
    );
    await stat(target).catch(() => {
      throw new Error(`${label}: missing internal target ${match[1]}`);
    });
    internalLinks++;
    if (url.hash && target.endsWith('.html')) {
      const targetHTML = await readFile(target, 'utf8');
      assert.ok(
        targetHTML.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
        `${label}: missing anchor ${match[1]}`,
      );
    }
  }
  let pageJavaScript = 0;
  assert.doesNotMatch(
    html,
    /<(?:script|img|iframe|link)\b[^>]*(?:src|href)="https?:\/\/[^"/]*(?:googletagmanager|googleadservices|google-analytics|doubleclick|googlesyndication)\.[^"/]+/i,
    `${label}: Google measurement must never load through a static tag or preconnect`,
  );
  for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/(?:ld\+json|json)"/.test(match[1])) continue;
    const src = match[1].match(/src="([^"]+)"/)?.[1];
    assert.ok(
      !src || src.startsWith('/'),
      `${label}: external JavaScript requires optional consent`,
    );
    if (src?.startsWith('/')) pageJavaScript += (await stat(join(dist, src))).size;
    else if (!src) {
      inlineScripts.add(match[2]);
      pageJavaScript += Buffer.byteLength(match[2]);
    }
  }
  largestPageJavaScript = Math.max(largestPageJavaScript, pageJavaScript);
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(
      html.includes(`id="${decodeURIComponent(match[1])}"`),
      `${label}: missing same-page anchor ${match[1]}`,
    );
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    assert.ok(/\balt="/.test(match[0]), `${label}: alt missing`);
    assert.ok(
      /\bwidth="/.test(match[0]) && /\bheight="/.test(match[0]),
      `${label}: image dimensions missing`,
    );
    const src = match[0].match(/src="([^"]+)"/)?.[1];
    if (src?.startsWith('/images/'))
      assert.ok((await stat(join(dist, src))).size < 300000, `${label}: image exceeds 300KB`);
    images++;
  }
}
// No public page is orphaned; recommendations and service journeys must resolve.
const incoming = new Map(pages.map((file) => [file, 0]));
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/href="(\/(?:[^"#?]*\/)?)"/g)) {
    const target = join(dist, decodeURIComponent(match[1]), 'index.html');
    if (target !== file && incoming.has(target)) incoming.set(target, incoming.get(target) + 1);
  }
}
for (const [file, count] of incoming)
  if (!file.endsWith('/404.html')) assert.ok(count > 0, `Orphan content page: ${file}`);
const archiveGuideOrder = journalPages.flatMap(({ articles }) => articles.map(({ slug }) => slug));
assert.equal(archiveGuideOrder.length, articles.length, 'The archive must show all guides');
assert.deepEqual(new Set(archiveGuideOrder), new Set(articles.map(({ slug }) => slug)));
assert.ok(!publicRoutes.has('/blog/page/1/'), 'The first page has only the /blog/ URL');
const blogFiles = pages.filter((file) => articlesByPath.has(file.slice(dist.length)));
assert.equal(blogFiles.length, articles.length, 'Every article needs a built page');
for (const file of blogFiles) {
  const html = await readFile(file, 'utf8');
  assert.match(html, /class="guide-cover"/, `${file}: missing editorial cover`);
  const contextualLinks = new Set(
    [...html.matchAll(/<ul\b[^>]*class="guide-context-links"[^>]*>([\s\S]*?)<\/ul>/g)]
      .flatMap((block) => [...block[1].matchAll(/href="(\/[^"#]+)"/g)])
      .map((link) => link[1]),
  );
  assert.ok(contextualLinks.size >= 2, `${file}: useful contextual links missing`);
}
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
assert.equal(
  robots,
  release.isProduction
    ? `User-agent: *\nAllow: /\nSitemap: ${release.site}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n',
  'robots.txt and page-level indexing must agree',
);
const guideIndex = await readFile(join(dist, 'llms.txt'), 'utf8');
for (const path of [
  ...services.map((s) => '/services/' + s.slug + '/'),
  ...articles.map((a) => '/blog/' + a.slug + '/'),
]) {
  assert.ok(
    guideIndex.includes('(' + new URL(path, release.site).href + ')'),
    'Missing reference to ' + path,
  );
}
for (const code of expectedPostalCodes) assert.ok(guideIndex.includes('#zip-' + code + ')'), code);
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.deepEqual(
  [...locations].sort(),
  [...canonicalURLs].sort(),
  'Sitemap must match all public page canonicals and exclude 404',
);
assert.equal(pages.length, locations.length + 1, 'Content pages plus a noindex 404');
assert.equal(pages.length, routes.length + 1, 'Every route plus the noindex 404 is built');
const expectedDates = new Map([
  ...pageDates,
  ...articles.map(({ slug, updatedOn, publishedOn }) => [
    `/blog/${slug}/`,
    updatedOn ?? publishedOn,
  ]),
]);
const datesInSitemap = new Map(
  [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)].map(
    ([, url, date]) => [new URL(url).pathname, date],
  ),
);
assert.deepEqual(datesInSitemap, expectedDates, 'Sitemap dates must reflect editorial revisions');
for (const [path, date] of expectedDates) {
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(date).toISOString().slice(0, 10), date);
  const page = await readFile(join(dist, path, 'index.html'), 'utf8');
  assert.ok(
    page.includes(`"dateModified":"${date}"`),
    `${path}: rendered structured data must agree with sitemap lastmod`,
  );
}
const js = files.filter((file) => file.endsWith('.js'));
let javascriptBytes = 0;
for (const file of js) javascriptBytes += (await stat(file)).size;
assert.ok(javascriptBytes < 65000, `Client JS budget exceeded: ${javascriptBytes}`);
const uniqueInlineBytes = [...inlineScripts].reduce(
  (sum, script) => sum + Buffer.byteLength(script),
  0,
);
assert.ok(
  largestPageJavaScript < 20000,
  `Per-page JavaScript budget exceeded: ${largestPageJavaScript}`,
);
console.log(
  `Build verified: ${pages.length} HTML pages, ${internalLinks} local links, ${schemas} JSON-LD blocks, ${images} dimensioned images and ${shareURLs.size} share previews; ${javascriptBytes.toLocaleString()} external JS bytes + ${uniqueInlineBytes.toLocaleString()} unique inline JS bytes; largest page ${largestPageJavaScript.toLocaleString()} JS bytes. Sitemap matches all ${locations.length} public URLs.`,
);
