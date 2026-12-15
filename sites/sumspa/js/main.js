/**
 * Sum Spa — Main Application Orchestrator
 * Zero-dependency ES module. Pure DOM rendering (zero innerHTML).
 * Connects privacy-safe analytics, 3D obsidian sanctuary scene, live Da Nang
 * clock status, Google Maps listing Bento showcase & lightbox, click-to-load
 * interactive map, bilingual UI, categorized treatment menu, and booking drawer.
 */

import { initAnalytics, trackEvent } from './analytics.js';
import { initCoastalScene } from './scene3d.js';
import {
  BUSINESS_INFO,
  LISTING_CATEGORIES,
  LISTING_HIGHLIGHTS,
  LISTING_PHOTOS,
  TREATMENT_CATEGORIES,
  TREATMENTS,
  UI_COPY,
  formatVnd,
  t,
} from './data.js';
import { initBookingDrawer } from './booking.js';

const LIGHTBOX_FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const SPOTLIGHT_CARD_SELECTOR =
  '.signature-card, .treatment-card, .ritual-card, .pillar-card, .review-card, .gallery-card';

const OPEN_MINUTES = 8 * 60 + 30; // 08:30 ICT
const CLOSE_MINUTES = 23 * 60; // 23:00 ICT

/**
 * Helper to create an element safely with textContent.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [text]
 */
function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

/**
 * Formats duration range badge (e.g., "60 / 90 mins" or "90 mins").
 * @param {{ minutes: number, priceVnd: number }[]} durations
 * @param {'en' | 'vn'} lang
 */
function formatDurationBadge(durations, lang) {
  const minsLabel = t(lang, 'card.mins');
  const values = durations.map((d) => String(d.minutes)).join(' / ');
  return `${values} ${minsLabel}`;
}

/**
 * Reads current local time in Da Nang, Vietnam (Asia/Ho_Chi_Minh, UTC+7).
 * Falls back cleanly to UTC+7 offset calculation if Intl timezone is unavailable.
 * @returns {{ hours: number, minutes: number, isOpen: boolean, formattedEn: string, formattedVn: string }}
 */
function getDaNangClock() {
  const now = new Date();
  let hours = 0;
  let minutes = 0;

  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const hPart = parts.find((p) => p.type === 'hour');
    const mPart = parts.find((p) => p.type === 'minute');
    hours = Number.parseInt(hPart ? hPart.value : '0', 10) % 24;
    minutes = Number.parseInt(mPart ? mPart.value : '0', 10);
  } catch {
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ictDate = new Date(utcMs + 7 * 3600000);
    hours = ictDate.getHours();
    minutes = ictDate.getMinutes();
  }

  const totalMinutes = hours * 60 + minutes;
  const isOpen = totalMinutes >= OPEN_MINUTES && totalMinutes < CLOSE_MINUTES;
  const padMin = String(minutes).padStart(2, '0');
  const padHour = String(hours).padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;

  return {
    hours,
    minutes,
    isOpen,
    formattedEn: `${h12}:${padMin} ${period}`,
    formattedVn: `${padHour}:${padMin}`,
  };
}

