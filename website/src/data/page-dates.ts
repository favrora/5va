import { areas, services } from './content.ts';
import { journalArchiveDates } from './journal-archive.ts';

const editorialUpdate = '2026-11-11';

// Editorial dates for materially revised static pages. Article dates live with the article.
export const pageDates = new Map<string, string>(
  [
    '/',
    '/services/',
    '/service-areas/',
    ...services.map(({ slug }) => `/services/${slug}/`),
    ...areas.map(({ slug }) => `/service-areas/${slug}/`),
    '/privacy/',
    '/about/',
    '/contact/',
    '/reviews/',
  ].map((path) => [path, editorialUpdate]),
);

for (const path of [
  '/',
  '/about/',
  '/reviews/',
  '/service-areas/montgomery-county/',
  '/services/refrigerator-repair/',
  '/services/freezer-repair/',
  '/services/ice-maker-repair/',
  '/services/washer-repair/',
  '/services/dryer-repair/',
  '/services/dishwasher-repair/',
]) {
  pageDates.set(path, '2026-11-22');
}

for (const path of [
  '/',
  '/privacy/',
  '/reviews/',
  '/services/',
  '/service-areas/',
  '/service-areas/philadelphia/',
  '/service-areas/northeast-philadelphia/',
  '/service-areas/levittown/',
  '/service-areas/montgomery-county/',
  '/services/refrigerator-repair/',
  '/services/washer-repair/',
  '/services/dryer-repair/',
  '/services/dishwasher-repair/',
  '/services/freezer-repair/',
  '/services/ice-maker-repair/',
]) {
  pageDates.set(path, '2026-11-26');
}

for (const [path, date] of journalArchiveDates) {
  pageDates.set(path, date);
}

pageDates.set('/privacy/', '2026-12-09');
