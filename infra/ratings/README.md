# 5VA rating sync

The Lightsail host runs `sync.py` under the existing fiveva user. Its only external read is the public Google Maps card for 5VA. The embed format is undocumented and may change. There is no API key, paid Places call, customer review storage, browser session or scheduled GitHub runner.

The job verifies the listing ID, place identifier, name and website. It checks the public rating range and rejects abrupt changes. A successful read schedules the next one seven days later. On failure it retains the last dated value, records the error class privately and waits one day before retrying. Check the private state after a prolonged outage and compare the card manually before changing the parser.

Only the two metrics and Philadelphia verification date are public. The daily job checks the private next-attempt timestamp before any network call. Successful reads stay valid for seven days. The first daily run after the deadline refreshes them. Leave the private state outside releases, including when rolling back the site.

The job holds the 5VA deployment lock while checking the live release and all HTML templates. It atomically replaces individual changed files, staging them outside the public directory. Only the marked rating fields, summary in metadata and JSON-LD, star display and verification dates change. Selected review quotes stay untouched. Every page works without JavaScript or a second request for the rating. The public JSON snapshot is written last. CI uses that file to seed future releases and stops before deploying if it cannot verify it.

Install only as fiveva, checking the pinned script checksum before replacing the private job. Run once daily from the fiveva crontab with umask 077 and Python isolated mode. Updating this repository does not install executable files on the server. To suspend updates remove only the specific fiveva rating command. No edits to web server config or other users are required.

Run offline tests with `python3 -m unittest discover -s infra/ratings`. Before changing the marked HTML, test the renderer on the entire Astro production build.
