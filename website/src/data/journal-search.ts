import type { JournalArticle } from './journal.ts';

export interface GuideEntry {
  slug: string;
  title: string;
  terms: string[];
}

// Code variants, common names and descriptions readers use at home.
const aliases: Record<string, string> = {
  'lg-washer-oe-code': '0e drain draining water pump filter',
  'lg-dryer-d80-code': 'flow sense flowsense vent cleaning restriction',
  'whirlpool-ice-maker-not-working': 'refrigerator water dispenser',
  'samsung-ice-maker-not-working': 'refrigerator frozen',
  'ice-maker-not-working': 'water works empty bin',
  'appliance-repair-philadelphia': 'book service appointment',
  'dishwasher-not-drying': 'wet dishes plastics',
  'dishwasher-not-draining': 'standing water bottom tub',
  'microwave-not-heating-philadelphia': 'runs cold timer demo',
  'refrigerator-leaking-water': 'under drawers puddle floor',
  'washer-leaking-water-philadelphia': 'underneath door puddle',
  'oven-not-heating': 'stove works bake broil',

  'whirlpool-dishwasher-not-draining': 'standing water',
  'lg-refrigerator-not-cooling': 'warm',
  'frigidaire-refrigerator-ice-maker-not-working': 'no ice',
  'lg-washer-ue-code': 'out of balance shaking uneven load',
  'samsung-washer-sc-code': '5C standing water drain',
  'samsung-dishwasher-lc-code': 'leak leaking',
  'bosch-dishwasher-e15': 'leak leaking',
  'bosch-dishwasher-e24': 'standing water',
  'dishwasher-wont-turn-on': 'start dead power',
  'dishwasher-not-getting-water': 'filling fill',
  'washing-machine-not-filling-with-water': 'getting',
  'dryer-not-drying': 'wet clothes slow takes too long',
  'dryer-not-heating-philadelphia': 'gas electric',
  'dryer-wont-start': 'turn on dead power',
  'dryer-squeaking': 'loud noise squeal squeaky comes goes intermittent high pitched',
  'washing-machine-smells': 'musty mildew stink sewer',
  'dishwasher-smells': 'musty mildew stink sewer',
  'washer-not-draining': 'standing water tub wet clothes slow slowly',
  'washer-not-spinning-philadelphia': 'wet clothes',
  'washer-making-loud-noise': 'shaking banging grinding rattling',
  'refrigerator-making-noise-philadelphia': 'loud buzzing clicking rattling',
  'refrigerator-not-cooling': 'warm freezer cold',
  'freezer-not-freezing': 'warm thawing',
  'how-to-defrost-a-freezer': 'ice buildup frost',

  'appliance-repair-or-replace': 'cost calculator',
  'appliance-repair-visit-checklist':
    'booking appointment prepare home preparation technician arrives ready service scheduling',
};

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\b(e)[: -](\d\d)\b/g, '$1$2')
    .replace(/\bd[: -]?(80)\b/g, 'd$1')
    .replace(/\b(5|s|l)[: -]c\b/g, '$1c')
    .replace(/\b(o|0|u)[: -]e\b/g, '$1e')
    .replace(
      /\b(didnt|says|saying|shows|showing|on my|on|before|keep|keeps|of|a|for|with|but|after|in|at|and|up|get|an|from|during|it|mean|means)\b/g,
      ' ',
    )
    .replace(/\bdish washer\b/g, 'dishwasher')
    .replace(/\bwashing machine\b/g, 'washer')
    .replace(/\bfridge\b/g, 'refrigerator')
    .replace(/\bicemaker\b/g, 'ice maker')
    .replace(/\b(?:odou?r|smelly)\b/g, 'smell')
    .replace(/\bnoisy\b/g, 'noise')
    .replace(/\b(?:prices?|costs?)\b/g, 'cost')
    .replace(/\bspinning\b/g, 'spin')
    .replace(/\b(drain|spin|fill|leak|heat|cool|start|smell|squeak)(?:ing|s)\b/g, '$1')
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        word &&
        !/^(a|an|the|my|is|how|to|what|do|why|does|makes|making|not|no|wont|doesnt|isnt|error|or|can|i|fix)$/.test(
          word,
        ),
    );
}

export function guideEntry({ slug, title, primaryKeyword }: JournalArticle): GuideEntry {
  const terms = [...new Set(tokens(`${primaryKeyword} ${title} ${aliases[slug] ?? ''}`))];
  return { slug, title, terms };
}

export function searchGuides(entries: GuideEntry[], input: string): GuideEntry[] {
  const words = [...new Set(tokens(input))];
  if (!words.length) return [];
  const ranked: { entry: GuideEntry; score: number }[] = [];
  for (const entry of entries) {
    let score = 0;
    for (const word of words) {
      const index = entry.terms.indexOf(word);
      if (index !== -1) score += 2 + 1 / (index + 1);
      else if (entry.terms.some((term) => term.startsWith(word))) score += 1;
      else {
        score = 0;
        break;
      }
    }
    if (score) ranked.push({ entry, score });
  }
  return ranked.sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}
