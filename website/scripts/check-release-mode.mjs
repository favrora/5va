import { routes } from '../src/data/routes.ts';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import assert from 'node:assert/strict';
import { PRODUCTION_ORIGIN } from '../release-config.mjs';

// Build isolated fixtures; no DNS, provider API, deployment or change to dist/.
const temporaryRoot = await mkdtemp(join(tmpdir(), '5va-seo-check-'));
async function walk(directory) {
  return (
    await Promise.all(
      (await readdir(directory, { withFileTypes: true })).map((entry) => {
        const path = join(directory, entry.name);
        return entry.isDirectory() ? walk(path) : path;
      }),
    )
  ).flat();
}
try {
  for (const [mode, origin] of [
    ['preview', 'https://preview.example'],
    ['production', PRODUCTION_ORIGIN],
  ]) {
    const output = join(temporaryRoot, mode);
    execFileSync(resolve('node_modules/.bin/astro'), ['build', '--outDir', output], {
      env: { ...process.env, SITE_ENV: mode, SITE_URL: origin },
      stdio: 'pipe',
    });
    const files = await walk(output);
    const pages = files.filter((file) => file.endsWith('.html'));
    assert.equal(pages.length, routes.length + 1);
    for (const page of pages) {
      const html = await readFile(page, 'utf8');
      assert.match(
        html,
        mode === 'production' && !page.endsWith('/404.html')
          ? /name="robots" content="index, follow, max-image-preview:large"/
          : /name="robots" content="noindex, nofollow"/,
      );
      assert.ok(html.includes(`rel="canonical" href="${origin}/`));
      assert.doesNotMatch(html, /AggregateRating|streetAddress|latitude|longitude/);
      assert.equal(
        html.includes('id="call-privacy"'),
        mode === 'production' && !page.endsWith('/404.html'),
        'Optional measurement controls belong only on approved production pages',
      );
      assert.doesNotMatch(
        html,
        /<(?:script|img|iframe|link)\b[^>]*(?:src|href)="https?:\/\/[^"/]*(?:googletagmanager|googleadservices|google-analytics|doubleclick|googlesyndication)\.[^"/]+/i,
      );
    }
    const home = await readFile(join(output, 'index.html'), 'utf8');
    const robots = await readFile(join(output, 'robots.txt'), 'utf8');
    const sitemap = await readFile(join(output, 'sitemap.xml'), 'utf8');
    const contact = await readFile(join(output, 'contact/index.html'), 'utf8');
    assert.equal(
      robots,
      mode === 'production'
        ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n',
    );
    assert.ok(!sitemap.includes('localhost') && !sitemap.includes('127.0.0.1'));
    for (const screen of [home, contact]) {
      // Phone-only contact. The coverage lookup is local and cannot submit a value.
      assert.doesNotMatch(screen, /<(?:form|textarea|select)(?:\s|>)/i);
      const fields = screen.match(/<input\b[^>]*>/gi) ?? [];
      assert.equal(fields.length, 1);
      assert.match(fields[0], /\sid="coverage-lookup"/);
      assert.match(fields[0], /\stype="search"/);
      assert.match(fields[0], /\sautocomplete="off"/);
      assert.doesNotMatch(fields[0], /\s(?:name|form|formaction)\s*=/i);
    }
    assert.match(contact, /href="tel:\+12677048588"/);
    assert.match(contact, /href="sms:\+12677048588"/);
    assert.ok(home.includes(`property="og:image" content="${origin}/images/share/home.jpg"`));
    const { format, width, height } = await sharp(join(output, 'images/share/home.jpg')).metadata();
    assert.deepEqual({ format, width, height }, { format: 'jpeg', width: 1200, height: 630 });
  }
  console.log(
    'Release fixtures verified: explicit approved production origin, all indexable production URLs, noindex previews and 404, robots/sitemap, phone-only contacts, no private address or review-star manipulation. Existing dist/ unchanged.',
  );
} catch (error) {
  if (error.stdout) process.stderr.write(error.stdout.toString().slice(-3000));
  throw error;
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}
