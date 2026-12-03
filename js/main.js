import { initHeroCanvas } from './webgl-hero.js';
import { sound } from './sound.js';

// ============================================================================
// 0. LIVE95LABS WINDOWS 9X BUILDS REGISTRY
//    Drop your exact live95labs.github.io URLs & GitHub repos right here!
// ============================================================================
const LIVE95_BUILDS = [
  {
    id: '01',
    name: 'LYRICSLIVE!-95.EXE',
    tag: 'SHIPPED LIVE',
    desc: 'Flagship Windows 95 real-time synced lyrics widget for Android & Spotify (LRCLIB sync, strict 90° bevel frames, idle DVD bounce screensaver).',
    stack: 'ANDROID / WIN95 UI / LRCLIB',
    demoKey: 'lyricslive',
    liveUrl: 'https://live95labs.github.io/lyricslive95-widget/',
    displayUrl: 'https://live95labs.github.io/lyricslive95-widget/',
    repoUrl: 'https://github.com/live95labs/lyricslive95-widget',
  },
  {
    id: '02',
    name: 'LIVE95_DESKTOP.EXE',
    tag: 'WIN9X OS',
    desc: 'Interactive Windows 9x desktop environment with draggable beveled windows, Start menu, and Classic #008080 Teal / Vaporwave fusion.',
    stack: 'HTML / CSS / VANILLA JS',
    demoKey: 'win9x',
    liveUrl: './demos/win9x.html',
    displayUrl: 'https://live95labs.github.io/demos/win9x-desktop',
    repoUrl: 'https://github.com/live95labs',
  },
  {
    id: '03',
    name: 'SYNTH95_AUDIO.EXE',
    tag: 'WEB AUDIO',
    desc: 'Playable 16-bit Win95 vaporwave synthesizer with live oscilloscope canvas, 8-step arpeggiator, filter cutoff & playable keys.',
    stack: 'WEB AUDIO / WIN9X UI',
    demoKey: 'win9x',
    liveUrl: './demos/synth95.html',
    displayUrl: 'https://live95labs.github.io/demos/synth95-audio',
    repoUrl: 'https://github.com/live95labs',
  },
  {
    id: '04',
    name: 'WIN9X_KIT.DLL',
    tag: 'UI SYSTEM',
    desc: 'Interactive pure-CSS Win9x component library with live Vaporwave/Classic/Obsidian skins, chunked progress bar, modal spawner & CSS tokens.',
    stack: 'CSS TOKENS / WIN9X KIT',
    demoKey: 'win9x',
    liveUrl: './demos/win9x-kit.html',
    displayUrl: 'https://live95labs.github.io/demos/win9x-kit',
    repoUrl: 'https://github.com/live95labs',
  },
];

// ============================================================================
// 0B. LIVE95LABS SERVICES CATALOG (MODULAR 5-PILLAR PAYLOAD)
// ============================================================================
const SERVICES_CATALOG = [
  {
    id: '01',
    code: 'WEB // SEO',
    title: 'Web Design, Branding & SEO',
    desc: 'Custom small-business sites, logo modernization, and GA4/Search Console performance tracking.',
    tags: ['Custom Sites', 'Logo Modernization', 'GA4 + GSC'],
    wide: true,
  },
  {
    id: '02',
    code: 'AI // AUTO',
    title: 'AI & Automation Workflows',
    desc: 'Custom AI agents, automated content/deck pipelines, and privacy-first local LLM setups.',
    tags: ['AI Agents', 'Deck Pipelines', 'Local LLMs'],
    wide: true,
  },
  {
    id: '03',
    code: 'ANDROID // KT',
    title: 'Custom Android Development',
    desc: 'Lightweight, offline-first Kotlin apps and widgets built with Security by Design.',
    tags: ['Kotlin', 'Offline-First', 'Widgets'],
    wide: false,
  },
  {
    id: '04',
    code: 'CREATOR // LAB',
    title: 'Creator Growth & Monetization',
    desc: 'YouTube strategy, Stan Store builds, product launches, and community growth.',
    tags: ['YouTube', 'Stan Store', 'Launches'],
    wide: false,
  },
  {
    id: '05',
    code: 'SEC // AUDIT',
    title: 'Security & Tech Consulting',
    desc: 'Basic wireless/security auditing, architecture reviews, and technical workshops.',
    tags: ['Security Audits', 'Arch Reviews', 'Workshops'],
    wide: false,
  },
];

// ============================================================================
// 1. WEBGL HERO (WIN9X TEAL × VAPORWAVE) & STUDIO METADATA
// ============================================================================
const heroCanvas = document.getElementById('hero-canvas');
const heroEngine = initHeroCanvas(heroCanvas);

document.getElementById('year').textContent = new Date().getFullYear();

// Live UTC Studio Clock
const clockEl = document.getElementById('studio-clock');
function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toISOString().slice(11, 19) + ' UTC';
}
updateClock();
setInterval(updateClock, 1000);

// Audio Synth Toggle
const audioBtn = document.getElementById('audio-toggle');
const audioLabel = document.getElementById('audio-label');
audioBtn.addEventListener('click', () => {
  const on = sound.toggle();
  audioBtn.classList.toggle('on', on);
  audioBtn.setAttribute('aria-pressed', String(on));
  audioLabel.textContent = on ? 'SFX: ON' : 'SFX: OFF';
});

