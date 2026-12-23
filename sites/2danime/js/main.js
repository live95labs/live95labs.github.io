import { LivingWorldEngine } from './worldEngine.js';
import { AmbientAudioEngine } from './audioEngine.js';

const SCENE_COUNT = 5;
const BIOME_META = [
  { id: 'dawn', label: 'Dawn Meadow' },
  { id: 'craft', label: 'Whispering Orchard' },
  { id: 'chronicles', label: 'Lantern Valley' },
  { id: 'starlight', label: 'Starlight Ridge' },
  { id: 'lighthouse', label: 'Windmill Lighthouse' },
];

const CHRONICLE_DATA = {
  'lantern-express': {
    tag: 'Interactive Short Film · 2026',
    title: 'The Paper Lantern Express',
    summary:
      'Set aboard a twilight narrow-gauge train gliding across cumulus viaducts, visitors adjust carriage lantern warmth, lean out windows to catch drifting paper wishes, and steer the locomotive through three musical cloud stations.',
    meta: [
      { label: 'Medium', value: '2D Canvas & SVG' },
      { label: 'Runtime', value: '6 min Interactive' },
      { label: 'Score', value: 'Live Felt Piano' },
    ],
  },
  'foxglove-rain': {
    tag: 'Web Folklore · 2026',
    title: 'Foxglove & Monsoon',
    summary:
      'An emerald monsoon drifts across a hillside botanical garden. Visitors hold a golden paper umbrella over a wandering red fox — unlocking hidden firefly clearings, frog choruses, and hand-painted watercolor marginalia.',
    meta: [
      { label: 'Medium', value: 'WebGL + Ink Sprites' },
      { label: 'Weather', value: 'Audio-Reactive Rain' },
      { label: 'Awards', value: 'FWA & Site of Day' },
    ],
  },
  cloudkeeper: {
    tag: 'Ambient Sky Toy · 2025',
    title: "Cloudkeeper's Almanac",
    summary:
      'A meditative browser sanctuary with no scores or timers. Sculpt passing clouds with gentle sweeps, release miniature paper gliders into warm updrafts, and tune brass wind chimes suspended between floating islands.',
    meta: [
      { label: 'Medium', value: 'Generative Web Audio' },
      { label: 'Physics', value: 'Soft Fluid Breeze' },
      { label: 'Visitors', value: '180k+ Wanderers' },
    ],
  },
};

// DOM References
const skyCanvas = document.getElementById('sky-world-canvas');
const groundCanvas = document.getElementById('ground-world-canvas');
const viewport = document.getElementById('viewport');
const track = document.getElementById('horizontal-track');
const sceneInners = Array.from(document.querySelectorAll('.scene-inner'));
const navPills = Array.from(document.querySelectorAll('.trail-pill'));
const jumpTriggers = Array.from(document.querySelectorAll('[data-jump]'));
const hudFill = document.getElementById('hud-fill');
const hudTraveler = document.getElementById('hud-traveler');
const biomeLabel = document.getElementById('biome-label');
const windReadout = document.getElementById('wind-readout');
const gustBtn = document.getElementById('gust-btn');
const audioBtn = document.getElementById('audio-btn');
const audioLabel = audioBtn.querySelector('.audio-label');
const heroCraneBtn = document.getElementById('hero-crane-btn');
const prevBtn = document.getElementById('prev-scene');
const nextBtn = document.getElementById('next-scene');
const craneForm = document.getElementById('crane-form');
const craneStatus = document.getElementById('crane-status');

// Modal refs
const modal = document.getElementById('chronicle-modal');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalMeta = document.getElementById('modal-meta');
const modalCraneBtn = document.getElementById('modal-crane-btn');

// Initialize Living World & Optional Generative Audio
const world = new LivingWorldEngine(skyCanvas, groundCanvas);
const audio = new AmbientAudioEngine();

// Camera state (smooth horizontal inertia)
let maxScroll = Math.max(1, window.innerWidth * (SCENE_COUNT - 1));
let targetX = 0;
let currentX = 0;
let activeSceneIndex = 0;

