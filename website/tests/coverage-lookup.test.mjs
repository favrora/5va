import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLocation } from '../src/data/coverage-lookup.ts';
import { serviceLocations } from '../src/data/territory.ts';

test('only approved service ZIPs and matching ZIP+4 give a positive answer', () => {
  for (const [zip, town] of serviceLocations) {
    for (const text of [zip, ' ' + zip + ' ', zip + '-1234']) {
      assert.equal(checkLocation(text).covered, true);
      assert.ok(checkLocation(text).message.includes(town));
    }
    assert.equal(checkLocation(town).covered, false);
  }
  for (const outside of [
    '',
    '19115',
    '19116',
    '08001',
    '194',
    '19406x',
    '19406 1234',
    '19001-1',
    '19001 or 19406',
    'NJ',
    '19333',
    '<img>',
  ]) {
    assert.equal(checkLocation(outside).covered, false);
  }
  for (const text of ['Abington PA', 'Abington, PA', 'Abington, Pennsylvania']) {
    assert.match(checkLocation(text).message, /19001/);
    assert.equal(checkLocation(text).covered, false);
  }
  assert.match(checkLocation('Blue Bell').message, /19422.*19424/);
  assert.match(checkLocation('norristown').message, /19401.*19403/);
});
