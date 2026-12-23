#!/usr/bin/python3 -I
"""Refresh the 5VA public rating. No Google keys, customer data or remote code."""
import datetime as dt
import fcntl
import json
import os
from pathlib import Path
import pwd
import re
import tempfile
import time
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

HOME = Path('/home/fiveva')
SITE = '5varepair.com'
CID = '12282828888363558368'
URL = ('https://www.google.com/maps?q=5VA+Appliance+Repair&cid=' + CID +
       '&hl=en&gl=US&output=embed')
WEEK = 7 * 86400
LIMIT = 256 * 1024
# Only the business's own public summary. Fail closed if Maps changes the card.
CARD = re.compile(r'"5VA Appliance Repair"\s*,\s*null\s*,\s*([1-5](?:\.\d)?)'
                  r'\s*,\s*"([1-9]\d{0,2}(?:,\d{3})*|[1-9]\d{0,5}) reviews"')


def read_card(html, prior, day):
    matches = CARD.findall(html)
    if (len(matches) != 1 or f'"{CID}"' not in html or f'"{SITE}"' not in html
            or '"0x8d92ca89afeb83b5:0xaa755fcbf7d0e5e0"' not in html):
        raise ValueError('Missing or ambiguous 5VA card')
    rating = float(matches[0][0])
    count = int(matches[0][1].replace(',', ''))
    if (not 1 <= rating <= 5 or not 1 <= count <= 999999
            or abs(count - prior['reviewCount']) > max(10, prior['reviewCount'] * 0.3)
            or abs(rating - float(prior['rating'])) > 0.5 or day < prior['checkedOn']):
        raise ValueError('Unexpected change; verify listing')
    return {'rating': f'{rating:.1f}', 'reviewCount': count, 'checkedOn': day}


def fetch():
    req = Request(URL, headers={'Accept-Language': 'en-US,en;q=0.8'})
    with urlopen(req, timeout=15) as response:
        if response.status != 200 or not response.url.startswith('https://www.google.com/maps'):
            raise ValueError('No public Maps card')
        data = response.read(LIMIT + 1)
        if len(data) > LIMIT:
            raise ValueError('Unexpected response size')
        return data.decode('utf-8')


def write(path, record, mode=0o600):
    fd, tmp = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as f:
            json.dump(record, f, separators=(',', ':'))
            f.write('\n')
            f.flush()
            os.fsync(f.fileno())
            os.fchmod(f.fileno(), mode)
        os.replace(tmp, path)
    finally:
        Path(tmp).unlink(missing_ok=True)


def publish(home, snapshot):
    # Use the same lock as the release receiver. Touch only the runtime JSON.
    with (home / '.fiveva-deploy.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        live = home / 'htdocs' / SITE
        root = live.resolve(strict=True)
        if (not live.is_symlink() or root.parent != home / 'releases'
                or not re.fullmatch('[0-9a-f]{40}', root.name)):
            raise ValueError('Unexpected 5VA document root')
        meta = json.loads((root / 'release.json').read_text())
        if meta.get('origin') != 'https://' + SITE or meta.get('commit') != root.name:
            raise ValueError('Unexpected release identity')
        path = root / 'google-rating.json'
        if path.is_symlink():
            raise ValueError('Unsafe rating path')
        if path.exists():
            current = json.loads(path.read_text())
            if current == snapshot or current['checkedOn'] > snapshot['checkedOn']:
                return
        write(path, snapshot, 0o644)


def run(home, now, source=fetch):
    work = home / '.fiveva-ratings'
    cache = work / 'state.json'
    state = json.loads(cache.read_text()) if cache.exists() else {}
    # Only publish after a successful identity check. Do not publish the baseline.
    if now >= state.get('next', 0):
        previous = state.get('snapshot', {'rating': '5.0', 'reviewCount': 61, 'checkedOn': '2026-12-23'})
        day = dt.datetime.fromtimestamp(now, ZoneInfo('America/New_York')).date().isoformat()
        try:
            snapshot = read_card(source(), previous, day)
        except Exception as error:
            # Back off for a day on network errors or a changed card. Never log a response.
            state.update(next=now + 86400, error=type(error).__name__)
        else:
            state = {'snapshot': snapshot, 'next': now + WEEK}
        write(cache, state)
    if 'snapshot' in state:
        publish(home, state['snapshot'])
    return state


def main():
    if pwd.getpwuid(os.geteuid()).pw_name != 'fiveva' or HOME.resolve() != HOME:
        raise SystemExit('Only the fiveva site user may run this program')
    work = HOME / '.fiveva-ratings'
    if work.resolve() != work:
        raise SystemExit('Unsafe working path')
    with (work / 'run.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        result = run(HOME, int(time.time()))
        print(json.dumps(result))
        if 'error' in result:
            raise SystemExit(1)


if __name__ == '__main__':
    main()
