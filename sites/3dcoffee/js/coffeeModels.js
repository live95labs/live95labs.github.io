import * as THREE from 'three';

/**
 * Utility: smoothstep easing for choreographed sub-animations.
 */
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic pseudo-random helper so every refresh looks art-directed & balanced.
 */
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Sculpted anatomical 3D Coffee Bean geometry with S-curved center cleft.
 */
export function createCoffeeBeanGeometry() {
  const geo = new THREE.SphereGeometry(0.16, 20, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Elongate into bean oval
    y *= 1.42;
    x *= 0.96;
    z *= 0.72;

    // Flatten the front belly (+z) and carve the signature curved crease
    if (z > 0) {
      z *= 0.42;
      const curveCenter = Math.sin(y * 10.0) * 0.018;
      const distFromCrease = Math.abs(x - curveCenter);
      const creaseDepth = Math.exp(-Math.pow(distFromCrease / 0.026, 2)) * 0.052 * (1 - Math.abs(y) / 0.25);
      z -= Math.max(0, creaseDepth);
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted 3D Liquid Crown Splash geometry (organic multi-lobed rising wave).
 */
function createSplashCrownGeometry(baseRadius = 0.72, height = 0.85, lobes = 7) {
  const radialSegs = 64;
  const heightSegs = 22;
  const geo = new THREE.CylinderGeometry(baseRadius * 1.35, baseRadius * 0.65, height, radialSegs, heightSegs, true);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const v = Math.max(0, Math.min(1, (y + height * 0.5) / height)); // 0 at bottom, 1 at top
    const angle = Math.atan2(z, x);
    const r = Math.hypot(x, z);

    // Flared trumpet curve
    const flare = 0.75 + Math.pow(v, 1.55) * 0.78;
    // Organic crown peaks at the upper rim
    const wave =
      Math.sin(angle * lobes + 0.4) * 0.28 +
      Math.cos(angle * (lobes - 2) - 0.8) * 0.14 +
      Math.sin(angle * (lobes + 3)) * 0.07;

    const rimHeightBoost = Math.pow(v, 1.8) * wave * height * 0.52;
    const radialRipple = 1 + Math.pow(v, 1.3) * wave * 0.22;

    const newR = r * flare * radialRipple;
    const nx = Math.cos(angle) * newR;
    const nz = Math.sin(angle) * newR;
    const ny = y + rimHeightBoost;

    pos.setXYZ(i, nx, ny, nz);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Organic melted crystal ice cube geometry.
 */
function createIceCubeGeometry(size = 0.36) {
  const geo = new THREE.BoxGeometry(size, size, size, 8, 8, 8);
  const pos = geo.attributes.position;
  const half = size * 0.5;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Softly round edges & corners like melting crystal ice
    const len = Math.hypot(x, y, z) || 1;
    const maxAxis = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
    const roundness = 0.26;
    const targetLen = half * (1 - roundness) + (half * Math.sqrt(3) * 0.66) * roundness;
    const blend = Math.pow(maxAxis / half, 2.2) * 0.22;
    const scale = 1 - blend + (targetLen / len) * blend * 0.35;

    // Subtle organic surface wave
    const ripple = 1 + Math.sin(x * 18 + y * 14) * 0.025 + Math.cos(z * 16 - y * 12) * 0.02;
    pos.setXYZ(i, x * scale * ripple, y * scale * ripple, z * scale * ripple);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted Green Cardamom Pod geometry.
 */
export function createCardamomGeometry() {
  const geo = new THREE.SphereGeometry(0.11, 14, 12);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    // Triangular ribbed pod profile
    const rib = 1 + 0.16 * Math.cos(angle * 3);
    const taper = Math.max(0.15, 1 - Math.pow(Math.abs(y) / 0.12, 1.8));
    pos.setXYZ(i, x * rib * (0.7 + 0.3 * taper), y * 1.9, z * rib * (0.7 + 0.3 * taper));
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted 8-pointed Star Anise mesh.
 */
export function createStarAniseMesh(material) {
  const group = new THREE.Group();
  const podGeo = new THREE.ConeGeometry(0.065, 0.24, 7);
  podGeo.rotateX(Math.PI / 2);
  podGeo.translate(0, 0, 0.12);

  for (let i = 0; i < 8; i++) {
    const petal = new THREE.Mesh(podGeo, material);
    petal.rotation.y = (i / 8) * Math.PI * 2;
    petal.scale.set(1, 0.55, 1);
    group.add(petal);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), material);
  core.scale.set(1, 0.5, 1);
  group.add(core);
  return group;
}

/**
 * Sculpted Cinnamon Quill (double-rolled bark).
 */
export function createCinnamonQuillMesh(material, length = 0.72) {
  const group = new THREE.Group();
  const tubeA = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, length, 14, 1, true), material);
  tubeA.position.x = -0.022;
  const tubeB = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, length * 0.96, 14, 1, true), material);
  tubeB.position.x = 0.024;
  group.add(tubeA, tubeB);
  return group;
}

/**
 * Sculpted spiral Sicilian Blood-Orange Zest Ribbon.
 */
export function createOrangeTwistMesh(material, scale = 1) {
  const pts = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const angle = t * Math.PI * 3.4;
    const r = (0.12 + t * 0.12) * scale;
    pts.push(new THREE.Vector3(Math.cos(angle) * r, (t - 0.5) * 0.75 * scale, Math.sin(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 44, 0.032 * scale, 8, false);
  geo.scale(1, 1, 0.48);
  return new THREE.Mesh(geo, material);
}

/**
 * Helper: Creates volumetric curling steam ribbons.
 */
function createSteamPlume(steamMaterial, radius = 0.35, height = 1.65) {
  const group = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2.2, height, 6, 16), steamMaterial);
    plane.position.y = height * 0.5;
    plane.rotation.y = (i / 3) * Math.PI;
    group.add(plane);
  }
  return group;
}

/**
 * Builds shared PBR Materials used across the 5 hero coffee creations.
 */
