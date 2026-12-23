import { articles, relatedArticles, type JournalArticle } from './journal.ts';
import { journalTopics } from './journal-archive.ts';

// Single-guide topics link straight to the article and must not become self-links.
export function guideTopic(slug: string) {
  return journalTopics.find(({ pages }) =>
    pages.some((page) => page.articles.some((guide) => guide.slug === slug)),
  );
}

// Supplement the editorial picks with other symptoms and decisions a reader
// might face after following the links already given in the article body.
const nextSteps: Record<string, string[]> = {
  'whirlpool-dishwasher-not-draining': [
    'dishwasher-not-draining',
    'dishwasher-smells',
    'dishwasher-leaking',
    'dishwasher-repair-cost',
    'appliance-repair-visit-checklist',
    'dishwasher-not-cleaning',
  ],
  'lg-refrigerator-not-cooling': [
    'refrigerator-not-cooling',
    'freezer-not-freezing',
    'refrigerator-making-noise-philadelphia',
    'refrigerator-compressor-replacement-cost',
    'refrigerator-repair-cost',
    'appliance-repair-or-replace',
  ],
  'frigidaire-refrigerator-ice-maker-not-working': [
    'ice-maker-not-working',
    'fridge-water-filter-replacement',
    'freezer-not-freezing',
    'refrigerator-leaking-water',
    'refrigerator-not-cooling',
    'refrigerator-repair-cost',
  ],
  'lg-washer-ue-code': ['washing-machine-repair-cost', 'appliance-repair-visit-checklist'],
  'samsung-washer-sc-code': ['washing-machine-smells', 'washing-machine-repair-cost'],
  'samsung-dishwasher-lc-code': ['dishwasher-wont-turn-on', 'dishwasher-not-getting-water'],
  'bosch-dishwasher-e15': ['dishwasher-wont-turn-on', 'dishwasher-not-draining'],
  'bosch-dishwasher-e24': ['dishwasher-smells', 'dishwasher-leaking'],
  'samsung-dryer-not-heating': ['how-to-clean-dryer-vent', 'dryer-wont-start'],
  'whirlpool-ice-maker-not-working': [
    'refrigerator-not-cooling',
    'refrigerator-leaking-water',
    'refrigerator-repair-cost',
  ],
  'samsung-refrigerator-not-cooling': [
    'how-to-defrost-a-freezer',
    'refrigerator-compressor-replacement-cost',
  ],
  'refrigerator-freezing-food': ['freezer-not-freezing', 'samsung-refrigerator-not-cooling'],
  'dishwasher-not-getting-water': [
    'dishwasher-repair-cost',
    'bosch-dishwasher-e15',
    'samsung-dishwasher-lc-code',
  ],
  'fridge-water-filter-replacement': ['refrigerator-repair-cost', 'refrigerator-not-cooling'],
  'samsung-ice-maker-not-working': ['refrigerator-leaking-water', 'refrigerator-repair-cost'],
  'how-to-defrost-a-freezer': [
    'refrigerator-leaking-water',
    'ice-maker-not-working',
    'lg-refrigerator-not-cooling',
  ],
  'how-to-clean-dryer-vent': ['dryer-repair-cost', 'dryer-wont-start', 'dryer-not-spinning'],
  'dryer-not-spinning': [
    'dryer-not-heating-philadelphia',
    'appliance-repair-or-replace',
    'appliance-repair-visit-checklist',
  ],
  'dryer-smells-like-burning': ['dryer-repair-cost'],
  'washing-machine-not-filling-with-water': [
    'samsung-washer-sc-code',
    'washing-machine-smells',
    'appliance-repair-visit-checklist',
  ],
  'dishwasher-smells': ['bosch-dishwasher-e24', 'dishwasher-not-drying', 'dishwasher-repair-cost'],
  'dishwasher-not-drying': ['dishwasher-smells', 'dishwasher-not-getting-water'],
  'dishwasher-wont-turn-on': ['samsung-dishwasher-lc-code', 'bosch-dishwasher-e15'],
  'dryer-squeaking': ['dryer-not-spinning', 'dryer-smells-like-burning'],
  'washing-machine-smells': ['samsung-washer-sc-code'],
  'dryer-not-drying': ['samsung-dryer-not-heating', 'dryer-not-spinning'],
  'dishwasher-leaking': ['bosch-dishwasher-e15', 'dishwasher-not-getting-water'],
  'washer-making-loud-noise': [
    'lg-washer-ue-code',
    'washing-machine-not-filling-with-water',
    'appliance-repair-or-replace',
  ],
  'dishwasher-not-cleaning': ['dishwasher-not-drying', 'dishwasher-smells', 'bosch-dishwasher-e24'],
  'dryer-wont-start': [
    'dryer-smells-like-burning',
    'dryer-squeaking',
    'appliance-repair-or-replace',
  ],
  'refrigerator-repair-cost': [
    'refrigerator-freezing-food',
    'samsung-refrigerator-not-cooling',
    'appliance-repair-visit-checklist',
  ],
  'washing-machine-repair-cost': [
    'washing-machine-not-filling-with-water',
    'washing-machine-smells',
    'appliance-repair-visit-checklist',
  ],
  'dryer-repair-cost': ['how-to-clean-dryer-vent'],
  'dishwasher-repair-cost': ['dishwasher-wont-turn-on'],
  'refrigerator-compressor-replacement-cost': [
    'freezer-not-freezing',
    'refrigerator-making-noise-philadelphia',
    'samsung-refrigerator-not-cooling',
  ],
  'microwave-not-heating-philadelphia': ['oven-not-heating'],
  'washer-not-spinning-philadelphia': ['washing-machine-repair-cost', 'samsung-washer-sc-code'],
  'washer-leaking-water-philadelphia': ['washing-machine-not-filling-with-water'],
  'refrigerator-making-noise-philadelphia': ['refrigerator-compressor-replacement-cost'],
  'appliance-repair-philadelphia': ['refrigerator-repair-cost', 'dishwasher-repair-cost'],
  'dryer-not-heating-philadelphia': ['dryer-not-spinning', 'dryer-smells-like-burning'],
  'dishwasher-not-draining': [
    'dishwasher-smells',
    'dishwasher-not-cleaning',
    'dishwasher-not-getting-water',
  ],
  'appliance-repair-visit-checklist': ['refrigerator-repair-cost'],
  'refrigerator-not-cooling': [
    'refrigerator-compressor-replacement-cost',
    'how-to-defrost-a-freezer',
  ],
  'washer-not-draining': ['washing-machine-not-filling-with-water', 'washer-making-loud-noise'],
  'appliance-repair-or-replace': ['dryer-repair-cost'],
};

