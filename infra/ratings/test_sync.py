import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock

import sync


def sample(rating='5', count='61'):
    return (f'["0x8d92ca89afeb83b5:0xaa755fcbf7d0e5e0","5VA Appliance Repair",[],'
            f'"{sync.CID}"],"5VA Appliance Repair",null,{rating},"{count} reviews",'
            '"5varepair.com"')


PAGE = """<title>5VA</title>
<script type="application/ld+json">{"description":"Rated 5.0 from 61 Google reviews as of December 23, 2026."}</script>
<a title="Google rating checked December 23, 2026; open Google for the latest">
<span class="stars" data-google-stars role="img" aria-label="5.0 out of 5 stars"><span aria-hidden="true" style="clip-path: inset(0 0% 0 0)">★★★★★</span></span>
<b data-google-rating>5.0</b> · <span data-review-count>61</span> reviews</a>
<blockquote>61</blockquote><span aria-label="5 out of 5 stars">★★★★★</span>
<p data-review-note>Google rating and review count checked December 23, 2026.</p>"""


class RatingTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.home = Path(tmp.name).resolve()
        (self.home / '.fiveva-ratings').mkdir()
        self.live = self.home / 'htdocs' / sync.SITE
        self.live.parent.mkdir()
        self.deploy('a' * 40)
        self.now = 1798056000

    def deploy(self, commit):
        root = self.home / 'releases' / commit
        root.mkdir(parents=True)
        (root / 'release.json').write_text(json.dumps(dict(commit=commit, origin='https://' + sync.SITE)))
        (root / 'index.html').write_text(PAGE)
        self.live.unlink(missing_ok=True)
        self.live.symlink_to(root)
        self.path = self.live / 'google-rating.json'

    def test_weekly_fetch_and_deploy_restore(self):
        source = Mock(side_effect=[sample(), sample('4.9', '62')])
        first = sync.run(self.home, self.now, source)
        self.assertEqual(first['snapshot']['reviewCount'], 61)
        self.assertEqual(first['snapshot']['rating'], '5.0')
        self.deploy('b' * 40)
        sync.run(self.home, self.now + sync.WEEK - 1, source)
        self.assertEqual(source.call_count, 1)
        self.assertEqual(json.loads(self.path.read_text()), first['snapshot'])
        sync.run(self.home, self.now + sync.WEEK, source)
        new = json.loads(self.path.read_text())
        self.assertEqual((new['rating'], new['reviewCount']), ('4.9', 62))
        page = (self.live / 'index.html').read_text()
        for value in ('Rated 4.9 from 62 Google reviews as of December 30, 2026.',
                      'data-google-rating>4.9<', 'data-review-count>62<',
                      'inset(0 2% 0 0)', '4.9 out of 5 stars', '<blockquote>61</blockquote>',
                      '5 out of 5 stars', 'count checked December 30, 2026'):
            self.assertIn(value, page)
        self.assertNotIn('December 23', page)
        self.assertEqual(sync.render(page, new), page)

    def test_unavailable_does_not_erase_previous(self):
        source = Mock(side_effect=[sample(),TimeoutError()])
        sync.run(self.home, self.now, source)
        original = self.path.read_bytes()
        sync.run(self.home, self.now + sync.WEEK, source)
        sync.run(self.home, self.now + sync.WEEK + 900, source)
        self.assertEqual(source.call_count, 2)
        self.assertEqual(self.path.read_bytes(), original)

    def test_reject_other_listings_ambiguous_data_and_outliers(self):
        for bad in ('', sample()*2, sample().replace(sync.CID, '2'), sample().replace(sync.SITE,'x'),
                    sample('6'), sample('1'), sample('5','0'), sample('5','4001')):
            with self.assertRaises(ValueError):
                sync.read_card(bad, dict(checkedOn='2026-12-01', rating='5.0',reviewCount=61), '2026-12-23')

    def test_never_write_outside_the_live_5va_release(self):
        self.path.symlink_to(self.home/'forbidden')
        with self.assertRaises(ValueError):
            sync.run(self.home, self.now, sample)
        self.live.unlink()
        self.live.symlink_to(self.home)
        with self.assertRaises(ValueError):
            sync.run(self.home, self.now+5, sample)
        self.assertFalse((self.home/'forbidden').exists())

    def test_invalid_template_skips_all_pages_and_retries_from_cache(self):
        other = self.live / 'other.html'
        other.write_text('unexpected template')
        source = Mock(return_value=sample('4.9', '66'))
        with self.assertRaises(ValueError):
            sync.run(self.home, self.now, source)
        self.assertEqual((self.live / 'index.html').read_text(), PAGE)
        other.write_text(PAGE)
        sync.run(self.home, self.now + 86400, source)
        self.assertIn('data-review-count>66<', other.read_text())
        self.assertEqual(source.call_count, 1)

    def test_no_private_data_or_untrusted_values_published(self):
        snapshot = dict(rating='5.0', reviewCount=61, checkedOn='2026-12-23')
        for bad in (dict(rating='<script>'), dict(reviewCount=True), dict(extra='private'),
                    dict(checkedOn='2026-02-31')):
            with self.assertRaises(ValueError):
                sync.publish(self.home, {**snapshot, **bad})
        self.assertFalse(self.path.exists())
        outside = self.home / 'other'
        outside.write_text(PAGE)
        (self.live / 'bad.html').symlink_to(outside)
        with self.assertRaises(ValueError):
            sync.publish(self.home, dict(snapshot, reviewCount=64))
        self.assertEqual(outside.read_text(), PAGE)

    def test_outage_after_update_preserves_last_success_across_release(self):
        source = Mock(side_effect=[sample('4.9', '63'), TimeoutError(), sample('4.9', '64')])
        initial = sync.run(self.home, self.now, source)
        self.deploy('c' * 40)
        failed = sync.run(self.home, self.now + sync.WEEK, source)
        self.assertEqual(initial['snapshot'], failed['snapshot'])
        self.assertIn('data-review-count>63<', (self.live / 'index.html').read_text())
        self.assertEqual(json.loads(self.path.read_text()), initial['snapshot'])
        self.assertEqual(failed['next'], self.now + sync.WEEK + 86400)
        sync.run(self.home, failed['next'], source)
        self.assertIn('data-review-count>64<', (self.live / 'index.html').read_text())