// ============================================================================
// 2. POPULATE LIVE95LABS WIN9X BUILDS (HERO WINDOW + SWISS DIRECTORY TABLE)
// ============================================================================
const heroWin9xList = document.getElementById('hero-win9x-list');
const heroWin9xDesc = document.getElementById('hero-win9x-desc');
const win9xIndex = document.getElementById('win9x-index');
let activeHeroBuild = LIVE95_BUILDS[0];

LIVE95_BUILDS.forEach((b, idx) => {
  // Hero interactive Win9x window rows
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'win9x-item' + (idx === 0 ? ' active' : '');
  btn.innerHTML = `
    <span class="w-idx">${b.id}</span>
    <span>
      <div class="w-name">${b.name}</div>
      <div class="w-sub">${b.stack}</div>
    </span>
    <span class="w-tag">${b.tag}</span>
  `;
  btn.addEventListener('click', () => {
    heroWin9xList.querySelectorAll('.win9x-item').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    activeHeroBuild = b;
    heroWin9xDesc.textContent = b.desc;
    sound.tick();
  });
  heroWin9xList.appendChild(btn);

  // Section 01 Swiss Brutalist Directory Table rows
  const row = document.createElement('div');
  row.className = 'swiss-row';
  row.innerHTML = `
    <div class="sr-num">${b.id}</div>
    <div class="sr-title">${b.name}</div>
    <div class="sr-desc">${b.desc}</div>
    <div class="sr-stack">${b.stack}</div>
    <div>
      <button class="tool-btn" type="button" data-load-build="${idx}">LOAD LIVE</button>
      <a class="tool-btn" href="${b.repoUrl}" target="_blank" rel="noopener">REPO ↗</a>
    </div>
  `;
  win9xIndex.appendChild(row);
});

heroWin9xDesc.textContent = activeHeroBuild.desc;

document.getElementById('hero-launch-win9x').addEventListener('click', () => {
  loadBuildIntoConsole(activeHeroBuild);
});

win9xIndex.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-load-build]');
  if (!btn) return;
  const build = LIVE95_BUILDS[Number(btn.dataset.loadBuild)];
  if (build) loadBuildIntoConsole(build);
});

function loadBuildIntoConsole(build) {
  if (build.demoKey && DEMOS[build.demoKey]) {
    loadDemo(build.demoKey, true, {
      src: build.liveUrl,
      displayUrl: build.displayUrl || build.liveUrl,
      title: build.name,
    });
  }
}

// ============================================================================
// 3. SCROLL PROGRESS, REVEAL OBSERVER & ACTIVE NAV SPY
// ============================================================================
const progressFill = document.getElementById('scroll-progress');
const navLinks = [...document.querySelectorAll('.hud-links a')];
const sections = ['matrix', 'win9x', 'capabilities', 'services', 'estimator', 'discovery']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;

  const mid = window.scrollY + window.innerHeight * 0.35;
  let activeId = '';
  for (const sec of sections) {
    if (sec.offsetTop <= mid) activeId = sec.id;
  }
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === activeId));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => {
  if (el.getBoundingClientRect().top > window.innerHeight * 0.96) {
    el.classList.add('reveal-pending');
    revealObs.observe(el);
  } else {
    el.classList.add('in');
  }
});

// ============================================================================
// 4. ARCHITECTURAL CROSSHAIR CURSOR (PAUSES OVER LIVE IFRAME)
// ============================================================================
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
const cursorLabel = document.getElementById('cursor-label');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && dot && ring) {
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let rx = cx;
  let ry = cy;
  let shown = false;

  window.addEventListener('pointermove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    if (!shown) {
      shown = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
  }, { passive: true });

  const loopCursor = () => {
    rx += (cx - rx) * 0.18;
    ry += (cy - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loopCursor);
  };
  loopCursor();

  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorLabel.textContent = el.dataset.cursor;
      ring.classList.add('active');
      sound.tick();
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('active');
    });
  });

  const stage = document.getElementById('console-stage');
  stage.addEventListener('mouseenter', () => document.body.classList.add('cursor-hidden'));
  stage.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hidden'));
}

