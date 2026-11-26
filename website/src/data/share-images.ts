import { areas, services } from './content.ts';
import { articles } from './journal.ts';
import { journalPages, journalTopics } from './journal-archive.ts';

const shareWidth = 1200;
const shareHeight = 630;

interface BrandCard {
  path: string;
  heading: string;
  context: string;
}

const info: BrandCard[] = [
  {
    path: '/',
    heading: 'Appliance repair in Philadelphia',
    context: 'In-home service in Philadelphia and covered PA and NJ ZIP codes',
  },
  {
    path: '/about/',
    heading: 'About 5VA Appliance Repair',
    context: 'Household appliance repair at your home',
  },
  {
    path: '/contact/',
    heading: 'Call or text 5VA',
    context: 'Contact us about an appliance repair visit',
  },
  {
    path: '/reviews/',
    heading: '5VA customer reviews',
    context: 'Customer feedback on in-home appliance repair',
  },
  {
    path: '/privacy/',
    heading: 'Website privacy',
    context: '5VA Appliance Repair website information',
  },
  {
    path: '/services/',
    heading: 'Appliance repair services',
    context: 'Residential kitchen and laundry appliances',
  },
  {
    path: '/service-areas/',
    heading: 'Appliance repair service areas',
    context: 'Philadelphia, Montgomery County, and listed PA and NJ ZIP codes',
  },
  {
    path: '/404.html',
    heading: 'Page not found',
    context: 'Find household repair services and troubleshooting guides',
  },
];

const brandCards = [
  ...info,
  ...services.map(({ slug, title }) => ({
    path: `/services/${slug}/`,
    heading: title,
    context: 'In-home service in the 5VA coverage area',
  })),
  ...areas.map(({ slug, title, coverage }) => ({
    path: `/service-areas/${slug}/`,
    heading: title,
    context: coverage,
  })),
  ...journalPages.map(({ path, current, total }) => ({
    path,
    heading: 'Appliance troubleshooting and repair guides',
    context:
      current > 1
        ? `Guide archive, page ${current} of ${total}`
        : 'Troubleshooting library from 5VA',
  })),
  ...journalTopics.flatMap(({ title, hint, pages }) =>
    pages.map(({ path, current, total }) => ({
      path,
      heading: title,
      context: current > 1 ? `${hint} · Page ${current} of ${total}` : hint,
    })),
  ),
];

const articleCards = articles.map(({ slug, image, imageAlt }) => ({
  path: `/blog/${slug}/`,
  image,
  alt: imageAlt,
}));

export const shareImages = new Map(
  [...brandCards, ...articleCards].map((card) => {
    const key =
      card.path === '/' ? 'home' : card.path.replace(/^\/|\/$|\.html$/g, '').replaceAll('/', '-');
    return [
      card.path,
      {
        ...card,
        key,
        src: `/images/share/${key}.jpg`,
        width: shareWidth,
        height: shareHeight,
        alt: 'image' in card ? card.alt : `5VA Appliance Repair. ${card.heading}. ${card.context}.`,
      },
    ];
  }),
);
