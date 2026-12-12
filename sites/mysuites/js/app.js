(() => {
  'use strict';

  const cfgEl = document.getElementById('site-config');
  const CFG = cfgEl ? JSON.parse(cfgEl.textContent) : null;
  if (!CFG) return;

  const WA_BASE = `https://wa.me/${CFG.whatsappNumber}?text=`;

  /* ------------------------------------------------------------
     1. Adaptive Day / Night Theme (Auto Local Time + Manual Toggle)
     ------------------------------------------------------------ */
  const THEME_KEY = 'mysuites-theme';
  const root = document.documentElement;

  function getLocalTimeTheme() {
    const h = new Date().getHours();
    return h >= 6 && h < 18 ? 'day' : 'night';
  }

  function applyTheme(theme, persist = false) {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (_) {}
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', theme === 'night' ? 'true' : 'false');
    });
  }

  // Sync initial button states with inline head script
  const initialTheme = root.dataset.theme || getLocalTimeTheme();
  applyTheme(initialTheme, false);

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.dataset.theme === 'night' ? 'day' : 'night';
      applyTheme(next, true);
    });
  });

  // Preserve current hash when switching languages
  document.querySelectorAll('[data-lang-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = window.location.hash;
      if (hash && !link.href.includes('#')) {
        e.preventDefault();
        window.location.href = link.getAttribute('href') + hash;
      }
    });
  });

  /* ------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      setDrawerOpen(!drawer.classList.contains('is-open'));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------
     3. Interactive Date / Guest WhatsApp Inquiry Composer
     ------------------------------------------------------------ */
  const form = document.getElementById('inquiry-form');
  const checkInEl = document.getElementById('check-in');
  const checkOutEl = document.getElementById('check-out');
  const guestsEl = document.getElementById('guests');
  const suiteEl = document.getElementById('suite-pref');
  const nightsBadge = document.getElementById('inquiry-nights');
  const errEl = document.getElementById('inquiry-error');

  function isoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  if (checkInEl && checkOutEl) {
    const today = new Date();
    const todayStr = isoDate(today);
    checkInEl.min = todayStr;
    checkOutEl.min = todayStr;

    const updateNights = () => {
      if (errEl) errEl.classList.remove('is-visible');
      const ci = checkInEl.value;
      const co = checkOutEl.value;
      if (ci) {
        const nextDay = new Date(ci + 'T00:00:00');
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutEl.min = isoDate(nextDay);
      }
      if (ci && co) {
        const diff = Math.round((new Date(co) - new Date(ci)) / 86400000);
        if (diff > 0) {
          if (nightsBadge) {
            nightsBadge.textContent = CFG.nightsLabel.replace('{n}', String(diff));
            nightsBadge.hidden = false;
          }
          return diff;
        } else {
          if (nightsBadge) nightsBadge.hidden = true;
          return -1;
        }
      }
      if (nightsBadge) nightsBadge.hidden = true;
      return 0;
    };

    checkInEl.addEventListener('change', updateNights);
    checkOutEl.addEventListener('change', updateNights);
  }

  function buildWhatsAppMessage(overrideSuiteName = null) {
    const t = CFG.templates;
    const ci = checkInEl ? checkInEl.value : '';
    const co = checkOutEl ? checkOutEl.value : '';
    const guests = guestsEl ? guestsEl.value : '';
    const selectedSuite = overrideSuiteName || (suiteEl && suiteEl.value ? suiteEl.value : '');

    let datesPart = '';
    if (ci && co) {
      const nights = Math.round((new Date(co) - new Date(ci)) / 86400000);
      if (nights > 0) {
        datesPart = t.datesPart
          .replace('{checkIn}', ci)
          .replace('{checkOut}', co)
          .replace('{nights}', String(nights));
      }
    }

    const guestsPart = guests ? t.guestsPart.replace('{guests}', guests) : '';

    if (overrideSuiteName) {
      return t.suiteSpecific
        .replace('{suiteName}', overrideSuiteName)
        .replace('{dates}', datesPart)
        .replace('{guests}', guestsPart);
    }

    const suitePart = selectedSuite ? t.suitePart.replace('{suiteName}', selectedSuite) : '';
    return t.general
      .replace('{dates}', datesPart)
      .replace('{guests}', guestsPart)
      .replace('{suite}', suitePart);
  }

  function openWhatsApp(message) {
    window.open(WA_BASE + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (checkInEl && checkOutEl && checkInEl.value && checkOutEl.value) {
        const diff = Math.round((new Date(checkOutEl.value) - new Date(checkInEl.value)) / 86400000);
        if (diff <= 0) {
          if (errEl) errEl.classList.add('is-visible');
          checkOutEl.focus();
          return;
        }
      }
      openWhatsApp(buildWhatsAppMessage(null));
    });
  }

  // Per-suite WhatsApp inquiry buttons
  document.querySelectorAll('[data-suite-inquire]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const suiteName = btn.getAttribute('data-suite-inquire');
      openWhatsApp(buildWhatsAppMessage(suiteName));
    });
  });

  /* ------------------------------------------------------------
     4. Suite Filter Tabs
     ------------------------------------------------------------ */
  document.querySelectorAll('[data-suite-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-suite-filter');
      document.querySelectorAll('[data-suite-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      document.querySelectorAll('.suite-card').forEach((card) => {
        const type = card.getAttribute('data-suite-type');
        const show = filter === 'all' || type === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------
     5. Gallery Filter Tabs
     ------------------------------------------------------------ */
  let activeGalleryFilter = 'all';
  document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGalleryFilter = btn.getAttribute('data-gallery-filter');
      document.querySelectorAll('[data-gallery-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      document.querySelectorAll('.gallery-item').forEach((item) => {
        const cat = item.getAttribute('data-gallery-cat');
        const show = activeGalleryFilter === 'all' || cat === activeGalleryFilter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------
     6. Shared Photo Modal / Fullscreen Lightbox (Suites & Gallery)
     ------------------------------------------------------------ */
  const modal = document.getElementById('photo-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-stage-img');
  const modalCounter = document.getElementById('modal-counter');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalWaBtn = document.getElementById('modal-wa-btn');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalClose = document.getElementById('modal-close');

  let modalPhotos = [];
  let modalIdx = 0;
  let modalSuiteName = null;

  function renderModalFrame() {
    if (!modalPhotos.length || !modalImg) return;
    const item = modalPhotos[modalIdx];
    modalImg.src = item.full;
    modalImg.alt = item.alt || '';
    if (modalCounter) {
      modalCounter.textContent = `${modalIdx + 1} / ${modalPhotos.length}`;
    }
    if (modalThumbs) {
      modalThumbs.querySelectorAll('.modal-thumb').forEach((t, i) => {
        t.classList.toggle('is-active', i === modalIdx);
        if (i === modalIdx) {
          t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }
  }

  function openPhotoModal({ title, photos, startIndex = 0, suiteName = null }) {
    if (!modal || !photos.length) return;
    modalPhotos = photos;
    modalIdx = startIndex;
    modalSuiteName = suiteName;
    if (modalTitle) modalTitle.textContent = title;

    if (modalWaBtn) {
      if (suiteName) {
        modalWaBtn.hidden = false;
        modalWaBtn.onclick = () => openWhatsApp(buildWhatsAppMessage(suiteName));
      } else {
        modalWaBtn.hidden = true;
      }
    }

    if (modalThumbs) {
      modalThumbs.innerHTML = '';
      photos.forEach((p, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'modal-thumb' + (idx === startIndex ? ' is-active' : '');
        b.setAttribute('aria-label', `${title} ${idx + 1}`);
        const im = document.createElement('img');
        im.src = p.thumb;
        im.alt = '';
        im.loading = 'lazy';
        b.appendChild(im);
        b.addEventListener('click', () => {
          modalIdx = idx;
          renderModalFrame();
        });
        modalThumbs.appendChild(b);
      });
    }

    renderModalFrame();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePhotoModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', () => {
      modalIdx = (modalIdx - 1 + modalPhotos.length) % modalPhotos.length;
      renderModalFrame();
    });
  }
  if (modalNext) {
    modalNext.addEventListener('click', () => {
      modalIdx = (modalIdx + 1) % modalPhotos.length;
      renderModalFrame();
    });
  }
  if (modalClose) modalClose.addEventListener('click', closePhotoModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePhotoModal();
    });
  }

  // Open suite modal on clicking suite card image or "View Photos"
  document.querySelectorAll('[data-open-suite]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-suite');
      const suite = CFG.suites[id];
      if (!suite) return;
      openPhotoModal({
        title: suite.name,
        photos: suite.photos,
        startIndex: 0,
        suiteName: suite.name,
      });
    });
  });

  // Open gallery lightbox
  document.querySelectorAll('.gallery-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const visible = Array.from(document.querySelectorAll('.gallery-item:not(.is-hidden)'));
      const photos = visible.map((v) => ({
        full: v.getAttribute('data-full'),
        thumb: v.getAttribute('data-thumb'),
        alt: v.getAttribute('data-alt') || '',
      }));
      const idx = Math.max(0, visible.indexOf(btn));
      openPhotoModal({
        title: CFG.galleryTitle,
        photos,
        startIndex: idx,
        suiteName: null,
      });
    });
  });

  /* ------------------------------------------------------------
     7. Floating WhatsApp Bubble Popover
     ------------------------------------------------------------ */
  const waFloat = document.getElementById('wa-float');
  const waTrigger = document.getElementById('wa-trigger');
  const waClose = document.getElementById('wa-close');

  function setWaOpen(open) {
    if (!waFloat || !waTrigger) return;
    waFloat.classList.toggle('is-open', open);
    waTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (waTrigger && waFloat) {
    waTrigger.addEventListener('click', () => {
      setWaOpen(!waFloat.classList.contains('is-open'));
    });
  }
  if (waClose) waClose.addEventListener('click', () => setWaOpen(false));
  document.addEventListener('click', (e) => {
    if (waFloat && waFloat.classList.contains('is-open') && !waFloat.contains(e.target)) {
      setWaOpen(false);
    }
  });

  /* ------------------------------------------------------------
     8. UGC Hashtag Copy Button
     ------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-hashtag-btn');
  if (copyBtn) {
    const defaultText = copyBtn.textContent;
    copyBtn.addEventListener('click', async () => {
      const tag = copyBtn.getAttribute('data-hashtag') || '#MySuitesDaNang';
      try {
        await navigator.clipboard.writeText(tag);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = tag;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.textContent = CFG.copiedLabel;
      setTimeout(() => {
        copyBtn.textContent = defaultText;
      }, 2200);
    });
  }

  /* ------------------------------------------------------------
     9. Global Keyboard Shortcuts
     ------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closePhotoModal();
      if (waFloat && waFloat.classList.contains('is-open')) setWaOpen(false);
      if (drawer && drawer.classList.contains('is-open')) setDrawerOpen(false);
    } else if (modal && modal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft' && modalPrev) modalPrev.click();
      if (e.key === 'ArrowRight' && modalNext) modalNext.click();
    }
  });
})();
