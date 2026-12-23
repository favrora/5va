import { areas, services } from './content.ts';
import { journalArchiveDates } from './journal-archive.ts';

import snapshot from './google-rating.json' with { type: 'json' };
const editorialUpdate = '2026-12-23';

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

if (snapshot.checkedOn > editorialUpdate) {
  pageDates.set('/', snapshot.checkedOn);
  pageDates.set('/reviews/', snapshot.checkedOn);
}

for (const [path, date] of journalArchiveDates) {
  pageDates.set(path, date);
}
