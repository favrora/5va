import test from 'node:test';
import assert from 'node:assert/strict';
import { areas } from '../src/data/content.ts';
import { postalCodes, serviceAreaSchema, serviceLocations } from '../src/data/territory.ts';

const approved = `
18915 18936 19001 19002
19003 19004 19006 19012
19025 19027 19031 19034
19035 19038 19040 19041
19044 19046 19066 19072
19075 19090 19095 19096
19401 19403 19405 19406
19422 19424 19426 19428
19436 19440 19444 19446
19453 19454 19462 19477
`
  .trim()
  .split(/\s+/);

test('coverage is an exact ZIP allowlist without any county-wide exception', () => {
  assert.equal(new Set(approved).size, 40);
  assert.deepEqual(postalCodes, approved);
  for (const area of areas) assert.deepEqual(area.zips, approved, area.slug);
  assert.deepEqual(
    serviceAreaSchema.map((a) => a.address.postalCode),
    approved,
  );
  for (const [i, area] of serviceAreaSchema.entries()) {
    assert.equal(area['@type'], 'Place');
    assert.equal(area.address.addressLocality, serviceLocations[i][1]);
    assert.equal(area.address.addressCountry, 'US');
    assert.equal(area.address.addressRegion, 'PA');
  }
});
