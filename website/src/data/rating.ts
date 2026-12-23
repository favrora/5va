import fallback from './google-rating.json' with { type: 'json' };
import { businessDate } from './calendar.ts';

export type RatingSnapshot = typeof fallback;

export function validRating(value: unknown): value is RatingSnapshot {
  if (!value || typeof value !== 'object') return false;
  const { rating, reviewCount, checkedOn } = value as RatingSnapshot;
  return (
    typeof rating === 'string' &&
    /^(?:[1-4]\.\d|5\.0)$/.test(rating) &&
    Number.isSafeInteger(reviewCount) &&
    reviewCount > 0 &&
    reviewCount < 1000000 &&
    typeof checkedOn === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(checkedOn) &&
    checkedOn >= fallback.checkedOn &&
    checkedOn <= businessDate() &&
    Number.isFinite(Date.parse(checkedOn)) &&
    new Date(checkedOn).toISOString().slice(0, 10) === checkedOn
  );
}

export function displayDate(checkedOn: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(checkedOn),
  );
}

export function summary(snapshot: RatingSnapshot) {
  return `Rated ${snapshot.rating} from ${snapshot.reviewCount} Google reviews as of ${displayDate(snapshot.checkedOn)}.`;
}
