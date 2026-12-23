import test from 'node:test';
import assert from 'node:assert/strict';
import { articles, relatedArticles } from '../src/data/journal.ts';
import { articles as originalArticles, services } from '../src/data/content.ts';
import { localGuides } from '../src/data/local-guides.ts';
import { costGuides } from '../src/data/cost-guides.ts';
import { symptomGuides } from '../src/data/symptom-guides.ts';

const newRepairTopics = {
  'lg-washer-oe-code': 'washer-repair',
  'lg-dryer-d80-code': 'dryer-repair',
  'frigidaire-refrigerator-ice-maker-not-working': 'ice-maker-repair',
  'whirlpool-dishwasher-not-draining': 'dishwasher-repair',
  'lg-refrigerator-not-cooling': 'refrigerator-repair',
  'samsung-dryer-not-heating': 'dryer-repair',
  'lg-washer-ue-code': 'washer-repair',
  'whirlpool-ice-maker-not-working': 'ice-maker-repair',
  'samsung-washer-sc-code': 'washer-repair',
  'samsung-dishwasher-lc-code': 'dishwasher-repair',
  'samsung-refrigerator-not-cooling': 'refrigerator-repair',
  'bosch-dishwasher-e15': 'dishwasher-repair',
  'bosch-dishwasher-e24': 'dishwasher-repair',
  'refrigerator-freezing-food': 'refrigerator-repair',
  'dishwasher-not-getting-water': 'dishwasher-repair',
  'fridge-water-filter-replacement': 'refrigerator-repair',
  'samsung-ice-maker-not-working': 'ice-maker-repair',
  'how-to-defrost-a-freezer': 'freezer-repair',
  'dishwasher-smells': 'dishwasher-repair',
  'dishwasher-not-drying': 'dishwasher-repair',
  'dishwasher-wont-turn-on': 'dishwasher-repair',
  'dryer-not-spinning': 'dryer-repair',
  'dryer-smells-like-burning': 'dryer-repair',
  'washing-machine-not-filling-with-water': 'washer-repair',
  'how-to-clean-dryer-vent': 'dryer-repair',

  'dryer-squeaking': 'dryer-repair',
  'washing-machine-smells': 'washer-repair',
  'dryer-not-drying': 'dryer-repair',
  'dishwasher-leaking': 'dishwasher-repair',
  'washer-making-loud-noise': 'washer-repair',
  'ice-maker-not-working': 'ice-maker-repair',
};
const newRepairCount = Object.keys(newRepairTopics).length;
const symptomTopics = {
  'dishwasher-not-cleaning': 'dishwasher-repair',
  'dryer-wont-start': 'dryer-repair',
};
const localTopics = {
  'washer-leaking-water-philadelphia': 'washer-repair',
  'refrigerator-making-noise-philadelphia': 'refrigerator-repair',
  'appliance-repair-philadelphia': 'refrigerator-repair',
  'dryer-not-heating-philadelphia': 'dryer-repair',
  'dishwasher-not-draining': 'dishwasher-repair',
  'oven-not-heating': 'oven-stove-repair',
  'refrigerator-leaking-water': 'refrigerator-repair',
  'freezer-not-freezing': 'freezer-repair',
  'appliance-repair-visit-checklist': 'washer-repair',
};
const expandedTopics = {
  'microwave-not-heating-philadelphia': 'microwave-repair',
  'washer-not-spinning-philadelphia': 'washer-repair',
};
const costTopics = {
  'refrigerator-repair-cost': 'refrigerator-repair',
  'washing-machine-repair-cost': 'washer-repair',
  'dryer-repair-cost': 'dryer-repair',
  'dishwasher-repair-cost': 'dishwasher-repair',
  'refrigerator-compressor-replacement-cost': 'refrigerator-repair',
};
const originalSlugs = [
  'refrigerator-not-cooling',
  'washer-not-draining',
  'appliance-repair-or-replace',
];
const normalize = (value) => value.trim().replace(/\s+/g, ' ').toLowerCase();