function clampScroll(val) {
  return Math.max(0, Math.min(maxScroll, val));
}

function jumpToScene(index) {
  const safeIndex = Math.max(0, Math.min(SCENE_COUNT - 1, index));
  targetX = safeIndex * window.innerWidth;
  audio.playChime(safeIndex);
}

function syncResize() {
  const ratio = maxScroll > 0 ? targetX / maxScroll : 0;
  maxScroll = Math.max(1, window.innerWidth * (SCENE_COUNT - 1));
  targetX = clampScroll(ratio * maxScroll);
  currentX = targetX;
  world.resize();
}

window.addEventListener('resize', syncResize);

// 1. Vertical & Horizontal Wheel -> Smooth Side-Scrolling
window.addEventListener(
  'wheel',
  (e) => {
    if (!modal.hidden) return;
    e.preventDefault();
    const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    targetX = clampScroll(targetX + dominantDelta * 1.15);
  },
  { passive: false }
);

// 2. Click-and-Drag Panning + Ambient Click-to-Gust
let isDragging = false;
let dragStartX = 0;
let dragStartTarget = 0;
let dragMoved = 0;

function isInteractiveTarget(el) {
  return Boolean(
    el.closest('button, a, input, textarea, select, label, .diorama-card, .modal-sheet, .crane-card')
  );
}

viewport.addEventListener('pointerdown', (e) => {
  if (!modal.hidden || isInteractiveTarget(e.target)) return;
  isDragging = true;
  dragStartX = e.clientX;
  dragStartTarget = targetX;
  dragMoved = 0;
  viewport.classList.add('is-dragging');
});

window.addEventListener('pointermove', (e) => {
  world.setPointer(e.clientX, e.clientY);
  if (!isDragging) return;
  const dx = e.clientX - dragStartX;
  dragMoved = Math.max(dragMoved, Math.abs(dx));
  targetX = clampScroll(dragStartTarget - dx * 1.35);
});

window.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  viewport.classList.remove('is-dragging');
  // Short click on open meadow/sky stirs a wind gust & leaves!
  if (dragMoved < 7 && !isInteractiveTarget(e.target)) {
    world.triggerGust(e.clientX, e.clientY, 1.2);
    audio.playChime();
  }
});

// Touch swipe support for mobile devices
let touchStartX = 0;
let touchStartTarget = 0;
viewport.addEventListener(
  'touchstart',
  (e) => {
    if (!modal.hidden || isInteractiveTarget(e.target)) return;
    touchStartX = e.touches[0].clientX;
    touchStartTarget = targetX;
  },
  { passive: true }
);

viewport.addEventListener(
  'touchmove',
  (e) => {
    if (!modal.hidden || isInteractiveTarget(e.target)) return;
    const dx = e.touches[0].clientX - touchStartX;
    targetX = clampScroll(touchStartTarget - dx * 1.4);
  },
  { passive: true }
);

// 3. Keyboard Navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) {
    closeModal();
    return;
  }
  if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    e.preventDefault();
    jumpToScene(activeSceneIndex + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    jumpToScene(activeSceneIndex - 1);
  } else if (e.key.toLowerCase() === 'g') {
    world.triggerGust(window.innerWidth * 0.45, window.innerHeight * 0.5, 1.5);
    audio.playGustChord();
  }
});

// 4. Navigation Controls
for (const el of jumpTriggers) {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const idx = Number(el.dataset.jump);
    if (!Number.isNaN(idx)) jumpToScene(idx);
  });
}

prevBtn.addEventListener('click', () => jumpToScene(activeSceneIndex - 1));
nextBtn.addEventListener('click', () => jumpToScene(activeSceneIndex + 1));

gustBtn.addEventListener('click', () => {
  world.triggerGust(window.innerWidth * 0.35, window.innerHeight * 0.55, 1.65);
  audio.playGustChord();
});

audioBtn.addEventListener('click', () => {
  const on = audio.toggle();
  audioBtn.setAttribute('aria-pressed', String(on));
  audioLabel.textContent = on ? 'Sound On' : 'Sound Off';
});