export function createSharedMaterials(assets) {
  return {
    beanMat: new THREE.MeshPhysicalMaterial({
      color: 0x261207,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.68,
      clearcoatRoughness: 0.22,
    }),
    darkCeramicMat: new THREE.MeshPhysicalMaterial({
      color: 0x151312,
      roughness: 0.36,
      metalness: 0.08,
      clearcoat: 0.28,
      clearcoatRoughness: 0.35,
    }),
    ceramicInnerMat: new THREE.MeshStandardMaterial({
      color: 0x221b17,
      roughness: 0.22,
      metalness: 0.05,
    }),
    brassMat: new THREE.MeshStandardMaterial({
      color: 0xd9a85c,
      roughness: 0.24,
      metalness: 0.92,
    }),
    copperMat: new THREE.MeshStandardMaterial({
      color: 0xc97343,
      roughness: 0.28,
      metalness: 0.92,
      bumpMap: assets.hammeredBump,
      bumpScale: 0.032,
    }),
    crystalGlassMat: new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.04,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.4,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    iceMat: new THREE.MeshPhysicalMaterial({
      color: 0xdff3ff,
      transparent: true,
      opacity: 0.44,
      roughness: 0.07,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.5,
      depthWrite: false,
    }),
    espressoLiquidMat: new THREE.MeshPhysicalMaterial({
      color: 0x220c03,
      roughness: 0.06,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    }),
    amberSplashMat: new THREE.MeshPhysicalMaterial({
      color: 0x612709,
      emissive: 0x280c02,
      emissiveIntensity: 0.42,
      transparent: true,
      opacity: 0.94,
      roughness: 0.07,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.8,
      side: THREE.DoubleSide,
    }),
    cremaMat: new THREE.MeshStandardMaterial({
      map: assets.crema.map,
      bumpMap: assets.crema.bumpMap,
      bumpScale: 0.02,
      roughness: 0.38,
      metalness: 0.04,
    }),
    latteArtMat: new THREE.MeshStandardMaterial({
      map: assets.latteArt,
      roughness: 0.42,
      metalness: 0.02,
    }),
    microfoamMat: new THREE.MeshStandardMaterial({
      color: 0xf2e4ce,
      roughness: 0.55,
      metalness: 0.02,
    }),
    caramelLayerMat: new THREE.MeshPhysicalMaterial({
      color: 0x9b5a25,
      roughness: 0.18,
      clearcoat: 0.7,
    }),
    walnutMat: new THREE.MeshStandardMaterial({
      map: assets.walnut,
      roughness: 0.52,
      metalness: 0.05,
    }),
    cardamomMat: new THREE.MeshStandardMaterial({
      color: 0x6e8544,
      roughness: 0.65,
    }),
    aniseMat: new THREE.MeshStandardMaterial({
      color: 0x4d2511,
      roughness: 0.62,
    }),
    cinnamonMat: new THREE.MeshStandardMaterial({
      color: 0x7d3f1d,
      roughness: 0.72,
      side: THREE.DoubleSide,
    }),
    orangeZestMat: new THREE.MeshPhysicalMaterial({
      color: 0xe66418,
      roughness: 0.34,
      clearcoat: 0.5,
    }),
    saffronMat: new THREE.MeshStandardMaterial({
      color: 0xd93018,
      emissive: 0x521004,
      emissiveIntensity: 0.5,
      roughness: 0.45,
    }),
    paperFilterMat: new THREE.MeshStandardMaterial({
      color: 0xeae0cf,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    slateMat: new THREE.MeshStandardMaterial({
      color: 0x1a1918,
      roughness: 0.72,
      metalness: 0.1,
    }),
  };
}

/* =========================================================
   CREATION 01: SINGLE ORIGIN ESPRESSO
   Matte Fluted Ceramic Demitasse + Brass Saucer + Exploding Crema Crown & Beans
   ========================================================= */
export function createEspressoCreation(mats, sharedGeo, steamMat) {
  const root = new THREE.Group();
  const rand = seededRandom(101);

  // 1. Brushed Brass Saucer
  const saucerPts = [
    new THREE.Vector2(0.0, -0.82),
    new THREE.Vector2(0.75, -0.82),
    new THREE.Vector2(1.18, -0.74),
    new THREE.Vector2(1.48, -0.60),
    new THREE.Vector2(1.52, -0.55),
    new THREE.Vector2(1.45, -0.53),
    new THREE.Vector2(1.12, -0.66),
    new THREE.Vector2(0.68, -0.73),
    new THREE.Vector2(0.0, -0.73),
  ];
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 64), mats.brassMat);
  root.add(saucer);

  // 2. Cup Group (fluted obsidian ceramic cup + gold rim + handle + espresso core)
  const cupGroup = new THREE.Group();
  const cupPts = [
    new THREE.Vector2(0.0, -0.72),
    new THREE.Vector2(0.54, -0.72),
    new THREE.Vector2(0.68, -0.56),
    new THREE.Vector2(0.86, -0.10),
    new THREE.Vector2(0.94, 0.46),
    new THREE.Vector2(0.92, 0.52),
    new THREE.Vector2(0.85, 0.50),
    new THREE.Vector2(0.76, -0.05),
    new THREE.Vector2(0.56, -0.56),
    new THREE.Vector2(0.0, -0.60),
  ];
  const cupGeo = new THREE.LatheGeometry(cupPts, 72);
  // Subtle vertical fluting on outer wall
  const cpos = cupGeo.attributes.position;
  for (let i = 0; i < cpos.count; i++) {
    const x = cpos.getX(i);
    const y = cpos.getY(i);
    const z = cpos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.62 && y > -0.55 && y < 0.44) {
      const a = Math.atan2(z, x);
      const flute = 1 + Math.sin(a * 28) * 0.015;
      cpos.setXYZ(i, x * flute, y, z * flute);
    }
  }
  cupGeo.computeVertexNormals();
  const cupMesh = new THREE.Mesh(cupGeo, mats.darkCeramicMat);
  cupGroup.add(cupMesh);

  // Burnished gold rim ring
  const goldRim = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.028, 16, 72), mats.brassMat);
  goldRim.rotation.x = Math.PI / 2;
  goldRim.position.y = 0.50;
  cupGroup.add(goldRim);

  // Sculptural ear handle
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.88, 0.34, 0),
    new THREE.Vector3(1.36, 0.30, 0),
    new THREE.Vector3(1.38, -0.16, 0),
    new THREE.Vector3(0.76, -0.36, 0),
  ]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 32, 0.075, 14, false), mats.darkCeramicMat);
  cupGroup.add(handle);

  // Deep espresso body inside cup
  const liquidBase = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.62, 0.72, 48), mats.espressoLiquidMat);
  liquidBase.position.y = 0.0;
  cupGroup.add(liquidBase);
  root.add(cupGroup);

  // 3. Floating Tiger-Stripe Crema Disc
  const cremaDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.82, 0.08, 48), mats.cremaMat);
  cremaDisc.position.y = 0.39;
  root.add(cremaDisc);

  // 4. Rising Volumetric Steam
  const steam = createSteamPlume(steamMat, 0.44, 1.55);
  steam.position.y = 0.45;
  root.add(steam);

  // 5. Exploding 3D Golden Espresso Splash Crown
  const splashCrown = new THREE.Mesh(createSplashCrownGeometry(0.66, 0.92, 8), mats.amberSplashMat);
  splashCrown.position.y = 0.45;
  splashCrown.scale.setScalar(0.001);
  root.add(splashCrown);

  // 6. Floating Brushed-Brass Extraction Halo Ring (portafilter basket aura)
  const brassHalo = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.022, 16, 80), mats.brassMat);
  brassHalo.rotation.x = Math.PI / 2;
  brassHalo.position.y = 0.45;
  brassHalo.scale.setScalar(0.6);
  brassHalo.visible = false;
  root.add(brassHalo);

  // 7. Exploding 3D Roasted Coffee Beans & Glossy Amber Droplets
  const beans = [];
  const beanCount = 34;
  for (let i = 0; i < beanCount; i++) {
    const mesh = new THREE.Mesh(sharedGeo.bean, mats.beanMat);
    const angle = (i / beanCount) * Math.PI * 2 + rand() * 0.4;
    const radius = 1.15 + rand() * 1.25;
    const targetY = 0.45 + rand() * 1.55;
    const scale = 0.72 + rand() * 0.58;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    beans.push({
      mesh,
      angle,
      radius,
      targetY,
      scale,
      rotSpeed: new THREE.Vector3((rand() - 0.5) * 1.4, (rand() - 0.5) * 1.4, (rand() - 0.5) * 1.4),
      initRot: new THREE.Euler(rand() * 6, rand() * 6, rand() * 6),
    });
  }

  const droplets = [];
  const dropGeo = new THREE.SphereGeometry(0.055, 12, 10);
  for (let i = 0; i < 26; i++) {
    const mesh = new THREE.Mesh(dropGeo, mats.amberSplashMat);
    const angle = rand() * Math.PI * 2;
    const radius = 0.75 + rand() * 1.15;
    const targetY = 0.8 + rand() * 1.4;
    const scale = 0.5 + rand() * 1.15;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    droplets.push({ mesh, angle, radius, targetY, scale, phase: rand() * Math.PI * 2 });
  }

  return {
    group: root,
    update(explode, time) {
      const e = smoothstep(0.02, 0.92, explode);
      const splashE = smoothstep(0.06, 0.82, explode);

      // Gentle breathing at rest + dramatic pitch on explode
      saucer.position.y = -e * 0.58;
      saucer.rotation.z = e * 0.1;

      cupGroup.position.y = Math.sin(time * 1.3) * 0.04 - e * 0.16;
      cupGroup.rotation.z = -e * 0.14;
      cupGroup.rotation.x = e * 0.16;

      // Crema lifts cleanly above cup
      cremaDisc.position.y = 0.39 + e * 0.78 + Math.sin(time * 2.0) * 0.03 * e;
      cremaDisc.rotation.y = time * 0.35;
      cremaDisc.rotation.x = e * 0.22;

      // Splash crown erupts out of the rim
      splashCrown.visible = splashE > 0.01;
      const sc = 0.001 + splashE * 0.96;
      splashCrown.scale.set(sc, sc * (0.7 + splashE * 0.4), sc);
      splashCrown.position.y = 0.26 + splashE * 0.32;
      splashCrown.rotation.y = time * 0.28;

      // Brass halo ring reveals
      brassHalo.visible = e > 0.08;
      const haloS = 0.58 + e * 0.62;
      brassHalo.scale.setScalar(haloS);
      brassHalo.position.y = 0.4 + e * 0.85;
      brassHalo.rotation.x = Math.PI / 2 - e * 0.42;
      brassHalo.rotation.y = time * 0.3;

      // Steam fades softly as explosion takes over
      steam.position.y = 0.42 + e * 0.6;
      steam.scale.setScalar(1 + e * 0.45);

      // Orbiting 3D beans burst radially
      for (const b of beans) {
        const be = smoothstep(0.05, 0.95, explode);
        b.mesh.visible = be > 0.01;
        if (!b.mesh.visible) continue;
        const orbitA = b.angle + time * 0.22;
        const r = b.radius * be;
        b.mesh.position.set(
          Math.cos(orbitA) * r,
          0.25 + (b.targetY - 0.25) * be + Math.sin(time * 1.6 + b.angle) * 0.08 * be,
          Math.sin(orbitA) * r
        );
        b.mesh.scale.setScalar(b.scale * Math.min(1, be * 1.35));
        b.mesh.rotation.set(
          b.initRot.x + time * b.rotSpeed.x,
          b.initRot.y + time * b.rotSpeed.y,
          b.initRot.z + time * b.rotSpeed.z
        );
      }

      // Glossy amber droplets
      for (const d of droplets) {
        d.mesh.visible = splashE > 0.02;
        if (!d.mesh.visible) continue;
        const a = d.angle + time * 0.16;
        d.mesh.position.set(
          Math.cos(a) * d.radius * splashE,
          0.35 + d.targetY * splashE + Math.sin(time * 2.2 + d.phase) * 0.07,
          Math.sin(a) * d.radius * splashE
        );
        const stretch = 1 + 0.35 * splashE;
        d.mesh.scale.set(d.scale * splashE, d.scale * splashE * stretch, d.scale * splashE);
      }
    },
  };
}

