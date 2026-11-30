const env = import.meta.env;

/** posthog-js is downloaded only after consent, keeping it out of the initial bundle. */
let posthogPromise = null;
function getPosthog() {
  posthogPromise ??= import('posthog-js').then((module) => module.default);
  return posthogPromise;
}
const CONSENT_KEY = 'atoms-cookie-consent';

export const CONSENT = { granted: 'granted', denied: 'denied' };

function injectScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadGtag(ids) {
  if (!ids.length) return;
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  ids.forEach((id) => window.gtag('config', id));
}

function loadTikTok(id) {
  if (!id) return;
  const ttq = (window.ttq = window.ttq || []);
  ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
  ttq.setAndDefer = (target, method) => {
    target[method] = (...args) => target.push([method, ...args]);
  };
  ttq.methods.forEach((method) => ttq.setAndDefer(ttq, method));
  injectScript(`https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${id}&lib=ttq`);
  ttq.page();
}

function loadReddit(id) {
  if (!id) return;
  if (!window.rdt) {
    const rdt = (...args) => (rdt.sendEvent ? rdt.sendEvent(...args) : rdt.callQueue.push(args));
    rdt.callQueue = [];
    window.rdt = rdt;
  }
  injectScript('https://www.redditstatic.com/ads/pixel.js');
  window.rdt('init', id);
  window.rdt('track', 'PageVisit');
}

let adsLoaded = false;

/** Ad conversion scripts load on page start, same as the original site. */
export function loadAdScripts() {
  if (adsLoaded || typeof window === 'undefined') return;
  adsLoaded = true;
  loadGtag([env.VITE_GA_ID, env.VITE_GOOGLE_ADS_ID].filter(Boolean));
  loadTikTok(env.VITE_TIKTOK_PIXEL_ID);
  loadReddit(env.VITE_REDDIT_PIXEL_ID);
}

let posthogStarted = false;

/** PostHog only initializes after explicit consent. */
export function startPosthog() {
  if (posthogStarted || !env.VITE_POSTHOG_KEY) return;
  posthogStarted = true;
  getPosthog()
    .then((posthog) => {
      posthog.init(env.VITE_POSTHOG_KEY, {
        api_host: env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
        person_profiles: 'identified_only',
      });
      posthog.opt_in_capturing();
    })
    .catch(() => {
      posthogStarted = false;
    });
}

function stopPosthog() {
  if (!posthogStarted) return;
  getPosthog().then((posthog) => {
    posthog.opt_out_capturing();
    posthog.reset();
  });
}

export function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage may be unavailable (private mode); the choice still applies this session.
  }
  if (value === CONSENT.granted) {
    startPosthog();
  } else {
    stopPosthog();
  }
}

export function trackEvent(name, properties) {
  if (!posthogStarted || readConsent() !== CONSENT.granted) return;
  getPosthog().then((posthog) => posthog.capture(name, properties));
}
