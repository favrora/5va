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
        (root / 'index.html').write_text('untouched')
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
        self.assertEqual((self.live / 'index.html').read_text(), 'untouched')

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
