import { articles, type JournalArticle } from './journal.ts';

const pageSize = 12;
const archiveUpdate = '2026-11-26';

export const journalRoot = '/blog/';

export interface JournalPage {
  path: string;
  current: number;
  total: number;
  first: number;
  collectionSize: number;
  articles: JournalArticle[];
  pageLinks: string[];
  lastmod: string;
}

function paginate(guides: JournalArticle[], path: string): JournalPage[] {
  const total = Math.ceil(guides.length / pageSize);
  const newestPublication = guides[0]?.publishedOn ?? archiveUpdate;
  const collectionUpdate = newestPublication > archiveUpdate ? newestPublication : archiveUpdate;
  const pageLinks = Array.from({ length: total }, (_, index) =>
    index === 0 ? path : `${path}page/${index + 1}/`,
  );

  return pageLinks.map((pagePath, index) => {
    const guidesOnPage = guides.slice(index * pageSize, (index + 1) * pageSize);
    const lastmod = guidesOnPage.reduce((latest, guide) => {
      const date = guide.updatedOn ?? guide.publishedOn ?? archiveUpdate;
      return date > latest ? date : latest;
    }, collectionUpdate);
    return {
      path: pagePath,
      current: index + 1,
      total,
      first: index * pageSize + 1,
      collectionSize: guides.length,
      articles: guidesOnPage,
      pageLinks,
      lastmod,
    };
  });
}

const newestFirst = [...articles].sort((a, b) =>
  (b.publishedOn ?? '').localeCompare(a.publishedOn ?? ''),
);
export const journalPages = paginate(newestFirst, journalRoot);

interface JournalTopicDefinition {
  slug: string;
  label: string;
  icon: string;
  hint: string;
  title: string;
  lead: string;
  service?: string;
}

export interface JournalTopic extends JournalTopicDefinition {
  path: string;
  pages: JournalPage[];
}

const definitions: JournalTopicDefinition[] = [
  {
    slug: 'refrigerators',
    label: 'Refrigerators',
    icon: 'fridge',
    hint: 'Cooling, leaks and noises',
    title: 'Refrigerator troubleshooting guides',
    lead: 'Find the guide that matches the compartment, noise or leak. Start with food safety when the temperature is rising, then use the symptoms to narrow your next step.',
    service: 'refrigerator-repair',
  },
  {
    slug: 'washers',
    label: 'Washing machines',
    icon: 'washer',
    hint: 'Drainage, spin and error codes',
    title: 'Washing machine troubleshooting guides',
    lead: 'Tell a drain problem from a spin problem, track exactly when a leak appears and look up the code shown on your washer.',
    service: 'washer-repair',
  },
  {
    slug: 'dryers',
    label: 'Dryers',
    icon: 'dryer',
    hint: 'Heat, airflow and drum problems',
    title: 'Dryer troubleshooting guides',
    lead: 'Use the symptom to choose the right checks for a dryer that runs cold, dries slowly, makes noise or won’t start.',
    service: 'dryer-repair',
  },
  {
    slug: 'dishwashers',
    label: 'Dishwashers',
    icon: 'dishwasher',
    hint: 'Leaks, standing water and poor cleaning',
    title: 'Dishwasher troubleshooting guides',
    lead: 'Start with the leak location, cycle stage or error code. Find out what you can check safely and when to stop running the dishwasher.',
    service: 'dishwasher-repair',
  },
  {
    slug: 'freezers',
    label: 'Freezers',
    icon: 'freezer',
    hint: 'Frost and loss of cooling',
    title: 'Freezer troubleshooting guides',
    lead: 'Use the freezer temperature and frost pattern to choose your next step. These guides cover safe defrosting and what to do when food starts thawing.',
    service: 'freezer-repair',
  },
  {
    slug: 'ice-makers',
    label: 'Ice makers',
    icon: 'ice',
    hint: 'No ice or inconsistent batches',
    title: 'Ice maker troubleshooting guides',
    lead: 'Compare what happens at the ice bin and water dispenser. The general and brand-specific guides help you decide which checks fit your model.',
    service: 'ice-maker-repair',
  },
  {
    slug: 'ovens-and-stoves',
    label: 'Ovens and stoves',
    icon: 'oven',
    hint: 'When the oven won’t heat',
    title: 'Oven and stove troubleshooting guides',
    lead: 'Note which cooking mode you used and whether the burners or display responded. Start with observations you can make without opening the appliance.',
    service: 'oven-stove-repair',
  },
  {
    slug: 'microwaves',
    label: 'Microwaves',
    icon: 'microwave',
    hint: 'When the microwave runs cold',
    title: 'Microwave troubleshooting guides',
    lead: 'See what to record when a microwave powers on without heating and when to keep it switched off until a professional can assess it.',
    service: 'microwave-repair',
  },
  {
    slug: 'repair-planning',
    label: 'Repair planning',
    icon: 'book',
    hint: 'Compare costs and prepare for a visit',
    title: 'Appliance repair planning guides',
    lead: 'Compare a repair quote with the full replacement cost, find out what to ask when booking and use the checklist to prepare for a home visit.',
  },
];

export const journalTopics: JournalTopic[] = definitions.flatMap((topic) => {
  const guides = newestFirst.filter((article) =>
    topic.service
      ? article.group !== 'planning' && article.relatedServices[0] === topic.service
      : article.group === 'planning',
  );

  if (guides.length === 0) return [];
  if (guides.length === 1) {
    return [{ ...topic, path: `/blog/${guides[0].slug}/`, pages: [] }];
  }

  const path = `/blog/topics/${topic.slug}/`;
  return [{ ...topic, path, pages: paginate(guides, path) }];
});

export const journalArchiveDates = new Map(
  [...journalPages, ...journalTopics.flatMap(({ pages }) => pages)].map(({ path, lastmod }) => [
    path,
    lastmod,
  ]),
);
