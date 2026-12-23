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
from urllib.request import HTTPRedirectHandler, Request, build_opener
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


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def fetch():
    req = Request(URL, headers={'Accept-Language': 'en-US,en;q=0.8'})
    with build_opener(NoRedirect()).open(req, timeout=15) as response:
        if response.status != 200 or not response.url.startswith('https://www.google.com/maps'):
            raise ValueError('No public Maps card')
        data = response.read(LIMIT + 1)
        if len(data) > LIMIT:
            raise ValueError('Unexpected response size')
        return data.decode('utf-8')


def replace_text(path, text, private, mode):
    # Never expose partially written HTML or staging files under the web root.
    fd, tmp = tempfile.mkstemp(dir=private)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
            os.fchmod(f.fileno(), mode)
        os.replace(tmp, path)
    finally:
        Path(tmp).unlink(missing_ok=True)


def encode(record):
    return json.dumps(record, separators=(',', ':')) + '\n'


def validate(snapshot):
    if (set(snapshot) != {'rating', 'reviewCount', 'checkedOn'}
            or not re.fullmatch(r'(?:[1-4]\.\d|5\.0)', snapshot['rating'])
            or type(snapshot['reviewCount']) is not int
            or not 1 <= snapshot['reviewCount'] <= 999999
            or dt.date.fromisoformat(snapshot['checkedOn']).isoformat() != snapshot['checkedOn']):
        raise ValueError('Invalid rating snapshot')


SUMMARY = re.compile(r'Rated [1-5]\.\d from \d+ Google reviews as of [A-Za-z]+ \d{1,2}, \d{4}\.')
STARS = re.compile(
    r'(<span\b[^>]* data-google-stars\b[^>]*aria-label=")[1-5]\.\d'
    r'( out of 5 stars"[^>]*>\s*<span\b[^>]*clip-path: inset\(0 )[\d.]+%'
)


def render(html, snapshot):
    """Only replace the marked aggregate, never quotes, publication dates or arbitrary numbers."""
    rating = snapshot['rating']
    count = str(snapshot['reviewCount'])
    day = dt.date.fromisoformat(snapshot['checkedOn'])
    date = f'{day:%B} {day.day}, {day.year}'
    summary = f'Rated {rating} from {count} Google reviews as of {date}.'
    html, summaries = SUMMARY.subn(summary, html)
    html, ratings = re.subn(r'(<(?:b|strong) data-google-rating\b[^>]*>)[1-5]\.\d(?=<)',
                            lambda m: m[1] + rating, html)
    html, counts = re.subn(r'(<span data-review-count\b[^>]*>)\d+(?=<)',
                           lambda m: m[1] + count, html)
    html, titles = re.subn(r'(title="(?:Google rating|Rating) checked )[A-Za-z]+ \d{1,2}, \d{4}',
                           lambda m: m[1] + date, html)
    html, notes = re.subn(r'(Google rating and review count checked )[A-Za-z]+ \d{1,2}, \d{4}',
                          lambda m: m[1] + date, html)
    inset = 100 - round(float(rating) * 20)
    html, stars = STARS.subn(lambda m: f'{m[1]}{rating}{m[2]}{inset}%', html)
    if (not summaries or not ratings or ratings != counts or not titles
            or html.count(' data-google-stars ') != stars
            or html.count(' data-review-note') != notes
            or html.count(' data-google-rating') != ratings
            or html.count(' data-review-count') != counts):
        raise ValueError('Unexpected 5VA HTML rating template')
    return html


def publish(home, snapshot):
    validate(snapshot)
    private = home / '.fiveva-ratings'
    # Use the same lock as the release receiver. Keep HTML and the public snapshot in the same release.
    with (home / '.fiveva-deploy.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        live = home / 'htdocs' / SITE
        root = live.resolve(strict=True)
        if ((home / 'releases').is_symlink() or (home / 'htdocs').is_symlink()
                or not live.is_symlink() or root.parent != home / 'releases'
                or not re.fullmatch('[0-9a-f]{40}', root.name)):
            raise ValueError('Unexpected 5VA document root')
        if (root / 'release.json').is_symlink():
            raise ValueError('Unexpected metadata link')
        meta = json.loads((root / 'release.json').read_text())
        if meta.get('origin') != 'https://' + SITE or meta.get('commit') != root.name:
            raise ValueError('Unexpected release identity')
        path = root / 'google-rating.json'
        if path.is_symlink():
            raise ValueError('Unsafe rating path')
        current = json.loads(path.read_text()) if path.exists() else None
        if current is not None:
            validate(current)
            if current['checkedOn'] > snapshot['checkedOn']:
                return
        # Preflight every page before replacing any. The next run also repairs interrupted writes.
        pages = sorted(root.rglob('*.html'))
        if root / 'index.html' not in pages:
            raise ValueError('Missing homepage')
        changes = {}
        for page in pages:
            if page.resolve() != page or not page.is_file():
                raise ValueError('Unexpected page path')
            original = page.read_text(encoding='utf-8')
            updated = render(original, snapshot)
            if updated != original:
                changes[page] = updated
        for page, text in changes.items():
            replace_text(page, text, private, 0o644)
        if current != snapshot:
            replace_text(path, encode(snapshot), private, 0o644)


def run(home, now, source=fetch):
    work = home / '.fiveva-ratings'
    cache = work / 'state.json'
    if cache.is_symlink():
        raise ValueError('Unexpected state link')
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
        replace_text(cache, encode(state), work, 0o600)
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
