import { HeroCoffeeStage } from './heroStage.js';
import { IngredientsStage } from './ingredientsStage.js';

/* =========================================================
   CREATION DATA (5 Scroll-Driven 3D Chapters)
   ========================================================= */
const CREATIONS = [
  {
    number: '01',
    method: '9-BAR EXTRACTION',
    titleHtml: 'Single Origin<br /><em>Espresso</em>',
    bigTitle: 'Espresso',
    desc: 'Pulled at 93°C through micro-sieved Ethiopian heirloom beans, crowned with dense tiger-striped hazelnut crema.',
    price: '$6.50',
    notes: 'BERGAMOT · DARK CACAO',
    spotlight: 'radial-gradient(circle at 50% 48%, rgba(218, 148, 62, 0.24) 0%, rgba(125, 64, 24, 0.09) 30%, rgba(7, 6, 5, 0) 64%)',
  },
  {
    number: '02',
    method: '14-HOUR SLOW DRIP',
    titleHtml: 'Kyoto<br /><em>Cold Brew</em>',
    bigTitle: 'Cold Brew',
    desc: 'Single-drop ice water extraction over fourteen hours, poured over hand-cut crystal ice with flamed Sicilian orange zest.',
    price: '$8.50',
    notes: 'BLOOD ORANGE · MAHOGANY',
    spotlight: 'radial-gradient(circle at 50% 48%, rgba(162, 118, 72, 0.22) 0%, rgba(44, 62, 88, 0.11) 32%, rgba(7, 6, 5, 0) 65%)',
  },
  {
    number: '03',
    method: 'ARCHITECTURAL LAYERS',
    titleHtml: 'Velvet<br /><em>Cortado</em>',
    bigTitle: 'Cortado',
    desc: 'Equal parts double ristretto and silky steamed microfoam layered in fluted crystal with a hand-poured rosette and Ceylon cinnamon.',
    price: '$7.50',
    notes: 'CARAMEL · SWEET SPICE',
    spotlight: 'radial-gradient(circle at 50% 48%, rgba(230, 182, 118, 0.22) 0%, rgba(138, 84, 38, 0.08) 32%, rgba(7, 6, 5, 0) 64%)',
  },
  {
    number: '04',
    method: 'HOT-SAND COPPER CEZVE',
    titleHtml: 'Saffron<br /><em>Cardamom Ibrik</em>',
    bigTitle: 'Ibrik',
    desc: 'Finely milled dark roast simmered in hammered copper with freshly cracked green cardamom pods, star anise, and Kashmiri saffron.',
    price: '$9.50',
    notes: 'CARDAMOM · SAFFRON',
    spotlight: 'radial-gradient(circle at 50% 48%, rgba(214, 108, 48, 0.25) 0%, rgba(132, 48, 18, 0.1) 32%, rgba(7, 6, 5, 0) 64%)',
  },
  {
    number: '05',
    method: 'ORIGAMI FILTER BLOOM',
    titleHtml: 'Chemex Reserve<br /><em>Pour-Over</em>',
    bigTitle: 'Pour-Over',
    desc: 'Hand-poured in slow concentric rings through borosilicate glass, unlocking crystalline clarity, panela sweetness, and white peach aromatics.',
    price: '$9.00',
    notes: 'WHITE PEACH · PANELA',
    spotlight: 'radial-gradient(circle at 50% 48%, rgba(226, 162, 74, 0.22) 0%, rgba(118, 72, 26, 0.08) 32%, rgba(7, 6, 5, 0) 64%)',
  },
];

const INGREDIENT_BADGES = [
  'ETHIOPIAN YIRGACHEFFE · 2,150M',
  'COLOMBIAN HUILA · HONEY PROCESS',
  'GREEN CARDAMOM · IDUKKI POD',
  'CEYLON CINNAMON · HAND-ROLLED',
  'SINGLE-ORIGIN CACAO · 74% NIBS',
  'STAR ANISE · EIGHT-POINT WHOLE',
  'BLOOD ORANGE ZEST · SICILY',
];

