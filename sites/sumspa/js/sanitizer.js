/**
 * Sum Spa — Strict Client-Side Input Sanitization & Validation
 * Zero-dependency, pure ES module utilities.
 * Enforces strict allowlists, Unicode-safe Vietnamese name handling,
 * and operating-hours / calendar-window validation.
 */

const HTML_ESCAPE_MAP = Object.freeze({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
});

const CONTROL_CHARS_RE = /[\x00-\x1F\x7F]/g;
const ZERO_WIDTH_AND_BIDI_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
const SCRIPT_STYLE_BLOCK_RE = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi;
const HTML_TAG_RE = /<[^>]*>/g;
const ANGLE_BRACKETS_RE = /[<>]/g;
const DANGEROUS_SCHEME_RE = /(?:javascript|data|vbscript)\s*:/gi;
const CONSERVATIVE_EMAIL_RE =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const TIME_24H_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const OPERATING_OPEN_MINUTES = 8 * 60 + 30; // 08:30 -> 510
const OPERATING_CLOSE_MINUTES = 23 * 60; // 23:00 -> 1380
const MAX_BOOKING_DAYS_AHEAD = 90;

/**
 * Escapes HTML special characters to neutralize markup injection.
 * @param {unknown} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch] || ch);
}

/**
 * Sanitizes general text input:
 * - removes ASCII control chars, zero-width & bidi override characters
 * - strips script/style blocks, HTML tags, and stray angle brackets
 * - strips dangerous URL schemes (javascript:, data:, vbscript:)
 * - collapses excessive whitespace, trims, and enforces maxLength
 * @param {unknown} value
 * @param {number} [maxLength=200]
 * @returns {string}
 */
export function sanitizeText(value, maxLength = 200) {
  if (value === null || value === undefined) return '';
  const limit = Number.isFinite(maxLength) && maxLength > 0 ? Math.floor(maxLength) : 200;

  let cleaned = String(value)
    .replace(CONTROL_CHARS_RE, ' ')
    .replace(ZERO_WIDTH_AND_BIDI_RE, '')
    .replace(SCRIPT_STYLE_BLOCK_RE, '')
    .replace(HTML_TAG_RE, '')
    .replace(ANGLE_BRACKETS_RE, '');

  // Repeatedly strip dangerous schemes to prevent nested obfuscation
  let prev;
  do {
    prev = cleaned;
    cleaned = cleaned.replace(DANGEROUS_SCHEME_RE, '');
  } while (cleaned !== prev);

  return cleaned.replace(/\s+/g, ' ').trim().slice(0, limit);
}

/**
 * Sanitizes a guest name allowing full Unicode letters (including Vietnamese diacritics),
 * combining marks, spaces, hyphens, apostrophes, and periods. Max 80 chars.
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizeName(value) {
  const base = sanitizeText(value, 120);
  if (!base) return '';
  return base
    .replace(/[^\p{L}\p{M}\s'.\-’]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

/**
 * Sanitizes a phone / WhatsApp / Zalo number.
 * Keeps digits, '+', spaces, '-', '(', ')'. Rejects inputs containing letters
 * or digit counts outside 7..15. Returns cleaned phone string or '' if invalid.
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizePhone(value) {
  const base = sanitizeText(value, 40);
  if (!base) return '';
  // Reject strings containing alphabetic/letter characters (e.g. emails or prose)
  if (/\p{L}/u.test(base)) return '';

  // Keep only allowed phone characters
  let cleaned = base.replace(/[^\d+\s\-()]/g, '').replace(/\s+/g, ' ').trim();

  // Only allow '+' as the very first character
  if (cleaned.includes('+')) {
    const startsWithPlus = cleaned.startsWith('+');
    cleaned = (startsWithPlus ? '+' : '') + cleaned.replace(/\+/g, '');
  }

  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return '';
  }

  return cleaned.slice(0, 24);
}

/**
 * Sanitizes and validates an email address using a conservative RFC-like pattern.
 * Returns normalized lowercase email string or '' if invalid.
 * @param {unknown} value
 * @returns {string}
 */
export function sanitizeEmail(value) {
  const base = sanitizeText(value, 160).toLowerCase();
  if (!base || base.length > 120 || /\s/.test(base)) return '';
  if (base.includes('..')) return '';

  const atIndex = base.indexOf('@');
  if (atIndex <= 0 || atIndex !== base.lastIndexOf('@')) return '';

  const domain = base.slice(atIndex + 1);
  const tld = domain.slice(domain.lastIndexOf('.') + 1);
  if (tld.length < 2 || !/^[a-z]+$/.test(tld)) return '';

  return CONSERVATIVE_EMAIL_RE.test(base) ? base : '';
}

/**
 * Validates contact input accepting EITHER a valid phone/WhatsApp/Zalo number
 * OR a valid email address.
 * @param {unknown} value
 * @returns {{ valid: boolean, type: 'phone' | 'email' | null, value: string }}
 */
