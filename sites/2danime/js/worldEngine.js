/**
 * KAZEBI 2D Living Side-Scrolling World Engine — Illustrated Gouache Edition
 *
 * Combines bespoke hand-painted anime watercolor & cel-shaded sprite art with
 * real-time 60fps procedural physics:
 *  - Towering hand-painted cumulus clouds with cached time-of-day atmospheric tinting
 *  - 4-frame animated Japanese white cranes + choreographed swallow flock + origami cranes
 *  - Hand-painted botanical trees (oak, cherry blossom, autumn maple, storybook pine)
 *    with real-time 10-strip quadratic wind-bending & spring-damped canopy rustle
 *  - 4-frame hand-painted running anime creatures (fox with head leaf, woodland stag,
 *    meadow hare) anchored to terrain slope with dynamic contact shadows
 *  - Hand-painted wildflower & dandelion foreground clusters swaying in wind waves,
 *    plus floating dandelion seeds & restrained botanical leaves
 */

const BIOMES = [
  {
    name: 'Dawn Meadow',
    id: 'dawn',
    skyTop: [106, 168, 218],
    skyMid: [224, 192, 176],
    skyLow: [253, 228, 192],
    cloudTint: [255, 224, 196],
    cloudTintAlpha: 0.14,
    spriteTint: [255, 214, 176],
    spriteTintAlpha: 0.1,
    farHill: [132, 152, 174],
    midHill: [98, 138, 122],
    mist: [252, 234, 206],
    groundBack: [108, 148, 88],
    groundFront: [76, 120, 68],
    groundRim: [158, 194, 108],
    trailColor: [216, 189, 144],
    grassLight: [148, 188, 102],
    grassDark: [68, 108, 66],
    sunColor: [255, 246, 220],
    leafPalette: ['#f7b8c6', '#ffe0cb', '#b8db98'],
    starAlpha: 0,
    lanternGlow: 0.14,
  },
  {
    name: 'Whispering Orchard',
    id: 'craft',
    skyTop: [68, 150, 212],
    skyMid: [146, 208, 232],
    skyLow: [232, 246, 234],
    cloudTint: [255, 255, 255],
    cloudTintAlpha: 0.0,
    spriteTint: [255, 255, 245],
    spriteTintAlpha: 0.0,
    farHill: [102, 152, 160],
    midHill: [78, 136, 108],
    mist: [228, 245, 236],
    groundBack: [104, 154, 78],
    groundFront: [68, 118, 62],
    groundRim: [164, 204, 102],
    trailColor: [218, 192, 146],
    grassLight: [152, 196, 98],
    grassDark: [56, 102, 60],
    sunColor: [255, 253, 228],
    leafPalette: ['#a4d998', '#d2eba8', '#fff0c4'],
    starAlpha: 0,
    lanternGlow: 0.08,
  },
  {
    name: 'Lantern Valley',
    id: 'chronicles',
    skyTop: [72, 48, 98],
    skyMid: [194, 96, 100],
    skyLow: [248, 174, 108],
    cloudTint: [238, 116, 94],
    cloudTintAlpha: 0.34,
    spriteTint: [184, 76, 74],
    spriteTintAlpha: 0.28,
    farHill: [96, 56, 92],
    midHill: [68, 39, 72],
    mist: [244, 162, 114],
    groundBack: [74, 48, 62],
    groundFront: [48, 30, 48],
    groundRim: [158, 92, 78],
    trailColor: [148, 102, 92],
    grassLight: [146, 86, 80],
    grassDark: [62, 36, 54],
    sunColor: [255, 218, 150],
    leafPalette: ['#f48b58', '#ffba5c', '#db5450'],
    starAlpha: 0.22,
    lanternGlow: 0.84,
  },
  {
    name: 'Starlight Ridge',
    id: 'starlight',
    skyTop: [12, 18, 44],
    skyMid: [26, 40, 80],
    skyLow: [52, 80, 116],
    cloudTint: [28, 44, 88],
    cloudTintAlpha: 0.68,
    spriteTint: [22, 36, 74],
    spriteTintAlpha: 0.56,
    farHill: [30, 46, 80],
    midHill: [22, 36, 62],
    mist: [72, 108, 146],
    groundBack: [24, 42, 60],
    groundFront: [15, 28, 44],
    groundRim: [58, 94, 118],
    trailColor: [56, 72, 96],
    grassLight: [72, 112, 126],
    grassDark: [24, 44, 62],
    sunColor: [252, 246, 220],
    leafPalette: ['#8ec9c6', '#ffd984', '#b0c6e4'],
    starAlpha: 1,
    lanternGlow: 1,
  },
  {
    name: 'Windmill Lighthouse',
    id: 'lighthouse',
    skyTop: [34, 28, 66],
    skyMid: [90, 66, 116],
    skyLow: [216, 148, 136],
    cloudTint: [146, 98, 132],
    cloudTintAlpha: 0.4,
    spriteTint: [78, 56, 98],
    spriteTintAlpha: 0.36,
    farHill: [60, 48, 86],
    midHill: [44, 37, 68],
    mist: [204, 142, 138],
    groundBack: [46, 42, 66],
    groundFront: [30, 28, 48],
    groundRim: [126, 98, 118],
    trailColor: [112, 90, 108],
    grassLight: [108, 94, 122],
    grassDark: [42, 38, 62],
    sunColor: [255, 226, 176],
    leafPalette: ['#ffbe76', '#f7a29b', '#ffe6b0'],
    starAlpha: 0.62,
    lanternGlow: 1,
  },
];