/* =========================================================
   BOOT SEQUENCE & PRELOADER
   ========================================================= */
document.body.classList.add('is-loading');

const preloaderEl = document.getElementById('preloader');
const preloaderNum = document.getElementById('preloader-number');
const preloaderBar = document.getElementById('preloader-bar');

let heroStage = null;
let ingredientsStage = null;

try {
  const heroCanvas = document.getElementById('hero-3d-canvas');
  if (heroCanvas) {
    heroStage = new HeroCoffeeStage(heroCanvas);
  }
  const ingCanvas = document.getElementById('ingredients-3d-canvas');
  if (ingCanvas) {
    ingredientsStage = new IngredientsStage(ingCanvas);
  }
} catch (err) {
  console.error('WebGL initialization error:', err);
}

// Smooth preloader counter 0 -> 100%
let loadProgress = 0;
function tickPreloader() {
  loadProgress = Math.min(100, loadProgress + (loadProgress < 70 ? 7 : 4));
  if (preloaderNum) preloaderNum.textContent = String(Math.round(loadProgress));
  if (preloaderBar) preloaderBar.style.width = `${loadProgress}%`;

  if (loadProgress < 100) {
    requestAnimationFrame(tickPreloader);
  } else {
    setTimeout(() => {
      preloaderEl?.classList.add('is-done');
      document.body.classList.remove('is-loading');
    }, 220);
  }
}
requestAnimationFrame(tickPreloader);

/* =========================================================
   ACT I: SCROLL-DRIVEN 3D SHOWCASE CONTROLLER
   ========================================================= */
const showcaseSection = document.getElementById('showcase');
const spotlightEl = document.getElementById('stage-spotlight');
const dishHudEl = document.getElementById('dish-hud');
const hudNumber = document.getElementById('hud-number');
const hudMethod = document.getElementById('hud-method');
const hudTitle = document.getElementById('hud-title');
const hudDesc = document.getElementById('hud-desc');
const hudPrice = document.getElementById('hud-price');
const hudNotes = document.getElementById('hud-notes');
const monumentalTitle = document.getElementById('monumental-title');
const scrollCue = document.getElementById('scroll-cue');
const explodeMeterFill = document.getElementById('explode-meter-fill');
const explodeToggleBtn = document.getElementById('explode-toggle');
const explodeLabel = document.getElementById('explode-label');
const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));

let currentChapter = -1;
let inspectOverride = false;
let switchTimer = null;

function applyChapterHUD(index) {
  if (index === currentChapter) return;
  const isFirst = currentChapter === -1;
  currentChapter = index;
  const data = CREATIONS[index];

  chapterDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  if (spotlightEl) spotlightEl.style.background = data.spotlight;

  if (isFirst) {
    hudNumber.textContent = data.number;
    hudMethod.textContent = data.method;
    hudTitle.innerHTML = data.titleHtml;
    hudDesc.textContent = data.desc;
    hudPrice.textContent = data.price;
    hudNotes.textContent = data.notes;
    monumentalTitle.textContent = data.bigTitle;
    return;
  }

  dishHudEl.classList.add('is-switching');
  monumentalTitle.classList.add('is-switching');
  clearTimeout(switchTimer);
  switchTimer = setTimeout(() => {
    hudNumber.textContent = data.number;
    hudMethod.textContent = data.method;
    hudTitle.innerHTML = data.titleHtml;
    hudDesc.textContent = data.desc;
    hudPrice.textContent = data.price;
    hudNotes.textContent = data.notes;
    monumentalTitle.textContent = data.bigTitle;

    dishHudEl.classList.remove('is-switching');
    monumentalTitle.classList.remove('is-switching');
  }, 190);
}

// Clickable chapter rail dots smooth-scroll directly to that chapter
chapterDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const idx = Number(dot.dataset.chapter);
    if (!showcaseSection) return;
    const rect = showcaseSection.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const usableScroll = showcaseSection.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (idx / CREATIONS.length) * usableScroll + (usableScroll / CREATIONS.length) * 0.06;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  });
});