function bootstrap() {
  // 1. Initialize privacy-safe analytics (zero external requests unless explicitly enabled)
  initAnalytics();

  let currentLang = 'en';
  let activeCategory = 'all';
  let activeGalleryCategory = 'all';

  /** @type {Map<string, number>} */
  const selectedDurations = new Map(
    TREATMENTS.map((item) => [item.id, item.durations[0].minutes])
  );

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 2. Initialize Booking Drawer
  const booking = initBookingDrawer({
    onTrack: (eventName, params) => trackEvent(eventName, params),
  });

  // 3. Initialize 3D Obsidian Sanctuary Scene with graceful fallback
  const sceneContainer = document.getElementById('hero-scene-container');
  const sceneCanvas = document.getElementById('hero-canvas');
  const sceneFallback = document.getElementById('hero-fallback');
  const sceneBadge = document.getElementById('hero-scene-badge');

  if (sceneContainer) {
    try {
      initCoastalScene({
        container: sceneContainer,
        canvas: sceneCanvas,
        fallback: sceneFallback,
        statusBadge: sceneBadge,
        onModeChange: (modeInfo) => {
          const mode =
            typeof modeInfo === 'string'
              ? modeInfo
              : modeInfo && typeof modeInfo.mode === 'string'
                ? modeInfo.mode
                : 'unknown';
          const reason =
            modeInfo && typeof modeInfo === 'object' && typeof modeInfo.reason === 'string'
              ? modeInfo.reason
              : 'init';
          trackEvent('scene_mode_init', { mode, reason });
        },
      });
    } catch {
      if (sceneFallback) sceneFallback.hidden = false;
      trackEvent('scene_mode_init', { mode: 'fallback', reason: 'init_error' });
    }
  }

  // 4. Live Da Nang (Asia/Ho_Chi_Minh, UTC+7) Open/Closed Status Updater
  const heroLiveStatus = document.getElementById('hero-live-status');
  const liveOpenStatus = document.getElementById('live-open-status');

  function updateLiveDaNangStatus() {
    const clock = getDaNangClock();
    const statusText = clock.isOpen
      ? currentLang === 'vn'
        ? `Đang Mở Cửa • Đóng cửa 23:00 (${clock.formattedVn} ICT)`
        : `Open Now • Closes 11:00 PM (${clock.formattedEn} ICT)`
      : currentLang === 'vn'
        ? `Mở Cửa Hàng Ngày 08:30 (${clock.formattedVn} ICT)`
        : `Opens Daily at 8:30 AM (${clock.formattedEn} ICT)`;

    const targets = [heroLiveStatus, liveOpenStatus];
    for (const el of targets) {
      if (!el) continue;
      el.textContent = statusText;
      el.classList.toggle('is-open-now', clock.isOpen);
      el.classList.toggle('is-closed-now', !clock.isOpen);
      el.dataset.status = clock.isOpen ? 'open' : 'closed';
    }
  }

  updateLiveDaNangStatus();
  window.setInterval(updateLiveDaNangStatus, 60000);

  // 5. Render Signature 4-Card Row (#signature-grid)
  const signatureGrid = document.getElementById('signature-grid');
  function renderSignatureGrid() {
    if (!signatureGrid) return;
    signatureGrid.textContent = '';

    const signatures = TREATMENTS.filter((item) => item.signature);
    for (const item of signatures) {
      const card = createEl('article', 'signature-card');
      card.dataset.treatmentId = item.id;

      const metaRow = createEl('div', 'signature-card__meta');
      metaRow.appendChild(
        createEl('span', 'duration-badge', formatDurationBadge(item.durations, currentLang))
      );
      metaRow.appendChild(
        createEl('span', 'price-label', formatVnd(item.durations[0].priceVnd))
      );

      const title = createEl(
        'h3',
        'signature-card__title',
        item.name[currentLang] || item.name.en
      );
      const desc = createEl(
        'p',
        'signature-card__desc',
        item.description[currentLang] || item.description.en
      );

      const footer = createEl('div', 'signature-card__footer');
      const ctaBtn = createEl('button', 'text-cta signature-card__cta');
      ctaBtn.type = 'button';
      ctaBtn.appendChild(createEl('span', '', t(currentLang, 'card.bookNow')));
      const arrow = createEl('span', 'cta-arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');
      ctaBtn.appendChild(arrow);

      ctaBtn.addEventListener('click', () => {
        const defaultDuration = item.durations[0].minutes;
        trackEvent('treatment_select', {
          treatment_id: item.id,
          duration_minutes: defaultDuration,
          category: item.category,
          source: 'signature_card',
        });
        booking.open({
          treatmentId: item.id,
          duration: defaultDuration,
          source: 'signature_card',
        });
      });

      footer.appendChild(ctaBtn);
      card.append(metaRow, title, desc, footer);
      signatureGrid.appendChild(card);
    }
  }

  // 6. Accessible Noir Glassmorphic Photo Lightbox (#photo-lightbox)
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxEl = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxMeta = document.getElementById('lightbox-meta');
  const lightboxPrevBtn = document.getElementById('lightbox-prev');
  const lightboxNextBtn = document.getElementById('lightbox-next');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  const lightboxBookBtn = document.getElementById('lightbox-book-btn');
  const lightboxMapsLink = document.getElementById('lightbox-maps-link');

  let lightboxOpen = false;
  let lightboxPhotos = Array.from(LISTING_PHOTOS);
  let lightboxIndex = 0;
  let lightboxLastFocus = null;

  function getCategoryLabel(categoryId) {
    const match = LISTING_CATEGORIES.find((cat) => cat.id === categoryId);
    return match ? match[currentLang] || match.en : categoryId;
  }

  function renderLightboxSlide(emitAnalytics = false) {
    if (!lightboxPhotos.length) return;
    const safeIndex = ((lightboxIndex % lightboxPhotos.length) + lightboxPhotos.length) % lightboxPhotos.length;
    lightboxIndex = safeIndex;
    const photo = lightboxPhotos[safeIndex];
    const photoTitle = photo.title[currentLang] || photo.title.en;
    const photoCaption = photo.caption[currentLang] || photo.caption.en;
    const catLabel = getCategoryLabel(photo.category);

    if (lightboxImg) {
      lightboxImg.src = photo.src;
      lightboxImg.alt = `${photoTitle} — ${photoCaption}`;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${safeIndex + 1} / ${lightboxPhotos.length} • ${catLabel}`;
    }
    if (lightboxMeta) {
      lightboxMeta.textContent = `${safeIndex + 1} / ${lightboxPhotos.length} • ${catLabel}`;
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = photoTitle;
    }
    if (lightboxDesc) {
      lightboxDesc.textContent = photoCaption;
    }
    if (lightboxMapsLink) {
      lightboxMapsLink.href = BUSINESS_INFO.mapsUrl;
      lightboxMapsLink.setAttribute('target', '_blank');
      lightboxMapsLink.setAttribute('rel', 'noopener noreferrer');
    }
    if (lightboxPrevBtn) {
      lightboxPrevBtn.setAttribute('aria-label', t(currentLang, 'lightbox.prev'));
    }
    if (lightboxNextBtn) {
      lightboxNextBtn.setAttribute('aria-label', t(currentLang, 'lightbox.next'));
    }
    if (lightboxCloseBtn) {
      lightboxCloseBtn.setAttribute('aria-label', t(currentLang, 'lightbox.close'));
    }

    if (emitAnalytics) {
      trackEvent('gallery_photo_open', {
        photo_id: photo.id,
        category: photo.category,
      });
    }
  }

  function getLightboxFocusables() {
    if (!lightboxEl) return [];
    return Array.from(lightboxEl.querySelectorAll(LIGHTBOX_FOCUSABLE_SELECTOR)).filter((node) => {
      if (node.closest('[hidden]')) return false;
      const style = window.getComputedStyle(node);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function handleLightboxKeydown(event) {
    if (!lightboxOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      lightboxIndex -= 1;
      renderLightboxSlide(true);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      lightboxIndex += 1;
      renderLightboxSlide(true);
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getLightboxFocusables();
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !lightboxEl.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !lightboxEl.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function openLightbox(photosList, startIndex) {
    if (!lightboxEl || !lightboxBackdrop || !photosList.length) return;

    lightboxLastFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lightboxPhotos = photosList;
    lightboxIndex = startIndex;
    lightboxOpen = true;

    renderLightboxSlide(true);

    lightboxBackdrop.hidden = false;
    lightboxEl.hidden = false;
    lightboxBackdrop.setAttribute('aria-hidden', 'false');
    lightboxEl.setAttribute('aria-hidden', 'false');

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.documentElement.classList.add('lightbox-open');
    document.body.classList.add('lightbox-open');

    window.requestAnimationFrame(() => {
      lightboxBackdrop.classList.add('is-open');
      lightboxEl.classList.add('is-open');
    });

    document.addEventListener('keydown', handleLightboxKeydown);

    window.setTimeout(() => {
      if (lightboxOpen && lightboxCloseBtn) {
        lightboxCloseBtn.focus({ preventScroll: true });
      }
    }, 50);
  }

  function closeLightbox(restoreFocus = true) {
    if (!lightboxOpen || !lightboxEl || !lightboxBackdrop) return;

    lightboxOpen = false;
    lightboxBackdrop.classList.remove('is-open');
    lightboxEl.classList.remove('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'true');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', handleLightboxKeydown);

    document.documentElement.classList.remove('lightbox-open');
    document.body.classList.remove('lightbox-open');
    document.body.style.paddingRight = '';

    window.setTimeout(() => {
      if (!lightboxOpen) {
        lightboxBackdrop.hidden = true;
        lightboxEl.hidden = true;
      }
    }, 240);

    if (restoreFocus && lightboxLastFocus && document.contains(lightboxLastFocus)) {
      lightboxLastFocus.focus({ preventScroll: true });
    }
    lightboxLastFocus = null;
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => closeLightbox(true));
  }
  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', (event) => {
      if (event.target === lightboxBackdrop) closeLightbox(true);
    });
  }
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (event) => {
      if (event.target === lightboxEl) closeLightbox(true);
    });
  }
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', () => {
      lightboxIndex -= 1;
      renderLightboxSlide(true);
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', () => {
      lightboxIndex += 1;
      renderLightboxSlide(true);
    });
  }
  if (lightboxBookBtn) {
    lightboxBookBtn.addEventListener('click', () => {
      const currentPhoto = lightboxPhotos[lightboxIndex];
      const treatmentId = currentPhoto ? currentPhoto.relatedTreatmentId : undefined;
      closeLightbox(false);
      booking.open({
        treatmentId,
        source: 'gallery_lightbox',
      });
    });
  }

  // 7. Live Google Maps Listing Showcase (#listing-highlights, #listing-filter-tabs, #listing-gallery)
  const listingHighlightsEl = document.getElementById('listing-highlights');
  const listingFilterTabsEl = document.getElementById('listing-filter-tabs');
  const listingGalleryEl = document.getElementById('listing-gallery');

  function jumpToTreatmentCategory(categoryId) {
    const validCat = TREATMENT_CATEGORIES.some((cat) => cat.id === categoryId) ? categoryId : 'all';
    activeCategory = validCat;
    renderCategoryTabs();
    renderTreatmentGrid();
    trackEvent('category_filter', { category: validCat });

    const treatmentsSection = document.getElementById('treatments');
    if (treatmentsSection) {
      treatmentsSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  function renderListingHighlights() {
    if (!listingHighlightsEl) return;
    listingHighlightsEl.textContent = '';

    const prefix = createEl(
      'span',
      'highlights-heading',
      t(currentLang, 'showcase.highlightsLabel')
    );
    listingHighlightsEl.appendChild(prefix);

    for (const tag of LISTING_HIGHLIGHTS) {
      const btn = createEl('button', 'highlight-chip');
      btn.type = 'button';
      btn.dataset.highlightId = tag.id;

      const labelText = tag.label[currentLang] || tag.label.en;
      btn.appendChild(createEl('span', 'highlight-chip__label', labelText));
      btn.appendChild(createEl('span', 'highlight-chip__dot', '·'));
      btn.appendChild(createEl('span', 'highlight-chip__count', String(tag.mentions)));
      btn.setAttribute(
        'aria-label',
        `${labelText} (${tag.mentions} ${t(currentLang, 'showcase.mentions')})`
      );

      btn.addEventListener('click', () => {
        jumpToTreatmentCategory(tag.targetCategory || 'all');
      });

      listingHighlightsEl.appendChild(btn);
    }
  }

  function renderListingFilterTabs() {
    if (!listingFilterTabsEl) return;
    listingFilterTabsEl.textContent = '';
    listingFilterTabsEl.setAttribute('role', 'tablist');

    for (const cat of LISTING_CATEGORIES) {
      const isSelected = cat.id === activeGalleryCategory;
      const btn = createEl(
        'button',
        `filter-tab gallery-filter-tab${isSelected ? ' is-active' : ''}`,
        cat[currentLang] || cat.en
      );
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      btn.dataset.galleryCategory = cat.id;

      btn.addEventListener('click', () => {
        if (activeGalleryCategory === cat.id) return;
        activeGalleryCategory = cat.id;
        renderListingFilterTabs();
        renderListingGallery();
        trackEvent('category_filter', { category: `gallery_${cat.id}` });
      });

      listingFilterTabsEl.appendChild(btn);
    }
  }

  function renderListingGallery() {
    if (!listingGalleryEl) return;
    listingGalleryEl.textContent = '';

    const visiblePhotos =
      activeGalleryCategory === 'all'
        ? Array.from(LISTING_PHOTOS)
        : LISTING_PHOTOS.filter((p) => p.category === activeGalleryCategory);

    const isFiltered = activeGalleryCategory !== 'all';
    listingGalleryEl.classList.toggle('is-filtered', isFiltered);

    visiblePhotos.forEach((photo, index) => {
      const titleText = photo.title[currentLang] || photo.title.en;
      const captionText = photo.caption[currentLang] || photo.caption.en;
      const catLabel = getCategoryLabel(photo.category);

      let cardClass = 'gallery-card';
      if (!isFiltered && photo.featured) {
        cardClass += ' gallery-card--featured';
      } else if (!isFiltered && photo.id === 'lounge') {
        cardClass += ' gallery-card--wide';
      }

      const button = createEl('button', cardClass);
      button.type = 'button';
      button.dataset.photoId = photo.id;
      button.dataset.category = photo.category;
      button.setAttribute('aria-label', `${titleText} — ${t(currentLang, 'showcase.openPhoto')}`);

      const mediaWrap = createEl('span', 'gallery-card__media');
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = `${titleText} — ${captionText}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = 'gallery-card__img';
      mediaWrap.appendChild(img);

      const scrim = createEl('span', 'gallery-card__scrim');
      const topMeta = createEl('span', 'gallery-card__top');
      topMeta.appendChild(createEl('span', 'gallery-card__tag', catLabel));
      const expandBadge = createEl('span', 'gallery-card__expand', '↗');
      expandBadge.setAttribute('aria-hidden', 'true');
      topMeta.appendChild(expandBadge);

      const copyWrap = createEl('span', 'gallery-card__copy');
      copyWrap.appendChild(createEl('span', 'gallery-card__title', titleText));
      copyWrap.appendChild(createEl('span', 'gallery-card__caption', captionText));

      scrim.append(topMeta, copyWrap);
      button.append(mediaWrap, scrim);

      button.addEventListener('click', () => {
        openLightbox(visiblePhotos, index);
      });

      listingGalleryEl.appendChild(button);
    });
  }

  // 8. Render Category Filter Tabs (#treatment-tabs)
  const treatmentTabs = document.getElementById('treatment-tabs');
  function renderCategoryTabs() {
    if (!treatmentTabs) return;
    treatmentTabs.textContent = '';
    treatmentTabs.setAttribute('role', 'tablist');

    for (const cat of TREATMENT_CATEGORIES) {
      const isSelected = cat.id === activeCategory;
      const btn = createEl(
        'button',
        `filter-tab${isSelected ? ' is-active' : ''}`,
        cat[currentLang] || cat.en
      );
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      btn.dataset.category = cat.id;

      btn.addEventListener('click', () => {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        renderCategoryTabs();
        renderTreatmentGrid();
        trackEvent('category_filter', { category: cat.id });
      });

      treatmentTabs.appendChild(btn);
    }
  }

  // 9. Render Categorized Full Treatment Menu (#treatment-grid)
  const treatmentGrid = document.getElementById('treatment-grid');
  function renderTreatmentGrid() {
    if (!treatmentGrid) return;
    treatmentGrid.textContent = '';

    const filtered =
      activeCategory === 'all'
        ? TREATMENTS
        : TREATMENTS.filter((item) => item.category === activeCategory);

    for (const item of filtered) {
      const activeMinutes = selectedDurations.get(item.id) || item.durations[0].minutes;
      const activeDurationObj =
        item.durations.find((d) => d.minutes === activeMinutes) || item.durations[0];

      const card = createEl('article', 'treatment-card');
      card.dataset.treatmentId = item.id;
      card.dataset.category = item.category;

      const topRow = createEl('div', 'treatment-card__top');
      const catObj = TREATMENT_CATEGORIES.find((c) => c.id === item.category);
      const badgeText = item.signature
        ? t(currentLang, 'card.signature')
        : catObj
          ? catObj[currentLang] || catObj.en
          : item.category;
      topRow.appendChild(
        createEl(
          'span',
          `treatment-badge${item.signature ? ' treatment-badge--signature' : ''}`,
          badgeText
        )
      );
      if (item.intensity) {
        topRow.appendChild(
          createEl(
            'span',
            'intensity-tag',
            item.intensity[currentLang] || item.intensity.en
          )
        );
      }

      const title = createEl(
        'h3',
        'treatment-card__title',
        item.name[currentLang] || item.name.en
      );
      const desc = createEl(
        'p',
        'treatment-card__desc',
        item.description[currentLang] || item.description.en
      );

      const tagsList = createEl('ul', 'treatment-tags');
      const localizedTags = (item.tags && item.tags[currentLang]) || (item.tags && item.tags.en) || [];
      for (const tagLabel of localizedTags) {
        tagsList.appendChild(createEl('li', 'treatment-tag', tagLabel));
      }

      const durationGroup = createEl('div', 'duration-pills');
      durationGroup.setAttribute('role', 'group');
      durationGroup.setAttribute(
        'aria-label',
        `${item.name[currentLang] || item.name.en} — ${t(currentLang, 'booking.durationLabel')}`
      );

      const priceDisplay = createEl(
        'span',
        'treatment-card__price',
        formatVnd(activeDurationObj.priceVnd)
      );

      const minsLabel = t(currentLang, 'card.mins');
      const pillButtons = [];

      for (const opt of item.durations) {
        const isCurrent = opt.minutes === activeDurationObj.minutes;
        const pill = createEl(
          'button',
          `duration-pill${isCurrent ? ' is-selected' : ''}`,
          `${opt.minutes} ${minsLabel}`
        );
        pill.type = 'button';
        pill.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        pill.dataset.minutes = String(opt.minutes);

        pill.addEventListener('click', () => {
          selectedDurations.set(item.id, opt.minutes);
          priceDisplay.textContent = formatVnd(opt.priceVnd);
          for (const other of pillButtons) {
            const match = Number(other.dataset.minutes) === opt.minutes;
            other.classList.toggle('is-selected', match);
            other.setAttribute('aria-pressed', match ? 'true' : 'false');
          }
        });

        pillButtons.push(pill);
        durationGroup.appendChild(pill);
      }

      const footer = createEl('div', 'treatment-card__footer');
      footer.appendChild(priceDisplay);

      const bookBtn = createEl('button', 'text-cta treatment-card__cta');
      bookBtn.type = 'button';
      bookBtn.appendChild(createEl('span', '', t(currentLang, 'card.bookNow')));
      const arrow = createEl('span', 'cta-arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');
      bookBtn.appendChild(arrow);

      bookBtn.addEventListener('click', () => {
        const chosenMinutes = selectedDurations.get(item.id) || item.durations[0].minutes;
        trackEvent('treatment_select', {
          treatment_id: item.id,
          duration_minutes: chosenMinutes,
          category: item.category,
          source: 'menu_card',
        });
        booking.open({
          treatmentId: item.id,
          duration: chosenMinutes,
          source: 'menu_card',
        });
      });

      footer.appendChild(bookBtn);
      card.append(topRow, title, desc, tagsList, durationGroup, footer);
      treatmentGrid.appendChild(card);
    }
  }

  // 10. Click-to-Load Interactive Google Map (#load-map-btn inside #map-embed-stage)
  const mapStage = document.getElementById('map-embed-stage');
  const loadMapBtn = document.getElementById('load-map-btn');

  if (mapStage && loadMapBtn) {
    loadMapBtn.addEventListener('click', () => {
      const embedUrl = BUSINESS_INFO.mapsEmbedUrl;
      if (typeof embedUrl !== 'string' || !embedUrl.startsWith('https://maps.google.com/maps?')) {
        return;
      }

      const iframe = document.createElement('iframe');
      iframe.className = 'map-embed-iframe';
      iframe.src = embedUrl;
      iframe.title = `${BUSINESS_INFO.name} — ${BUSINESS_INFO.address} on Google Maps`;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;

      mapStage.textContent = '';
      mapStage.appendChild(iframe);
      mapStage.classList.add('is-loaded');

      const mapCard = mapStage.closest('.map-embed-card');
      if (mapCard) mapCard.classList.add('is-loaded');

      trackEvent('map_embed_load', { source: 'location_card' });
    });
  }

  // 11. Mobile Navigation Drawer Toggle (#mobile-nav-toggle / #primary-nav)
  const navToggle = document.getElementById('mobile-nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  function setMobileNavOpen(openState) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', openState);
    navToggle.setAttribute('aria-expanded', openState ? 'true' : 'false');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const next = navToggle.getAttribute('aria-expanded') !== 'true';
      setMobileNavOpen(next);
    });

    primaryNav.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a, button') : null;
      if (link) setMobileNavOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMobileNavOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!primaryNav.classList.contains('is-open')) return;
      const target = event.target;
      if (target instanceof Node && !primaryNav.contains(target) && !navToggle.contains(target)) {
        setMobileNavOpen(false);
      }
    });
  }

  // 12. Wire all [data-open-booking] buttons
  const bookingTriggers = document.querySelectorAll('[data-open-booking]');
  for (const trigger of bookingTriggers) {
    trigger.addEventListener('click', (event) => {
      if (trigger.tagName === 'A') event.preventDefault();
      setMobileNavOpen(false);
      const source = trigger.getAttribute('data-open-booking') || 'cta';
      const treatmentId = trigger.getAttribute('data-treatment') || undefined;
      const rawDuration = trigger.getAttribute('data-duration');
      const duration = rawDuration ? Number.parseInt(rawDuration, 10) : undefined;
      booking.open({ source, treatmentId, duration });
    });
  }

  // 13. Bilingual EN | VN Switcher (.lang-btn[data-lang]) — in-memory only
  const langButtons = Array.from(document.querySelectorAll('.lang-btn[data-lang]'));

  function applyLanguage(lang, emitEvent = false) {
    const normalized = lang === 'vn' ? 'vn' : 'en';
    currentLang = normalized;
    document.documentElement.lang = normalized === 'vn' ? 'vi' : 'en';

    const dict = UI_COPY[normalized] || UI_COPY.en;
    const i18nNodes = document.querySelectorAll('[data-i18n]');
    for (const node of i18nNodes) {
      const key = node.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    }

    for (const btn of langButtons) {
      const isMatch = btn.getAttribute('data-lang') === normalized;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }

    updateLiveDaNangStatus();
    renderSignatureGrid();
    renderListingHighlights();
    renderListingFilterTabs();
    renderListingGallery();
    renderCategoryTabs();
    renderTreatmentGrid();
    booking.setLanguage(normalized);

    if (lightboxOpen) {
      renderLightboxSlide(false);
    }

    if (emitEvent) {
      trackEvent('language_toggle', { language: normalized });
    }
  }

  for (const btn of langButtons) {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  }

  // 14. Location & Contact Quick-Action Analytics Hooks ([data-location-action])
  const locationActions = document.querySelectorAll('[data-location-action]');
  for (const actionEl of locationActions) {
    actionEl.addEventListener('click', () => {
      const action = actionEl.getAttribute('data-location-action') || 'unknown';
      trackEvent('location_action', { action });
    });
  }

  // 15. Subtle sticky header elevation on scroll (passive)
  const siteHeader = document.getElementById('site-header');
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 16. Subtle Noir Motion Choreography — Scroll Reveal (IntersectionObserver)
  function initScrollReveal() {
    const revealTargets = Array.from(document.querySelectorAll('[data-reveal], .reveal-item'));
    if (!revealTargets.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver !== 'function') {
      for (const node of revealTargets) {
        node.classList.add('is-visible');
      }
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');
    for (const node of revealTargets) {
      node.classList.add('reveal-item');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    for (const node of revealTargets) {
      observer.observe(node);
    }
  }

  // 17. Ambient Warm-Gold Radial Spotlight Tracking (--mx, --my) on Noir Cards
  function initCardSpotlight() {
    const supportsHoverPointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !supportsHoverPointer) return;

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
          return;
        }
        const target = event.target instanceof Element ? event.target.closest(SPOTLIGHT_CARD_SELECTOR) : null;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${Math.round(event.clientX - rect.left)}px`);
        target.style.setProperty('--my', `${Math.round(event.clientY - rect.top)}px`);
      },
      { passive: true }
    );
  }

  // Initial render & motion activation
  applyLanguage(currentLang, false);
  initScrollReveal();
  initCardSpotlight();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