/* =========================================================
   CREATION 02: KYOTO SLOW-DRIP COLD BREW
   Faceted Crystal Rocks Glass + Tumbling Ice Cubes + Blood Orange Zest + Splash
   ========================================================= */
export function createColdBrewCreation(mats, sharedGeo) {
  const root = new THREE.Group();
  const rand = seededRandom(202);

  // Dark slate coaster
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.26, 0.09, 48), mats.slateMat);
  coaster.position.y = -0.96;
  root.add(coaster);

  // Faceted crystal glass (12-sided heavy rocks tumbler)
  const glassGroup = new THREE.Group();
  const glassPts = [
    new THREE.Vector2(0.0, -0.90),
    new THREE.Vector2(0.76, -0.90),
    new THREE.Vector2(0.84, -0.78),
    new THREE.Vector2(0.95, 0.72),
    new THREE.Vector2(0.90, 0.75),
    new THREE.Vector2(0.84, 0.72),
    new THREE.Vector2(0.74, -0.60),
    new THREE.Vector2(0.0, -0.64),
  ];
  const glassMesh = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 14), mats.crystalGlassMat);
  glassGroup.add(glassMesh);

  // Rich mahogany cold brew body inside
  const brewLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.74, 1.05, 36), mats.amberSplashMat);
  brewLiquid.position.y = -0.08;
  glassGroup.add(brewLiquid);
  root.add(glassGroup);

  // 8 Crystal Ice Cubes (3 resting inside glass, 5 additional bursting upward)
  const iceGeo = createIceCubeGeometry(0.38);
  const iceCubes = [];
  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(iceGeo, mats.iceMat);
    const angle = (i / 8) * Math.PI * 2 + 0.3;
    const isInner = i < 3;
    const restPos = isInner
      ? new THREE.Vector3(Math.cos(angle) * 0.28, 0.22 + i * 0.08, Math.sin(angle) * 0.28)
      : new THREE.Vector3(Math.cos(angle) * 0.22, -0.05, Math.sin(angle) * 0.22);
    const explodePos = new THREE.Vector3(
      Math.cos(angle) * (0.75 + rand() * 0.85),
      0.85 + rand() * 1.25,
      Math.sin(angle) * (0.75 + rand() * 0.85)
    );
    const scale = isInner ? 0.92 : 0.65 + rand() * 0.35;
    mesh.position.copy(restPos);
    root.add(mesh);
    iceCubes.push({
      mesh,
      isInner,
      restPos,
      explodePos,
      scale,
      initRot: new THREE.Euler(rand() * 3, rand() * 3, rand() * 3),
      rotSpeed: new THREE.Vector3((rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1),
    });
  }

  // Twin Blood-Orange Zest Twists
  const twistMain = createOrangeTwistMesh(mats.orangeZestMat, 1.05);
  twistMain.position.set(0.52, 0.68, 0.15);
  twistMain.rotation.z = -0.5;
  root.add(twistMain);

  const twistSecond = createOrangeTwistMesh(mats.orangeZestMat, 0.85);
  twistSecond.position.set(-0.2, 0.4, 0.1);
  twistSecond.scale.setScalar(0.001);
  root.add(twistSecond);

  // Cold Brew Exploding Splash Crown
  const splashCrown = new THREE.Mesh(createSplashCrownGeometry(0.76, 1.05, 7), mats.amberSplashMat);
  splashCrown.position.y = 0.55;
  splashCrown.scale.setScalar(0.001);
  root.add(splashCrown);

  // Exploding Beans + Amber Droplets
  const beans = [];
  for (let i = 0; i < 24; i++) {
    const mesh = new THREE.Mesh(sharedGeo.bean, mats.beanMat);
    const angle = (i / 24) * Math.PI * 2 + rand() * 0.3;
    const radius = 1.2 + rand() * 1.1;
    const targetY = 0.25 + rand() * 1.6;
    const scale = 0.72 + rand() * 0.48;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    beans.push({ mesh, angle, radius, targetY, scale, rot: new THREE.Euler(rand() * 5, rand() * 5, rand() * 5) });
  }

  const dropGeo = new THREE.SphereGeometry(0.052, 10, 10);
  const droplets = [];
  for (let i = 0; i < 28; i++) {
    const mesh = new THREE.Mesh(dropGeo, mats.amberSplashMat);
    const angle = rand() * Math.PI * 2;
    const radius = 0.7 + rand() * 1.25;
    const targetY = 0.75 + rand() * 1.45;
    const scale = 0.55 + rand() * 1.05;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    droplets.push({ mesh, angle, radius, targetY, scale, phase: rand() * 6 });
  }

  return {
    group: root,
    update(explode, time) {
      const e = smoothstep(0.02, 0.92, explode);
      const splashE = smoothstep(0.05, 0.85, explode);

      coaster.position.y = -0.96 - e * 0.52;
      glassGroup.position.y = Math.sin(time * 1.2) * 0.035 - e * 0.22;
      glassGroup.rotation.z = e * 0.1;

      // Splash erupts out of glass
      splashCrown.visible = splashE > 0.01;
      const sc = 0.001 + splashE * 1.05;
      splashCrown.scale.set(sc, sc * 1.08, sc);
      splashCrown.position.y = 0.45 + splashE * 0.46;
      splashCrown.rotation.y = -time * 0.25;

      // Ice cubes bob gently at rest, then tumble upward in 3D explosion
      for (const c of iceCubes) {
        c.mesh.position.lerpVectors(c.restPos, c.explodePos, e);
        c.mesh.position.y += Math.sin(time * 1.8 + c.initRot.x) * (c.isInner ? 0.04 : 0.08 * e);
        const s = c.isInner ? c.scale : c.scale * smoothstep(0.04, 0.4, explode);
        c.mesh.visible = s > 0.01;
        c.mesh.scale.setScalar(Math.max(0.001, s));
        c.mesh.rotation.set(
          c.initRot.x + time * c.rotSpeed.x * (0.25 + e),
          c.initRot.y + time * c.rotSpeed.y * (0.25 + e),
          c.initRot.z + time * c.rotSpeed.z * (0.25 + e)
        );
      }

      // Blood orange ribbons unfurl
      twistMain.position.set(0.52 + e * 0.72, 0.68 + e * 0.78 + Math.sin(time * 1.7) * 0.05, 0.15 + e * 0.25);
      twistMain.rotation.set(e * 0.5, time * 0.45, -0.5 + e * 0.65);

      twistSecond.visible = e > 0.08;
      twistSecond.scale.setScalar(Math.max(0.001, e * 0.95));
      twistSecond.position.set(-0.95 * e, 0.85 * e + 0.35, -0.35 * e);
      twistSecond.rotation.set(-e * 0.6, -time * 0.5, 0.8);

      // Orbiting beans & droplets
      for (const b of beans) {
        b.mesh.visible = e > 0.02;
        if (!b.mesh.visible) continue;
        const a = b.angle - time * 0.2;
        b.mesh.position.set(
          Math.cos(a) * b.radius * e,
          0.1 + b.targetY * e + Math.sin(time * 1.5 + b.angle) * 0.06,
          Math.sin(a) * b.radius * e
        );
        b.mesh.scale.setScalar(b.scale * Math.min(1, e * 1.4));
        b.mesh.rotation.set(b.rot.x + time * 0.8, b.rot.y + time * 0.6, b.rot.z);
      }

      for (const d of droplets) {
        d.mesh.visible = splashE > 0.02;
        if (!d.mesh.visible) continue;
        const a = d.angle + time * 0.18;
        d.mesh.position.set(
          Math.cos(a) * d.radius * splashE,
          0.35 + d.targetY * splashE + Math.cos(time * 2 + d.phase) * 0.06,
          Math.sin(a) * d.radius * splashE
        );
        d.mesh.scale.setScalar(d.scale * splashE);
      }
    },
  };
}