// ============================================================================
// 5. THE LIVING STYLE MATRIX CONSOLE (5 LIVE SANDBOXES — WIN9X FIRST)
// ============================================================================
const DEMOS = {
  lyricslive: {
    file: 'https://live95labs.github.io/lyricslive95-widget/',
    url: 'https://live95labs.github.io/lyricslive95-widget/',
    accent: '#00f5d4',
    name: 'LIVE95LABS // LYRICSLIVE!-95.EXE',
    selectVal: 'Live95Labs Win9x OS / Vaporwave',
    desc: 'Live published flagship product by Live95Labs — an authentic Windows 95 synced lyrics widget for Android/Spotify with 90° bevels and retro idle screensaver.',
    swatches: [
      { name: 'Win95 Navy', hex: '#000080' },
      { name: 'Win95 Teal', hex: '#008080' },
      { name: 'Chrome Gray', hex: '#C0C0C0' },
      { name: 'Bevel Dark', hex: '#808080' },
    ],
    fonts: '<strong>MS Sans / Pixel-Crisp System UI</strong>Strict 90° 3D bevels and nearest-neighbor 16×16 icons.',
    fit: '<strong>Shipped Product:</strong>Live at live95labs.github.io/lyricslive95-widget — proving Live95Labs builds and ships real Windows 9x products.',
  },
  win9x: {
    file: './demos/win9x.html',
    url: 'https://live95labs.github.io/demos/win9x-desktop',
    accent: '#ff3cac',
    name: 'LIVE95LABS // WIN9X OS DECK',
    selectVal: 'Live95Labs Win9x OS / Vaporwave',
    desc: 'Authentic Windows 95 beveled windows, draggable titlebars, Start menu, and toggleable Classic #008080 Teal vs Vaporwave fusion.',
    swatches: [
      { name: 'Win95 Teal', hex: '#008080' },
      { name: 'Chrome Gray', hex: '#C0C0C0' },
      { name: 'Vapor Pink', hex: '#FF3CAC' },
      { name: 'Vapor Cyan', hex: '#00F5D4' },
    ],
    fonts: '<strong>Inter + IBM Plex Mono</strong>Crisp modern legibility paired with unmistakable 90s system UI monospace.',
    fit: '<strong>Best For:</strong>Indie Studios, Creative Technologists, Music/Culture Drops, Interactive Portfolios & Nostalgia Brands.',
  },
  swiss: {
    file: './demos/swiss.html',
    url: 'https://live95labs.github.io/demos/kunsthalle-09',
    accent: '#ff3b00',
    name: 'KUNSTHALLE 09 // SWISS BRUTALISM',
    selectVal: 'Editorial Swiss Brutalism',
    desc: 'Unapologetic structural grid lines, disciplined grotesque display typography, kinetic marquee, and instant light/dark polarity inversion.',
    swatches: [
      { name: 'Paper', hex: '#F2F1EC' },
      { name: 'Ink', hex: '#0D0D0D' },
      { name: 'Signal', hex: '#FF3B00' },
      { name: 'Rule', hex: '#1E1E1E' },
    ],
    fonts: '<strong>Archivo Black + Space Mono</strong>High-tension grotesque display locked to raw tabular data.',
    fit: '<strong>Best For:</strong>Architecture Firms, Cultural Institutions, Creative Agencies, Design Studios & Media.',
  },
  cyberpunk: {
    file: './demos/cyberpunk.html',
    url: 'https://live95labs.github.io/demos/neuralis-aero-x',
    accent: '#00f0ff',
    name: 'NEURALIS // CYBERPUNK HUD',
    selectVal: 'Cyberpunk Glassmorphism HUD',
    desc: 'Deep atmospheric glassmorphism with real-time LiDAR radar canvas, scanline framing, and interactive command diagnostics.',
    swatches: [
      { name: 'Void', hex: '#04060D' },
      { name: 'Cyan', hex: '#00F0FF' },
      { name: 'Plasma', hex: '#FF007A' },
      { name: 'Volt', hex: '#B8FF00' },
    ],
    fonts: '<strong>Orbitron + JetBrains Mono</strong>Geometric sci-fi display paired with precision telemetry monospace.',
    fit: '<strong>Best For:</strong>AI Platforms, Robotics, Gaming, Spatial Computing, FinTech & Web3 Flagships.',
  },
  luxury: {
    file: './demos/luxury.html',
    url: 'https://live95labs.github.io/demos/maison-vela',
    accent: '#d4b175',
    name: 'MAISON VÉLA // QUIET LUXURY',
    selectVal: 'Ultra-Clean Quiet Luxury',
    desc: 'Architectural restraint, warm alabaster paper tones, champagne gold accents, generous breathing room, and a smoothly sweeping live timepiece.',
    swatches: [
      { name: 'Alabaster', hex: '#F6F3ED' },
      { name: 'Espresso', hex: '#181614' },
      { name: 'Gold', hex: '#A98752' },
      { name: 'Stone', hex: '#EFEBE2' },
    ],
    fonts: '<strong>Cormorant Garamond + Inter Light</strong>Refined editorial serifs balanced by ultra-tracked micro-labels.',
    fit: '<strong>Best For:</strong>Luxury Retail, Hospitality, Private Wealth, Boutique Fragrance, Horology & Real Estate.',
  },
  neobrutalist: {
    file: './demos/neobrutalist.html',
    url: 'https://live95labs.github.io/demos/juicy-pop-lab',
    accent: '#ffe600',
    name: 'JUICY.POP // NEOBRUTALIST POP',
    selectVal: 'Playful Neobrutalist Pop',
    desc: 'Chunky 3px strokes, tactile offset shadows that depress on click, saturated primary pops, sticker confetti physics, and interactive hype sliders.',
    swatches: [
      { name: 'Acid', hex: '#FFE600' },
      { name: 'Coral', hex: '#FF5470' },
      { name: 'Violet', hex: '#7F5AF0' },
      { name: 'Mint', hex: '#2CB67D' },
    ],
    fonts: '<strong>Bricolage Grotesque + Space Grotesk</strong>Expressive chunky display built for high-energy consumer brands.',
    fit: '<strong>Best For:</strong>Consumer Apps, D2C Drops, Creator Brands, SaaS Challengers & Community Platforms.',
  },
  localtrade: {
    file: './demos/local-trade.html',
    url: 'https://live95labs.github.io/demos/apex-rigging-co',
    accent: '#f59e0b',
    name: 'APEX RIGGING CO. // LOCAL TRADE',
    selectVal: 'Local Trade / B2B Lead-Gen',
    desc: 'High-converting Swiss local-service architecture engineered for Google AI Overviews, Organic, and Map Pack capture—with click-to-call telemetry, fast-quote lead form, and live JSON-LD inspector.',
    swatches: [
      { name: 'Stone', hex: '#F4F3EF' },
      { name: 'Steel', hex: '#0F172A' },
      { name: 'Safety', hex: '#F59E0B' },
      { name: 'Verify', hex: '#059669' },
    ],
    fonts: '<strong>Inter ExtraBold + JetBrains Mono</strong>Immediate above-the-fold scannability paired with structured local dispatch data.',
    fit: '<strong>Best For:</strong>Commercial Trades, Contractors, Industrial Services, Multi-Location B2B & Local SEO Retainers.',
  },
};

