import assert from 'node:assert/strict';
import test from 'node:test';
import { articles } from '../src/data/journal.ts';
import { journalTopics } from '../src/data/journal-archive.ts';
import { furtherReading, guideTopic } from '../src/data/journal-navigation.ts';
import { guideEntry, searchGuides } from '../src/data/journal-search.ts';

const index = articles.map(guideEntry);

test('each repair guide can be found from the archive using its own query', () => {
  for (const article of articles) {
    const results = searchGuides(index, article.primaryKeyword);
    assert.equal(results[0]?.slug, article.slug, article.primaryKeyword);
  }
});

test('short mobile queries, code variants and common appliance names give relevant results', () => {
  const examples = {
    '5C': 'samsung-washer-sc-code',
    'samsung sc': 'samsung-washer-sc-code',
    'E:24': 'bosch-dishwasher-e24',
    'E-15': 'bosch-dishwasher-e15',
    'lg ue': 'lg-washer-ue-code',
    'dish washer standing water': 'dishwasher-not-draining',
    'dryer squeaks': 'dryer-squeaking',
    'washer makes a loud noise': 'washer-making-loud-noise',
    'washer price': 'washing-machine-repair-cost',
    'washing machine won’t drain': 'washer-not-draining',
    'fridge warm': 'refrigerator-not-cooling',
    'dryer no heat': 'dryer-not-heating-philadelphia',
    'repair visit checklist': 'appliance-repair-visit-checklist',
    'cost calculator': 'appliance-repair-or-replace',
  };
  for (const [query, slug] of Object.entries(examples)) {
    assert.equal(searchGuides(index, query)[0]?.slug, slug, query);
  }
  assert.ok(searchGuides(index, 'washer').every(({ slug }) => !slug.includes('dishwasher')));
  for (const text of ['', '   ', 'xyz123', '<script>bad</script>']) {
    assert.deepEqual(searchGuides(index, text), []);
  }
});

test('every article points back to its actual archive, without self-referential topic links', () => {
  for (const article of articles) {
    const topic = guideTopic(article.slug);
    if (topic) {
      assert.notEqual(topic.path, `/blog/${article.slug}/`);
      assert.equal(topic.path, topic.pages[0].path);
      assert.equal(
        topic.service,
        article.group === 'planning' ? undefined : article.relatedServices[0],
      );
    } else {
      assert.ok(journalTopics.some(({ path }) => path === `/blog/${article.slug}/`));
    }
  }
});

test('related cards add useful destinations beyond links in the text', () => {
  for (const article of articles) {
    const links = new Set(
      article.sections.flatMap((section) =>
        (section.links ?? []).map(({ href }) => href.split('#')[0]),
      ),
    );
    const next = furtherReading(article);
    assert.ok(next.length > 0 && next.length <= 3, article.slug);
    assert.equal(new Set(next.map(({ slug }) => slug)).size, next.length);
    for (const guide of next) {
      assert.notEqual(guide.slug, article.slug);
      assert.ok(!links.has(`/blog/${guide.slug}/`), article.slug);
    }
  }
});

test('guide search understands symptom questions and similar-looking appliance displays', () => {
  const index = articles.map(guideEntry);
  for (const [q, page] of Object.entries({
    'washer says ue': 'lg-washer-ue-code',
    'lg washer 0E': 'lg-washer-oe-code',
    'lg washer o e': 'lg-washer-oe-code',
    'lg dryer d 80': 'lg-dryer-d80-code',
    'samsung washing machine code sc': 'samsung-washer-sc-code',
    'what does sc mean on a samsung washing machine': 'samsung-washer-sc-code',
    'dryer squeaking noise comes and goes': 'dryer-squeaking',
    'washer draining slowly': 'washer-not-draining',
    'what to do before appliance technician arrives': 'appliance-repair-visit-checklist',
    'whirlpool refrigerator ice maker not working': 'whirlpool-ice-maker-not-working',
    'water under fridge': 'refrigerator-leaking-water',
    'bosch E:15': 'bosch-dishwasher-e15',
    'bosch E:24': 'bosch-dishwasher-e24',
  }))
    assert.equal(searchGuides(index, q)[0]?.slug, page, q);
});