export function sanitizeContact(value) {
  const base = sanitizeText(value, 160);
  if (!base) {
    return { valid: false, type: null, value: '' };
  }

  if (base.includes('@')) {
    const email = sanitizeEmail(base);
    if (email) {
      return { valid: true, type: 'email', value: email };
    }
    return { valid: false, type: null, value: '' };
  }

  const phone = sanitizePhone(base);
  if (phone) {
    return { valid: true, type: 'phone', value: phone };
  }

  return { valid: false, type: null, value: '' };
}

/**
 * Validates a 24-hour HH:MM string strictly within Sum Spa daily hours (08:30–23:00).
 * @param {unknown} timeStr
 * @returns {boolean}
 */
export function isValidOperatingTime(timeStr) {
  if (typeof timeStr !== 'string') return false;
  const trimmed = timeStr.trim();
  const match = TIME_24H_RE.exec(trimmed);
  if (!match) return false;

  const hours = Number.parseInt(match[1], 10);
  const minutes = Number.parseInt(match[2], 10);
  const totalMinutes = hours * 60 + minutes;

  return totalMinutes >= OPERATING_OPEN_MINUTES && totalMinutes <= OPERATING_CLOSE_MINUTES;
}

/**
 * Formats a Date object as local YYYY-MM-DD.
 * @param {Date} date
 * @returns {string}
 */
export function formatLocalIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Strictly validates YYYY-MM-DD as a real calendar date between today (local)
 * and 90 days ahead inclusive.
 * @param {unknown} dateStr
 * @returns {boolean}
 */
export function isValidBookingDate(dateStr) {
  if (typeof dateStr !== 'string') return false;
  const trimmed = dateStr.trim();
  const match = ISO_DATE_RE.exec(trimmed);
  if (!match) return false;

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);

  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const parsed = new Date(year, month - 1, day);
  parsed.setHours(0, 0, 0, 0);

  // Confirm no calendar rollover (e.g., Feb 30 -> Mar 2)
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return false;
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + MAX_BOOKING_DAYS_AHEAD);

  return parsed.getTime() >= today.getTime() && parsed.getTime() <= maxDate.getTime();
}

/**
 * Validates and sanitizes a full booking inquiry payload.
 * @param {Record<string, unknown>} raw
 * @param {Iterable<string>} validTreatmentIds
 * @param {number[]} [validDurations] Optional allowlist of durations for the selected treatment
 * @returns {{ valid: boolean, errors: Record<string, string>, sanitized: Record<string, unknown> }}
 */
export function validateBookingPayload(raw, validTreatmentIds, validDurations) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const errors = {};

  // 1. Honeypot anti-spam trap (must remain empty)
  const honeypot = typeof input.website === 'string' ? input.website.trim() : '';
  if (honeypot.length > 0) {
    errors.website = 'invalid_submission';
  }

  // 2. Treatment allowlist check
  const allowedIds =
    validTreatmentIds instanceof Set
      ? validTreatmentIds
      : new Set(Array.isArray(validTreatmentIds) ? validTreatmentIds : []);
  const treatmentId = sanitizeText(input.treatment ?? input.treatmentId ?? '', 80);
  if (!treatmentId || !allowedIds.has(treatmentId)) {
    errors.treatment = 'invalid_treatment';
  }

  // 3. Duration check (numeric & valid)
  const rawDuration = input.duration ?? input.durationMinutes;
  const duration = Number(rawDuration);
  const durationIsInt = Number.isInteger(duration) && duration >= 15 && duration <= 240;
  const durationAllowed =
    !Array.isArray(validDurations) || validDurations.length === 0
      ? true
      : validDurations.includes(duration);
  if (!durationIsInt || !durationAllowed) {
    errors.duration = 'invalid_duration';
  }

  // 4. Preferred date check (today .. +90 days)
  const dateStr = typeof input.date === 'string' ? input.date.trim() : '';
  if (!isValidBookingDate(dateStr)) {
    errors.date = 'invalid_date';
  }

  // 5. Preferred time check (08:30 .. 23:00)
  const timeStr = typeof input.time === 'string' ? input.time.trim() : '';
  if (!isValidOperatingTime(timeStr)) {
    errors.time = 'invalid_time';
  }

  // 6. Guests integer 1..6
  const guests = Number(input.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
    errors.guests = 'invalid_guests';
  }

  // 7. Guest name (2..80 sanitized Unicode letters/chars)
  const guestName = sanitizeName(input.guestName ?? input.name ?? '');
  if (guestName.length < 2 || guestName.length > 80) {
    errors.guestName = 'invalid_name';
  }

  // 8. Contact (valid phone/WhatsApp/Zalo OR valid email)
  const contactResult = sanitizeContact(input.contact ?? '');
  if (!contactResult.valid) {
    errors.contact = 'invalid_contact';
  }

  // 9. Optional notes sanitized up to 300 chars
  const rawNotes = typeof input.notes === 'string' ? input.notes : '';
  const notes = sanitizeText(rawNotes, 300);
  if (sanitizeText(rawNotes, 400).length > 300) {
    errors.notes = 'notes_too_long';
  }

  const sanitized = {
    treatmentId,
    duration: durationIsInt ? duration : null,
    date: dateStr,
    time: timeStr,
    guests: Number.isInteger(guests) ? guests : 1,
    guestName,
    contact: contactResult.value,
    contactType: contactResult.type,
    notes,
  };

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