let currentDemoKey = 'lyricslive';
const demoFrame = document.getElementById('demo-frame');
const consoleUrl = document.getElementById('console-url');
const openTabLink = document.getElementById('open-tab-link');
const eventFeed = document.getElementById('event-feed');
const consoleStage = document.getElementById('console-stage');
const viewportReadout = document.getElementById('viewport-readout');
const consoleBody = document.getElementById('console-body');
const matrixConsole = document.getElementById('matrix-console');

function renderDNA(demo) {
  document.getElementById('dna-name').textContent = demo.name;
  document.getElementById('dna-desc').textContent = demo.desc;
  document.getElementById('dna-fonts').innerHTML = demo.fonts;
  document.getElementById('dna-fit').innerHTML = demo.fit;

  const swWrap = document.getElementById('dna-swatches');
  swWrap.innerHTML = '';
  demo.swatches.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-chip';
    btn.innerHTML = `<span class="swatch-box" style="background:${s.hex}"></span><span>${s.hex}</span>`;
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(s.hex).catch(() => {});
      const span = btn.querySelector('span:last-child');
      span.textContent = 'COPIED!';
      sound.tick();
      setTimeout(() => { span.textContent = s.hex; }, 900);
    });
    swWrap.appendChild(btn);
  });
}

function loadDemo(key, scrollIntoView = false, override = null) {
  const demo = DEMOS[key];
  if (!demo) return;
  currentDemoKey = key;

  document.querySelectorAll('.style-tab').forEach((t) => {
    const active = t.dataset.demo === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });

  const targetSrc = override?.src || demo.file;
  const targetUrl = override?.displayUrl || demo.url;
  const targetTitle = override?.title || demo.name;

  demoFrame.classList.add('switching');
  setTimeout(() => {
    demoFrame.src = targetSrc;
    demoFrame.onload = () => demoFrame.classList.remove('switching');
    setTimeout(() => demoFrame.classList.remove('switching'), 350);
  }, 100);

  consoleUrl.textContent = targetUrl;
  openTabLink.href = targetSrc;
  renderDNA(demo);
  heroEngine.setAccent(demo.accent);
  sound.switchStyle();

  eventFeed.textContent = `● LOADED ${targetTitle} — CLICK & INTERACT INSIDE`;
  eventFeed.classList.remove('pulse');

  if (scrollIntoView) {
    document.getElementById('matrix').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

renderDNA(DEMOS.lyricslive);

document.querySelectorAll('.style-tab').forEach((tab) => {
  tab.addEventListener('click', () => loadDemo(tab.dataset.demo));
});

// Viewport Size Switcher
const vpLabels = {
  desktop: 'VIEWPORT: 100% FLUID · ISOLATED RUNTIME',
  tablet: 'VIEWPORT: 768px TABLET · LIVE RESPONSIVE',
  mobile: 'VIEWPORT: 390px MOBILE · LIVE RESPONSIVE',
};
document.querySelectorAll('.vp-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.vp-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const vp = btn.dataset.vp;
    consoleStage.dataset.vp = vp;
    viewportReadout.textContent = vpLabels[vp];
    sound.click();
  });
});

// DNA Inspector Toggle
const inspectBtn = document.getElementById('inspect-btn');
inspectBtn.addEventListener('click', () => {
  const open = consoleBody.classList.toggle('inspect-open');
  inspectBtn.classList.toggle('active', open);
  inspectBtn.textContent = open ? 'CLOSE DNA' : 'INSPECT DNA';
  sound.click();
});

// Fullscreen Console Toggle
const fsBtn = document.getElementById('fullscreen-btn');
function setFullscreen(open) {
  matrixConsole.classList.toggle('fullscreen', open);
  fsBtn.classList.toggle('active', open);
  fsBtn.textContent = open ? 'EXIT EXPAND' : 'EXPAND';
  document.body.style.overflow = open ? 'hidden' : '';
}
fsBtn.addEventListener('click', () => {
  setFullscreen(!matrixConsole.classList.contains('fullscreen'));
  sound.click();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && matrixConsole.classList.contains('fullscreen')) {
    setFullscreen(false);
  }
});

// "Build in this style" button inside DNA Drawer
document.getElementById('dna-use-style').addEventListener('click', () => {
  setFullscreen(false);
  const demo = DEMOS[currentDemoKey];
  document.getElementById('f-style').value = demo.selectVal;
  document.getElementById('discovery').scrollIntoView({ behavior: 'smooth' });
  sound.chime();
});