test('the journal has fifty-two appliance guides and preserves the original appliance topics', () => {
  assert.equal(articles.length, 52);
  assert.deepEqual(
    articles
      .slice(0, newRepairCount)
      .map((article) => article.slug)
      .sort(),
    Object.keys(newRepairTopics).sort(),
  );
  assert.deepEqual(
    articles
      .slice(newRepairCount, newRepairCount + symptomGuides.length)
      .map((article) => article.slug),
    Object.keys(symptomTopics),
  );
  assert.deepEqual(
    costGuides.map((article) => article.slug).sort(),
    Object.keys(costTopics).sort(),
  );
  assert.deepEqual(
    localGuides.map((article) => article.slug).sort(),
    Object.keys(localTopics).sort(),
  );
  assert.deepEqual(
    originalArticles.map((article) => article.slug).sort(),
    [...originalSlugs].sort(),
  );
  assert.deepEqual(
    articles
      .slice(
        newRepairCount +
          symptomGuides.length +
          costGuides.length +
          Object.keys(expandedTopics).length,
        newRepairCount +
          symptomGuides.length +
          costGuides.length +
          Object.keys(expandedTopics).length +
          localGuides.length,
      )
      .map((article) => article.slug),
    localGuides.map((article) => article.slug),
    'new local guides should be discoverable before the existing general guides',
  );
  assert.deepEqual(
    articles.map((article) => article.slug).sort(),
    [
      ...Object.keys(newRepairTopics),
      ...Object.keys(symptomTopics),
      ...Object.keys(costTopics),
      ...Object.keys(expandedTopics),
      ...Object.keys(localTopics),
      ...originalSlugs,
    ].sort(),
  );
  for (const original of originalArticles) {
    const article = articles.find((item) => item.slug === original.slug);
    assert.equal(article.title, original.title);
    assert.equal(article.description, original.description);
    assert.deepEqual(article.sections, original.sections);
  }
});

test('each guide has its own route, search intent, and concise distinct SEO title', () => {
  for (const field of ['slug', 'primaryKeyword', 'seoTitle']) {
    const values = articles.map((article) => {
      assert.equal(typeof article[field], 'string', `${article.slug}: ${field}`);
      assert.ok(article[field].trim(), `${article.slug}: empty ${field}`);
      return normalize(article[field]);
    });
    assert.equal(new Set(values).size, articles.length, `duplicate ${field}`);
  }
  for (const article of articles) {
    assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(article.seoTitle.length <= 70, `${article.slug}: SEO title is too long`);
  }
});

test('service links resolve and local guides lead to the agreed primary service', () => {
  const serviceSlugs = new Set(services.map((service) => service.slug));
  for (const article of articles) {
    assert.ok(article.relatedServices.length > 0, `${article.slug}: no service destination`);
    assert.equal(new Set(article.relatedServices).size, article.relatedServices.length);
    for (const slug of article.relatedServices) {
      assert.ok(serviceSlugs.has(slug), `${article.slug}: unknown service ${slug}`);
    }
  }
  for (const [slug, service] of Object.entries({
    ...localTopics,
    ...expandedTopics,
    ...costTopics,
    ...symptomTopics,
    ...newRepairTopics,
  })) {
    const article = articles.find((item) => item.slug === slug);
    assert.equal(article.relatedServices[0], service, `${slug}: primary CTA destination`);
    assert.ok(['kitchen', 'laundry', 'planning'].includes(article.group));
  }
});