/* =========================================================
   CREATION 03: VELVET GIBRALTAR CORTADO
   Fluted Gibraltar Glass + True Vertical Architectural Exploded Layers (Espresso / Caramel / Rosette Foam)
   ========================================================= */
export function createCortadoCreation(mats, sharedGeo, steamMat) {
  const root = new THREE.Group();
  const rand = seededRandom(303);

  // Turned Dark Walnut Coaster + Brass Inlay
  const coasterGroup = new THREE.Group();
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.12, 48), mats.walnutMat);
  coaster.position.y = -0.96;
  const inlay = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.015, 12, 64), mats.brassMat);
  inlay.rotation.x = Math.PI / 2;
  inlay.position.y = -0.895;
  coasterGroup.add(coaster, inlay);
  root.add(coasterGroup);

  // Fluted Gibraltar Glass
  const glassPts = [
    new THREE.Vector2(0.0, -0.88),
    new THREE.Vector2(0.62, -0.88),
    new THREE.Vector2(0.72, -0.72),
    new THREE.Vector2(0.84, 0.0),
    new THREE.Vector2(0.92, 0.68),
    new THREE.Vector2(0.86, 0.70),
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.62, -0.66),
    new THREE.Vector2(0.0, -0.70),
  ];
  const glassGeo = new THREE.LatheGeometry(glassPts, 10); // Classic 10-panel Gibraltar octagon/decagon
  const glassMesh = new THREE.Mesh(glassGeo, mats.crystalGlassMat);
  root.add(glassMesh);

  // LAYER 1: Dark Espresso Base
  const espressoLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.62, 0.44, 42), mats.espressoLiquidMat);
  espressoLayer.position.y = -0.42;
  root.add(espressoLayer);

  // LAYER 2: Golden Caramel Marbled Blend
  const caramelLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.79, 0.73, 0.42, 42), mats.caramelLayerMat);
  caramelLayer.position.y = 0.02;
  root.add(caramelLayer);

  // LAYER 3: Velvet Microfoam Dome + Latte Art Rosette Top
  const foamGroup = new THREE.Group();
  const foamSide = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.79, 0.28, 48), mats.microfoamMat);
  const rosetteTop = new THREE.Mesh(new THREE.CircleGeometry(0.84, 48), mats.latteArtMat);
  rosetteTop.rotation.x = -Math.PI / 2;
  rosetteTop.position.y = 0.145;
  foamGroup.add(foamSide, rosetteTop);
  foamGroup.position.y = 0.39;
  root.add(foamGroup);

  // Rising steam
  const steam = createSteamPlume(steamMat, 0.4, 1.45);
  steam.position.y = 0.56;
  root.add(steam);

  // Sculpted Orbiting Milk & Caramel Ribbon Helices (reveal on explode!)
  const makeHelix = (mat, radius, turns, ySpan, offsetA) => {
    const pts = [];
    for (let i = 0; i <= 52; i++) {
      const t = i / 52;
      const a = t * Math.PI * 2 * turns + offsetA;
      const r = radius * (0.82 + 0.22 * Math.sin(t * Math.PI));
      pts.push(new THREE.Vector3(Math.cos(a) * r, (t - 0.5) * ySpan, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.042, 10, false), mat);
  };
  const milkRibbon = makeHelix(mats.microfoamMat, 1.18, 1.4, 2.0, 0);
  const caramelRibbon = makeHelix(mats.caramelLayerMat, 1.26, 1.35, 1.9, Math.PI);
  milkRibbon.scale.setScalar(0.001);
  caramelRibbon.scale.setScalar(0.001);
  root.add(milkRibbon, caramelRibbon);

  // Cinnamon Quills + Orbiting Foam Pearls & Coffee Beans
  const cinnamonA = createCinnamonQuillMesh(mats.cinnamonMat, 0.76);
  const cinnamonB = createCinnamonQuillMesh(mats.cinnamonMat, 0.64);
  cinnamonA.scale.setScalar(0.001);
  cinnamonB.scale.setScalar(0.001);
  root.add(cinnamonA, cinnamonB);

  const pearls = [];
  const pearlGeo = new THREE.SphereGeometry(0.06, 12, 10);
  for (let i = 0; i < 22; i++) {
    const mesh = new THREE.Mesh(i % 2 === 0 ? pearlGeo : sharedGeo.bean, i % 2 === 0 ? mats.microfoamMat : mats.beanMat);
    const angle = (i / 22) * Math.PI * 2;
    const radius = 1.05 + rand() * 0.9;
    const targetY = -0.3 + rand() * 2.1;
    const scale = 0.65 + rand() * 0.55;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    pearls.push({ mesh, angle, radius, targetY, scale });
  }

  return {
    group: root,
    update(explode, time) {
      const e = smoothstep(0.02, 0.94, explode);
      const breath = Math.sin(time * 1.3) * 0.03;

      // Architectural vertical separation of all 5 structural layers!
      coasterGroup.position.y = -e * 0.82;
      glassMesh.position.y = breath - e * 0.42;

      espressoLayer.position.y = -0.42 + breath + e * 0.14;
      caramelLayer.position.y = 0.02 + breath + e * 0.68;
      caramelLayer.rotation.y = time * 0.3;

      foamGroup.position.y = 0.39 + breath + e * 1.25;
      foamGroup.rotation.y = time * 0.22;
      foamGroup.rotation.x = e * 0.28; // Tilt slightly forward so the rosette faces the camera!

      steam.position.y = 0.55 + e * 1.25;

      // Swirling milk & caramel ribbons appear around separated layers
      const ribS = smoothstep(0.08, 0.75, explode);
      milkRibbon.visible = ribS > 0.01;
      caramelRibbon.visible = ribS > 0.01;
      milkRibbon.scale.setScalar(Math.max(0.001, ribS));
      caramelRibbon.scale.setScalar(Math.max(0.001, ribS));
      milkRibbon.position.y = 0.55 * e;
      caramelRibbon.position.y = 0.55 * e;
      milkRibbon.rotation.y = time * 0.35;
      caramelRibbon.rotation.y = time * 0.35;

      // Cinnamon quills float out
      cinnamonA.visible = ribS > 0.02;
      cinnamonB.visible = ribS > 0.02;
      cinnamonA.scale.setScalar(Math.max(0.001, ribS));
      cinnamonB.scale.setScalar(Math.max(0.001, ribS));
      cinnamonA.position.set(1.25 * e, 0.95 * e + 0.1, 0.3 * e);
      cinnamonA.rotation.set(0.5, time * 0.4, -0.7);
      cinnamonB.position.set(-1.18 * e, 0.35 * e + 0.1, -0.3 * e);
      cinnamonB.rotation.set(-0.4, -time * 0.35, 0.65);

      for (const p of pearls) {
        p.mesh.visible = e > 0.04;
        if (!p.mesh.visible) continue;
        const a = p.angle + time * 0.25;
        p.mesh.position.set(
          Math.cos(a) * p.radius * e,
          p.targetY * e + Math.sin(time * 2 + p.angle) * 0.06,
          Math.sin(a) * p.radius * e
        );
        p.mesh.scale.setScalar(p.scale * Math.min(1, e * 1.4));
        p.mesh.rotation.y = time + p.angle;
      }
    },
  };
}