// Real-time interaction telemetry from inside all 5 mini-sites
let eventTimer = null;
window.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'P95_DEMO_EVENT') return;
  eventFeed.textContent = `⚡ LIVE INTERACTION [${e.data.demo.toUpperCase()}]: ${e.data.label}`;
  eventFeed.classList.add('pulse');
  sound.tick();
  clearTimeout(eventTimer);
  eventTimer = setTimeout(() => eventFeed.classList.remove('pulse'), 1800);
});

// ============================================================================
// 6. CAPABILITIES MICRO-INTERACTIONS
// ============================================================================
document.querySelectorAll('.bento-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// Animated Vaporwave Waveform Bars
const waveWrap = document.getElementById('wave-bars');
if (waveWrap) {
  for (let i = 0; i < 20; i++) {
    const bar = document.createElement('span');
    bar.style.animationDelay = `-${(i * 0.16).toFixed(2)}s`;
    bar.style.animationDuration = `${(1.15 + (i % 5) * 0.22).toFixed(2)}s`;
    waveWrap.appendChild(bar);
  }
}

// Live Token Morph Test
const tokenStyles = {
  win9x: {
    bg: '#c0c0c0',
    border: '2px solid #ffffff',
    radius: '0px',
    shadow: 'inset -1px -1px 0 #808080, 4px 4px 0 #000000',
    color: '#111111',
    badgeBg: '#008080',
    badgeColor: '#ffffff',
    badgeText: 'WIN9X UI',
  },
  swiss: {
    bg: '#f2f1ec',
    border: '2px solid #0d0d0d',
    radius: '0px',
    shadow: 'none',
    color: '#0d0d0d',
    badgeBg: '#ff3b00',
    badgeColor: '#ffffff',
    badgeText: 'SWISS GRID',
  },
  cyber: {
    bg: 'rgba(0, 240, 255, 0.08)',
    border: '1px solid #00f0ff',
    radius: '0px',
    shadow: '0 0 24px rgba(0,240,255,0.22)',
    color: '#e6f6ff',
    badgeBg: '#00f0ff',
    badgeColor: '#04060d',
    badgeText: 'CYBER HUD',
  },
  lux: {
    bg: '#f6f3ed',
    border: '1px solid #a98752',
    radius: '0px',
    shadow: '0 10px 28px rgba(0,0,0,0.25)',
    color: '#181614',
    badgeBg: '#181614',
    badgeColor: '#f6f3ed',
    badgeText: 'ATELIER',
  },
  neo: {
    bg: '#ffe600',
    border: '3px solid #111111',
    radius: '0px',
    shadow: '5px 5px 0 #ff5470',
    color: '#111111',
    badgeBg: '#7f5af0',
    badgeColor: '#ffffff',
    badgeText: 'NEOBRUTAL',
  },
};

const tokenSample = document.getElementById('token-sample');
const tsBadge = document.getElementById('ts-badge');
document.querySelectorAll('.tok-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tok-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const s = tokenStyles[btn.dataset.tok];
    tokenSample.style.background = s.bg;
    tokenSample.style.border = s.border;
    tokenSample.style.borderRadius = s.radius;
    tokenSample.style.boxShadow = s.shadow;
    tokenSample.style.color = s.color;
    tsBadge.style.background = s.badgeBg;
    tsBadge.style.color = s.badgeColor;
    tsBadge.textContent = s.badgeText;
    sound.tick();
  });
});

// ============================================================================
// 7. INTERACTIVE SCOPE & INVESTMENT ESTIMATOR
// ============================================================================
const estState = {
  type: { label: 'Flagship Landing Page', price: 2250, weeks: 2, val: 'landing', mode: 'fixed' },
  tier: { label: 'Win9x / Kinetic Editorial', mult: 1.25, extraWeeks: 1, val: 'kinetic' },
  speed: { label: 'Standard Sprint', mult: 1, speedMult: 1, val: 'standard' },
  addons: new Map([['Design System & Tokens', { price: 900, weeks: 1 }]]),
};

let latestScopeSummary = '';

