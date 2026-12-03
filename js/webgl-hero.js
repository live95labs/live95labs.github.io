// Real-time WebGL GLSL Topographic Shader — Classic Win9x Desktop Teal (#008080) × Vaporwave Fusion
export function initHeroCanvas(canvas) {
  if (!canvas) return { setAccent: () => {} };

  const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' });

  const state = {
    mx: 0.5,
    my: 0.5,
    tmx: 0.5,
    tmy: 0.5,
    visible: true,
    accent: [1.0, 0.235, 0.675], // Vaporwave Magenta #FF3CAC
    targetAccent: [1.0, 0.235, 0.675],
  };

  window.addEventListener('pointermove', (e) => {
    state.tmx = e.clientX / window.innerWidth;
    state.tmy = 1.0 - e.clientY / window.innerHeight;
  }, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      state.visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  observer.observe(canvas);

  const hexToRgb = (hex) => {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16) / 255,
      parseInt(clean.slice(2, 4), 16) / 255,
      parseInt(clean.slice(4, 6), 16) / 255,
    ];
  };

  if (gl) {
    const vsSource = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec3 u_accent;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
        vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));

        float dist = length(p - m);
        float ripple = exp(-dist * 3.1) * 0.42;

        float t = u_time * 0.2;
        vec2 q = vec2(fbm(p * 2.05 + vec2(t, -t * 0.55)), fbm(p * 2.05 + vec2(4.2 - t * 0.45, 1.8)));
        vec2 r = vec2(
          fbm(p * 2.55 + 2.35 * q + vec2(1.7, 9.2) + 0.30 * t + ripple),
          fbm(p * 2.55 + 2.35 * q + vec2(8.3, 2.8) - 0.22 * t - ripple)
        );
        float f = fbm(p * 2.35 + 2.5 * r);

        // Topographic contour bands
        float contour = abs(fract(f * 9.5 - u_time * 0.045) - 0.5);
        float line = smoothstep(0.048, 0.008, contour);

        // Classic Win9x Desktop Teal (#008080) fused with deep nocturnal teal & vaporwave dusk
        vec3 deepTeal   = vec3(0.012, 0.082, 0.092);  // #031517
        vec3 win95Teal  = vec3(0.0, 0.39, 0.40);      // Modernized #008080 Win9x Teal
        vec3 vaporViolet = vec3(0.24, 0.09, 0.34);    // Ultraviolet vapor shadow
        vec3 vaporCyan  = vec3(0.0, 0.96, 0.83);      // #00F5D4 Electric Cyan
        vec3 vaporPink  = u_accent;                   // #FF3CAC Vaporwave Magenta

        // Blend Win9x teal field with subtle vaporwave ultraviolet gradient toward top-right
        vec3 baseField = mix(deepTeal, win95Teal, smoothstep(0.18, 0.84, f));
        float vaporMix = smoothstep(0.25, 0.95, uv.x * 0.65 + (1.0 - uv.y) * 0.35 + r.x * 0.25);
        vec3 col = mix(baseField, mix(win95Teal * 0.85, vaporViolet, 0.65), vaporMix * 0.52);

        // Soft vaporwave ridge glow
        float ridge = smoothstep(0.54, 0.88, f);
        col += mix(vaporCyan, vaporPink, clamp(q.x * 1.15, 0.0, 1.0)) * ridge * 0.2;

        // Crisp luminous Win9x-Cyan & Vaporwave-Magenta contour hairlines
        vec3 lineCol = mix(vaporCyan, vaporPink, smoothstep(0.32, 0.72, r.y));
        col += lineCol * line * (0.24 + ripple * 1.1);

        // Interactive cursor aura
        col += mix(vaporCyan, vaporPink, 0.5) * exp(-dist * 3.8) * 0.16;

        // Clean vignette for high-contrast Swiss text legibility
        float vig = smoothstep(1.42, 0.22, length(p * vec2(0.84, 1.05)));
        col *= (0.48 + 0.52 * vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);

    if (vs && fs) {
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(prog, 'u_res');
      const uTime = gl.getUniformLocation(prog, 'u_time');
      const uMouse = gl.getUniformLocation(prog, 'u_mouse');
      const uAccent = gl.getUniformLocation(prog, 'u_accent');

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        canvas.width = Math.floor(canvas.clientWidth * dpr);
        canvas.height = Math.floor(canvas.clientHeight * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      resize();
      window.addEventListener('resize', resize);

      const start = performance.now();
      const render = (now) => {
        if (state.visible) {
          state.mx += (state.tmx - state.mx) * 0.06;
          state.my += (state.tmy - state.my) * 0.06;
          for (let i = 0; i < 3; i++) {
            state.accent[i] += (state.targetAccent[i] - state.accent[i]) * 0.04;
          }
          gl.uniform2f(uRes, canvas.width, canvas.height);
          gl.uniform1f(uTime, (now - start) * 0.001);
          gl.uniform2f(uMouse, state.mx, state.my);
          gl.uniform3fv(uAccent, state.accent);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        requestAnimationFrame(render);
      };
      requestAnimationFrame(render);

      return {
        setAccent(hex) {
          state.targetAccent = hexToRgb(hex);
        },
      };
    }
  }

  // Graceful Canvas 2D Win9x Teal × Vaporwave Topographic Fallback
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setAccent: () => {} };
  let accentHex = '#ff3cac';

  const resize2d = () => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  };
  resize2d();
  window.addEventListener('resize', resize2d);

  const render2d = (now) => {
    if (state.visible) {
      const t = now * 0.001;
      const w = canvas.width, h = canvas.height;
      state.mx += (state.tmx - state.mx) * 0.06;
      state.my += (state.tmy - state.my) * 0.06;

      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#042528');
      bgGrad.addColorStop(0.55, '#005659');
      bgGrad.addColorStop(1, '#260d34');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.lineWidth = 1;
      for (let row = 0; row < 18; row++) {
        ctx.beginPath();
        ctx.strokeStyle = row % 3 === 0 ? accentHex + '55' : 'rgba(0, 245, 212, 0.25)';
        const baseY = (row / 17) * h;
        for (let x = 0; x <= w; x += 24) {
          const wave = Math.sin(x * 0.008 + t + row * 0.4) * 22 + Math.cos(x * 0.004 - t * 0.7 + row) * 14;
          const dist = Math.hypot(x - state.mx * w, baseY - (1 - state.my) * h);
          const pull = Math.exp(-dist * 0.0045) * 34;
          const y = baseY + wave - pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    requestAnimationFrame(render2d);
  };
  requestAnimationFrame(render2d);

  return {
    setAccent(hex) {
      accentHex = hex;
    },
  };
}