/* =========================================================
   CREATION 04: SAFFRON CARDAMOM IBRIK
   Hammered Copper Cezve + Long Brass Handle + Spiced Crema Fountain + Botanicals
   ========================================================= */
export function createIbrikCreation(mats, sharedGeo, steamMat) {
  const root = new THREE.Group();
  const rand = seededRandom(404);

  // Hammered Copper Saucer
  const saucerPts = [
    new THREE.Vector2(0, -0.92),
    new THREE.Vector2(0.85, -0.92),
    new THREE.Vector2(1.25, -0.82),
    new THREE.Vector2(1.42, -0.70),
    new THREE.Vector2(1.36, -0.68),
    new THREE.Vector2(0.8, -0.84),
    new THREE.Vector2(0, -0.84),
  ];
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 56), mats.copperMat);
  root.add(saucer);

  // Hammered Copper Cezve / Ibrik Vessel + Long Ornate Brass Handle
  const ibrikGroup = new THREE.Group();
  const bodyPts = [
    new THREE.Vector2(0.0, -0.82),
    new THREE.Vector2(0.76, -0.82),
    new THREE.Vector2(0.86, -0.64),
    new THREE.Vector2(0.74, -0.15),
    new THREE.Vector2(0.56, 0.28),
    new THREE.Vector2(0.68, 0.56),
    new THREE.Vector2(0.74, 0.64),
    new THREE.Vector2(0.68, 0.64),
    new THREE.Vector2(0.50, 0.28),
    new THREE.Vector2(0.66, -0.65),
    new THREE.Vector2(0.0, -0.70),
  ];
  const ibrikMesh = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 64), mats.copperMat);
  ibrikGroup.add(ibrikMesh);

  // Brass waist collar
  const brassBand = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 12, 56), mats.brassMat);
  brassBand.rotation.x = Math.PI / 2;
  brassBand.position.y = 0.28;
  ibrikGroup.add(brassBand);

  // Long angled brass handle
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.62, 0.36, 0),
    new THREE.Vector3(1.15, 0.65, 0),
    new THREE.Vector3(1.78, 0.96, 0),
    new THREE.Vector3(1.94, 1.02, 0),
  ]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 28, 0.048, 12, false), mats.brassMat);
  const handleLoop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 10, 24), mats.brassMat);
  handleLoop.position.set(2.02, 1.05, 0);
  handleLoop.rotation.z = 0.45;
  ibrikGroup.add(handle, handleLoop);

  // Rich spiced crema dome resting at throat
  const cremaDome = new THREE.Mesh(new THREE.SphereGeometry(0.64, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), mats.cremaMat);
  cremaDome.position.y = 0.46;
  cremaDome.scale.set(1, 0.38, 1);
  ibrikGroup.add(cremaDome);
  root.add(ibrikGroup);

  const steam = createSteamPlume(steamMat, 0.42, 1.55);
  steam.position.y = 0.62;
  root.add(steam);

  // Exploding Golden Spiced-Coffee Fountain Splash
  const splashCrown = new THREE.Mesh(createSplashCrownGeometry(0.54, 1.1, 9), mats.amberSplashMat);
  splashCrown.position.y = 0.64;
  splashCrown.scale.setScalar(0.001);
  root.add(splashCrown);

  // Botanical Explosion: Cardamom Pods, Star Anise, Saffron Threads, Cinnamon, Roasted Beans
  const cardamomGeo = createCardamomGeometry();
  const botanicals = [];
  for (let i = 0; i < 34; i++) {
    let mesh;
    const mod = i % 5;
    if (mod === 0) {
      mesh = new THREE.Mesh(cardamomGeo, mats.cardamomMat);
    } else if (mod === 1) {
      mesh = createStarAniseMesh(mats.aniseMat);
    } else if (mod === 2) {
      // Glowing crimson saffron thread
      const sCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.06, 0.14, 0.03),
        new THREE.Vector3(-0.04, 0.30, -0.02),
      ]);
      mesh = new THREE.Mesh(new THREE.TubeGeometry(sCurve, 12, 0.014, 6, false), mats.saffronMat);
    } else if (mod === 3) {
      mesh = createCinnamonQuillMesh(mats.cinnamonMat, 0.56);
    } else {
      mesh = new THREE.Mesh(sharedGeo.bean, mats.beanMat);
    }

    const angle = (i / 34) * Math.PI * 2 + rand() * 0.35;
    const radius = 0.85 + rand() * 1.35;
    const targetY = 0.55 + rand() * 1.55;
    const scale = 0.78 + rand() * 0.45;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    botanicals.push({
      mesh,
      angle,
      radius,
      targetY,
      scale,
      initRot: new THREE.Euler(rand() * 6, rand() * 6, rand() * 6),
      rotSpeed: new THREE.Vector3((rand() - 0.5) * 1.3, (rand() - 0.5) * 1.3, (rand() - 0.5) * 1.3),
    });
  }

  return {
    group: root,
    update(explode, time) {
      const e = smoothstep(0.02, 0.92, explode);
      const splashE = smoothstep(0.06, 0.84, explode);

      saucer.position.y = -e * 0.55;
      ibrikGroup.position.y = Math.sin(time * 1.25) * 0.04 - e * 0.14;
      ibrikGroup.rotation.z = e * 0.18;
      ibrikGroup.rotation.x = e * 0.12;

      steam.position.y = 0.62 + e * 0.4;

      splashCrown.visible = splashE > 0.01;
      const sc = 0.001 + splashE * 0.96;
      splashCrown.scale.set(sc, sc * 1.05, sc);
      splashCrown.position.set(-e * 0.12, 0.44 + splashE * 0.38, 0);
      splashCrown.rotation.y = time * 0.32;

      for (const b of botanicals) {
        b.mesh.visible = e > 0.02;
        if (!b.mesh.visible) continue;
        const a = b.angle + time * 0.24;
        b.mesh.position.set(
          Math.cos(a) * b.radius * e,
          0.45 + b.targetY * e + Math.sin(time * 1.8 + b.angle) * 0.08,
          Math.sin(a) * b.radius * e
        );
        b.mesh.scale.setScalar(b.scale * Math.min(1, e * 1.35));
        b.mesh.rotation.set(
          b.initRot.x + time * b.rotSpeed.x,
          b.initRot.y + time * b.rotSpeed.y,
          b.initRot.z + time * b.rotSpeed.z
        );
      }
    },
  };
}