// Link readers of broad symptoms directly to the matching manufacturer guide.
const modelGuides: Record<string, string> = {
  'dishwasher-not-draining': 'whirlpool-dishwasher-not-draining',
  'refrigerator-not-cooling': 'lg-refrigerator-not-cooling',
  'ice-maker-not-working': 'frigidaire-refrigerator-ice-maker-not-working',
};

export function furtherReading(article: JournalArticle) {
  const links = new Set(
    article.sections.flatMap(({ links }) => (links ?? []).map(({ href }) => href.split('#')[0])),
  );
  const picks = relatedArticles(article.slug).map(({ slug }) => slug);
  const alternatives = nextSteps[article.slug] ?? [];
  const modelGuide = modelGuides[article.slug];
  const choices = new Set([
    ...(modelGuide ? [modelGuide] : []),
    ...(Object.values(modelGuides).includes(article.slug)
      ? [...alternatives, ...picks]
      : [...picks, ...alternatives]),
    ...articles
      .filter(
        (guide) =>
          guide.relatedServices[0] === article.relatedServices[0] && guide.group === article.group,
      )
      .map(({ slug }) => slug),
  ]);
  return [...choices]
    .filter((slug) => slug !== article.slug && !links.has(`/blog/${slug}/`))
    .map((slug) => articles.find((guide) => guide.slug === slug))
    .filter((guide): guide is JournalArticle => Boolean(guide))
    .slice(0, 3);
}
