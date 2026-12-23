# 5VA rating sync

The Lightsail host runs `sync.py` under the existing fiveva user. Its only external read is the public Google Maps card for 5VA. The embed format is undocumented and may change. There is no API key, paid Places call, customer review storage, browser session or scheduled GitHub runner.

The job verifies the listing ID, place identifier, name and website. It checks the public rating range and rejects abrupt changes. A successful read schedules the next one seven days later. On failure it retains the last dated value, records the error class privately and waits one day before retrying. Check the private state after a prolonged outage and compare the card manually before changing the parser.

Only the two metrics and Philadelphia verification date are public. The site reads its own `/google-rating.json` and updates the aggregate display and metadata. Individual quotes are unchanged. Each production build seeds the static pages from the last valid production snapshot and falls back to the repository copy if necessary.

The cache lives outside releases. A local cron invocation checks for a replaced release every five minutes and restores just the runtime JSON under the site's existing deployment lock. HTML, deployment manifests, server settings and other sites remain untouched. To suspend updates remove only the marked 5VA rating line in the fiveva crontab. The static site works independently of the job.

Run offline tests with `python3 -m unittest discover -s infra/ratings`. Updating the script in the repository does not automatically install executable code on the server. Verify the pinned file checksum and test it as fiveva before replacing the private job.
