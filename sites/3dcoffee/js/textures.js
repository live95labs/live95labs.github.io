import * as THREE from 'three';

/**
 * Generates a warm luxury tabletop studio HDRI environment map via PMREMGenerator.
 * Gives ceramic, copper, brass, borosilicate glass, ice, and coffee crema realistic
 * softbox reflections with zero external HDR files.
 */
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060504);

  // Overhead warm golden softbox
  const topLight = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe1b3).multiplyScalar(2.2), side: THREE.DoubleSide })
  );
  topLight.position.set(0, 8, 0);
  topLight.rotation.x = Math.PI / 2;
  envScene.add(topLight);

  // Left dramatic amber key softbox
  const keyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb86c).multiplyScalar(2.6), side: THREE.DoubleSide })
  );
  keyPanel.position.set(-9, 3, 4);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  // Right crisp warm-ivory rim strip
  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff1d6).multiplyScalar(3.0), side: THREE.DoubleSide })
  );
  rimPanel.position.set(8.5, 2.5, -3.5);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  // Subtle cool steel fill panel for depth contrast on glass & copper
  const fillPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6d84a8).multiplyScalar(1.0), side: THREE.DoubleSide })
  );
  fillPanel.position.set(6, -2, 8);
  fillPanel.lookAt(0, 0, 0);
  envScene.add(fillPanel);

  // Warm gold bounce ring under vessel
  const bounceRing = new THREE.Mesh(
    new THREE.RingGeometry(2.5, 5.5, 32),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd89344).multiplyScalar(0.9), side: THREE.DoubleSide })
  );
  bounceRing.position.set(0, -6, 0);
  bounceRing.rotation.x = -Math.PI / 2;
  envScene.add(bounceRing);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

/**
 * Procedural Tiger-Stripe Espresso Crema texture (color + micro-bubble bump).
 */
export function createCremaTextures() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Rich hazelnut radial base
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, 10, size * 0.5, size * 0.5, size * 0.5);
  grad.addColorStop(0, '#c67d36');
  grad.addColorStop(0.45, '#9d5921');
  grad.addColorStop(0.78, '#663110');
  grad.addColorStop(1, '#341506');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Swirling tiger stripes
  ctx.save();
  ctx.translate(size / 2, size / 2);
  for (let i = 0; i < 160; i++) {
    const angle = (i / 160) * Math.PI * 10;
    const radius = (i / 160) * (size * 0.45);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const r = 10 + (i % 7) * 4;
    const stripeGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
    if (i % 3 === 0) {
      stripeGrad.addColorStop(0, 'rgba(65, 26, 8, 0.45)');
      stripeGrad.addColorStop(1, 'rgba(65, 26, 8, 0)');
    } else {
      stripeGrad.addColorStop(0, 'rgba(232, 175, 98, 0.36)');
      stripeGrad.addColorStop(1, 'rgba(232, 175, 98, 0)');
    }
    ctx.fillStyle = stripeGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Micro-crema foam speckles
  for (let i = 0; i < 1400; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * size * 0.48;
    const x = size / 2 + Math.cos(a) * rad;
    const y = size / 2 + Math.sin(a) * rad;
    const rr = 0.6 + Math.random() * 1.8;
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(245, 206, 148, 0.25)' : 'rgba(38, 15, 5, 0.35)';
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  // Bump canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bctx = bumpCanvas.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 1 + Math.random() * 3.5;
    bctx.fillStyle = Math.random() > 0.5 ? 'rgba(220,220,220,0.35)' : 'rgba(50,50,50,0.35)';
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  return { map, bumpMap };
}

/**
 * Procedural Velvet Cortado Latte-Art Rosette texture.
 */
export function createLatteArtTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  bg.addColorStop(0, '#c2854b');
  bg.addColorStop(0.7, '#995b2a');
  bg.addColorStop(1, '#5d3113');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Silky ivory heart & rosette leaves
  ctx.save();
  ctx.translate(256, 256);
  for (let i = 0; i < 7; i++) {
    const y = 95 - i * 32;
    const span = 115 - i * 11;
    ctx.fillStyle = 'rgba(250, 241, 226, 0.92)';
    ctx.beginPath();
    ctx.ellipse(-span * 0.42, y, span * 0.46, 15 - i * 0.6, -0.35, 0, Math.PI * 2);
    ctx.ellipse(span * 0.42, y, span * 0.46, 15 - i * 0.6, 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  // Top heart crown
  ctx.fillStyle = '#fdf6ea';
  ctx.beginPath();
  ctx.arc(-22, -118, 28, 0, Math.PI * 2);
  ctx.arc(22, -118, 28, 0, Math.PI * 2);
  ctx.fill();
  // Pull-through stem
  ctx.strokeStyle = 'rgba(130, 72, 30, 0.72)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, -145);
  ctx.lineTo(0, 128);
  ctx.stroke();

  // Cinnamon dust speckles
  for (let i = 0; i < 450; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = Math.random() * 210;
    ctx.fillStyle = 'rgba(92, 42, 14, 0.32)';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * rad, Math.sin(a) * rad, 0.8 + Math.random() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Procedural Hammered Copper bump map for the Turkish Ibrik.
 */
export function createHammeredCopperBump() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 10 + Math.random() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(30, 30, 30, 0.55)');
    g.addColorStop(0.75, 'rgba(165, 165, 165, 0.45)');
    g.addColorStop(1, 'rgba(128, 128, 128, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Procedural Dark Walnut Wood texture for Chemex collar & coaster.
 */
export function createWalnutTexture() {
  const w = 512, h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3b2416';
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y += 2) {
    const wave = Math.sin(y * 0.08) * 14 + Math.cos(y * 0.03) * 8;
    const shade = Math.floor(35 + 22 * Math.sin(y * 0.14 + wave * 0.1));
    ctx.strokeStyle = `rgba(${shade + 32}, ${shade + 8}, ${Math.max(8, shade - 6)}, 0.45)`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.33, y + wave * 0.25, w * 0.66, y - wave * 0.25, w, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Volumetric animated GLSL Steam Material — soft curling warm vapor above hot coffee.
 */
export function createSteamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.36 },
      uColor: { value: new THREE.Color(0xf6dfc0) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(pos.y * 2.2 - uTime * 1.4) * 0.16 * uv.y;
        float swayZ = cos(pos.y * 1.7 - uTime * 1.1) * 0.12 * uv.y;
        pos.x += sway;
        pos.z += swayZ;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uColor;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p *= 2.05;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float n = fbm(vec2(uv.x * 3.0 + sin(uv.y * 3.0 - uTime * 0.5) * 0.35, uv.y * 2.6 - uTime * 0.55));
        float radial = smoothstep(0.0, 0.45, uv.x) * smoothstep(1.0, 0.55, uv.x);
        float vertical = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.25, uv.y);
        float alpha = pow(n, 1.4) * radial * vertical * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}
