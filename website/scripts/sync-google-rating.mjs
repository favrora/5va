// Supply the current public listing details, never a review body or a search result snippet.
import { writeFile, rename, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { business } from '../src/data/business.ts';
import { businessDate } from '../src/data/calendar.ts';
import previous from '../src/data/google-rating.json' with { type: 'json' };

export function checkedSnapshot(
  { cid, phone, domain, rating, count },
  current = previous,
  today = businessDate(),
) {
  if (
    cid !== new URL(business.mapsUrl).searchParams.get('cid') ||
    phone !== business.phoneHref.slice(4) ||
    domain !== '5varepair.com'
  ) {
    throw new Error('Unexpected Google Maps profile. Keep the published numbers.');
  }
  if (!/^(?:[1-4]\.\d|5\.0)$/.test(rating) || !/^[1-9]\d{0,6}$/.test(count)) {
    throw new Error(
      'Expected a displayed score from 1.0 to 5.0 and an exact positive review count.',
    );
  }
  const reviewCount = Number(count);
  if (
    today < current.checkedOn ||
    Math.abs(reviewCount - current.reviewCount) > Math.max(10, current.reviewCount * 0.3) ||
    Math.abs(Number(rating) - Number(current.rating)) > 0.5
  ) {
    throw new Error('Unexpected date or large change. Verify the listing before publishing.');
  }
  // The first check of a new year also refreshes the static HTML for crawlers without JavaScript.
  if (
    rating === current.rating &&
    reviewCount === current.reviewCount &&
    today.slice(0, 4) === current.checkedOn.slice(0, 4)
  )
    return null;
  return { rating, reviewCount, checkedOn: today };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cid, phone, domain, rating, count] = process.argv.slice(2);
  const snapshot = checkedSnapshot({ cid, phone, domain, rating, count });
  if (snapshot) {
    const target = new URL('../src/data/google-rating.json', import.meta.url);
    const temp = new URL(target.href + '.' + process.pid + '.tmp');
    await writeFile(temp, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
    try {
      await rename(temp, target);
    } finally {
      await rm(temp, { force: true });
    }
    console.log('Google Maps snapshot updated', snapshot);
  } else {
    console.log('Google rating and review count unchanged.');
  }
}