/* =========================================================
   CREATION 05: CHEMEX RESERVE POUR-OVER
   Hourglass Borosilicate Carafe + Splitting Walnut Collar + Lifting Origami Filter + Amber Cascade
   ========================================================= */
export function createPourOverCreation(mats, sharedGeo, steamMat) {
  const root = new THREE.Group();
  const rand = seededRandom(505);

  // Hourglass Borosilicate Chemex Carafe
  const chemexPts = [
    new THREE.Vector2(0.0, -1.02),
    new THREE.Vector2(0.86, -1.02),
    new THREE.Vector2(0.96, -0.78),
    new THREE.Vector2(0.86, -0.40),
    new THREE.Vector2(0.46, 0.06),   // Narrow hourglass waist
    new THREE.Vector2(0.54, 0.26),
    new THREE.Vector2(0.98, 0.94),   // Upper funnel rim
    new THREE.Vector2(0.93, 0.96),
    new THREE.Vector2(0.49, 0.26),
    new THREE.Vector2(0.41, 0.06),
    new THREE.Vector2(0.80, -0.40),
    new THREE.Vector2(0.88, -0.78),
    new THREE.Vector2(0.78, -0.95),
    new THREE.Vector2(0.0, -0.96),
  ];
  const chemexGlass = new THREE.Mesh(new THREE.LatheGeometry(chemexPts, 64), mats.crystalGlassMat);
  root.add(chemexGlass);

  // Brewed translucent amber coffee inside lower bulb
  const lowerPts = [
    new THREE.Vector2(0.0, -0.94),
    new THREE.Vector2(0.76, -0.94),
    new THREE.Vector2(0.85, -0.76),
    new THREE.Vector2(0.76, -0.42),
    new THREE.Vector2(0.0, -0.42),
  ];
  const lowerCoffee = new THREE.Mesh(new THREE.LatheGeometry(lowerPts, 48), mats.amberSplashMat);
  root.add(lowerCoffee);

  // Two-Piece Splitting Dark Walnut Wood Collar (Left Half & Right Half!)
  const collarPts = [
    new THREE.Vector2(0.61, -0.22),
    new THREE.Vector2(0.51, 0.06),
    new THREE.Vector2(0.58, 0.30),
    new THREE.Vector2(0.65, 0.30),
    new THREE.Vector2(0.58, 0.06),
    new THREE.Vector2(0.69, -0.22),
  ];
  const collarLeft = new THREE.Mesh(new THREE.LatheGeometry(collarPts, 32, Math.PI * 0.5, Math.PI), mats.walnutMat);
  const collarRight = new THREE.Mesh(new THREE.LatheGeometry(collarPts, 32, -Math.PI * 0.5, Math.PI), mats.walnutMat);
  root.add(collarLeft, collarRight);

  // Braided Leather Cord + Gold/Wood Bead
  const cordGroup = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.022, 10, 48), mats.cinnamonMat);
  cord.rotation.x = Math.PI / 2;
  cord.position.y = 0.06;
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), mats.brassMat);
  bead.position.set(0, 0.06, 0.62);
  cordGroup.add(cord, bead);
  root.add(cordGroup);

  // Lifting Pleated Origami Paper Filter + Dark Coffee Bloom Bed
  const filterGroup = new THREE.Group();
  const filterGeo = new THREE.ConeGeometry(0.92, 0.96, 36, 1, true);
  // Flip cone upside down so point faces down into waist
  filterGeo.rotateX(Math.PI);
  // Add crisp origami pleats
  const fpos = filterGeo.attributes.position;
  for (let i = 0; i < fpos.count; i++) {
    const x = fpos.getX(i);
    const y = fpos.getY(i);
    const z = fpos.getZ(i);
    const a = Math.atan2(z, x);
    const pleat = 1 + Math.sin(a * 18) * 0.055;
    fpos.setXYZ(i, x * pleat, y, z * pleat);
  }
  filterGeo.computeVertexNormals();
  const filterMesh = new THREE.Mesh(filterGeo, mats.paperFilterMat);
  filterGroup.add(filterMesh);

  // Glowing coffee bloom dome inside filter
  const bloomDome = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.25, 0.22, 32), mats.cremaMat);
  bloomDome.position.y = 0.14;
  filterGroup.add(bloomDome);

  filterGroup.position.y = 0.62;
  root.add(filterGroup);

  const steam = createSteamPlume(steamMat, 0.45, 1.45);
  steam.position.y = 0.96;
  root.add(steam);

  // Cascading Frozen-Motion Liquid Amber Stream (appears between lifted filter & carafe!)
  const streamCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.25, 0),
    new THREE.Vector3(0.06, 0.68, 0.04),
    new THREE.Vector3(-0.05, 0.12, -0.04),
    new THREE.Vector3(0, -0.45, 0),
  ]);
  const amberStream = new THREE.Mesh(new THREE.TubeGeometry(streamCurve, 36, 0.065, 12, false), mats.amberSplashMat);
  amberStream.scale.setScalar(0.001);
  root.add(amberStream);

  // Orbiting Golden Extraction Pearls & Ethiopian Beans
  const pearls = [];
  const dropGeo = new THREE.SphereGeometry(0.05, 12, 10);
  for (let i = 0; i < 30; i++) {
    const isBean = i % 2 === 0;
    const mesh = new THREE.Mesh(isBean ? sharedGeo.bean : dropGeo, isBean ? mats.beanMat : mats.amberSplashMat);
    const angle = (i / 30) * Math.PI * 2 + rand() * 0.3;
    const radius = 0.95 + rand() * 1.15;
    const targetY = -0.35 + rand() * 2.2;
    const scale = isBean ? 0.68 + rand() * 0.45 : 0.6 + rand() * 1.1;
    mesh.scale.setScalar(0.001);
    root.add(mesh);
    pearls.push({ mesh, isBean, angle, radius, targetY, scale, rot: rand() * 6 });
  }

  return {
    group: root,
    update(explode, time) {
      const e = smoothstep(0.02, 0.92, explode);
      const breath = Math.sin(time * 1.2) * 0.035;

      chemexGlass.position.y = breath - e * 0.25;
      lowerCoffee.position.y = breath - e * 0.25;

      // Split walnut collar halves horizontally outward!
      collarLeft.position.set(-e * 0.68, breath - e * 0.25, 0);
      collarRight.position.set(e * 0.68, breath - e * 0.25, 0);
      collarLeft.rotation.y = -e * 0.25;
      collarRight.rotation.y = e * 0.25;

      // Leather cord expands outward as a glowing ring
      cordGroup.position.set(0, breath - e * 0.25, e * 0.38);
      cordGroup.scale.setScalar(1 + e * 0.45);
      cordGroup.rotation.y = time * 0.3 * e;

      // Origami filter + coffee bloom lifts gracefully above the Chemex
      filterGroup.position.y = 0.62 + breath + e * 0.92;
      filterGroup.rotation.y = time * 0.22;
      filterGroup.rotation.x = e * 0.14;

      steam.position.y = 0.98 + e * 0.9;

      // Liquid amber cascade bridges the gap
      const streamS = smoothstep(0.1, 0.72, explode);
      amberStream.visible = streamS > 0.01;
      amberStream.scale.set(streamS, streamS, streamS);
      amberStream.rotation.y = time * 0.6;

      for (const p of pearls) {
        p.mesh.visible = e > 0.03;
        if (!p.mesh.visible) continue;
        const a = p.angle + time * 0.24;
        p.mesh.position.set(
          Math.cos(a) * p.radius * e,
          p.targetY * e + Math.sin(time * 1.8 + p.angle) * 0.07,
          Math.sin(a) * p.radius * e
        );
        p.mesh.scale.setScalar(p.scale * Math.min(1, e * 1.4));
        p.mesh.rotation.set(p.rot + time * 0.7, p.rot + time * 0.5, 0);
      }
    },
  };
}