function recalcEstimate() {
  const addonNames = [...estState.addons.keys()];
  const isRetainer = estState.type.val === 'retainer' || estState.type.mode === 'retainer';

  let priceText = '';
  let timeText = '';

  if (isRetainer) {
    priceText = 'CUSTOM / MONTHLY RETAINER';
    timeText = 'ON-DEMAND SPRINT';
  } else {
    let addonPrice = 0;
    let addonWeeks = 0;
    estState.addons.forEach((v) => {
      addonPrice += Number(v.price) || 0;
      addonWeeks += Number(v.weeks) || 0;
    });

    const basePrice = Number(estState.type.price) || 0;
    const tierMult = Number(estState.tier.mult) || 1;
    const speedMultPrice = Number(estState.speed.mult) || 1;
    const base = (basePrice * tierMult + addonPrice) * speedMultPrice;
    const low = Math.max(500, Math.round(base / 100) * 100);
    const high = Math.max(low + 200, Math.round((base * 1.24) / 100) * 100);

    const baseWeeks = Number(estState.type.weeks) || 1;
    const tierWeeks = Number(estState.tier.extraWeeks) || 0;
    const speedMultTime = Number(estState.speed.speedMult) || 1;
    const rawWeeks = (baseWeeks + tierWeeks + addonWeeks) * speedMultTime;
    const wMin = Math.max(1, Math.round(rawWeeks));
    const wMax = wMin + 1;

    const fmt = (n) => '$' + n.toLocaleString('en-US');
    priceText = `${fmt(low)} – ${fmt(high)}`;
    timeText = `${wMin} – ${wMax} Weeks`;
  }

  document.getElementById('est-price').textContent = priceText;
  document.getElementById('est-timeline').textContent = `ESTIMATED DELIVERY: ${timeText.toUpperCase()}`;
  document.getElementById('lbl-type').textContent = estState.type.label.toUpperCase();
  document.getElementById('lbl-tier').textContent = estState.tier.label.toUpperCase();
  document.getElementById('lbl-speed').textContent = estState.speed.label.toUpperCase();
  document.getElementById('lbl-addons').textContent = `${estState.addons.size} SELECTED`;

  document.getElementById('sum-type').textContent = estState.type.label;
  document.getElementById('sum-tier').textContent = estState.tier.label;
  document.getElementById('sum-speed').textContent = isRetainer ? 'On-Demand Retainer' : estState.speed.label;
  document.getElementById('sum-addons').textContent = addonNames.length ? addonNames.join(', ') : 'None';

  const stacks = [];
  if (isRetainer) {
    stacks.push('Lean Static / Astro', 'White-Label Pitch Builds', 'LocalBusiness JSON-LD', 'GA4 + GSC Auto-Reports');
  } else if (estState.type.val === 'localseo') {
    stacks.push('Hub-and-Spoke Static HTML', 'LocalBusiness JSON-LD', 'GA4 + GTM Events', 'GSC Reporting');
  } else if (estState.type.val === 'webapp') {
    stacks.push('Next.js / React', 'TypeScript', 'Win9x / Swiss CSS');
  } else if (estState.type.val === 'commerce') {
    stacks.push('Headless Commerce', 'Stripe', 'Edge Cache');
  } else {
    stacks.push('Static / Astro / Next.js', 'Zero-Bloat ES Modules');
  }

  if (estState.tier.val === 'webgl' || estState.addons.has('Custom GLSL Shaders')) stacks.push('WebGL2 / GLSL');
  if (estState.addons.has('Win9x Interactive OS Mode')) stacks.push('Live95 Win9x Engine');
  if (estState.addons.has('Headless CMS')) stacks.push('Sanity CMS');
  if (estState.addons.has('3-Layer Local SEO & JSON-LD Schema') && !stacks.includes('LocalBusiness JSON-LD')) {
    stacks.push('LocalBusiness JSON-LD');
  }
  if (estState.addons.has('GA4 / GSC Setup & Automated Reporting') && !stacks.includes('GA4 + GTM Events')) {
    stacks.push('GA4 + GSC Auto-Reports');
  }
  if (estState.addons.has('Existing Site Audit & 301 Redirect Map')) stacks.push('301 Redirect Map');
  if (!isRetainer) stacks.push('GitHub Pages / Edge CDN');

  document.getElementById('est-stack').innerHTML = stacks
    .map((s) => `<span class="stack-tag">${s}</span>`)
    .join('');

  latestScopeSummary = isRetainer
    ? `${estState.type.label} (${priceText}, ${timeText})${addonNames.length ? ' + ' + addonNames.join(', ') : ''}`
    : `${estState.type.label} · ${estState.tier.label} (${priceText}, ${timeText})${
        addonNames.length ? ' + ' + addonNames.join(', ') : ''
      }`;
}

function selectArchitectureCard(val) {
  const typeGrid = document.querySelector('.choice-grid[data-group="type"]');
  if (!typeGrid) return;
  const target = typeGrid.querySelector(`.choice-card[data-val="${val}"]`);
  if (!target) return;
  typeGrid.querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
  target.classList.add('selected');
  estState.type = {
    val: target.dataset.val,
    label: target.dataset.label,
    price: Number(target.dataset.price) || 0,
    weeks: Number(target.dataset.weeks) || 0,
    mode: target.dataset.mode || 'fixed',
  };
  recalcEstimate();
}

document.querySelectorAll('.choice-grid').forEach((grid) => {
  const group = grid.dataset.group;
  grid.querySelectorAll('.choice-card').forEach((card) => {
    card.addEventListener('click', () => {
      grid.querySelectorAll('.choice-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      if (group === 'type') {
        estState.type = {
          val: card.dataset.val,
          label: card.dataset.label,
          price: Number(card.dataset.price) || 0,
          weeks: Number(card.dataset.weeks) || 0,
          mode: card.dataset.mode || 'fixed',
        };
      } else if (group === 'tier') {
        estState.tier = {
          val: card.dataset.val,
          label: card.dataset.label,
          mult: Number(card.dataset.mult) || 1,
          extraWeeks: Number(card.dataset.extraweeks) || 0,
        };
      } else if (group === 'speed') {
        estState.speed = {
          val: card.dataset.val,
          label: card.dataset.label,
          mult: Number(card.dataset.mult) || 1,
          speedMult: Number(card.dataset.speedmult) || 1,
        };
      }
      recalcEstimate();
      sound.click();
    });
  });
});

document.querySelectorAll('.addon-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const name = pill.dataset.addon;
    if (estState.addons.has(name)) {
      estState.addons.delete(name);
      pill.classList.remove('selected');
    } else {
      estState.addons.set(name, { price: Number(pill.dataset.price) || 0, weeks: Number(pill.dataset.weeks) || 0 });
      pill.classList.add('selected');
    }
    recalcEstimate();
    sound.tick();
  });
});