heroCraneBtn.addEventListener('click', () => {
  const rect = heroCraneBtn.getBoundingClientRect();
  world.launchPaperCrane(rect.left + rect.width * 0.5, rect.top);
  audio.playGustChord();
});

// 5. Chronicle Modal
function openModal(id) {
  const item = CHRONICLE_DATA[id];
  if (!item) return;
  modalTag.textContent = item.tag;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalMeta.innerHTML = item.meta
    .map(
      (m) => `<div class="modal-meta-item"><span>${m.label}</span><strong>${m.value}</strong></div>`
    )
    .join('');
  modal.hidden = false;
  audio.playChime(4);
}

function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll('.diorama-card').forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.chronicle));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card.dataset.chronicle);
    }
  });
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

modalCraneBtn.addEventListener('click', () => {
  closeModal();
  world.launchPaperCrane(window.innerWidth * 0.5, window.innerHeight * 0.52);
  audio.playGustChord();
});

// 6. Paper Crane Contact Form
craneForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(craneForm);
  const name = String(data.get('name') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (!name || !message) {
    craneStatus.textContent = 'Add your name and a note before folding your crane.';
    return;
  }

  const rect = craneForm.getBoundingClientRect();
  world.launchPaperCrane(rect.left + rect.width * 0.45, rect.top + 40);
  setTimeout(() => world.launchPaperCrane(rect.left + rect.width * 0.55, rect.top + 60), 220);
  setTimeout(() => world.launchPaperCrane(rect.left + rect.width * 0.35, rect.top + 70), 460);
  audio.playGustChord();

  craneStatus.textContent = `Thank you, ${name} — your paper crane is riding the wind!`;
  craneForm.reset();
});

// 7. Main 60fps Animation Loop
let lastTime = performance.now();
let windLabelTimer = 0;

function tick(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // Smooth inertial glide for cameraX
  const prevX = currentX;
  const ease = 1 - Math.pow(0.0014, dt);
  currentX += (targetX - currentX) * ease;
  if (Math.abs(targetX - currentX) < 0.15) currentX = targetX;
  const vel = (currentX - prevX) / Math.max(0.001, dt);

  // Move horizontal storybook stage
  track.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;

  // Subtle cinematic depth parallax & soft focus per chapter stage
  const vw = Math.max(1, window.innerWidth);
  for (let i = 0; i < sceneInners.length; i++) {
    const dist = (i * vw - currentX) / vw; // 0 when centered, -1 left, +1 right
    const clamped = Math.max(-1.2, Math.min(1.2, dist));
    const focus = Math.max(0, 1 - Math.abs(clamped) * 0.65);
    const shiftX = clamped * 44;
    const scale = 0.965 + focus * 0.035;
    sceneInners[i].style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
    sceneInners[i].style.opacity = (0.38 + focus * 0.62).toFixed(3);
  }

  // Progress 0..1 across all 5 biomes
  const progress = maxScroll > 0 ? currentX / maxScroll : 0;

  // Update progress HUD
  const pct = (progress * 100).toFixed(2);
  hudFill.style.width = `${pct}%`;
  hudTraveler.style.left = `${pct}%`;

  // Update active biome theme & chapter pills
  const nearestScene = Math.round(progress * (SCENE_COUNT - 1));
  if (nearestScene !== activeSceneIndex) {
    activeSceneIndex = nearestScene;
    const meta = BIOME_META[activeSceneIndex];
    document.body.dataset.biome = meta.id;
    biomeLabel.textContent = meta.label;
    navPills.forEach((pill, i) => {
      pill.classList.toggle('is-active', i === activeSceneIndex);
    });
  }

  // Update living world engine & audio breeze
  world.update(dt, currentX, vel, progress);
  world.render();
  audio.updateWind(world.windStrength);

  windLabelTimer += dt;
  if (windLabelTimer > 0.35 && windReadout) {
    windLabelTimer = 0;
    windReadout.textContent = world.getWindLabel();
  }

  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