// Interactive Explode / Assemble Inspect Toggle
explodeToggleBtn?.addEventListener('click', () => {
  inspectOverride = !inspectOverride;
  explodeToggleBtn.classList.toggle('is-active', inspectOverride);
  if (explodeLabel) explodeLabel.textContent = inspectOverride ? 'RESET' : 'INSPECT';
});

applyChapterHUD(0);

/* =========================================================
   ACT II: KINETIC WORD-BY-WORD SCROLL ILLUMINATION
   ========================================================= */
const kineticParagraph = document.getElementById('kinetic-paragraph');
const kineticTokens = [];

if (kineticParagraph) {
  const nodes = Array.from(kineticParagraph.childNodes);
  kineticParagraph.innerHTML = '';

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          kineticParagraph.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'kinetic-word';
          span.textContent = part;
          kineticParagraph.appendChild(span);
          kineticTokens.push(span);
        }
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.classList.contains('inline-pill')) {
        kineticParagraph.appendChild(node);
        kineticTokens.push(node);
      } else if (node.classList.contains('gold-accent')) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            kineticParagraph.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'kinetic-word gold-accent';
            span.textContent = part;
            kineticParagraph.appendChild(span);
            kineticTokens.push(span);
          }
        });
      } else {
        kineticParagraph.appendChild(node);
      }
    }
  });
}

/* =========================================================
   ACT III: MASKED TEXTURE TYPOGRAPHY + AMBIENT GOLDEN SPARKS
   ========================================================= */
const maskSection = document.getElementById('banner-mask');
const maskWord = document.getElementById('mask-word');
const maskCanvas = document.getElementById('mask-text-canvas');
const maskCtx = maskCanvas?.getContext('2d');
const sparks = Array.from({ length: 45 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 0.7 + Math.random() * 2.2,
  vy: 0.0005 + Math.random() * 0.0012,
  phase: Math.random() * Math.PI * 2,
}));

function resizeMaskCanvas() {
  if (!maskCanvas) return;
  maskCanvas.width = window.innerWidth;
  maskCanvas.height = window.innerHeight;
}
resizeMaskCanvas();
window.addEventListener('resize', resizeMaskCanvas);

let maskInView = false;
function renderMaskSparks(time) {
  if (!maskCtx || !maskInView) return;
  const w = maskCanvas.width;
  const h = maskCanvas.height;
  maskCtx.clearRect(0, 0, w, h);

  // Subtle ambient warm golden aura behind masked text
  const aura = maskCtx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.42);
  aura.addColorStop(0, 'rgba(216, 168, 90, 0.12)');
  aura.addColorStop(1, 'rgba(7, 6, 5, 0)');
  maskCtx.fillStyle = aura;
  maskCtx.fillRect(0, 0, w, h);

  for (const s of sparks) {
    s.y -= s.vy;
    if (s.y < -0.05) {
      s.y = 1.05;
      s.x = Math.random();
    }
    const px = (s.x + Math.sin(time * 0.001 + s.phase) * 0.015) * w;
    const py = s.y * h;
    const alpha = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.002 + s.phase));
    maskCtx.fillStyle = `rgba(240, 200, 126, ${alpha.toFixed(3)})`;
    maskCtx.beginPath();
    maskCtx.arc(px, py, s.r, 0, Math.PI * 2);
    maskCtx.fill();
  }
}

/* =========================================================
   ACT IV: INTERACTIVE ORIGINS & 3D BOTANICAL CLUSTER
   ========================================================= */
const originRows = Array.from(document.querySelectorAll('.origin-row'));
const activeIngredientBadge = document.getElementById('active-ingredient-badge');

function selectOrigin(idx) {
  originRows.forEach((row, i) => row.classList.toggle('active', i === idx));
  if (activeIngredientBadge && INGREDIENT_BADGES[idx]) {
    activeIngredientBadge.textContent = INGREDIENT_BADGES[idx];
  }
  ingredientsStage?.setActiveIngredient(idx);
}