recalcEstimate();

// Carry Scope into Discovery Call Booking
const scopeBanner = document.getElementById('scope-banner');
const scopeBannerText = document.getElementById('scope-banner-text');
let attachedScope = '';

function attachScopeAndScroll(scopeText) {
  attachedScope = scopeText;
  scopeBannerText.textContent = `ATTACHED SCOPE: ${attachedScope}`;
  scopeBanner.classList.remove('hidden');
  document.getElementById('discovery').scrollIntoView({ behavior: 'smooth' });
  sound.chime();
}

document.getElementById('carry-scope-btn').addEventListener('click', () => {
  attachScopeAndScroll(latestScopeSummary);
});

const agencyCtaBtn = document.getElementById('agency-cta-btn');
if (agencyCtaBtn) {
  agencyCtaBtn.addEventListener('click', () => {
    selectArchitectureCard('retainer');
    attachScopeAndScroll(latestScopeSummary);
  });
}

// ============================================================================
// 7B. RENDER LIVE95LABS SERVICES CATALOG (5 CORE PILLARS)
// ============================================================================
const servicesGrid = document.getElementById('services-grid');
if (servicesGrid) {
  SERVICES_CATALOG.forEach((srv) => {
    const card = document.createElement('article');
    card.className = 'service-card' + (srv.wide ? ' wide' : '');
    card.innerHTML = `
      <div>
        <div class="srv-head">
          <span class="srv-num">${srv.id} // PILLAR</span>
          <span class="srv-code">${srv.code}</span>
        </div>
        <h3>${srv.title}</h3>
        <p>${srv.desc}</p>
      </div>
      <div class="srv-foot">
        <div class="srv-tags">
          ${srv.tags.map((t) => `<span class="stack-tag">${t}</span>`).join('')}
        </div>
        <button class="tool-btn" type="button" data-inquire-service="${srv.title}">INQUIRE →</button>
      </div>
    `;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    servicesGrid.appendChild(card);
  });

  servicesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inquire-service]');
    if (!btn) return;
    attachScopeAndScroll(`Service Inquiry: ${btn.dataset.inquireService}`);
  });
}

document.getElementById('clear-scope-btn').addEventListener('click', () => {
  attachedScope = '';
  scopeBanner.classList.add('hidden');
  sound.tick();
});

// ============================================================================
// 8. DISCOVERY CALL BOOKING ENGINE + .ICS CALENDAR GENERATOR
// ============================================================================
const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
document.getElementById('tz-display').textContent = tz.replace('_', ' ');

const dateStrip = document.getElementById('date-strip');
const upcomingDates = [];
const probe = new Date();
probe.setDate(probe.getDate() + 1);
while (upcomingDates.length < 5) {
  const dow = probe.getDay();
  if (dow !== 0 && dow !== 6) {
    upcomingDates.push(new Date(probe));
  }
  probe.setDate(probe.getDate() + 1);
}

let selectedDate = upcomingDates[0];
let selectedTime = '09:30';

const dtLabel = document.getElementById('selected-datetime-label');
function updateDateTimeLabel() {
  const fmt = selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  dtLabel.textContent = `${fmt.toUpperCase()} · ${selectedTime}`;
}

upcomingDates.forEach((d, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'date-pill' + (idx === 0 ? ' selected' : '');
  const wk = d.toLocaleDateString('en-US', { weekday: 'short' });
  const mo = d.toLocaleDateString('en-US', { month: 'short' });
  btn.innerHTML = `<div class="dp-day">${wk} · ${mo}</div><div class="dp-num">${d.getDate()}</div>`;
  btn.addEventListener('click', () => {
    dateStrip.querySelectorAll('.date-pill').forEach((p) => p.classList.remove('selected'));
    btn.classList.add('selected');
    selectedDate = d;
    updateDateTimeLabel();
    sound.tick();
  });
  dateStrip.appendChild(btn);
});

document.querySelectorAll('.slot-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTime = btn.dataset.time;
    updateDateTimeLabel();
    sound.tick();
  });
});
updateDateTimeLabel();

// TODO: Swap for studio email alias if desired
const STUDIO_EMAIL = 'lyricswidget95@proton.me';
const copyEmailBtn = document.getElementById('copy-email-btn');
copyEmailBtn.addEventListener('click', () => {
  navigator.clipboard?.writeText(STUDIO_EMAIL).catch(() => {});
  copyEmailBtn.textContent = 'COPIED ✓';
  sound.tick();
  setTimeout(() => { copyEmailBtn.textContent = 'COPY EMAIL'; }, 1400);
});