const ASSET_MANIFEST = {
  cloud_0: 'assets/cloud_0.png',
  cloud_1: 'assets/cloud_1.png',
  cloud_2: 'assets/cloud_2.png',
  tree_oak: 'assets/tree_oak.png',
  tree_blossom: 'assets/tree_blossom.png',
  tree_maple: 'assets/tree_maple.png',
  tree_pine: 'assets/tree_pine.png',
  flora_0: 'assets/flora_0.png',
  flora_1: 'assets/flora_1.png',
  flora_2: 'assets/flora_2.png',
  flora_3: 'assets/flora_3.png',
  sprite_fox: 'assets/sprite_fox.png',
  sprite_deer: 'assets/sprite_deer.png',
  sprite_rabbit: 'assets/sprite_rabbit.png',
  sprite_crane: 'assets/sprite_crane.png',
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerpRGB(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgbStr(c, a = 1) {
  return a >= 1 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

function mulberry32(seed) {
  let s = seed >>> 0;
  return function () {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class LivingWorldEngine {
  constructor(skyCanvas, groundCanvas) {
    this.skyCanvas = skyCanvas;
    this.groundCanvas = groundCanvas;
    this.skyCtx = skyCanvas.getContext('2d');
    this.groundCtx = groundCanvas.getContext('2d');

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.worldWidth = this.width * 5;
    this.cameraX = 0;
    this.cameraVel = 0;
    this.progress = 0;
    this.time = 0;

    // Smooth spring-damped wind simulation
    this.windTarget = 0.6;
    this.windGust = 0;
    this.windStrength = 0.6;
    this.mouseX = this.width * 0.5;
    this.mouseY = this.height * 0.5;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Illustrated asset store & cached atmospheric tint buffers
    this.rawAssets = {};
    this.tintedAssets = {};
    this.lastTintProgress = -1;
    this.assetsLoadedCount = 0;

    this.loadAssets();
    this.initEntities();
    this.resize();
  }

  loadAssets() {
    if (typeof Image === 'undefined') return;
    for (const [key, src] of Object.entries(ASSET_MANIFEST)) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.rawAssets[key] = img;
        this.assetsLoadedCount++;
        // Force a fresh tint cache build on next render
        this.lastTintProgress = -1;
      };
      img.src = src;
    }
  }

  /**
   * Re-tint cached offscreen copies of hand-painted clouds, trees, flora & sprites
   * whenever scroll progress shifts meaningfully (~2%) — 0ms per frame while resting!
   */
  refreshTintCacheIfNeeded(biome) {
    if (typeof document === 'undefined') return;
    if (Math.abs(this.progress - this.lastTintProgress) < 0.022 && this.lastTintProgress >= 0) {
      return;
    }
    this.lastTintProgress = this.progress;

    const tintImage = (key, rgb, alpha) => {
      const img = this.rawAssets[key];
      if (!img) return;
      if (alpha < 0.02) {
        this.tintedAssets[key] = img;
        return;
      }
      let buf = this.tintedAssets[key];
      if (!buf || buf === img || buf.width !== img.naturalWidth || buf.height !== img.naturalHeight) {
        buf = document.createElement('canvas');
        buf.width = img.naturalWidth;
        buf.height = img.naturalHeight;
        this.tintedAssets[key] = buf;
      }
      const bctx = buf.getContext('2d');
      bctx.clearRect(0, 0, buf.width, buf.height);
      bctx.globalCompositeOperation = 'source-over';
      bctx.drawImage(img, 0, 0);
      bctx.globalCompositeOperation = 'source-atop';
      bctx.fillStyle = rgbStr(rgb, alpha);
      bctx.fillRect(0, 0, buf.width, buf.height);
      bctx.globalCompositeOperation = 'source-over';
    };

    for (const k of ['cloud_0', 'cloud_1', 'cloud_2']) {
      tintImage(k, biome.cloudTint, biome.cloudTintAlpha);
    }
    for (const k of [
      'tree_oak',
      'tree_blossom',
      'tree_maple',
      'tree_pine',
      'flora_0',
      'flora_1',
      'flora_2',
      'flora_3',
      'sprite_fox',
      'sprite_deer',
      'sprite_rabbit',
      'sprite_crane',
    ]) {
      tintImage(k, biome.spriteTint, biome.spriteTintAlpha);
    }
  }

  getAsset(key) {
    return this.tintedAssets[key] || this.rawAssets[key] || null;
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.worldWidth = this.width * 5;

    for (const canvas of [this.skyCanvas, this.groundCanvas]) {
      canvas.width = Math.round(this.width * this.dpr);
      canvas.height = Math.round(this.height * this.dpr);
      canvas.style.width = `${this.width}px`;
      canvas.style.height = `${this.height}px`;
    }

    this.skyCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.groundCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  initEntities() {
    const rand = mulberry32(20260425);

    // 1. Clean twilight/night starfield (64 stars)
    this.stars = Array.from({ length: 64 }, (_, i) => ({
      x: rand(),
      y: rand() * 0.56,
      r: i % 10 === 0 ? 1.65 + rand() * 0.7 : 0.65 + rand() * 1.1,
      glint: i % 10 === 0,
      phase: rand() * Math.PI * 2,
      speed: 0.9 + rand() * 1.7,
    }));

    // 2. 9 Composed Hand-Painted Gouache Cumulus Clouds across 3 parallax layers
    const cloudDefs = [
      { key: 'cloud_0', x: 260, yFrac: 0.16, scale: 0.78, layer: 0 },
      { key: 'cloud_1', x: 780, yFrac: 0.12, scale: 0.68, layer: 1 },
      { key: 'cloud_2', x: 1220, yFrac: 0.08, scale: 0.62, layer: 2 },
      { key: 'cloud_0', x: 1620, yFrac: 0.19, scale: 0.92, layer: 1 },
      { key: 'cloud_2', x: 2050, yFrac: 0.09, scale: 0.56, layer: 0 },
      { key: 'cloud_1', x: 2440, yFrac: 0.14, scale: 0.82, layer: 2 },
      { key: 'cloud_0', x: 2920, yFrac: 0.17, scale: 0.84, layer: 0 },
      { key: 'cloud_2', x: 3320, yFrac: 0.11, scale: 0.65, layer: 1 },
      { key: 'cloud_1', x: 3740, yFrac: 0.13, scale: 0.76, layer: 2 },
    ];
    this.clouds = cloudDefs.map((cd, i) => ({
      ...cd,
      speed: 4.5 + cd.layer * 4.2 + (i % 3) * 1.4,
      parallax: 0.07 + cd.layer * 0.065,
      flip: i % 2 === 1 ? -1 : 1,
    }));

    // 3. Curated Flying Animals (3 hand-painted Japanese cranes + 1 small 4-swallow flock)
    this.fliers = [];
    const flockOffsets = [
      { dx: 0, dy: 0, s: 0.96 },
      { dx: -34, dy: -10, s: 0.84 },
      { dx: -44, dy: 11, s: 0.8 },
      { dx: -74, dy: -18, s: 0.72 },
    ];
    flockOffsets.forEach((off, idx) => {
      this.fliers.push({
        kind: 'swallow',
        x: 320 + off.dx,
        yFrac: 0.145 + off.dy * 0.001,
        vx: 40,
        amp: 6,
        wingPhase: idx * 0.85,
        wingSpeed: 6.2,
        scale: off.s,
        dir: 1,
      });
    });

    // 3 Hero Hand-Painted Japanese White Cranes (4-frame animated sprite sheet!)
    for (let i = 0; i < 3; i++) {
      this.fliers.push({
        kind: 'crane',
        x: 220 + i * 780,
        yFrac: 0.125 + i * 0.045,
        vx: 26 + i * 3,
        amp: 7,
        wingPhase: i * 1.9,
        wingSpeed: 4.2 + i * 0.25,
        scale: 0.72 + (i % 2) * 0.14,
        dir: 1,
      });
    }

    // Dynamic Origami Paper Cranes
    this.paperCranes = [];

    // 4. 28 Composed Hand-Painted Watercolor Trees across the 5 Biomes
    this.trees = [];
    const treeCount = 28;
    for (let i = 0; i < treeCount; i++) {
      const u = (i + 0.18 + rand() * 0.64) / treeCount;
      let key = 'tree_blossom';
      if (u < 0.2) key = i % 2 === 0 ? 'tree_blossom' : 'tree_oak';
      else if (u < 0.44) key = i % 3 === 0 ? 'tree_blossom' : 'tree_oak';
      else if (u < 0.66) key = i % 4 === 0 ? 'tree_oak' : 'tree_maple';
      else if (u < 0.85) key = i % 3 === 0 ? 'tree_oak' : 'tree_pine';
      else key = i % 2 === 0 ? 'tree_pine' : 'tree_blossom';

      const depth = i % 3 === 0 ? 'back' : 'front';
      const targetH = depth === 'back' ? 88 + rand() * 34 : 112 + rand() * 54;
      this.trees.push({
        u,
        key,
        height: targetH,
        lean: (rand() - 0.5) * 0.08,
        phase: rand() * Math.PI * 2,
        depth,
        flip: rand() > 0.5 ? -1 : 1,
        swayAngle: 0,
        swayVel: 0,
        shedTimer: 3.0 + rand() * 4.5,
      });
    }

    // 5. 38 Painted Wildflower & Dandelion Foreground Clusters along the rolling meadow
    this.floraClusters = Array.from({ length: 38 }, (_, i) => ({
      u: (i + 0.15 + rand() * 0.7) / 38,
      key: `flora_${i % 4}`,
      height: 52 + rand() * 34,
      flip: i % 2 === 0 ? 1 : -1,
      phase: rand() * Math.PI * 2,
    }));

    // 6. 9 Trail Lantern Posts
    this.lanterns = Array.from({ length: 9 }, (_, i) => ({
      u: (i + 0.44) / 9,
      height: 44 + rand() * 14,
      phase: rand() * Math.PI * 2,
    }));

    // 7. 8 Hero Hand-Painted Animated Anime Creatures (4-frame run/hop/gallop sheets!)
    this.animals = [
      { kind: 'fox', u: 0.07, dir: 1, speed: 0.0155, phase: 0.2, height: 68, burst: 0 },
      { kind: 'rabbit', u: 0.16, dir: 1, speed: 0.012, phase: 1.4, height: 50, burst: 0 },
      { kind: 'deer', u: 0.28, dir: 1, speed: 0.0155, phase: 0.8, height: 92, burst: 0 },
      { kind: 'fox', u: 0.43, dir: -1, speed: 0.016, phase: 2.3, height: 66, burst: 0 },
      { kind: 'rabbit', u: 0.55, dir: 1, speed: 0.0125, phase: 3.6, height: 48, burst: 0 },
      { kind: 'deer', u: 0.7, dir: 1, speed: 0.016, phase: 1.1, height: 96, burst: 0 },
      { kind: 'fox', u: 0.83, dir: -1, speed: 0.015, phase: 4.5, height: 68, burst: 0 },
      { kind: 'rabbit', u: 0.93, dir: -1, speed: 0.0115, phase: 0.4, height: 48, burst: 0 },
    ];

    // 8. Poetic Ambient Drift: 7 Floating Dandelion Seeds + 7 Botanical Leaves (14 total — serene!)
    this.leaves = Array.from({ length: 14 }, (_, i) =>
      this.makeDriftParticle(
        rand() * 1600,
        this.height * (0.36 + rand() * 0.52),
        rand,
        false,
        i % 2 === 0 ? 'dandelion' : 'leaf'
      )
    );

    // 9. Low-Meadow Warm Fireflies (12 slow-breathing golden lights near grass)
    this.fireflies = Array.from({ length: 12 }, () => ({
      x: rand() * 1600,
      yFrac: 0.77 + rand() * 0.14,
      vx: (rand() - 0.5) * 8,
      vy: -2 - rand() * 4.5,
      phase: rand() * Math.PI * 2,
      r: 1.8 + rand() * 1.5,
    }));

    // 10. Rare Calligraphic Wind Ribbons
    this.windRibbons = [];
  }

  makeDriftParticle(x, y, randFn = Math.random, transient = true, kind = 'leaf') {
    const palette = this.getInterpolatedBiome().leafPalette;
    return {
      kind,
      x,
      y,
      vx: kind === 'dandelion' ? 18 + randFn() * 24 : 24 + randFn() * 34,
      vy: kind === 'dandelion' ? -4 + randFn() * 12 : 9 + randFn() * 16,
      size: kind === 'dandelion' ? 7 + randFn() * 3 : 4.4 + randFn() * 3.2,
      rot: randFn() * Math.PI * 2,
      rotSpeed: kind === 'dandelion' ? (randFn() - 0.5) * 0.9 : (randFn() - 0.5) * 2.8,
      flipPhase: randFn() * Math.PI * 2,
      flipSpeed: 2.0 + randFn() * 2.4,
      color: palette[Math.floor(randFn() * palette.length)],
      alpha: kind === 'dandelion' ? 0.85 : 0.78 + randFn() * 0.18,
      transient,
      life: 0,
      maxLife: transient ? 3.8 + randFn() * 2.2 : Infinity,
    };
  }

  getInterpolatedBiome() {
    const scaled = clamp(this.progress, 0, 1) * (BIOMES.length - 1);
    const idx = Math.min(BIOMES.length - 2, Math.floor(scaled));
    const t = scaled - idx;
    const a = BIOMES[idx];
    const b = BIOMES[idx + 1];

    return {
      skyTop: lerpRGB(a.skyTop, b.skyTop, t),
      skyMid: lerpRGB(a.skyMid, b.skyMid, t),
      skyLow: lerpRGB(a.skyLow, b.skyLow, t),
      cloudTint: lerpRGB(a.cloudTint, b.cloudTint, t),
      cloudTintAlpha: lerp(a.cloudTintAlpha, b.cloudTintAlpha, t),
      spriteTint: lerpRGB(a.spriteTint, b.spriteTint, t),
      spriteTintAlpha: lerp(a.spriteTintAlpha, b.spriteTintAlpha, t),
      farHill: lerpRGB(a.farHill, b.farHill, t),
      midHill: lerpRGB(a.midHill, b.midHill, t),
      mist: lerpRGB(a.mist, b.mist, t),
      groundBack: lerpRGB(a.groundBack, b.groundBack, t),
      groundFront: lerpRGB(a.groundFront, b.groundFront, t),
      groundRim: lerpRGB(a.groundRim, b.groundRim, t),
      trailColor: lerpRGB(a.trailColor, b.trailColor, t),
      grassLight: lerpRGB(a.grassLight, b.grassLight, t),
      grassDark: lerpRGB(a.grassDark, b.grassDark, t),
      sunColor: lerpRGB(a.sunColor, b.sunColor, t),
      starAlpha: lerp(a.starAlpha, b.starAlpha, t),
      lanternGlow: lerp(a.lanternGlow, b.lanternGlow, t),
      leafPalette: t < 0.5 ? a.leafPalette : b.leafPalette,
      nearest: BIOMES[Math.round(scaled)],
    };
  }

  getGroundY(worldX, offset = 0) {
    const base = this.height - Math.max(72, Math.min(112, this.height * 0.12)) + offset;
    return (
      base +
      Math.sin(worldX * 0.0021) * 14 +
      Math.sin(worldX * 0.0054 + 1.3) * 6.5 +
      Math.cos(worldX * 0.0011) * 8.5
    );
  }

  getGroundAngle(worldX) {
    const dy = this.getGroundY(worldX + 10) - this.getGroundY(worldX - 10);
    return Math.atan2(dy, 20);
  }

  triggerGust(screenX = this.width * 0.5, screenY = this.height * 0.55, strength = 1.35) {
    this.windGust = Math.min(2.2, this.windGust + strength);

    const palette = this.getInterpolatedBiome().leafPalette;
    for (let i = 0; i < 6; i++) {
      const kind = i % 2 === 0 ? 'dandelion' : 'leaf';
      const p = this.makeDriftParticle(
        screenX + (Math.random() - 0.5) * 120,
        screenY + (Math.random() - 0.5) * 70,
        Math.random,
        true,
        kind
      );
      p.vx += 60 + Math.random() * 64;
      p.vy -= 16 + Math.random() * 28;
      p.color = palette[i % palette.length];
      this.leaves.push(p);
    }
    if (this.leaves.length > 32) {
      const idx = this.leaves.findIndex((l) => l.transient);
      if (idx !== -1) this.leaves.splice(idx, 1);
    }

    if (this.windRibbons.length < 3) {
      this.windRibbons.push({
        x: Math.max(-100, screenX - 180),
        y: clamp(screenY, 110, this.height - 160),
        len: 170 + Math.random() * 110,
        speed: 280 + Math.random() * 100,
        life: 0,
        maxLife: 1.45,
        curl: (Math.random() > 0.5 ? 1 : -1) * (13 + Math.random() * 10),
      });
    }

    for (const animal of this.animals) {
      const ax = animal.u * this.worldWidth - this.cameraX;
      if (Math.abs(ax - screenX) < 360) {
        animal.burst = 1.25;
      }
    }
  }

  launchPaperCrane(startX = this.width * 0.5, startY = this.height * 0.55) {
    this.paperCranes.push({
      x: startX,
      y: startY,
      vx: 112 + Math.random() * 34,
      vy: -50 - Math.random() * 24,
      phase: 0,
      scale: 1.05 + Math.random() * 0.18,
      life: 0,
      trail: [],
    });
    this.triggerGust(startX, startY, 0.85);
  }

  setPointer(x, y) {
    this.mouseX = x;
    this.mouseY = y;
  }

  getWindLabel() {
    if (this.windStrength > 1.65) return 'Spirited Gust';
    if (this.windStrength > 1.05) return 'Brisk Breeze';
    if (this.windStrength > 0.58) return 'Gentle East';
    return 'Soft Zephyr';
  }

  update(dt, cameraX, cameraVel, progress) {
    const safeDt = Math.min(0.05, dt);
    this.cameraX = cameraX;
    this.cameraVel = cameraVel;
    this.progress = progress;
    if (!this.reducedMotion) {
      this.time += safeDt;
    }

    // Smoothly damped wind simulation
    const naturalBreeze =
      0.6 +
      Math.sin(this.time * 0.38) * 0.25 +
      Math.sin(this.time * 0.94 + 1.4) * 0.12;
    this.windGust = Math.max(0, this.windGust - safeDt * 0.78);
    const scrollBreeze = clamp(Math.abs(cameraVel) * 0.00045, 0, 0.55);
    this.windTarget = naturalBreeze + this.windGust + scrollBreeze;
    this.windStrength += (this.windTarget - this.windStrength) * Math.min(1, safeDt * 4.5);

    // Update clouds
    for (const c of this.clouds) {
      c.x += (c.speed + this.windStrength * 5.5) * safeDt;
    }

    // Update flying animals
    for (const f of this.fliers) {
      f.wingPhase += f.wingSpeed * safeDt;
      f.x += f.dir * (f.vx + this.windStrength * 4.5) * safeDt;
    }

    // Update origami paper cranes
    for (let i = this.paperCranes.length - 1; i >= 0; i--) {
      const pc = this.paperCranes[i];
      pc.life += safeDt;
      pc.phase += safeDt * 5.6;
      pc.vy += Math.sin(pc.life * 2.1) * 12 * safeDt;
      pc.vy = lerp(pc.vy, -16, safeDt * 0.7);
      pc.x += (pc.vx + this.windStrength * 20) * safeDt;
      pc.y += pc.vy * safeDt;
      pc.trail.push({ x: pc.x, y: pc.y });
      if (pc.trail.length > 26) pc.trail.shift();
      if (pc.x > this.width + 180 || pc.y < -120 || pc.life > 14) {
        this.paperCranes.splice(i, 1);
      }
    }

    // Spring-damper wind sway on painted watercolor trees
    const palette = this.getInterpolatedBiome().leafPalette;
    for (const tree of this.trees) {
      const wx = tree.u * this.worldWidth;
      const sx = wx - this.cameraX;
      const targetSway =
        tree.lean +
        this.windStrength * 0.14 +
        Math.sin(this.time * 1.8 + tree.phase + wx * 0.004) * (0.04 + this.windStrength * 0.032);

      const acc = (targetSway - tree.swayAngle) * 13 - tree.swayVel * 3.5;
      tree.swayVel += acc * safeDt;
      tree.swayAngle += tree.swayVel * safeDt;

      // Shed occasional gentle petal/leaf from visible tree canopies
      if (sx > -40 && sx < this.width + 40 && this.leaves.length < 20) {
        tree.shedTimer -= safeDt * (0.35 + this.windStrength * 0.8);
        if (tree.shedTimer <= 0) {
          tree.shedTimer = 3.8 + Math.random() * 4.6;
          const gy = this.getGroundY(wx, tree.depth === 'back' ? -10 : 6);
          const p = this.makeDriftParticle(
            sx + tree.swayAngle * tree.height * 0.55,
            gy - tree.height * (0.62 + Math.random() * 0.24),
            Math.random,
            true,
            'leaf'
          );
          p.color = palette[Math.floor(Math.random() * palette.length)];
          this.leaves.push(p);
        }
      }
    }

    // Update running anime creatures
    for (const a of this.animals) {
      a.burst = Math.max(0, a.burst - safeDt * 0.85);
      const mult = 1 + a.burst * 0.75;
      a.u += a.dir * a.speed * mult * safeDt;
      const cycleSpeed = a.kind === 'rabbit' ? 6.6 : a.kind === 'fox' ? 8.2 : 6.4;
      a.phase += cycleSpeed * mult * safeDt;
      if (a.u > 1.03) a.u = -0.03;
      if (a.u < -0.03) a.u = 1.03;
    }

    // Update floating dandelion seeds & leaves
    for (let i = this.leaves.length - 1; i >= 0; i--) {
      const leaf = this.leaves[i];
      leaf.life += safeDt;
      if (leaf.transient && leaf.life >= leaf.maxLife) {
        this.leaves.splice(i, 1);
        continue;
      }

      const windPush =
        (leaf.kind === 'dandelion' ? 20 + this.windStrength * 36 : 26 + this.windStrength * 48) -
        this.cameraVel * 0.11;
      leaf.x += (leaf.vx * 0.38 + windPush) * safeDt;
      leaf.y +=
        (leaf.vy +
          Math.sin(this.time * (leaf.kind === 'dandelion' ? 1.4 : 2.1) + leaf.flipPhase) *
            (leaf.kind === 'dandelion' ? 11 : 14)) *
        safeDt;
      leaf.rot += leaf.rotSpeed * safeDt;
      leaf.flipPhase += leaf.flipSpeed * safeDt;

      // Subtle cursor breeze push
      const dx = leaf.x - this.mouseX;
      const dy = leaf.y - this.mouseY;
      const distSq = dx * dx + dy * dy;
      if (distSq < 8100 && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / 90) * 100 * safeDt;
        leaf.x += (dx / dist) * force;
        leaf.y += (dy / dist) * force - force * 0.3;
      }

      if (leaf.x > this.width + 50 || leaf.y > this.height + 24 || leaf.y < -40) {
        if (leaf.transient) {
          this.leaves.splice(i, 1);
        } else {
          leaf.x = -30 - Math.random() * 140;
          leaf.y = this.height * (0.36 + Math.random() * 0.5);
          leaf.color = palette[Math.floor(Math.random() * palette.length)];
        }
      } else if (leaf.x < -160 && !leaf.transient) {
        leaf.x = this.width + 30;
      }
    }

    // Update low-meadow fireflies
    for (const f of this.fireflies) {
      f.phase += safeDt * 2.0;
      f.x += (f.vx + Math.sin(f.phase) * 8) * safeDt;
      f.yFrac += (f.vy * 0.0004 + Math.cos(f.phase * 0.7) * 0.0038) * safeDt;
      if (f.x > this.width + 24) f.x = -18;
      if (f.x < -24) f.x = this.width + 18;
      if (f.yFrac < 0.72) f.yFrac = 0.89;
      if (f.yFrac > 0.92) f.yFrac = 0.76;
    }

    // Update wind ribbons
    for (let i = this.windRibbons.length - 1; i >= 0; i--) {
      const r = this.windRibbons[i];
      r.life += safeDt;
      r.x += r.speed * safeDt;
      if (r.life >= r.maxLife || r.x > this.width + 260) {
        this.windRibbons.splice(i, 1);
      }
    }
  }

  render() {
    const biome = this.getInterpolatedBiome();
    this.refreshTintCacheIfNeeded(biome);
    this.renderSkyLayer(biome);
    this.renderGroundLayer(biome);
  }

  /* ========================================================================
     LAYER 0: SKY, CELESTIAL BODY, PAINTED GOUACHE CLOUDS, CRANES & HILLS
     ======================================================================== */
  renderSkyLayer(b) {
    const ctx = this.skyCtx;
    const w = this.width;
    const h = this.height;

    // 1. Living Time-of-Day Watercolor Sky Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, rgbStr(b.skyTop));
    grad.addColorStop(0.56, rgbStr(b.skyMid));
    grad.addColorStop(1, rgbStr(b.skyLow));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2. Twinkling Starfield
    if (b.starAlpha > 0.01) {
      ctx.save();
      for (const s of this.stars) {
        const twinkle = 0.4 + 0.6 * Math.sin(this.time * s.speed + s.phase);
        const alpha = b.starAlpha * twinkle * 0.9;
        const sx = s.x * w;
        const sy = s.y * h;
        ctx.fillStyle = `rgba(255, 249, 232, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.glint && alpha > 0.35) {
          const arm = s.r * 3.4 * twinkle;
          ctx.strokeStyle = `rgba(255, 249, 232, ${alpha * 0.55})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 3. Sun / Crescent Moon Arc
    const celestialX = w * (0.78 - this.progress * 0.52);
    const celestialY = h * (0.18 + Math.sin(this.progress * Math.PI * 1.1) * 0.065);
    const celestialR = Math.min(w, h) * 0.045;

    const halo = ctx.createRadialGradient(
      celestialX,
      celestialY,
      celestialR * 0.3,
      celestialX,
      celestialY,
      celestialR * 4.8
    );
    halo.addColorStop(0, rgbStr(b.sunColor, 0.5));
    halo.addColorStop(0.4, rgbStr(b.sunColor, 0.14));
    halo.addColorStop(1, rgbStr(b.sunColor, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, celestialR * 4.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = rgbStr(b.sunColor, 0.97);
    ctx.beginPath();
    ctx.arc(celestialX, celestialY, celestialR, 0, Math.PI * 2);
    ctx.fill();

    if (b.starAlpha > 0.35) {
      ctx.fillStyle = rgbStr(
        lerpRGB(b.skyTop, b.skyMid, 0.34),
        clamp((b.starAlpha - 0.35) * 1.55, 0, 0.97)
      );
      ctx.beginPath();
      ctx.arc(
        celestialX + celestialR * 0.36,
        celestialY - celestialR * 0.12,
        celestialR * 0.86,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.restore();

    // Soft atmospheric sunbeams
    if (b.starAlpha < 0.5) {
      ctx.save();
      ctx.globalAlpha = (1 - b.starAlpha * 1.8) * 0.05;
      ctx.fillStyle = rgbStr(b.sunColor);
      for (let i = 0; i < 3; i++) {
        const spread = (i - 1) * 165 + Math.sin(this.time * 0.2 + i) * 24;
        ctx.beginPath();
        ctx.moveTo(celestialX - 24, celestialY);
        ctx.lineTo(celestialX + 24, celestialY);
        ctx.lineTo(celestialX + spread + 280, h);
        ctx.lineTo(celestialX + spread - 90, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Hand-Painted Gouache Cumulus Clouds (3 parallax depth layers!)
    for (let layer = 0; layer < 3; layer++) {
      for (const c of this.clouds) {
        if (c.layer !== layer) continue;
        const img = this.getAsset(c.key);
        if (!img) continue;
        const span = Math.max(w + 760, 2600);
        const sx = (((c.x - this.cameraX * c.parallax) % span) + span) % span - 380;
        const sy = c.yFrac * h + Math.sin(this.time * 0.28 + c.x * 0.006) * 3;
        const dw = img.width * c.scale;
        const dh = img.height * c.scale;

        ctx.save();
        ctx.globalAlpha = (0.64 + layer * 0.15) * (1 - b.starAlpha * 0.22);
        ctx.translate(sx, sy);
        ctx.scale(c.flip, 1);
        ctx.drawImage(img, -dw * 0.5, -dh * 0.42, dw, dh);
        ctx.restore();
      }
    }

    // 5. Flying Wildlife in the Sky Header (4-frame Hand-Painted Cranes + Swallows)
    for (const f of this.fliers) {
      const span = w + 460;
      const parallax = f.kind === 'crane' ? 0.2 : 0.3;
      const sx = (((f.x - this.cameraX * parallax) % span) + span) % span - 200;
      const sy = f.yFrac * h + Math.sin(this.time * 1.1 + f.wingPhase * 0.25) * f.amp;
      if (f.kind === 'swallow') {
        this.drawSwallow(ctx, sx, sy, f, b);
      } else {
        this.drawIllustratedCrane(ctx, sx, sy, f);
      }
    }

    // Origami Paper Cranes
    for (const pc of this.paperCranes) {
      this.drawPaperCrane(ctx, pc);
    }

    // 6. Far Painted Mountain Range + Atmospheric Mist Band
    this.drawMountainRange(ctx, 0.12, h * 0.68, 82, 0.0021, rgbStr(b.farHill, 0.74));

    const mistGrad = ctx.createLinearGradient(0, h * 0.57, 0, h * 0.85);
    mistGrad.addColorStop(0, rgbStr(b.mist, 0));
    mistGrad.addColorStop(0.55, rgbStr(b.mist, 0.28));
    mistGrad.addColorStop(1, rgbStr(b.mist, 0));
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, h * 0.57, w, h * 0.28);

    // 7. Midground Rolling Hills + Landmarks (Shrine Torii & Spinning Windmill Lighthouse)
    this.drawMountainRange(ctx, 0.28, h * 0.78, 48, 0.0034, rgbStr(b.midHill, 0.92));
    this.drawDistantLandmarks(ctx, b);
  }

  drawSwallow(ctx, x, y, f, b) {
    const p = f.wingPhase;
    const stroke = Math.sin(p) + 0.22 * Math.sin(2 * p);
    const tipY = stroke * 9;
    const isNight = b.starAlpha > 0.55;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(f.dir * f.scale, f.scale);
    ctx.fillStyle = isNight ? 'rgba(225, 232, 255, 0.76)' : 'rgba(52, 42, 54, 0.72)';

    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.quadraticCurveTo(2, -2.1, -5, -0.5);
    ctx.lineTo(-11, -3.1);
    ctx.lineTo(-7.5, 0.4);
    ctx.lineTo(-11.5, 3.2);
    ctx.lineTo(-4.5, 1.3);
    ctx.quadraticCurveTo(2, 2.1, 8, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(3, -0.8);
    ctx.quadraticCurveTo(-1, -4 - tipY * 0.45, -8, tipY);
    ctx.quadraticCurveTo(-2, -1 - tipY * 0.15, -3.5, 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * 4-frame hand-painted Japanese Red-Crowned Crane animated flight sprite!
   */
  drawIllustratedCrane(ctx, x, y, f) {
    const sheet = this.getAsset('sprite_crane');
    if (!sheet) return;
    const frames = 4;
    const cellW = sheet.width / frames;
    const cellH = sheet.height;
    const frameIdx = Math.floor(((f.wingPhase % (Math.PI * 2)) / (Math.PI * 2)) * frames) % frames;
    // Sync subtle lift to wingbeat
    const lift = -Math.sin(f.wingPhase) * 4.5;

    const dw = cellW * f.scale;
    const dh = cellH * f.scale;

    ctx.save();
    ctx.translate(x, y + lift);
    ctx.scale(f.dir, 1);
    ctx.drawImage(sheet, frameIdx * cellW, 0, cellW, cellH, -dw * 0.5, -dh * 0.5, dw, dh);
    ctx.restore();
  }

  drawPaperCrane(ctx, pc) {
    if (pc.trail.length > 2) {
      ctx.save();
      for (let i = 1; i < pc.trail.length; i++) {
        const t = i / pc.trail.length;
        ctx.strokeStyle = `rgba(255, 246, 224, ${t * 0.42})`;
        ctx.lineWidth = 0.8 + t * 1.4;
        ctx.beginPath();
        ctx.moveTo(pc.trail[i - 1].x, pc.trail[i - 1].y);
        ctx.lineTo(pc.trail[i].x, pc.trail[i].y);
        ctx.stroke();
      }
      ctx.restore();
    }

    const flap = Math.sin(pc.phase);
    const outerFlap = Math.sin(pc.phase - 0.45);
    const angle = Math.atan2(pc.vy, pc.vx);

    ctx.save();
    ctx.translate(pc.x, pc.y);
    ctx.rotate(angle * 0.42);
    ctx.scale(pc.scale, pc.scale);

    ctx.fillStyle = '#e5d6c5';
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.lineTo(-10, -14 * flap - 5);
    ctx.lineTo(-15, -16 * outerFlap - 3);
    ctx.lineTo(5, -2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f5ece0';
    ctx.beginPath();
    ctx.moveTo(-17, -4);
    ctx.lineTo(-6, 3);
    ctx.lineTo(6, 3);
    ctx.lineTo(18, -5);
    ctx.lineTo(22, -3);
    ctx.lineTo(10, 5);
    ctx.lineTo(-10, 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.moveTo(-8, 1);
    ctx.lineTo(3, -3.5);
    ctx.lineTo(11, 0.5);
    ctx.lineTo(1, 5.2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-4, 1);
    ctx.lineTo(-9, -16 * flap + 1);
    ctx.lineTo(-14, -19 * outerFlap + 3);
    ctx.lineTo(8, 0.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  getHillY(wx, baseY, amp, freq) {
    return (
      baseY -
      Math.sin(wx * freq) * amp * 0.55 -
      Math.sin(wx * freq * 2.17 + 1.4) * amp * 0.3 -
      Math.cos(wx * freq * 0.63 + 2.2) * amp * 0.28
    );
  }

  drawMountainRange(ctx, parallax, baseY, amp, freq, fill) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    const step = 24;
    for (let sx = 0; sx <= this.width + step; sx += step) {
      const wx = sx + this.cameraX * parallax;
      ctx.lineTo(sx, this.getHillY(wx, baseY, amp, freq));
    }
    ctx.lineTo(this.width, this.height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawDistantLandmarks(ctx, b) {
    const parallax = 0.28;
    const hillBase = this.height * 0.78;
    const hillAmp = 48;
    const hillFreq = 0.0034;
    const hillCol = rgbStr(b.midHill, 0.96);

    // Distant Shrine Torii silhouette in Lantern Valley
    const archWorldX = this.width * 2 * parallax + this.width * 0.72;
    const archSx = archWorldX - this.cameraX * parallax;
    if (archSx > -90 && archSx < this.width + 90) {
      const archY = this.getHillY(archWorldX, hillBase, hillAmp, hillFreq) + 5;
      ctx.save();
      ctx.translate(archSx, archY);
      ctx.fillStyle = hillCol;
      ctx.fillRect(-15, -34, 3.8, 38);
      ctx.fillRect(11.2, -34, 3.8, 38);
      ctx.beginPath();
      ctx.moveTo(-25, -38);
      ctx.quadraticCurveTo(0, -33, 25, -38);
      ctx.lineTo(23, -33);
      ctx.quadraticCurveTo(0, -29.5, -23, -33);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-19, -26, 38, 2.8);
      ctx.restore();
    }

    // Windmill Lighthouse in Scene 5
    const windmillWorldX = this.width * 4 * parallax + this.width * 0.48;
    const sx = windmillWorldX - this.cameraX * parallax;
    if (sx < -180 || sx > this.width + 180) return;

    const baseY = this.getHillY(windmillWorldX, hillBase, hillAmp, hillFreq) + 8;

    ctx.save();
    ctx.translate(sx, baseY);

    if (b.lanternGlow > 0.2) {
      const beamAngle = Math.sin(this.time * 0.48) * 0.3 - 0.16;
      ctx.save();
      ctx.translate(0, -70);
      ctx.rotate(beamAngle);
      const beamGrad = ctx.createLinearGradient(0, 0, -310, 0);
      beamGrad.addColorStop(0, `rgba(255, 228, 160, ${0.4 * b.lanternGlow})`);
      beamGrad.addColorStop(1, 'rgba(255, 228, 160, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(-310, -52);
      ctx.lineTo(-310, 52);
      ctx.lineTo(0, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = hillCol;
    ctx.beginPath();
    ctx.moveTo(-16, 22);
    ctx.lineTo(-10, -70);
    ctx.lineTo(10, -70);
    ctx.lineTo(16, 22);
    ctx.closePath();
    ctx.fill();

    ctx.fillRect(-13, -72, 26, 3);
    ctx.beginPath();
    ctx.moveTo(-12, -72);
    ctx.lineTo(0, -90);
    ctx.lineTo(12, -72);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(255, 226, 150, ${0.55 + b.lanternGlow * 0.45})`;
    ctx.fillRect(-5, -69, 10, 11);

    ctx.save();
    ctx.translate(0, -54);
    ctx.rotate(this.time * (0.48 + this.windStrength * 0.42));
    ctx.strokeStyle = hillCol;
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -38);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 245, 232, 0.34)';
      ctx.fillRect(1.5, -36, 8.5, 25);
    }
    ctx.restore();
    ctx.restore();
  }

  /* ========================================================================
     LAYER 2: LIVING GROUND FOOTER — PAINTED TREES, ANIME CREATURES, FLORA
     ======================================================================== */
  renderGroundLayer(b) {
    const ctx = this.groundCtx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    // 1. Rare Calligraphic Wind Ribbons (gusts only)
    for (const r of this.windRibbons) {
      const p = r.life / r.maxLife;
      const alpha = Math.sin(p * Math.PI) * 0.28;
      ctx.save();
      const grad = ctx.createLinearGradient(r.x, r.y, r.x + r.len, r.y);
      const col = b.starAlpha > 0.5 ? '220,235,255' : '255,252,245';
      grad.addColorStop(0, `rgba(${col}, 0)`);
      grad.addColorStop(0.45, `rgba(${col}, ${alpha})`);
      grad.addColorStop(1, `rgba(${col}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.bezierCurveTo(
        r.x + r.len * 0.35,
        r.y - r.curl,
        r.x + r.len * 0.7,
        r.y + r.curl * 0.85,
        r.x + r.len,
        r.y - r.curl * 0.2
      );
      ctx.stroke();
      ctx.restore();
    }

    // 2. Sunlit Back Meadow Ridge + Background Hand-Painted Trees
    this.drawPaintedGroundRibbon(ctx, -16, b.groundRim, b.groundBack);
    for (const tree of this.trees) {
      if (tree.depth !== 'back') continue;
      const wx = tree.u * this.worldWidth;
      const sx = wx - this.cameraX;
      if (sx < -160 || sx > w + 160) continue;
      const gy = this.getGroundY(wx, -10);
      this.drawWindBentTree(ctx, sx, gy, tree, 0.86);
    }

    // 3. Delicate Trail Lantern Posts
    for (const lantern of this.lanterns) {
      const wx = lantern.u * this.worldWidth;
      const sx = wx - this.cameraX;
      if (sx < -60 || sx > w + 60) continue;
      const gy = this.getGroundY(wx, -3);
      this.drawTrailLantern(ctx, sx, gy, lantern, b);
    }

    // 4. Sunlit Winding Earthen Trail + Front Meadow Ground
    this.drawPaintedGroundRibbon(ctx, 4, b.groundBack, b.groundFront);
    this.drawMeadowTrailPath(ctx, b);

    // 5. Hero 4-Frame Animated Anime Creatures running along the meadow path!
    for (const animal of this.animals) {
      const wx = animal.u * this.worldWidth;
      const sx = wx - this.cameraX;
      if (sx < -120 || sx > w + 120) continue;
      const gy = this.getGroundY(wx, 12);
      const slope = this.getGroundAngle(wx);
      this.drawIllustratedAnimal(ctx, sx, gy, slope, animal);
    }

    // 6. Swaying Grass Waves + Foreground Hand-Painted Watercolor Trees
    this.drawWindGrass(ctx, b);
    for (const tree of this.trees) {
      if (tree.depth !== 'front') continue;
      const wx = tree.u * this.worldWidth;
      const sx = wx - this.cameraX;
      if (sx < -170 || sx > w + 170) continue;
      const gy = this.getGroundY(wx, 16);
      this.drawWindBentTree(ctx, sx, gy, tree, 1.0);
    }

    // 7. Foreground Hand-Painted Wildflower & Dandelion Clusters swaying along the bottom border!
    for (const fl of this.floraClusters) {
      const wx = fl.u * this.worldWidth;
      const sx = wx - this.cameraX;
      if (sx < -100 || sx > w + 100) continue;
      const gy = this.getGroundY(wx, 44);
      this.drawWindBentFlora(ctx, sx, Math.min(h + 8, gy), fl);
    }

    // 8. Floating Dandelion Seeds & Tapered Botanical Leaves (serene, low noise)
    for (const leaf of this.leaves) {
      const fade = leaf.transient
        ? Math.sin(clamp(leaf.life / leaf.maxLife, 0, 1) * Math.PI)
        : 1;
      if (leaf.kind === 'dandelion') {
        this.drawDandelionSeed(ctx, leaf, fade, b);
      } else {
        this.drawBotanicalLeaf(ctx, leaf, fade);
      }
    }

    // 9. Low-Meadow Warm Fireflies (dusk/night only)
    if (b.lanternGlow > 0.35) {
      ctx.save();
      for (const f of this.fireflies) {
        const pulse = 0.3 + 0.7 * Math.sin(f.phase);
        const alpha = b.lanternGlow * pulse * 0.82;
        const fy = f.yFrac * h;
        const glow = ctx.createRadialGradient(f.x, fy, 0.4, f.x, fy, f.r * 5.6);
        glow.addColorStop(0, `rgba(255, 240, 168, ${alpha})`);
        glow.addColorStop(0.4, `rgba(255, 214, 118, ${alpha * 0.35})`);
        glow.addColorStop(1, 'rgba(255, 200, 100, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(f.x, fy, f.r * 5.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /**
   * Painterly sunlit meadow hill ribbon with soft top-lit gradient.
   */
  drawPaintedGroundRibbon(ctx, yOffset, topRGB, bottomRGB) {
    ctx.save();
    const minY = this.height - 150 + yOffset;
    const grad = ctx.createLinearGradient(0, minY, 0, this.height);
    grad.addColorStop(0, rgbStr(topRGB));
    grad.addColorStop(0.32, rgbStr(lerpRGB(topRGB, bottomRGB, 0.55)));
    grad.addColorStop(1, rgbStr(bottomRGB));

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, this.height);
    const step = 16;
    for (let sx = 0; sx <= this.width + step; sx += step) {
      ctx.lineTo(sx, this.getGroundY(sx + this.cameraX, yOffset));
    }
    ctx.lineTo(this.width, this.height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * Subtle sunlit earthen walking trail weaving along the rolling meadow (inspired by reference image).
   */
  drawMeadowTrailPath(ctx, b) {
    ctx.save();
    ctx.strokeStyle = rgbStr(b.trailColor, 0.52);
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const step = 20;
    for (let sx = -step; sx <= this.width + step; sx += step) {
      const wx = sx + this.cameraX;
      const py = this.getGroundY(wx, 18) + Math.sin(wx * 0.0045) * 4;
      if (sx === -step) ctx.moveTo(sx, py);
      else ctx.lineTo(sx, py);
    }
    ctx.stroke();

    // Soft bright sunlit path edge highlight
    ctx.strokeStyle = rgbStr(b.trailColor, 0.28);
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let sx = -step; sx <= this.width + step; sx += step) {
      const wx = sx + this.cameraX;
      const py = this.getGroundY(wx, 16.5) + Math.sin(wx * 0.0045) * 4;
      if (sx === -step) ctx.moveTo(sx, py);
      else ctx.lineTo(sx, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  drawWindGrass(ctx, b) {
    ctx.save();
    ctx.lineCap = 'round';

    const spacing = 13;
    const startWorld = Math.floor(this.cameraX / spacing) * spacing;
    const endWorld = this.cameraX + this.width + spacing;

    ctx.strokeStyle = rgbStr(b.grassDark, 0.72);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let wx = startWorld; wx <= endWorld; wx += spacing) {
      const sx = wx - this.cameraX;
      const gy = this.getGroundY(wx, 6);
      const bladeH = 8 + (Math.sin(wx * 0.29) + 1) * 4.5;
      const wave = Math.sin(this.time * 2.3 + wx * 0.017) * 3.8 + this.windStrength * 5.6;
      ctx.moveTo(sx, gy + 2);
      ctx.quadraticCurveTo(sx + wave * 0.45, gy - bladeH * 0.55, sx + wave, gy - bladeH);
    }
    ctx.stroke();

    ctx.strokeStyle = rgbStr(b.grassLight, 0.72);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let wx = startWorld + 6; wx <= endWorld; wx += spacing * 1.5) {
      const sx = wx - this.cameraX;
      const gy = this.getGroundY(wx, 7);
      const bladeH = 7 + (Math.cos(wx * 0.41) + 1) * 4.2;
      const wave = Math.sin(this.time * 2.6 + wx * 0.019 + 0.6) * 4.4 + this.windStrength * 6.4;
      ctx.moveTo(sx, gy + 2);
      ctx.quadraticCurveTo(sx + wave * 0.42, gy - bladeH * 0.58, sx + wave, gy - bladeH);
    }
    ctx.stroke();
    ctx.restore();
  }

  /**
   * Real-time 10-strip quadratic wind-bending on hand-painted watercolor tree PNGs!
   * Roots remain firmly grounded while trunk & leafy crown curve gracefully with gusts.
   */
  drawWindBentTree(ctx, x, y, tree, alpha) {
    const img = this.getAsset(tree.key);
    if (!img) return;

    const dh = tree.height;
    const dw = (img.width / img.height) * dh;
    const strips = 10;
    const srcStripH = img.height / strips;
    const dstStripH = dh / strips;

    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;

    // Soft grounding shadow ellipse under painted roots
    ctx.fillStyle = 'rgba(14, 18, 16, 0.22)';
    ctx.beginPath();
    ctx.ellipse(2, 2, dw * 0.26, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(tree.flip, 1);
    const maxBendPx = tree.swayAngle * dh * 0.95 * tree.flip;

    for (let i = 0; i < strips; i++) {
      // heightFrac = 0 at roots (bottom), 1 at treetop (top)
      const heightFrac = 1 - (i + 0.5) / strips;
      const curve = Math.pow(heightFrac, 1.75);
      // Subtle leaf-crown micro-flutter on upper 65% of tree
      const flutter =
        heightFrac > 0.35
          ? Math.sin(this.time * 3.8 + tree.phase + i * 0.7) * (1.2 + this.windStrength * 1.4) * heightFrac
          : 0;
      const dx = maxBendPx * curve + flutter;

      const sy = i * srcStripH;
      const dy = -dh + i * dstStripH;
      // Overlap 0.6px to prevent hairline subpixel seams between horizontal strips
      ctx.drawImage(
        img,
        0,
        sy,
        img.width,
        srcStripH + 0.8,
        -dw * 0.5 + dx,
        dy,
        dw,
        dstStripH + 0.8
      );
    }
    ctx.restore();
  }

  /**
   * Real-time wind-swaying hand-painted wildflower & dandelion puffball clusters!
   */
  drawWindBentFlora(ctx, x, y, fl) {
    const img = this.getAsset(fl.key);
    if (!img) return;

    const dh = fl.height;
    const dw = (img.width / img.height) * dh;
    const strips = 5;
    const srcStripH = img.height / strips;
    const dstStripH = dh / strips;

    const swayPx =
      (Math.sin(this.time * 2.4 + fl.phase) * 4.5 + this.windStrength * 7.5) * fl.flip;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(fl.flip, 1);

    for (let i = 0; i < strips; i++) {
      const heightFrac = 1 - (i + 0.5) / strips;
      const dx = swayPx * Math.pow(heightFrac, 1.6);
      ctx.drawImage(
        img,
        0,
        i * srcStripH,
        img.width,
        srcStripH + 0.8,
        -dw * 0.5 + dx,
        -dh + i * dstStripH,
        dw,
        dstStripH + 0.8
      );
    }
    ctx.restore();
  }

  /**
   * 4-frame hand-painted anime cel-shaded running creatures (fox, woodland stag, meadow hare)
   * following exact terrain contour with soft dynamic contact shadows!
   */
  drawIllustratedAnimal(ctx, x, y, slope, a) {
    const sheetKey =
      a.kind === 'fox' ? 'sprite_fox' : a.kind === 'deer' ? 'sprite_deer' : 'sprite_rabbit';
    const sheet = this.getAsset(sheetKey);
    if (!sheet) return;

    const frames = 4;
    const cellW = sheet.width / frames;
    const cellH = sheet.height;
    const norm = ((a.phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const frameIdx = Math.floor((norm / (Math.PI * 2)) * frames) % frames;

    const dh = a.height;
    const dw = (cellW / cellH) * dh;

    // Subtle complementary vertical lift so bounding/hopping feels extra springy & grounded
    const bounce = a.kind === 'rabbit' ? Math.max(0, Math.sin(norm)) * 8 : Math.max(0, Math.sin(norm)) * 3.5;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(slope * 0.65);

    // Soft oval ground shadow shrinking cleanly on airborne leap frames
    const shadowScale = 1 - bounce * 0.025;
    ctx.fillStyle = 'rgba(14, 16, 18, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 2, dw * 0.29 * shadowScale, 3.6 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(a.dir, 1);
    ctx.drawImage(
      sheet,
      frameIdx * cellW,
      0,
      cellW,
      cellH,
      -dw * 0.5,
      -dh + 5 - bounce,
      dw,
      dh
    );
    ctx.restore();
  }

  /**
   * Delicate floating dandelion seed parachute (matching the sunlit reference image!)
   */
  drawDandelionSeed(ctx, p, fade, b) {
    const tilt = Math.sin(this.time * 1.8 + p.flipPhase) * 0.28 + this.windStrength * 0.22;
    const col = b.starAlpha > 0.55 ? 'rgba(230, 240, 255, ' : 'rgba(255, 252, 244, ';

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(tilt);
    ctx.globalAlpha = p.alpha * fade;

    // Slender stem
    ctx.strokeStyle = `${col}0.78)`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(0, 4.5);
    ctx.lineTo(0, -4.5);
    ctx.stroke();

    // Tiny warm seed tip
    ctx.fillStyle = b.starAlpha > 0.55 ? '#c8d6eb' : '#6e5642';
    ctx.beginPath();
    ctx.ellipse(0, 5.2, 1.1, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Airy radial pappus parachute filaments
    ctx.strokeStyle = `${col}0.88)`;
    ctx.lineWidth = 0.7;
    const rays = 7;
    for (let i = 0; i < rays; i++) {
      const a = -Math.PI * 0.85 + (i / (rays - 1)) * Math.PI * 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -4.5);
      ctx.lineTo(Math.cos(a) * p.size * 0.75, -4.5 + Math.sin(a) * p.size * 0.6);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawBotanicalLeaf(ctx, leaf, fade) {
    const flip = Math.cos(leaf.flipPhase);
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.rot);
    ctx.scale(1, Math.max(0.24, Math.abs(flip)));
    ctx.globalAlpha = leaf.alpha * fade;
    ctx.fillStyle = leaf.color;

    const s = leaf.size;
    ctx.beginPath();
    ctx.moveTo(-s, 0);
    ctx.quadraticCurveTo(0, -s * 0.65, s, 0);
    ctx.quadraticCurveTo(0, s * 0.65, -s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawTrailLantern(ctx, x, y, lantern, b) {
    const sway = Math.sin(this.time * 2.2 + lantern.phase) * (2 + this.windStrength * 1.8);
    ctx.save();
    ctx.translate(x, y);

    ctx.strokeStyle = b.starAlpha > 0.45 ? '#2c2740' : '#4a3632';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(0, -lantern.height);
    ctx.quadraticCurveTo(0, -lantern.height - 4, 11, -lantern.height - 2);
    ctx.stroke();

    const lx = 11 + sway * 0.55;
    const ly = -lantern.height + 8;
    ctx.strokeStyle = 'rgba(255, 236, 206, 0.48)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(11, -lantern.height - 2);
    ctx.lineTo(lx, ly - 6);
    ctx.stroke();

    if (b.lanternGlow > 0.15) {
      const flicker = 0.9 + Math.sin(this.time * 7.5 + lantern.phase) * 0.1;
      const glow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 28 * flicker);
      glow.addColorStop(0, `rgba(255, 224, 146, ${0.65 * b.lanternGlow})`);
      glow.addColorStop(1, 'rgba(255, 190, 96, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly, 28 * flicker, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#33252d';
    ctx.fillRect(lx - 3.2, ly - 6.8, 6.4, 2);
    ctx.fillStyle = b.lanternGlow > 0.3 ? '#ffe4a8' : '#f7d39c';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 4.2, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#33252d';
    ctx.fillRect(lx - 2.6, ly + 5.2, 5.2, 1.8);
    ctx.restore();
  }
}
