const TAG_ID = 'AW-18107060066';
const CONVERSION = `${TAG_ID}/gh8dCJiDvKgdEOKej7pD`;
export const ANALYTICS_CONTAINER_ID = 'GTM-PRJL6C36';
export const PRIMARY_ANALYTICS_ID = 'G-0XMKHF6CBH';
export const SECONDARY_ANALYTICS_ID = 'G-Y98Z0R2BVN';
const NUMBER = '+1 (267) 704-8588';
const PHONE_HREF = 'tel:+12677048588';
export const CONSENT_KEY = '5va-measurement-v2';
export const CONSENT_SCOPE = 'analytics-and-ad-calls';
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
const LEGACY_CONSENT_KEY = '5va-call-measurement-v1';
const destinations = [PRIMARY_ANALYTICS_ID, SECONDARY_ANALYTICS_ID] as const;
const deniedConsent = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};
const analyticsServiceRegions = ['US-PA', 'US-NJ'];
// This container has legacy contact tags and automatic user data collection. Keep
// contact events under the site's control and restrict it to Google measurement.
const disallowedTags = [
  'gaawe',
  'ogt_1p_data_v2',
  'ccd_add_1p_data',
  'ogt_event_create',
  'ccd_em_site_search',
  'ccd_em_form',
  'customScripts',
  'customPixels',
  'nonGoogleScripts',
  'nonGooglePixels',
  'nonGoogleIframes',
  'sandboxedScripts',
];

type Choice = 'allowed' | 'denied';
type Preference = Choice | 'limited' | 'blocked';
type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...parameters: unknown[]) => void;
} & Partial<Record<`ga-disable-${(typeof destinations)[number]}`, boolean>>;

