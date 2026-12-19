import * as THREE from 'three';
import { createStudioEnvironment } from './textures.js';
import {
  createCoffeeBeanGeometry,
  createCardamomGeometry,
  createStarAniseMesh,
  createCinnamonQuillMesh,
  createOrangeTwistMesh,
} from './coffeeModels.js';

/**
 * Act IV — Dedicated Real-Time 3D Ingredient & Botanical Constellation.
 * Hovering any of the 7 origins/botanicals smoothly brings its 3D hero cluster
 * forward to center stage under warm golden rim lighting.
 */
export class IngredientsStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.environment = createStudioEnvironment(this.renderer);

    this.camera = new THREE.PerspectiveCamera(36, 4 / 3.4, 0.1, 30);
    this.camera.position.set(0, 0.25, 4.9);

    // Studio lighting
    this.scene.add(new THREE.AmbientLight(0x2d2219, 1.0));
    const key = new THREE.DirectionalLight(0xffcf94, 3.2);
    key.position.set(-3, 4, 4);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xffe6b8, 3.8);
    rim.position.set(3.5, 2.5, -3.5);
    this.scene.add(rim);

    this.focusLight = new THREE.PointLight(0xe5a852, 2.4, 7, 1.8);
    this.focusLight.position.set(0, 0.2, 2.4);
    this.scene.add(this.focusLight);

    this.cluster = new THREE.Group();
    this.scene.add(this.cluster);

    this.activeIdx = 0;
    this.items = [];
    this.isInView = false;
    this.clock = new THREE.Clock();

    this.buildIngredients();
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  buildIngredients() {
    const beanGeo = createCoffeeBeanGeometry();
    const cardamomGeo = createCardamomGeometry();

    const mats = {
      ethiopia: new THREE.MeshPhysicalMaterial({ color: 0x3b1f0d, roughness: 0.24, clearcoat: 0.72 }),
      colombia: new THREE.MeshPhysicalMaterial({ color: 0x241006, roughness: 0.28, clearcoat: 0.62 }),
      cardamom: new THREE.MeshStandardMaterial({ color: 0x769148, roughness: 0.6 }),
      cinnamon: new THREE.MeshStandardMaterial({ color: 0x8a4620, roughness: 0.68, side: THREE.DoubleSide }),
      cacao: new THREE.MeshStandardMaterial({ color: 0x2b1610, roughness: 0.55 }),
      anise: new THREE.MeshStandardMaterial({ color: 0x592b14, roughness: 0.58 }),
      orange: new THREE.MeshPhysicalMaterial({ color: 0xeb6a19, roughness: 0.3, clearcoat: 0.55 }),
    };

    // 7 distinct sculpted botanical/origin groups arranged in a floating 3D constellation
    const specs = [
      // 0: Ethiopian Yirgacheffe (trio of light-medium roasted heirloom beans)
      () => {
        const g = new THREE.Group();
        [[-0.22, 0.14, 0], [0.22, -0.06, 0.12], [0.02, -0.22, -0.14]].forEach(([x, y, z], i) => {
          const m = new THREE.Mesh(beanGeo, mats.ethiopia);
          m.position.set(x, y, z);
          m.scale.setScalar(1.35);
          m.rotation.set(0.4 + i, 0.8 * i, 0.3 * i);
          g.add(m);
        });
        return g;
      },
      // 1: Colombian Huila (cluster of glossy honey-process beans)
      () => {
        const g = new THREE.Group();
        [[0, 0.16, 0.1], [-0.24, -0.14, -0.05], [0.25, -0.1, -0.08]].forEach(([x, y, z], i) => {
          const m = new THREE.Mesh(beanGeo, mats.colombia);
          m.position.set(x, y, z);
          m.scale.setScalar(1.38);
          m.rotation.set(-0.3 + i, 1.1 * i, 0.5);
          g.add(m);
        });
        return g;
      },
      // 2: Green Cardamom Pods
      () => {
        const g = new THREE.Group();
        [[-0.18, 0.12, 0.08], [0.18, 0.02, -0.06], [0, -0.2, 0.04]].forEach(([x, y, z], i) => {
          const m = new THREE.Mesh(cardamomGeo, mats.cardamom);
          m.position.set(x, y, z);
          m.scale.setScalar(1.45);
          m.rotation.set(0.5 + i, 0.6 * i, 0.9 * i);
          g.add(m);
        });
        return g;
      },
      // 3: Ceylon Cinnamon Quills
      () => {
        const g = new THREE.Group();
        const q1 = createCinnamonQuillMesh(mats.cinnamon, 1.05);
        q1.rotation.set(0.25, 0.3, -0.45);
        const q2 = createCinnamonQuillMesh(mats.cinnamon, 0.86);
        q2.position.set(0.16, -0.1, -0.12);
        q2.rotation.set(-0.2, 0.6, 0.55);
        g.add(q1, q2);
        return g;
      },
      // 4: Single-Origin Cacao Nibs
      () => {
        const g = new THREE.Group();
        const nibGeo = new THREE.DodecahedronGeometry(0.18, 0);
        [[-0.2, 0.12, 0], [0.2, 0.04, 0.12], [-0.05, -0.2, -0.1], [0.18, -0.2, -0.15]].forEach(([x, y, z], i) => {
          const m = new THREE.Mesh(nibGeo, mats.cacao);
          m.position.set(x, y, z);
          m.scale.set(1.1, 0.72, 0.9);
          m.rotation.set(i, i * 0.7, i * 0.4);
          g.add(m);
        });
        return g;
      },
      // 5: Star Anise
      () => {
        const g = new THREE.Group();
        const s1 = createStarAniseMesh(mats.anise);
        s1.scale.setScalar(1.55);
        s1.rotation.set(0.75, 0.2, 0.25);
        const s2 = createStarAniseMesh(mats.anise);
        s2.scale.setScalar(1.05);
        s2.position.set(0.32, -0.24, -0.18);
        s2.rotation.set(-0.6, 0.9, -0.3);
        g.add(s1, s2);
        return g;
      },
      // 6: Blood Orange Zest Twist
      () => {
        const g = new THREE.Group();
        const t = createOrangeTwistMesh(mats.orange, 1.35);
        t.rotation.set(0.3, 0.4, -0.35);
        g.add(t);
        return g;
      },
    ];

    const orbitRadius = 1.55;
    specs.forEach((builder, idx) => {
      const group = builder();
      const angle = (idx / specs.length) * Math.PI * 2;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * orbitRadius,
        Math.sin(angle * 2) * 0.42,
        Math.sin(angle) * orbitRadius * 0.65 - 0.55
      );
      group.position.copy(basePos);
      this.cluster.add(group);
      this.items.push({
        group,
        angle,
        basePos,
        currentPos: basePos.clone(),
        currentScale: idx === 0 ? 1.38 : 0.72,
      });
    });
  }

  setActiveIngredient(idx) {
    this.activeIdx = Math.max(0, Math.min(this.items.length - 1, idx));
  }

  resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height, false);
  }

  render() {
    if (!this.isInView) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    const lerpSpeed = Math.min(1, dt * 6.5);

    this.items.forEach((item, idx) => {
      const isActive = idx === this.activeIdx;
      const orbitA = item.angle + t * 0.22;

      const targetPos = isActive
        ? new THREE.Vector3(0, Math.sin(t * 1.5) * 0.08, 1.15)
        : new THREE.Vector3(
            Math.cos(orbitA) * 1.65,
            Math.sin(orbitA * 1.5 + idx) * 0.65,
            Math.sin(orbitA) * 0.85 - 0.85
          );

      item.currentPos.lerp(targetPos, lerpSpeed);
      item.group.position.copy(item.currentPos);

      const targetScale = isActive ? 1.48 : 0.68;
      item.currentScale += (targetScale - item.currentScale) * lerpSpeed;
      item.group.scale.setScalar(item.currentScale);

      item.group.rotation.y = t * (isActive ? 0.55 : 0.3) + idx;
      item.group.rotation.x = Math.sin(t * 0.8 + idx) * 0.25;
    });

    this.renderer.render(this.scene, this.camera);
  }
}