const bookingForm = document.getElementById('booking-form');
const bookingPass = document.getElementById('booking-pass');
const mailtoBriefBtn = document.getElementById('mailto-brief-btn');
let lastBooking = null;

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const style = document.getElementById('f-style').value;
  const siteUrl = document.getElementById('f-url').value.trim();
  const notes = document.getElementById('f-notes').value.trim();
  const ref = 'P95-' + Math.floor(1000 + Math.random() * 9000);

  const dateFmt = selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const when = `${dateFmt} at ${selectedTime} (${tz})`;

  lastBooking = { ref, name, email, style, siteUrl, notes, date: selectedDate, time: selectedTime, scope: attachedScope || 'Custom Discovery Scope' };

  document.getElementById('pass-ref').textContent = `● MISSION BRIEF CONFIRMED // REF #${ref}`;
  document.getElementById('pass-name').textContent = name.split(' ')[0] || name;
  document.getElementById('pass-email').textContent = email;
  document.getElementById('pass-when').textContent = when;
  document.getElementById('pass-style').textContent = style;
  document.getElementById('pass-scope').textContent = lastBooking.scope;

  const subject = encodeURIComponent(`[PROTOCOL 95 // ${ref}] Discovery Call — ${name}`);
  const body = encodeURIComponent(
    [
      `Reference: ${ref}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Requested Slot: ${when}`,
      `Favorite Aesthetic: ${style}`,
      `Attached Scope: ${lastBooking.scope}`,
      siteUrl ? `Current Site: ${siteUrl}` : '',
      notes ? `\nProject Vision:\n${notes}` : '',
    ].filter(Boolean).join('\n')
  );
  mailtoBriefBtn.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;

  bookingForm.style.display = 'none';
  scopeBanner.classList.add('hidden');
  bookingPass.classList.add('show');
  sound.chime();
});

document.getElementById('rebook-btn').addEventListener('click', () => {
  bookingPass.classList.remove('show');
  bookingForm.style.display = '';
  bookingForm.reset();
  sound.click();
});

document.getElementById('download-ics-btn').addEventListener('click', () => {
  if (!lastBooking) return;
  const [hh, mm] = lastBooking.time.split(':').map(Number);
  const start = new Date(lastBooking.date);
  start.setHours(hh, mm, 0, 0);
  const end = new Date(start.getTime() + 30 * 60000);
  const toIcsDate = (dt) => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PROTOCOL 95 by Live95Labs//Discovery Call//EN',
    'BEGIN:VEVENT',
    `UID:${lastBooking.ref}@live95labs.github.io`,
    `ORGANIZER;CN=PROTOCOL 95 (Live95Labs):mailto:${STUDIO_EMAIL}`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(start)}`,
    `DTEND:${toIcsDate(end)}`,
    `SUMMARY:PROTOCOL 95 (Live95Labs) — 30-Min Web Design Discovery Call`,
    `DESCRIPTION:Ref ${lastBooking.ref}\\nAesthetic: ${lastBooking.style}\\nScope: ${lastBooking.scope}\\nContact: ${STUDIO_EMAIL}`,
    'LOCATION:PROTOCOL 95 Private Video Room',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `PROTOCOL95-Discovery-Call-${lastBooking.ref}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  sound.click();
});

// ============================================================================
// 9. WIN9X WINDOW MINIMIZE → RIGHT FLOATING CALL BUBBLE
// ============================================================================
const callDock = document.getElementById('floating-call-dock');
const cbWinName = document.getElementById('cb-win-name');
const cbRestoreBtn = document.getElementById('cb-restore-btn');
const cbBookBtn = document.getElementById('cb-book-btn');
const minimizedStack = [];

function getWindowLabel(winEl) {
  const raw = winEl.querySelector('.win-bar-title')?.textContent || 'WINDOW.EXE';
  const cleaned = raw.replace(/^■\s*/, '').replace(/^C:\\LIVE95LABS\\/i, '').split('—')[0].trim();
  return cleaned || 'WINDOW.EXE';
}

function syncCallDock() {
  if (!callDock) return;
  if (minimizedStack.length === 0) {
    callDock.classList.remove('show');
    return;
  }
  const latest = minimizedStack[minimizedStack.length - 1];
  const label = getWindowLabel(latest);
  cbWinName.textContent = minimizedStack.length > 1 ? `${label} (+${minimizedStack.length - 1})` : label;
  callDock.classList.add('show');
}

function minimizeWindow(winEl) {
  if (!winEl || winEl.classList.contains('minimized')) return;
  winEl.classList.add('minimized');
  const idx = minimizedStack.indexOf(winEl);
  if (idx !== -1) minimizedStack.splice(idx, 1);
  minimizedStack.push(winEl);
  syncCallDock();
  sound.click();
}

function restoreWindow(winEl) {
  if (!winEl) return;
  winEl.classList.remove('minimized');
  const idx = minimizedStack.indexOf(winEl);
  if (idx !== -1) minimizedStack.splice(idx, 1);
  syncCallDock();
  sound.tick();
}

document.querySelectorAll('[data-win-action="min"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const winEl = btn.closest('.win-frame');
    if (!winEl) return;
    if (winEl.classList.contains('minimized')) {
      restoreWindow(winEl);
    } else {
      minimizeWindow(winEl);
    }
  });
});

document.querySelectorAll('[data-win-action="restore"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const winEl = btn.closest('.win-frame');
    if (winEl && winEl.classList.contains('minimized')) {
      restoreWindow(winEl);
    }
  });
});

if (cbRestoreBtn) {
  cbRestoreBtn.addEventListener('click', () => {
    const latest = minimizedStack[minimizedStack.length - 1];
    if (!latest) return;
    restoreWindow(latest);
    latest.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

if (cbBookBtn) {
  cbBookBtn.addEventListener('click', () => {
    const bookingWin = document.getElementById('booking-form')?.closest('.win-frame');
    if (bookingWin && bookingWin.classList.contains('minimized')) {
      restoreWindow(bookingWin);
    }
    sound.chime();
  });
}
