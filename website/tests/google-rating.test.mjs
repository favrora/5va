import test from 'node:test';
import assert from 'node:assert/strict';
import { checkedSnapshot } from '../scripts/sync-google-rating.mjs';
import { copyrightYear } from '../src/data/calendar.ts';
import { business } from '../src/data/business.ts';

const listing = {
  cid: '12282828888363558368',
  phone: '+12677048588',
  domain: '5varepair.com',
  rating: '4.9',
  count: '62',
};
const current = { rating: '5.0', reviewCount: 61, checkedOn: '2026-12-23' };
const next = (changes = {}) => checkedSnapshot({ ...listing, ...changes }, current, '2026-12-30');
test('only verified aggregate changes refresh the dated Google rating', () => {
  assert.deepEqual(next(), { rating: '4.9', reviewCount: 62, checkedOn: '2026-12-30' });
  assert.equal(next({ rating: '5.0', count: '61' }), null);
  assert.equal(next({ count: '60' }).reviewCount, 60);
  for (const invalid of [
    { cid: 'wrong' },
    { phone: '' },
    { domain: 'other.org' },
    { count: '0' },
    { count: '99K' },
    { count: '800' },
    { rating: '5.1' },
    { rating: '2.0' },
    { rating: 'NaN' },
  ])
    assert.throws(() => next(invalid));
  assert.match(business.rating, /^(?:[1-4]\.\d|5\.0)$/);
  assert.ok(Number.isSafeInteger(business.reviewCount) && business.reviewCount > 0);
});
test('Philadelphia calendar changes year at local midnight even on an older build', () => {
  assert.equal(copyrightYear(new Date('2027-01-01T04:59:59Z')), 2026);
  assert.equal(copyrightYear(new Date('2027-01-01T05:00:00Z')), 2027);
  assert.equal(
    checkedSnapshot({ ...listing, rating: '5.0', count: '61' }, current, '2027-01-01').checkedOn,
    '2027-01-01',
  );
});
