/**
 * Sum Spa — Accessible Slide-Over Booking Inquiry Drawer
 * Zero-dependency ES module. Strictly uses textContent & DOM creation helpers.
 * Never transmits PII to analytics.
 */

import {
  BUSINESS_INFO,
  TREATMENTS,
  TIME_SLOTS,
  formatVnd,
  formatTimeSlotLabel,
  getTreatmentById,
  t,
} from './data.js';
import {
  formatLocalIsoDate,
  validateBookingPayload,
} from './sanitizer.js';

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Computes default date & time within Sum Spa operating hours (08:30–23:00).
 * If local time is past 22:00, defaults to tomorrow at 10:00.
 * Otherwise selects today and the next 30-min slot >= now + 30 mins (clamped to 08:30..22:30).
 */
function computeDefaultSchedule() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 90);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let defaultDate = today;
  let defaultTime = '10:00';

  if (currentMinutes >= 22 * 60) {
    defaultDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    defaultTime = '10:00';
  } else {
    const targetMinutes = Math.max(8 * 60 + 30, currentMinutes + 30);
    const nextSlot = TIME_SLOTS.find((slot) => {
      const [h, m] = slot.split(':').map(Number);
      return h * 60 + m >= targetMinutes;
    });
    defaultTime = nextSlot || TIME_SLOTS[0];
  }

  return {
    minDate: formatLocalIsoDate(today),
    maxDate: formatLocalIsoDate(maxDate),
    defaultDate: formatLocalIsoDate(defaultDate),
    defaultTime,
  };
}

/**
 * Creates an element with optional className and textContent.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [text]
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

/**
 * Initializes the Sum Spa booking drawer.
 * @param {{ onTrack?: (eventName: string, params?: Record<string, unknown>) => void }} [options]
 */