originRows.forEach((row) => {
  const idx = Number(row.dataset.ingredient);
  row.addEventListener('mouseenter', () => selectOrigin(idx));
  row.addEventListener('click', () => selectOrigin(idx));
});

/* =========================================================
   ACT V: CURSOR-TRACKING FLOATING MENU PREVIEW
   ========================================================= */
const menuList = document.getElementById('menu-list');
const menuRows = Array.from(document.querySelectorAll('.menu-row'));
const floatPreview = document.getElementById('menu-float-preview');
const floatImg = document.getElementById('menu-float-img');
const floatTag = document.getElementById('menu-float-tag');

const menuCursor = { tx: 0, ty: 0, x: 0, y: 0, visible: false, tilt: 0 };

menuRows.forEach((row) => {
  row.addEventListener('mouseenter', () => {
    const src = row.dataset.preview;
    const tag = row.dataset.tag;
    if (floatImg && src) floatImg.src = src;
    if (floatTag && tag) floatTag.textContent = tag;
    menuCursor.visible = true;
    floatPreview?.classList.add('is-visible');
  });
});

menuList?.addEventListener('mousemove', (e) => {
  menuCursor.tx = e.clientX + 26;
  menuCursor.ty = e.clientY - 24;
});

menuList?.addEventListener('mouseleave', () => {
  menuCursor.visible = false;
  floatPreview?.classList.remove('is-visible');
});

/* =========================================================
   ACT VI: MANIFESTO PARALLAX & RESERVATION MODAL
   ========================================================= */
const manifestoSection = document.getElementById('manifesto');
const cardLeft = document.getElementById('manifesto-card-left');
const cardRight = document.getElementById('manifesto-card-right');

const reserveModal = document.getElementById('reserve-modal');
const reserveForm = document.getElementById('reserve-form');
const formStatus = document.getElementById('form-status');
const openReserveBtns = [
  document.getElementById('open-reserve-nav'),
  document.getElementById('open-reserve-cta'),
].filter(Boolean);
const closeReserveBtn = document.getElementById('close-reserve-modal');

function openModal() {
  reserveModal?.classList.add('is-open');
  reserveModal?.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  reserveModal?.classList.remove('is-open');
  reserveModal?.setAttribute('aria-hidden', 'true');
  if (formStatus) formStatus.textContent = '';
}

openReserveBtns.forEach((btn) => btn.addEventListener('click', openModal));
closeReserveBtn?.addEventListener('click', closeModal);
reserveModal?.addEventListener('click', (e) => {
  if (e.target === reserveModal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

reserveForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guest-name')?.value || 'Guest';
  const flight = document.getElementById('guest-flight')?.value || 'Tasting';
  if (formStatus) {
    formStatus.textContent = `Confirmed for ${name} — ${flight}. We'll warm the copper.`;
  }
  setTimeout(closeModal, 2200);
});

/* =========================================================
   INTERSECTION OBSERVERS (Keep GPU fast off-screen)
   ========================================================= */
const originsSection = document.getElementById('origins');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const trackedSections = [
  document.getElementById('showcase'),
  document.getElementById('story'),
  originsSection,
  document.getElementById('menu'),
].filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.target === showcaseSection && heroStage) {
        heroStage.isInView = entry.isIntersecting;
      }
      if (entry.target === originsSection && ingredientsStage) {
        ingredientsStage.isInView = entry.isIntersecting;
      }
      if (entry.target === maskSection) {
        maskInView = entry.isIntersecting;
      }
    });
  },
  { rootMargin: '150px 0px' }
);

if (showcaseSection) observer.observe(showcaseSection);
if (originsSection) observer.observe(originsSection);
if (maskSection) observer.observe(maskSection);

/* =========================================================
   UNIFIED SCROLL + ANIMATION LOOP (60FPS)
   ========================================================= */