export function initCallMeasurement({
  window: browser = window,
  document: page = document,
  now = Date.now,
}: { window?: Window; document?: Document; now?: () => number } = {}) {
  const card = page.querySelector<HTMLElement>('#call-privacy');
  if (!card || card.dataset.ready || browser.location.origin !== 'https://5varepair.com') return;
  const allow = card.querySelector<HTMLButtonElement>('[data-call-allow]');
  const decline = card.querySelector<HTMLButtonElement>('[data-call-decline]');
  const message = card.querySelector<HTMLElement>('[data-call-message]');
  const openers = [...page.querySelectorAll<HTMLButtonElement>('[data-call-measurement-open]')];
  if (!allow || !decline || !message) return;
  card.dataset.ready = 'true';

  let allowed = false;
  let loaded = false;
  let tag: HTMLScriptElement | undefined;
  let returnFocus: HTMLButtonElement | undefined;
  const initialMessage = message.textContent;
  const callLinks = [...page.querySelectorAll<HTMLAnchorElement>(`a[href="${PHONE_HREF}"]`)];
  function numberNodes(node: Node): { node: Node; original: string }[] {
    if (node.nodeType === 3)
      return node.nodeValue?.includes(NUMBER) ? [{ node, original: node.nodeValue }] : [];
    return [...node.childNodes].flatMap(numberNodes);
  }
  const originals = callLinks.map((link) => ({
    link,
    nodes: numberNodes(link),
    ariaLabel: link.getAttribute('aria-label'),
  }));

  function restoreNumber() {
    for (const { link, nodes, ariaLabel } of originals) {
      link.setAttribute('href', PHONE_HREF);
      for (const { node, original } of nodes) node.nodeValue = original;
      if (ariaLabel !== null) link.setAttribute('aria-label', ariaLabel);
    }
  }
  function replaceNumber(formatted: unknown, mobile: unknown) {
    if (!allowed || typeof mobile !== 'string' || typeof formatted !== 'string') return;
    const digits = mobile.replace(/\D/g, '');
    if (!/^1\d{10}$/.test(digits) || formatted.replace(/\D/g, '') !== digits) return;
    // Text nodes preserve icons and CTA wording; SMS and structured data are never selected.
    const display = `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    for (const { link, nodes, ariaLabel } of originals) {
      link.setAttribute('href', `tel:+${digits}`);
      for (const { node, original } of nodes) node.nodeValue = original.replaceAll(NUMBER, display);
      if (ariaLabel?.includes(NUMBER))
        link.setAttribute('aria-label', ariaLabel.replaceAll(NUMBER, display));
    }
  }
  function browserOptOut() {
    const options = browser.navigator as
      (Navigator & { globalPrivacyControl?: boolean }) | undefined;
    return (
      options?.globalPrivacyControl === true || ['1', 'yes'].includes(options?.doNotTrack ?? '')
    );
  }
  function readChoice(): Preference {
    if (browserOptOut()) return 'blocked';
    try {
      if (browser.sessionStorage?.getItem(CONSENT_KEY) === 'denied') return 'denied';
      const raw = browser.localStorage.getItem(CONSENT_KEY);
      if (raw === null) {
        const legacyRaw = browser.localStorage.getItem(LEGACY_CONSENT_KEY);
        if (legacyRaw === null) return 'limited';
        const legacy = JSON.parse(legacyRaw);
        if (
          legacy?.version !== 1 ||
          !['allowed', 'denied'].includes(legacy.choice) ||
          !Number.isFinite(legacy.savedAt) ||
          legacy.savedAt > now()
        )
          return 'blocked';
        return legacy.choice === 'denied' ? 'denied' : 'limited';
      }
      const saved = JSON.parse(raw);
      const age = now() - saved?.savedAt;
      if (
        saved?.version !== 2 ||
        saved.scope !== CONSENT_SCOPE ||
        !['allowed', 'denied'].includes(saved.choice) ||
        typeof saved.savedAt !== 'number' ||
        !Number.isFinite(age) ||
        age < 0
      )
        return 'blocked';
      if (saved.choice === 'denied') return 'denied';
      if (age >= CONSENT_MAX_AGE) return 'limited';

      // Use a separate storage key to verify a saved grant without overwriting a newer denial.
      const probe = `${CONSENT_KEY}-write-test`;
      browser.localStorage.setItem(probe, '1');
      try {
        if (browser.localStorage.getItem(probe) !== '1') return 'blocked';
      } finally {
        browser.localStorage.removeItem(probe);
      }
      return browser.localStorage.getItem(CONSENT_KEY) === raw ? 'allowed' : 'blocked';
    } catch {
      return 'blocked';
    }
  }
  function saveChoice(choice: Choice) {
    let saved = false;
    try {
      const raw = JSON.stringify({ version: 2, scope: CONSENT_SCOPE, choice, savedAt: now() });
      browser.localStorage.setItem(CONSENT_KEY, raw);
      saved = browser.localStorage.getItem(CONSENT_KEY) === raw;
    } catch {
      // Use this tab's storage as a fallback for a refusal.
    }
    try {
      if (!saved && choice === 'denied') {
        browser.sessionStorage?.setItem(CONSENT_KEY, 'denied');
      } else if (saved) {
        browser.sessionStorage?.removeItem(CONSENT_KEY);
      }
    } catch {
      // The current page can still stop measurement if storage is unavailable.
    }
    if (!saved && choice === 'denied') {
      try {
        browser.localStorage.removeItem(CONSENT_KEY);
      } catch {
        // The saved-grant probe rejects read-only storage on a new page.
      }
    }
  }
  function pageLocation() {
    return `${browser.location.origin}${browser.location.pathname}`;
  }
  function referrerOrigin() {
    try {
      const referrer = new URL(page.referrer);
      return ['http:', 'https:'].includes(referrer.protocol) ? referrer.origin : '';
    } catch {
      return '';
    }
  }
  function landingCampaign() {
    // Only the public business-profile tag is recognized. Never pass through arbitrary URL
    // values, and let Google Ads handle its own click identifiers without overriding them.
    const query = new URLSearchParams(browser.location.search);
    if (
      referrerOrigin() !== browser.location.origin &&
      !['gclid', 'gbraid', 'wbraid'].some((key) => query.has(key)) &&
      ['utm_source', 'utm_medium', 'utm_campaign'].every((key) => query.getAll(key).length === 1) &&
      query.get('utm_source') === 'google' &&
      query.get('utm_medium') === 'organic' &&
      query.get('utm_campaign') === 'business-profile'
    ) {
      return {
        campaign_source: 'google',
        campaign_medium: 'organic',
        campaign_name: 'business-profile',
      };
    }
    return {};
  }
  function enableAdCalls() {
    const target = browser as TagWindow;
    target.gtag?.('consent', 'update', {
      ...deniedConsent,
      ad_storage: 'granted',
      ad_user_data: 'granted',
      analytics_storage: 'granted',
    });
    // Keep Google click identifiers on the optional Ads destination only.
    const currentQuery = new URLSearchParams(browser.location.search);
    const adLocation = new URL(pageLocation());
    for (const name of ['gclid', 'gbraid', 'wbraid']) {
      const values = currentQuery.getAll(name);
      if (values.length === 1 && /^[\w-]{1,512}$/.test(values[0])) {
        adLocation.searchParams.set(name, values[0]);
      }
    }
    target.gtag?.('config', TAG_ID, {
      page_location: adLocation.href,
      page_referrer: referrerOrigin(),
    });
    target.gtag?.('config', CONVERSION, {
      phone_conversion_number: NUMBER,
      phone_conversion_callback: replaceNumber,
      phone_conversion_options: { timeout: 5000, cache: false },
    });
  }
  function loadTag() {
    if (loaded) return;
    loaded = true;
    const target = browser as TagWindow;
    for (const destination of destinations) target[`ga-disable-${destination}`] = false;
    const layer = (target.dataLayer = target.dataLayer || []);
    layer.push({ 'gtm.blocklist': disallowedTags });
    const gtag =
      target.gtag ||
      function (..._parameters: unknown[]) {
        layer.push(arguments);
      };
    target.gtag = gtag;
    gtag('consent', 'default', deniedConsent);
    if (!allowed) {
      // Google resolves the region. Advertising storage still requires a separate opt-in.
      gtag('consent', 'default', {
        ...deniedConsent,
        analytics_storage: 'granted',
        region: analyticsServiceRegions,
      });
    }
    gtag('set', 'allow_ad_personalization_signals', false);
    gtag('set', 'allow_google_signals', false);
    const pageContext = {
      ...landingCampaign(),
      page_location: pageLocation(),
      page_referrer: referrerOrigin(),
    };
    gtag('set', pageContext);
    if (allowed) enableAdCalls();
    gtag('config', SECONDARY_ANALYTICS_ID, {
      send_page_view: true,
      ...pageContext,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    // The container registers the primary destination at Initialization. Its
    // repeat registration on Page View would send a second page_view.
    layer.push({
      'gtm.start': now(),
      event: 'gtm.js',
      'gtm.blocklist': [...disallowedTags, 'dest_ga'],
    });
    tag = page.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtm.js?id=${ANALYTICS_CONTAINER_ID}`;
    tag.onerror = restoreNumber;
    page.head.appendChild(tag);
  }
  function closeCard() {
    card!.hidden = true;
    returnFocus?.setAttribute('aria-expanded', 'false');
    if (returnFocus) returnFocus.focus({ preventScroll: true });
    else if (card!.contains(page.activeElement)) openers[0]?.focus({ preventScroll: true });
    returnFocus = undefined;
  }
  function showCard(opener?: HTMLButtonElement) {
    returnFocus = opener;
    const browserBlocked = browserOptOut();
    if (browserBlocked || (!loaded && readChoice() !== 'limited')) {
      message!.textContent =
        'Website measurement is turned off in this browser. Calls and texts still work.';
    } else {
      message!.textContent = allowed
        ? 'Analytics cookies and optional ad-call measurement are enabled for this browser. You can turn measurement off. Calls and texts will keep working.'
        : initialMessage;
    }
    allow!.disabled = browserBlocked;
    allow!.textContent = allowed ? 'Keep enabled' : 'Enable optional measurement';
    decline!.textContent = 'Turn off measurement';
    card!.hidden = false;
    if (opener) {
      opener.setAttribute('aria-expanded', 'true');
      (browserBlocked ? decline : allow)!.focus({ preventScroll: true });
    }
  }
  function clearMeasurementCookies() {
    try {
      browser.localStorage.removeItem('_gcl_ls');
    } catch {
      // Google measurement storage may be unavailable or read-only.
    }
    const names = page.cookie.split(';').map((part) => part.split('=')[0].trim());
    for (const name of names.filter((name) =>
      /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_gac_|gwcc$)/.test(name),
    )) {
      for (const domain of ['', '; Domain=5varepair.com', '; Domain=.5varepair.com'])
        page.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax; Secure${domain}`;
    }
  }
  function stopMeasurement(reload: boolean) {
    allowed = false;
    restoreNumber();
    if (loaded) {
      const target = browser as TagWindow;
      for (const destination of destinations) target[`ga-disable-${destination}`] = true;
      target.gtag?.('consent', 'update', deniedConsent);
      try {
        clearMeasurementCookies();
      } catch {
        // Cookie access can be blocked; a denied reload must still happen.
      }
      tag?.remove();
      // A loaded third-party script cannot reliably be unloaded.
      if (reload) browser.location.reload();
    }
  }
  allow.addEventListener('click', () => {
    if (browserOptOut()) return;
    if (allowed) {
      closeCard();
      return;
    }
    allowed = true;
    saveChoice('allowed');
    closeCard();
    if (loaded) {
      const target = browser as TagWindow;
      if (target[`ga-disable-${PRIMARY_ANALYTICS_ID}`]) {
        if (readChoice() === 'allowed') browser.location.reload();
        else allowed = false;
      } else {
        enableAdCalls();
      }
    } else loadTag();
  });
  decline.addEventListener('click', () => {
    saveChoice('denied');
    closeCard();
    stopMeasurement(readChoice() !== 'limited');
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCard();
  });
  for (const opener of openers) {
    opener.hidden = false;
    opener.addEventListener('click', () => showCard(opener));
  }
  function checkPreference() {
    if (!loaded || (browser as TagWindow)[`ga-disable-${PRIMARY_ANALYTICS_ID}`]) return;
    const preference = readChoice();
    if (
      preference === 'denied' ||
      preference === 'blocked' ||
      (allowed && preference === 'limited')
    ) {
      closeCard();
      stopMeasurement(true);
    }
  }
  browser.addEventListener('storage', (event) => {
    if (event.key === CONSENT_KEY || event.key === LEGACY_CONSENT_KEY || event.key === null)
      checkPreference();
  });
  browser.addEventListener('pageshow', checkPreference);
  browser.addEventListener('5va:conversion', (event) => {
    const target = browser as TagWindow;
    if (!loaded || target[`ga-disable-${PRIMARY_ANALYTICS_ID}`] || browserOptOut()) return;
    const detail = (event as CustomEvent<unknown>).detail;
    if (!detail || typeof detail !== 'object') return;
    const { event: name, placement } = detail as Record<string, unknown>;
    if (name !== 'phone_click' && name !== 'sms_click') return;
    const safePlacement =
      typeof placement === 'string' && /^[a-z][a-z0-9-]{0,39}$/.test(placement)
        ? placement
        : 'site';
    // A contact click is intent, never a connected call, submitted SMS or Ads conversion.
    // Read the current pathname rather than trusting arbitrary custom-event details.
    const parameters = {
      page_location: pageLocation(),
      page_referrer: referrerOrigin(),
      placement: safePlacement,
      contact_method: name === 'phone_click' ? 'phone' : 'sms',
    };
    // Preserve the primary property's established conversion names.
    target.gtag?.('event', name === 'phone_click' ? 'click_phone' : 'text_us', {
      send_to: PRIMARY_ANALYTICS_ID,
      ...parameters,
    });
    target.gtag?.('event', name, { send_to: SECONDARY_ANALYTICS_ID, ...parameters });
  });
  const choice = readChoice();
  allowed = choice === 'allowed';
  if (allowed || choice === 'limited') loadTag();
}