test('new local guides have navigable sections, useful FAQ data, and primary-source links', () => {
  const primaryDomains = new Set([
    'geappliances.com',
    'whirlpool.com',
    'nfpa.org',
    'foodsafety.gov',
    'cpsc.gov',
    'frigidaire.com',
    'frigidaire.bynder.com',
    'fsis.usda.gov',
    'pseg.com',
    'samsung.com',
    'fema.gov',
    'fda.gov',
    'lg.com',
    'lge.com',
    'usda.gov',
    'pgworks.com',
    'bosch-home.com',
  ]);
  for (const slug of Object.keys({ ...localTopics, ...symptomTopics, ...newRepairTopics })) {
    const article = articles.find((item) => item.slug === slug);
    assert.ok(article.takeaway.trim(), `${slug}: missing quick answer`);
    assert.ok(article.wordCount >= 350, `${slug}: insufficient useful editorial content`);
    assert.ok(article.sections.length >= 4, `${slug}: no article sections`);
    const headings = article.sections.map((section) => {
      assert.ok(section.heading.trim(), `${slug}: empty table-of-contents label`);
      assert.ok(section.paragraphs.length > 0, `${slug}: empty section`);
      for (const paragraph of section.paragraphs) {
        assert.ok(paragraph.trim(), `${slug}: blank paragraph`);
      }
      return normalize(section.heading);
    });
    assert.equal(new Set(headings).size, headings.length, `${slug}: duplicate navigation label`);
    assert.equal(article.faqs.length, 3, `${slug}: expected three editorial FAQs`);
    assert.equal(new Set(article.faqs.map((faq) => normalize(faq.q))).size, 3);
    for (const faq of article.faqs) {
      assert.ok(faq.q.trim() && faq.a.trim(), `${slug}: unanswered FAQ`);
    }
    assert.ok(article.sources.length > 0, `${slug}: no source attribution`);
    for (const source of article.sources) {
      assert.ok(source.title.trim(), `${slug}: source label missing`);
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:', `${slug}: source must use HTTPS`);
      assert.equal(url.username + url.password, '', `${slug}: unexpected URL credentials`);
      assert.ok(
        [...primaryDomains].some(
          (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`),
        ),
        `${slug}: review the primary-source policy for ${url.hostname}`,
      );
    }
  }
});

test('reading time is derived from the full editorial text, including the quick answer and FAQs', () => {
  for (const article of articles) {
    const visibleText = [
      article.title,
      article.description,
      article.takeaway,
      ...article.sections.flatMap(({ heading, paragraphs, questions, table }) => [
        heading,
        ...paragraphs,
        ...(questions || []),
        ...(table ? [table.caption, ...table.headings, ...table.rows.flat()] : []),
      ]),
      ...article.faqs.flatMap(({ q, a }) => [q, a]),
    ].join(' ');
    const actualWords = visibleText.match(/\S+/g)?.length ?? 0;
    assert.ok(actualWords > 0, `${article.slug}: empty guide`);
    assert.equal(article.wordCount, actualWords, `${article.slug}: stale word count`);
    assert.equal(
      article.readTime,
      `${Math.max(1, Math.ceil(actualWords / 200))} min read`,
      `${article.slug}: reading time should follow the current text`,
    );
  }
});

test('related guides exclude the current page, remain unique, and resolve to real articles', () => {
  for (const article of articles) {
    const recommendations = relatedArticles(article.slug);
    assert.equal(recommendations.length, 3);
    assert.equal(new Set(recommendations.map((item) => item.slug)).size, recommendations.length);
    for (const recommendation of recommendations) {
      assert.notEqual(recommendation.slug, article.slug);
      assert.ok(articles.includes(recommendation), `${article.slug}: unknown recommendation`);
    }
    const allOthers = relatedArticles(article.slug, articles.length);
    assert.deepEqual(
      allOthers.map((item) => item.slug).sort(),
      articles
        .filter((item) => item.slug !== article.slug)
        .map((item) => item.slug)
        .sort(),
    );
    assert.deepEqual(relatedArticles(article.slug, 0), []);
  }
});

test('top recommendations follow the reader’s appliance and next decision', () => {
  const relevantPairs = [
    ['washing-machine-repair-cost', 'washer-not-draining'],
    ['washer-not-draining', 'washing-machine-repair-cost'],
    ['dryer-wont-start', 'dryer-repair-cost'],
    ['dishwasher-not-cleaning', 'dishwasher-not-draining'],
    ['refrigerator-compressor-replacement-cost', 'refrigerator-repair-cost'],
    ['appliance-repair-philadelphia', 'appliance-repair-visit-checklist'],
  ];
  for (const [slug, next] of relevantPairs) {
    assert.equal(relatedArticles(slug, 1)[0].slug, next, slug);
  }
});

test('published cost guides lead to the comparison worksheet', () => {
  const calculatorHref = '/blog/appliance-repair-or-replace/#repair-or-replace-calculator';
  for (const article of costGuides) {
    assert.ok(
      article.sections.some((section) =>
        section.links?.some((link) => link.href === calculatorHref),
      ),
      article.slug,
    );
    assert.equal(article.publishedOn, '2026-10-31');
    assert.ok(article.updatedOn > article.publishedOn);
  }
});

test('expanded symptom guides have useful comparison tables, verified sources and contextual service links', () => {
  const articleSlugs = new Set(articles.map((article) => article.slug));
  const serviceSlugs = new Set(services.map((service) => service.slug));
  const sources = ['geappliances.com', 'panasonic.com', 'fda.gov', 'whirlpool.com', 'samsung.com'];
  for (const [slug, service] of Object.entries(expandedTopics)) {
    const article = articles.find((item) => item.slug === slug);
    assert.equal(article.publishedOn, '2026-10-26');
    assert.equal(article.relatedServices[0], service);
    assert.ok(article.sections.length >= 7);
    assert.ok(article.wordCount >= 1400, `${slug}: substantial editorial guide required`);
    const tables = article.sections.flatMap((section) => (section.table ? [section.table] : []));
    assert.ok(tables.length > 0, `${slug}: comparison table required`);
    for (const table of tables) {
      assert.ok(table.caption.trim());
      assert.equal(table.headings.length, 3);
      assert.ok(table.rows.length >= 3);
      for (const row of table.rows) {
        assert.equal(row.length, table.headings.length);
        assert.ok(row.every((cell) => cell.trim()));
      }
    }
    const links = article.sections.flatMap((section) => section.links || []);
    assert.ok(links.some((link) => link.href === `/services/${service}/`));
    assert.ok(links.some((link) => link.href === '/service-areas/'));
    for (const link of links) {
      assert.ok(link.label.trim());
      assert.match(link.href, /^\/(blog|services|service-areas)\//);
      if (link.href.startsWith('/blog/')) assert.ok(articleSlugs.has(link.href.split('/')[2]));
      if (link.href.startsWith('/services/')) assert.ok(serviceSlugs.has(link.href.split('/')[2]));
    }
    for (const source of article.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:');
      assert.ok(
        sources.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)),
      );
    }
    assert.ok(article.faqs.length >= 3);
  }
});