const headerEl = document.getElementById('site-header');
const storySection = document.getElementById('story');

function updateScrollBindings() {
  const scrollY = window.scrollY;
  const vh = window.innerHeight;

  // Header glassmorphism on scroll
  headerEl?.classList.toggle('scrolled', scrollY > 40);

  // Active nav highlight
  let activeNavId = 'showcase';
  for (const sec of trackedSections) {
    const top = sec.getBoundingClientRect().top;
    if (top <= vh * 0.45) activeNavId = sec.id;
  }
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeNavId}`);
  });

  // 1. Act I — Showcase 3D Chapter & Explode Progress
  if (showcaseSection) {
    const rect = showcaseSection.getBoundingClientRect();
    const usable = Math.max(1, showcaseSection.offsetHeight - vh);
    const totalProgress = Math.max(0, Math.min(0.9999, -rect.top / usable));

    const scaled = totalProgress * CREATIONS.length;
    const chapterIdx = Math.min(CREATIONS.length - 1, Math.floor(scaled));
    const chapterLocal = scaled - chapterIdx;

    applyChapterHUD(chapterIdx);
    heroStage?.setScrollState(chapterIdx, chapterLocal, inspectOverride);

    if (scrollCue) {
      scrollCue.style.opacity = totalProgress > 0.04 ? '0.32' : '0.88';
    }
  }

  // 2. Act II — Kinetic Story Word-by-Word Illumination
  if (storySection && kineticTokens.length > 0) {
    const rect = storySection.getBoundingClientRect();
    const start = vh * 0.78;
    const end = -rect.height * 0.25;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const litCount = Math.floor(progress * (kineticTokens.length + 2));
    for (let i = 0; i < kineticTokens.length; i++) {
      kineticTokens[i].classList.toggle('is-lit', i < litCount);
    }
  }

  // 3. Act III — Masked Typography Scale & Texture Drift
  if (maskSection && maskWord) {
    const rect = maskSection.getBoundingClientRect();
    const usable = Math.max(1, maskSection.offsetHeight - vh);
    const p = Math.max(0, Math.min(1, -rect.top / usable));
    const scale = 0.88 + p * 0.34;
    const bgY = 30 + p * 45;
    maskWord.style.transform = `scale(${scale.toFixed(3)})`;
    maskWord.style.backgroundPosition = `50% ${bgY.toFixed(1)}%`;
  }

  // 4. Act VI — Manifesto Parallax Cards
  if (manifestoSection && cardLeft && cardRight) {
    const rect = manifestoSection.getBoundingClientRect();
    const p = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.max(-0.2, Math.min(1.2, p));
    cardLeft.style.transform = `translate3d(0, ${((0.5 - clamped) * 90).toFixed(1)}px, 0) rotate(-3deg)`;
    cardRight.style.transform = `translate3d(0, ${((clamped - 0.5) * 90).toFixed(1)}px, 0) rotate(3deg)`;
  }
}

function animate(time) {
  updateScrollBindings();

  // Render Hero 3D Stage & sync deconstruct meter
  if (heroStage) {
    heroStage.render();
    if (explodeMeterFill) {
      explodeMeterFill.style.height = `${Math.round(heroStage.getCurrentExplode() * 100)}%`;
    }
  }

  // Render Act III subtle sparks
  renderMaskSparks(time);

  // Render Act IV 3D Botanical Cluster
  if (ingredientsStage) {
    ingredientsStage.render();
  }

  // Smooth cursor-tracking floating preview card in Menu
  if (floatPreview && menuCursor.visible) {
    const dx = menuCursor.tx - menuCursor.x;
    menuCursor.x += dx * 0.14;
    menuCursor.y += (menuCursor.ty - menuCursor.y) * 0.14;
    const tilt = Math.max(-8, Math.min(8, dx * 0.08));
    floatPreview.style.transform = `translate3d(${menuCursor.x.toFixed(1)}px, ${menuCursor.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(1)`;
  }

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
