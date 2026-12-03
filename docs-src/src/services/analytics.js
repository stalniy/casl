const STORAGE_KEY = 'casl:analytics-preference';
const LEGACY_KEY = 'casl:analytics-consent';
const listeners = new Set();

let initialized = false;
let preference = null;
let tracker;
let trackerReady = false;
let currentPage;
let lastTrackedUrl;

function readPreference() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'enabled' || saved === 'disabled') return saved;
  } catch {
    // Storage can be blocked or contain invalid data.
  }
  return null;
}

export function browserBlocksAnalytics() {
  if (typeof window === 'undefined') return false;

  const { navigator } = window;
  return navigator.globalPrivacyControl === true
    || [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack]
      .some(value => value === '1' || value === 'yes' || value === 1);
}

export function analyticsEnabled() {
  return typeof window !== 'undefined' && initialized
    && preference !== 'disabled' && !browserBlocksAnalytics();
}

function currentUrl() {
  const { pathname, search, hash } = window.location;
  return `${pathname}${search}${hash}`;
}

function pageForTracking() {
  return analyticsEnabled() && currentPage?.url === currentUrl()
    ? currentPage : null;
}

function trackPageview() {
  const page = pageForTracking();
  if (!trackerReady || !page || lastTrackedUrl === page.url) return;

  lastTrackedUrl = page.url;
  window.umami.track();
}

function loadTracker() {
  const websiteId = import.meta.env?.UMAMI_ID;
  if (tracker || !websiteId) return;

  // Keep the final send gate active even if the script finishes loading after an opt-out.
  window.caslAnalyticsBeforeSend = (type, payload) => {
    const page = pageForTracking();
    if (type !== 'event' || !page) return false;

    return { ...payload, ...page };
  };

  tracker = document.createElement('script');
  tracker.src = 'https://cloud.umami.is/script.js';
  Object.assign(tracker.dataset, {
    websiteId,
    autoTrack: 'false',
    fetchCredentials: 'omit',
    saltRotation: 'daily',
    beforeSend: 'caslAnalyticsBeforeSend',
  });
  tracker.addEventListener('load', () => {
    trackerReady = typeof window.umami?.track === 'function';
    trackPageview();
  }, { once: true });
  tracker.addEventListener('error', () => {
    tracker.remove();
    tracker = null;
  }, { once: true });
  document.head.appendChild(tracker);
}

function applyPreference(choice) {
  preference = choice;
  if (analyticsEnabled()) {
    loadTracker();
    trackPageview();
  } else {
    lastTrackedUrl = undefined;
  }
  listeners.forEach(listener => listener());
}

export function initializeAnalytics(app) {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;
  app.addEventListener('route-ready', () => {
    currentPage = app.hasAttribute('data-content-not-found') ? null : {
      url: currentUrl(),
      title: document.title,
    };
    if (!currentPage) lastTrackedUrl = undefined;
    trackPageview();
  });
  window.addEventListener('storage', ({ key }) => {
    if (key === STORAGE_KEY || key === null) {
      applyPreference(readPreference());
    }
  });
  // A page restored from the back/forward cache may have missed storage events.
  window.addEventListener('pageshow', ({ persisted }) => {
    if (persisted) applyPreference(readPreference() ?? preference);
  });
  applyPreference(readPreference());
}

export function setAnalyticsEnabled(enabled) {
  if (typeof window === 'undefined' || browserBlocksAnalytics()) return;

  const choice = enabled ? 'enabled' : 'disabled';
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Keep the in-memory preference when storage is unavailable.
  }
  applyPreference(choice);
}

export function observeAnalyticsPreference(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function trackEvent(name, data) {
  if (trackerReady && pageForTracking()) window.umami.track(name, data);
}
