// Seed the HTML and JSON-LD from 5VA's own validated snapshot in the disposable build checkout.
// Only the Lightsail site user contacts Google. A first deployment or an outage can use the baseline.
import { writeFile } from 'node:fs/promises';
import { validRating } from '../src/data/rating.ts';

if (
  process.env.GITHUB_ACTIONS !== 'true' ||
  process.env.SITE_ENV !== 'production' ||
  process.env.GITHUB_REPOSITORY !== 'favrora/5va'
)
  throw new Error('Production build only');

try {
  const response = await fetch('https://5varepair.com/google-rating.json', {
    redirect: 'error',
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error('No production snapshot');
  const data = await response.json();
  if (!validRating(data)) throw new Error('Invalid production snapshot');
  const { rating, reviewCount, checkedOn } = data;
  await writeFile(
    new URL('../src/data/google-rating.json', import.meta.url),
    JSON.stringify({ rating, reviewCount, checkedOn }, null, 2) + '\n',
  );
  console.log('Using 5VA rating verified on', checkedOn);
} catch {
  console.warn(
    '::warning::Using the checked-in 5VA rating. The browser can still read the AWS snapshot.',
  );
}
