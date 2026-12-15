/**
 * Sum Spa — Privacy-Safe Analytics (<3KB, zero deps)
 * Live GA4: replace `measurementId` with your real `G-` ID and set `enabled: true`.
 */
export const GA4_CONFIG = Object.freeze({
  measurementId: 'G-SUMSPAXXXX',
  enabled: false,
  debug: false,
  allowlistedEvents: Object.freeze([
    'booking_modal_open',
    'treatment_select',
    'booking_inquiry_submit',
    'category_filter',
    'location_action',
    'language_toggle',
    'scene_mode_init',
    'gallery_photo_open',
    'map_embed_load',
  ]),
});

const MAX_LOG = 50;
const ID_RE = /^G-[A-Z0-9]{6,}$/i;
const PII_KEYS = new Set(['name', 'guestname', 'guest_name', 'email', 'phone', 'contact', 'notes', 'note', 'message', 'tel']);
const eventLog = [];
let initialized = false;

const isLive = () => GA4_CONFIG.enabled === true && GA4_CONFIG.measurementId !== 'G-SUMSPAXXXX' && ID_RE.test(GA4_CONFIG.measurementId);

function sanitize(params) {
  const out = {};
  if (!params || typeof params !== 'object') return out;
  for (const [k, v] of Object.entries(params)) {
    const lk = String(k).trim().toLowerCase();
    if (!lk || PII_KEYS.has(lk)) continue;
    if (typeof v === 'string') out[k] = v.slice(0, 100);
    else if ((typeof v === 'number' && Number.isFinite(v)) || typeof v === 'boolean') out[k] = v;
  }
  return out;
}

export function initAnalytics() {
  if (typeof window === 'undefined') return false;
  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') window.gtag = function gtag() { window.dataLayer.push(arguments); };
    if (!initialized && isLive() && typeof document !== 'undefined') {
      if (!document.querySelector('script[data-ga4-loader="true"]')) {
        const s = document.createElement('script');
        s.async = true;
        s.dataset.ga4Loader = 'true';
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_CONFIG.measurementId)}`;
        document.head.appendChild(s);
      }
      window.gtag('js', new Date());
      window.gtag('config', GA4_CONFIG.measurementId, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    }
    initialized = true;
    return true;
  } catch { return false; }
}

export function trackEvent(eventName, params = {}) {
  if (!GA4_CONFIG.allowlistedEvents.includes(eventName)) return false;
  const clean = sanitize(params);
  if (eventLog.length >= MAX_LOG) eventLog.shift();
  eventLog.push({ event: eventName, params: clean, timestamp: new Date().toISOString() });
  try {
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...clean });
      if (typeof window.gtag === 'function') window.gtag('event', eventName, clean);
    }
    if (GA4_CONFIG.debug && typeof console !== 'undefined') console.info('[SumSpa]', eventName, clean);
  } catch { /* ignore */ }
  return true;
}

export const getEventLog = () => eventLog.map((e) => ({ event: e.event, params: { ...e.params }, timestamp: e.timestamp }));
