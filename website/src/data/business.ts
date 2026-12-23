import snapshot from './google-rating.json' with { type: 'json' };
import { timeZone } from './calendar.ts';

export const business = {
  name: '5VA Appliance Repair',
  phone: '+1 (267) 704-8588',
  phoneHref: 'tel:+12677048588',
  smsHref: 'sms:+12677048588',
  hours: '7 AM–8 PM every day',
  timeZone,
  region: 'Selected Pennsylvania ZIP codes near Philadelphia',
  mapsUrl: 'https://www.google.com/maps?cid=12282828888363558368',
  // The public Google Maps profile is the source of the dated rating snapshot.
  mapsPlaceUrl:
    'https://www.google.com/maps/place/5VA+Appliance+Repair/data=!4m2!3m1!1s0x8d92ca89afeb83b5:0xaa755fcbf7d0e5e0',
  rating: snapshot.rating,
  reviewCount: snapshot.reviewCount,
  reviewedOn: new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(snapshot.checkedOn),
  ),
  // Service-area business: no public street address or home coordinates.
};

export const googleReviewSummary = `Rated ${business.rating} from ${business.reviewCount} Google reviews as of ${business.reviewedOn}.`;

// Short verbatim excerpts; the linked Google listing contains the full reviews.
// Original English text was selected in Maps; these are not new translations.
export const reviews = [
  {
    author: 'Tim Kurb',
    initials: 'TK',
    text: 'He was professional, arrived on time',
    service: 'Refrigerator & dishwasher repair',
    date: 'February 2026',
    color: 'sage',
  },
  {
    author: 'Sabina Haydarova',
    initials: 'SH',
    text: 'Alex is a very professional, polite, and meticulous technician.',
    service: 'Washing machine repair',
    date: 'March 2026',
    color: 'peach',
  },
  {
    author: 'Ashley Natalini',
    initials: 'AN',
    text: 'Very friendly and reasonably priced.',
    service: 'Dishwasher repair',
    date: 'September 2026',
    color: 'lavender',
  },
];