export function initBookingDrawer({ onTrack } = {}) {
  const track = typeof onTrack === 'function' ? onTrack : () => {};

  const backdrop = document.getElementById('booking-backdrop');
  const drawer = document.getElementById('booking-drawer');
  const closeBtn = document.getElementById('booking-close');
  const form = document.getElementById('booking-form');

  const treatmentSelect = document.getElementById('booking-treatment');
  const durationSelect = document.getElementById('booking-duration');
  const dateInput = document.getElementById('booking-date');
  const timeSelect = document.getElementById('booking-time');
  const guestsSelect = document.getElementById('booking-guests');
  const nameInput = document.getElementById('booking-name');
  const contactInput = document.getElementById('booking-contact');
  const notesInput = document.getElementById('booking-notes');
  const honeypotInput = document.getElementById('booking-honeypot');

  const formErrorsBox = document.getElementById('booking-form-errors');
  const confirmationPanel = document.getElementById('booking-confirmation');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const copyBtn = document.getElementById('copy-inquiry-btn');
  const whatsappLink = document.getElementById('whatsapp-inquiry-link');
  const newInquiryBtn = document.getElementById('new-inquiry-btn');

  const errorEls = {
    treatment: document.getElementById('err-treatment'),
    duration: document.getElementById('err-duration'),
    date: document.getElementById('err-date'),
    time: document.getElementById('err-time'),
    guests: document.getElementById('err-guests'),
    guestName: document.getElementById('err-name'),
    contact: document.getElementById('err-contact'),
    notes: document.getElementById('err-notes'),
  };

  const fieldEls = {
    treatment: treatmentSelect,
    duration: durationSelect,
    date: dateInput,
    time: timeSelect,
    guests: guestsSelect,
    guestName: nameInput,
    contact: contactInput,
    notes: notesInput,
  };

  let currentLang = 'en';
  let isOpen = false;
  let lastActiveElement = null;
  let lastSummaryPlainText = '';
  let lastConfirmedData = null;
  let copyResetTimer = null;

  const validTreatmentIds = new Set(TREATMENTS.map((item) => item.id));

  function clearErrors() {
    if (formErrorsBox) {
      formErrorsBox.textContent = '';
      formErrorsBox.hidden = true;
    }
    for (const key of Object.keys(errorEls)) {
      if (errorEls[key]) {
        errorEls[key].textContent = '';
      }
      if (fieldEls[key]) {
        fieldEls[key].removeAttribute('aria-invalid');
      }
    }
  }

  function populateTimeSlots(lang, preferredSlot) {
    if (!timeSelect || timeSelect.tagName !== 'SELECT') return;
    const prevValue = preferredSlot || timeSelect.value;
    timeSelect.textContent = '';

    for (const slot of TIME_SLOTS) {
      const option = document.createElement('option');
      option.value = slot;
      option.textContent = formatTimeSlotLabel(slot, lang);
      timeSelect.appendChild(option);
    }

    if (prevValue && TIME_SLOTS.includes(prevValue)) {
      timeSelect.value = prevValue;
    }
  }

  function populateDurations(treatmentId, preferredMinutes) {
    if (!durationSelect) return;
    const treatment = getTreatmentById(treatmentId) || TREATMENTS[0];
    if (!treatment) return;

    const currentVal = preferredMinutes ? Number(preferredMinutes) : Number(durationSelect.value);
    durationSelect.textContent = '';

    const minsLabel = t(currentLang, 'card.mins');
    for (const opt of treatment.durations) {
      const option = document.createElement('option');
      option.value = String(opt.minutes);
      option.textContent = `${opt.minutes} ${minsLabel} — ${formatVnd(opt.priceVnd)}`;
      durationSelect.appendChild(option);
    }

    const match = treatment.durations.find((d) => d.minutes === currentVal);
    durationSelect.value = String(match ? match.minutes : treatment.durations[0].minutes);
  }

  function populateGuests(lang) {
    if (!guestsSelect || guestsSelect.tagName !== 'SELECT') return;
    const prevValue = guestsSelect.value || '1';
    guestsSelect.textContent = '';

    for (let count = 1; count <= 6; count += 1) {
      const option = document.createElement('option');
      option.value = String(count);
      option.textContent =
        count === 1
          ? t(lang, 'card.guestSingular')
          : `${count} ${t(lang, 'card.guestPlural')}`;
      guestsSelect.appendChild(option);
    }

    guestsSelect.value = Number(prevValue) >= 1 && Number(prevValue) <= 6 ? prevValue : '1';
  }

  function populateTreatments(lang = currentLang) {
    currentLang = lang === 'vn' ? 'vn' : 'en';
    if (!treatmentSelect) return;

    const prevId = treatmentSelect.value;
    const prevDuration = durationSelect ? durationSelect.value : '';
    treatmentSelect.textContent = '';

    for (const item of TREATMENTS) {
      const option = document.createElement('option');
      option.value = item.id;
      const basePrice = formatVnd(item.durations[0].priceVnd);
      const itemName = item.name[currentLang] || item.name.en;
      option.textContent = `${itemName} (${basePrice})`;
      treatmentSelect.appendChild(option);
    }

    const selectedId = validTreatmentIds.has(prevId) ? prevId : TREATMENTS[0].id;
    treatmentSelect.value = selectedId;
    populateDurations(selectedId, prevDuration);
    populateTimeSlots(currentLang);
    populateGuests(currentLang);
    applyPlaceholders(currentLang);
  }

  function applyPlaceholders(lang) {
    if (nameInput) nameInput.placeholder = t(lang, 'booking.namePlaceholder');
    if (contactInput) contactInput.placeholder = t(lang, 'booking.contactPlaceholder');
    if (notesInput) notesInput.placeholder = t(lang, 'booking.notesPlaceholder');
  }

  function applyDateBoundsAndDefaults(forceDefaults = false) {
    const schedule = computeDefaultSchedule();
    if (dateInput) {
      dateInput.min = schedule.minDate;
      dateInput.max = schedule.maxDate;
      if (forceDefaults || !dateInput.value) {
        dateInput.value = schedule.defaultDate;
      }
    }
    if (timeSelect) {
      populateTimeSlots(currentLang, forceDefaults || !timeSelect.value ? schedule.defaultTime : timeSelect.value);
      if (forceDefaults || !timeSelect.value) {
        timeSelect.value = schedule.defaultTime;
      }
    }
  }

  function lockBodyScroll() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.documentElement.classList.add('drawer-open');
    document.body.classList.add('drawer-open');
  }

  function unlockBodyScroll() {
    document.documentElement.classList.remove('drawer-open');
    document.body.classList.remove('drawer-open');
    document.body.style.paddingRight = '';
  }

  function getFocusableElements() {
    if (!drawer) return [];
    return Array.from(drawer.querySelectorAll(FOCUSABLE_SELECTOR)).filter((node) => {
      if (node.closest('[hidden]')) return false;
      const style = window.getComputedStyle(node);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function handleKeydown(event) {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getFocusableElements();
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function showFormView() {
    if (form) form.hidden = false;
    if (confirmationPanel) confirmationPanel.hidden = true;
    clearErrors();
  }

  function renderConfirmation(sanitized) {
    if (!confirmationSummary) return;

    const treatment = getTreatmentById(sanitized.treatmentId);
    const treatmentName = treatment
      ? treatment.name[currentLang] || treatment.name.en
      : sanitized.treatmentId;
    const durationObj = treatment
      ? treatment.durations.find((d) => d.minutes === sanitized.duration) || treatment.durations[0]
      : null;
    const priceLabel = durationObj ? formatVnd(durationObj.priceVnd) : '';
    const minsLabel = t(currentLang, 'card.mins');
    const durationText = priceLabel
      ? `${sanitized.duration} ${minsLabel} (${priceLabel})`
      : `${sanitized.duration} ${minsLabel}`;
    const guestsText =
      sanitized.guests === 1
        ? t(currentLang, 'card.guestSingular')
        : `${sanitized.guests} ${t(currentLang, 'card.guestPlural')}`;

    const rows = [
      { label: t(currentLang, 'booking.treatmentLabel'), value: treatmentName },
      { label: t(currentLang, 'booking.durationLabel'), value: durationText },
      { label: t(currentLang, 'booking.dateLabel'), value: sanitized.date },
      {
        label: t(currentLang, 'booking.timeLabel'),
        value: formatTimeSlotLabel(sanitized.time, currentLang),
      },
      { label: t(currentLang, 'booking.guestsLabel'), value: guestsText },
      { label: t(currentLang, 'booking.nameLabel'), value: sanitized.guestName },
      { label: t(currentLang, 'booking.contactLabel'), value: sanitized.contact },
    ];
    if (sanitized.notes) {
      rows.push({ label: t(currentLang, 'booking.notesLabel'), value: sanitized.notes });
    }

    // Pure DOM construction — zero innerHTML
    confirmationSummary.textContent = '';
    const containerNode =
      confirmationSummary.tagName === 'DL'
        ? confirmationSummary
        : el('dl', 'summary-list');

    for (const row of rows) {
      const item = el('div', 'summary-row');
      item.appendChild(el('dt', 'summary-term', row.label));
      item.appendChild(el('dd', 'summary-value', row.value));
      containerNode.appendChild(item);
    }

    if (containerNode !== confirmationSummary) {
      confirmationSummary.appendChild(containerNode);
    }

    const lines = [
      `${BUSINESS_INFO.name} — Reservation Request`,
      `Location: ${BUSINESS_INFO.address} (Plus Code: ${BUSINESS_INFO.plusCode})`,
      `Hotline: ${BUSINESS_INFO.phoneDisplay}`,
      `Treatment: ${treatment ? treatment.name.en : sanitized.treatmentId}`,
      `Duration: ${sanitized.duration} mins${priceLabel ? ` (${priceLabel})` : ''}`,
      `Date & Time: ${sanitized.date} at ${sanitized.time}`,
      `Guests: ${sanitized.guests}`,
      `Guest Name: ${sanitized.guestName}`,
      `Contact: ${sanitized.contact}`,
    ];
    if (sanitized.notes) {
      lines.push(`Notes: ${sanitized.notes}`);
    }
    lastSummaryPlainText = lines.join('\n');

    if (whatsappLink) {
      const waNumber = BUSINESS_INFO.whatsappNumber || '84934893156';
      whatsappLink.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(lastSummaryPlainText)}`;
      whatsappLink.setAttribute('target', '_blank');
      whatsappLink.setAttribute('rel', 'noopener noreferrer');
    }

    if (copyBtn) {
      copyBtn.textContent = t(currentLang, 'booking.copySummary');
    }
  }

  function open(prefill = {}) {
    if (!drawer || !backdrop) return;

    lastActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    showFormView();
    applyDateBoundsAndDefaults(false);

    if (prefill && typeof prefill === 'object') {
      if (prefill.treatmentId && validTreatmentIds.has(prefill.treatmentId) && treatmentSelect) {
        treatmentSelect.value = prefill.treatmentId;
        populateDurations(prefill.treatmentId, prefill.duration);
      } else if (treatmentSelect) {
        populateDurations(treatmentSelect.value, prefill.duration);
      }
    }

    isOpen = true;
    backdrop.hidden = false;
    drawer.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    drawer.setAttribute('aria-hidden', 'false');

    // Trigger transition on next frame
    window.requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });

    lockBodyScroll();
    document.addEventListener('keydown', handleKeydown);

    const focusTarget = treatmentSelect || closeBtn || drawer;
    window.setTimeout(() => {
      if (isOpen && focusTarget && typeof focusTarget.focus === 'function') {
        focusTarget.focus({ preventScroll: true });
      }
    }, 60);

    track('booking_modal_open', {
      source: typeof prefill.source === 'string' ? prefill.source : 'unknown',
      preselected_treatment:
        typeof prefill.treatmentId === 'string' && validTreatmentIds.has(prefill.treatmentId)
          ? prefill.treatmentId
          : 'none',
    });
  }

  function close() {
    if (!isOpen || !drawer || !backdrop) return;

    isOpen = false;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', handleKeydown);
    unlockBodyScroll();

    window.setTimeout(() => {
      if (!isOpen) {
        backdrop.hidden = true;
        drawer.hidden = true;
      }
    }, 260);

    if (lastActiveElement && document.contains(lastActiveElement)) {
      lastActiveElement.focus({ preventScroll: true });
    }
    lastActiveElement = null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearErrors();

    const selectedTreatment = treatmentSelect ? getTreatmentById(treatmentSelect.value) : null;
    const validDurations = selectedTreatment
      ? selectedTreatment.durations.map((d) => d.minutes)
      : undefined;

    const rawPayload = {
      website: honeypotInput ? honeypotInput.value : '',
      treatment: treatmentSelect ? treatmentSelect.value : '',
      duration: durationSelect ? durationSelect.value : '',
      date: dateInput ? dateInput.value : '',
      time: timeSelect ? timeSelect.value : '',
      guests: guestsSelect ? guestsSelect.value : '1',
      guestName: nameInput ? nameInput.value : '',
      contact: contactInput ? contactInput.value : '',
      notes: notesInput ? notesInput.value : '',
    };

    const result = validateBookingPayload(rawPayload, validTreatmentIds, validDurations);

    if (!result.valid) {
      let firstInvalidField = null;
      const orderedKeys = [
        'treatment',
        'duration',
        'date',
        'time',
        'guests',
        'guestName',
        'contact',
        'notes',
      ];

      for (const key of orderedKeys) {
        if (result.errors[key]) {
          const msg = t(currentLang, `err.${key}`);
          if (errorEls[key]) {
            errorEls[key].textContent = msg;
          }
          if (fieldEls[key]) {
            fieldEls[key].setAttribute('aria-invalid', 'true');
            if (!firstInvalidField) firstInvalidField = fieldEls[key];
          }
        }
      }

      if (formErrorsBox) {
        formErrorsBox.textContent = result.errors.website
          ? t(currentLang, 'err.website')
          : t(currentLang, 'err.summary');
        formErrorsBox.hidden = false;
      }

      if (firstInvalidField && typeof firstInvalidField.focus === 'function') {
        firstInvalidField.focus();
      }
      return;
    }

    lastConfirmedData = result.sanitized;
    renderConfirmation(result.sanitized);

    if (form) form.hidden = true;
    if (confirmationPanel) {
      confirmationPanel.hidden = false;
      const focusTarget = whatsappLink || copyBtn || closeBtn;
      if (focusTarget) focusTarget.focus();
    }

    // Privacy-safe analytics event: strictly NO guestName, contact, or notes!
    track('booking_inquiry_submit', {
      treatment_id: result.sanitized.treatmentId,
      duration_minutes: result.sanitized.duration,
      guests: result.sanitized.guests,
      time_window: result.sanitized.time,
      contact_type: result.sanitized.contactType || 'unknown',
    });
  }

  async function handleCopySummary() {
    if (!lastSummaryPlainText || !copyBtn) return;

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(lastSummaryPlainText);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = lastSummaryPlainText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      copyBtn.textContent = t(currentLang, 'booking.copied');
      if (copyResetTimer) window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (copyBtn) copyBtn.textContent = t(currentLang, 'booking.copySummary');
      }, 2400);
    }
  }

  function setLanguage(lang) {
    currentLang = lang === 'vn' ? 'vn' : 'en';
    populateTreatments(currentLang);
    if (lastConfirmedData && confirmationPanel && !confirmationPanel.hidden) {
      renderConfirmation(lastConfirmedData);
    }
  }

  // Wire listeners
  if (treatmentSelect) {
    treatmentSelect.addEventListener('change', () => {
      populateDurations(treatmentSelect.value);
      if (errorEls.treatment) errorEls.treatment.textContent = '';
      treatmentSelect.removeAttribute('aria-invalid');
    });
  }

  for (const [key, field] of Object.entries(fieldEls)) {
    if (!field || key === 'treatment') continue;
    const clearFieldErr = () => {
      if (errorEls[key]) errorEls[key].textContent = '';
      field.removeAttribute('aria-invalid');
    };
    field.addEventListener('input', clearFieldErr);
    field.addEventListener('change', clearFieldErr);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', close);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) close();
    });
  }

  if (form) {
    form.addEventListener('submit', handleSubmit);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', handleCopySummary);
  }

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener('click', () => {
      lastConfirmedData = null;
      showFormView();
      if (notesInput) notesInput.value = '';
      if (treatmentSelect) treatmentSelect.focus();
    });
  }

  // Initial population
  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/${BUSINESS_INFO.whatsappNumber || '84934893156'}`;
    whatsappLink.setAttribute('target', '_blank');
    whatsappLink.setAttribute('rel', 'noopener noreferrer');
  }
  populateTreatments(currentLang);
  applyDateBoundsAndDefaults(true);

  return {
    open,
    close,
    setLanguage,
    populateTreatments,
  };
}
