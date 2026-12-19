import * as THREE from 'three';
import {
  createStudioEnvironment,
  createCremaTextures,
  createLatteArtTexture,
  createHammeredCopperBump,
  createWalnutTexture,
  createSteamMaterial,
} from './textures.js';
import {
  createCoffeeBeanGeometry,
  createSharedMaterials,
  createEspressoCreation,
  createColdBrewCreation,
  createCortadoCreation,
  createIbrikCreation,
  createPourOverCreation,
} from './coffeeModels.js';

function createSoftGlowSprite() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 224, 165, 1)');
  g.addColorStop(0.35, 'rgba(220, 158, 72, 0.55)');
  g.addColorStop(1, 'rgba(220, 158, 72, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class HeroCoffeeStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.environment = createStudioEnvironment(this.renderer);

    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 40);
    this.baseCameraZ = window.innerWidth < 640 ? 8.2 : window.innerWidth < 1024 ? 7.3 : 6.7;
    this.camera.position.set(0, 0.72, this.baseCameraZ);
    this.camera.lookAt(0, 0.14, 0);

    // Dramatic 3-Point Tabletop Studio Lighting
    const ambient = new THREE.AmbientLight(0x2a1f18, 0.8);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffcb8c, 3.4);
    keyLight.position.set(-4.5, 5.5, 4.2);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe6bd, 4.2);
    rimLight.position.set(4.2, 3.8, -4.5);
    this.scene.add(rimLight);

    const coolFill = new THREE.DirectionalLight(0x6d87b0, 1.05);
    coolFill.position.set(4.5, -1.2, 4.0);
    this.scene.add(coolFill);

    this.underGlow = new THREE.PointLight(0xd98a3c, 2.6, 9, 1.8);
    this.underGlow.position.set(0, -1.8, 1.2);
    this.scene.add(this.underGlow);

    // Procedural PBR textures & shared materials
    const assets = {
      crema: createCremaTextures(),
      latteArt: createLatteArtTexture(),
      hammeredBump: createHammeredCopperBump(),
      walnut: createWalnutTexture(),
    };
    this.steamMat = createSteamMaterial();
    const sharedGeo = { bean: createCoffeeBeanGeometry() };
    const mats = createSharedMaterials(assets);

    // Master stage pivot for damped mouse orbit/parallax
    this.stagePivot = new THREE.Group();
    this.stagePivot.position.y = 0.05;
    this.scene.add(this.stagePivot);

    // Build all 5 coffee creations
    this.creations = [
      createEspressoCreation(mats, sharedGeo, this.steamMat),
      createColdBrewCreation(mats, sharedGeo),
      createCortadoCreation(mats, sharedGeo, this.steamMat),
      createIbrikCreation(mats, sharedGeo, this.steamMat),
      createPourOverCreation(mats, sharedGeo, this.steamMat),
    ];

    this.creations.forEach((c, idx) => {
      c.group.visible = idx === 0;
      this.stagePivot.add(c.group);
    });

    // Floating Golden Aroma Bokeh Dust Particles
    this.initAromaDust();

    // Runtime state
    this.activeIndex = 0;
    this.targetExplode = 0;
    this.currentExplode = 0;
    this.chapterProgress = 0;
    this.pointer = { x: 0, y: 0 };
    this.smoothPointer = { x: 0, y: 0 };
    this.isInView = true;

    this.clock = new THREE.Clock();
    this.bindEvents();
  }

  initAromaDust() {
    const count = 90;
    const positions = new Float32Array(count * 3);
    this.dustPhases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.0;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5 - 0.5;
      this.dustPhases[i] = Math.random() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.14,
      map: createSoftGlowSprite(),
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dustPoints = new THREE.Points(geo, mat);
    this.scene.add(this.dustPoints);
  }

  bindEvents() {
    window.addEventListener('pointermove', (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.baseCameraZ = w < 640 ? 8.2 : w < 1024 ? 7.3 : 6.7;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  setScrollState(activeIndex, chapterProgress, inspectOverride = false) {
    this.activeIndex = Math.max(0, Math.min(this.creations.length - 1, activeIndex));
    this.chapterProgress = chapterProgress;

    // Map chapter scroll progress [0..1] into dramatic explode curve:
    // 0.00 - 0.12: resting intact showcase
    // 0.12 - 0.65: smooth 3D explosion/deconstruction
    // 0.65 - 0.88: hold exploded state
    // 0.88 - 1.00: gently re-condense for seamless transition to next creation
    let explodeVal = 0;
    if (inspectOverride) {
      explodeVal = 1;
    } else if (chapterProgress < 0.10) {
      explodeVal = 0;
    } else if (chapterProgress < 0.65) {
      explodeVal = (chapterProgress - 0.10) / 0.55;
    } else if (chapterProgress < 0.88) {
      explodeVal = 1;
    } else {
      explodeVal = Math.max(0, 1 - (chapterProgress - 0.88) / 0.12);
    }
    this.targetExplode = explodeVal;
  }

  getCurrentExplode() {
    return this.currentExplode;
  }

  render() {
    if (!this.isInView) return;

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smoothly damp explode progress & cursor orbit
    this.currentExplode += (this.targetExplode - this.currentExplode) * Math.min(1, dt * 7.5);
    this.smoothPointer.x += (this.pointer.x - this.smoothPointer.x) * Math.min(1, dt * 4.5);
    this.smoothPointer.y += (this.pointer.y - this.smoothPointer.y) * Math.min(1, dt * 4.5);

    this.steamMat.uniforms.uTime.value = elapsed;

    // Subtle dramatic stage orbit + scroll-linked yaw rotation + dynamic zoom-out on explode
    const baseYaw = Math.sin(elapsed * 0.35) * 0.22 + this.chapterProgress * 1.15;
    this.stagePivot.rotation.y = baseYaw + this.smoothPointer.x * 0.45;
    this.stagePivot.rotation.x = 0.08 + this.smoothPointer.y * 0.22;
    this.stagePivot.position.y = 0.16 + this.currentExplode * 0.04;

    this.camera.position.z = this.baseCameraZ + this.currentExplode * 1.95;
    this.camera.position.y = 0.72 + this.currentExplode * 0.24;
    this.camera.lookAt(0, 0.2 + this.currentExplode * 0.12, 0);

    // Subtle under-glow color shift per creation
    const glowColors = [0xd98a3c, 0x8a5c32, 0xd4a46a, 0xd96b27, 0xc98a3a];
    this.underGlow.color.lerp(new THREE.Color(glowColors[this.activeIndex]), 0.06);

    // Show & smoothly scale active creation
    this.creations.forEach((creation, idx) => {
      const isCurrent = idx === this.activeIndex;
      creation.group.visible = isCurrent;
      if (isCurrent) {
        // Subtle entrance/exit scale envelope
        let scaleEnv = 1;
        if (this.chapterProgress < 0.08) {
          scaleEnv = 0.86 + (this.chapterProgress / 0.08) * 0.14;
        } else if (this.chapterProgress > 0.90 && idx < this.creations.length - 1) {
          scaleEnv = 1 - ((this.chapterProgress - 0.90) / 0.10) * 0.18;
        }
        const curScale = creation.group.scale.x + (scaleEnv - creation.group.scale.x) * 0.15;
        creation.group.scale.setScalar(curScale);
        creation.update(this.currentExplode, elapsed);
      }
    });

    // Drift golden aroma dust upward
    const posAttr = this.dustPoints.geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      let y = posAttr.getY(i) + dt * 0.16;
      if (y > 2.6) y = -2.4;
      const x = posAttr.getX(i) + Math.sin(elapsed * 0.6 + this.dustPhases[i]) * dt * 0.05;
      posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  }
}
