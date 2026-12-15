/**
 * Sum Spa — Upscale Noir Obsidian & Molten Gold 3D Sanctuary Scene
 * Pure vanilla WebGL1/WebGL2 raymarched SDF shader with zero external dependencies.
 *
 * Visual subject:
 * - Five smooth organic stacked wet obsidian, smoked basalt & bronze-veined slate stones
 * - Deep obsidian-jade mirror pool over dark volcanic river sand with golden underwater caustics
 * - Crisp concentric ambient ripples + up to 4 interactive tap ripples catching molten amber-gold glints
 * - Warm molten amber-gold key/rim light + cool coastal jade fill + subtle floating lantern/incense bokeh
 * - Hardware-graceful DPR/quality scaling, visibility/intersection pausing,
 *   and instant reduced-motion / WebGL fallback switching.
 */

const MODE_WEBGL = 'webgl';
const MODE_FALLBACK_REDUCED_MOTION = 'fallback-reduced-motion';
const MODE_FALLBACK_NO_WEBGL = 'fallback-no-webgl';
const MODE_FALLBACK_CONTEXT_LOST = 'fallback-context-lost';

const BADGE_LABELS = Object.freeze({
  [MODE_WEBGL]: 'Interactive 3D • Tap Obsidian Pool',
  [MODE_FALLBACK_REDUCED_MOTION]: 'Noir Sanctuary • Reduced Motion',
  [MODE_FALLBACK_NO_WEBGL]: 'Noir Coastal View',
  [MODE_FALLBACK_CONTEXT_LOST]: 'Noir Coastal View',
});

const MAX_RIPPLES = 4;
const RIPPLE_MAX_AGE = 6.5;

const VERTEX_SHADER_SOURCE = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uQuality;
uniform vec4 uRipples[4];

// ---------------------------------------------------------------------------
// Upscale Noir Palette Constants (Linear space for physically consistent lighting)
// ---------------------------------------------------------------------------
const vec3 COL_STONE_OBSIDIAN = vec3(0.014, 0.013, 0.011); // Deep volcanic obsidian (#11100E)
const vec3 COL_STONE_BASALT   = vec3(0.028, 0.024, 0.019); // Dark smoked basalt (#1D1A16)
const vec3 COL_STONE_CHARCOAL = vec3(0.044, 0.036, 0.028); // Satin charcoal river stone (#2A251F)
const vec3 COL_STONE_BRONZE   = vec3(0.068, 0.051, 0.034); // Warm bronze-veined slate (#3A3126)
const vec3 COL_VEIN_BRONZE    = vec3(0.56, 0.35, 0.13);    // Subtle mineral bronze veining

const vec3 COL_MOLTEN_GOLD    = vec3(1.00, 0.76, 0.38);    // Primary warm molten amber-gold key/rim light
const vec3 COL_AMBER_GLOW     = vec3(0.90, 0.52, 0.16);    // Warm lotus lantern amber core
const vec3 COL_LANTERN_HALO   = vec3(0.66, 0.36, 0.08);    // Linearized #D49A3A atmospheric sanctuary halo
const vec3 COL_JADE_FILL      = vec3(0.14, 0.42, 0.39);    // Cool deep coastal jade/teal fill light

const vec3 COL_SAND_VOLCANIC  = vec3(0.018, 0.014, 0.011); // Dark volcanic river sand (#14110E)
const vec3 COL_WATER_DEEP     = vec3(0.003, 0.006, 0.006); // Deep obsidian pool (#090B0B)
const vec3 COL_WATER_JADE     = vec3(0.009, 0.038, 0.035); // Coastal obsidian-jade pool (#0E2321)
const vec3 COL_OBSIDIAN_SRGB  = vec3(0.039, 0.035, 0.031); // Seamless deep obsidian mist (#0A0908)

const float WATER_LEVEL = 0.0;

// ---------------------------------------------------------------------------
// Math & Procedural Noise Utilities
// ---------------------------------------------------------------------------
mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise2(p);
    p = m * p * 2.04 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return v;
}

// Smooth organic ellipsoid SDF with gentle river-stone pillowing & displacement
float sdRiverStone(vec3 p, vec3 r, float seed) {
  // Subtle natural water-tumbled flattening at underside & asymmetric taper
  vec3 q = p;
  q.y += 0.032 * dot(q.xz, q.xz) / max(r.x * r.z, 0.02);
  q.x *= 1.0 + 0.06 * sin(q.z * 3.1 + seed);

  float k0 = length(q / r);
  float k1 = length(q / (r * r));
  float d = (k0 * (k0 - 1.0)) / max(k1, 0.0001);

  // Subtle multi-frequency organic stone surface contour
  float scale = min(r.x, min(r.y, r.z));
  float disp =
    0.048 * sin(p.x * 5.6 + seed * 1.7) * cos(p.z * 5.1 - seed * 0.9) +
    0.026 * sin(p.y * 8.4 + p.x * 3.7 + seed * 2.3) * cos(p.z * 6.2 + seed);

  return d - disp * scale;
}

// ---------------------------------------------------------------------------
// 5-Stone Wet Obsidian & Smoked Basalt Cairn SDF
// Material IDs: 1.0..5.0 = stacked stones (bottom to top)
// ---------------------------------------------------------------------------
vec2 mapCairn(vec3 p) {
  // Bounding sphere fast reject for distant rays
  vec3 bc = p - vec3(0.0, 0.60, 0.0);
  float bound = length(bc) - 1.12;
  if (bound > 0.25) {
    return vec2(bound, 0.0);
  }

  vec2 res = vec2(1e5, 0.0);

  // Stone 1: Broad volcanic obsidian base (partially submerged in mirror pool)
  {
    vec3 q = p - vec3(0.00, 0.10, 0.00);
    q.xy = rot2(0.035) * q.xy;
    q.yz = rot2(-0.025) * q.yz;
    float d = sdRiverStone(q, vec3(0.64, 0.245, 0.55), 1.15);
    if (d < res.x) res = vec2(d, 1.0);
  }

  // Stone 2: Wide dark smoked basalt stone
  {
    vec3 q = p - vec3(0.022, 0.465, -0.012);
    q.xy = rot2(-0.052) * q.xy;
    q.yz = rot2(0.038) * q.yz;
    float d = sdRiverStone(q, vec3(0.49, 0.168, 0.43), 2.74);
    if (d < res.x) res = vec2(d, 2.0);
  }

  // Stone 3: Warm bronze-veined slate center stone
  {
    vec3 q = p - vec3(-0.028, 0.742, 0.016);
    q.xy = rot2(0.048) * q.xy;
    q.yz = rot2(-0.022) * q.yz;
    float d = sdRiverStone(q, vec3(0.365, 0.142, 0.325), 4.31);
    if (d < res.x) res = vec2(d, 3.0);
  }

  // Stone 4: Satin charcoal river stone
  {
    vec3 q = p - vec3(0.020, 0.978, -0.010);
    q.xy = rot2(-0.044) * q.xy;
    q.yz = rot2(0.032) * q.yz;
    float d = sdRiverStone(q, vec3(0.258, 0.112, 0.232), 5.89);
    if (d < res.x) res = vec2(d, 4.0);
  }

  // Stone 5: Delicate crowning dark obsidian pebble
  {
    vec3 q = p - vec3(-0.012, 1.168, 0.008);
    q.xy = rot2(0.062) * q.xy;
    q.yz = rot2(-0.036) * q.yz;
    float d = sdRiverStone(q, vec3(0.172, 0.088, 0.154), 7.42);
    if (d < res.x) res = vec2(d, 5.0);
  }

  return res;
}

// ---------------------------------------------------------------------------
// Dark Volcanic River Sand Bed Height Field (Submerged Noir Mirror Basin)
// ---------------------------------------------------------------------------
float sandBedHeight(vec2 xz) {
  float r = length(xz);
  // Sculpted volcanic stone basin remaining gently submerged across the obsidian mirror pool
  float basin = mix(-0.22, -0.055, smoothstep(0.50, 2.85, r));
  float rippleDir = xz.x * 2.1 + xz.y * 3.4 + 0.75 * sin(xz.x * 1.1 - xz.y * 0.8);
  float sandWaves = 0.009 * sin(rippleDir * 2.4) + 0.004 * sin(rippleDir * 4.8 + 1.3);
  float softDune = 0.012 * (vnoise2(xz * 0.75 + vec2(2.1, 4.7)) - 0.5);
  return basin + sandWaves + softDune;
}

// ---------------------------------------------------------------------------
// Water Surface Ripple Field (Crisp Concentric Ambient + 4 Interactive Taps)
// ---------------------------------------------------------------------------
float waterRippleHeight(vec2 xz) {
  float r = length(xz);
  float t = uTime;

  // Delicate silky ambient ripples radiating serenely from the obsidian cairn base
  float baseMask = smoothstep(0.32, 0.62, r) * smoothstep(3.2, 1.35, r);
  float h = 0.0;
  h += 0.0046 * sin(r * 13.8 - t * 1.35) * exp(-r * 0.48) * baseMask;
  h += 0.0024 * sin(r * 8.4 - t * 0.88 + 1.4) * exp(-r * 0.34) * baseMask;

  // Subtle nocturnal mirror capillary breeze
  h += 0.0010 * sin(xz.x * 5.2 + xz.y * 3.6 - t * 0.72) * exp(-r * 0.18);

  // Interactive tap/click ripples (4-slot ring buffer)
  for (int i = 0; i < 4; i++) {
    vec4 rp = uRipples[i];
    float age = rp.z;
    float strength = rp.w;
    if (age > 0.0 && age < 6.5 && strength > 0.001) {
      float d = length(xz - rp.xy);
      float front = age * 1.32;
      float dr = d - front;
      // Expanding wave packet with crisp crest dispersion & calm decay
      float packet = exp(-dr * dr * 5.6) * exp(-age * 0.48) * exp(-d * 0.18);
      float trail = exp(-dr * dr * 1.25) * exp(-age * 0.65) * 0.42;
      float wave = sin(dr * 19.5 - age * 1.85) * packet + sin(dr * 11.4 - age * 1.25) * trail;
      h += 0.032 * strength * wave;
    }
  }

  return h;
}

vec3 calcWaterNormal(vec2 xz) {
  float e = 0.013;
  float hc = waterRippleHeight(xz);
  float hx = waterRippleHeight(xz + vec2(e, 0.0));
  float hz = waterRippleHeight(xz + vec2(0.0, e));
  return normalize(vec3(hc - hx, e, hc - hz));
}

// ---------------------------------------------------------------------------
// Underwater Golden Caustics (Shimmering Interference Lattice)
// ---------------------------------------------------------------------------
float waterCaustics(vec2 xz, float rippleH) {
  vec2 p = xz * 2.95 + vec2(uTime * 0.16, -uTime * 0.12);
  p += vec2(rippleH * 24.0, -rippleH * 20.0);

  float c1 = sin(p.x * 2.3 + sin(p.y * 2.1 + uTime * 0.52));
  float c2 = cos(p.y * 2.7 - cos(p.x * 1.9 - uTime * 0.46));
  float c3 = sin((p.x + p.y) * 1.85 + uTime * 0.34);

  float v = abs(c1 + c2 * 0.85 + c3 * 0.55);
  return pow(clamp(1.0 - v * 0.50, 0.0001, 1.0), 3.8);
}

// ---------------------------------------------------------------------------
// Raymarching, Normals, Soft Shadows & Ambient Occlusion for Cairn
// ---------------------------------------------------------------------------
vec2 raymarchCairn(vec3 ro, vec3 rd, float maxT) {
  float t = 0.0;
  float maxSteps = mix(42.0, 68.0, uQuality);
  for (int i = 0; i < 68; i++) {
    if (float(i) >= maxSteps) break;
    vec3 p = ro + rd * t;
    vec2 h = mapCairn(p);
    if (h.x < 0.0007) {
      return vec2(t, h.y);
    }
    t += h.x * 0.76;
    if (t > maxT) break;
  }
  return vec2(-1.0, 0.0);
}

vec3 calcCairnNormal(vec3 p) {
  float e = 0.0018;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * mapCairn(p + k.xyy * e).x +
    k.yyx * mapCairn(p + k.yyx * e).x +
    k.yxy * mapCairn(p + k.yxy * e).x +
    k.xxx * mapCairn(p + k.xxx * e).x
  );
}

float calcSoftShadow(vec3 ro, vec3 rd, float mint, float maxt, float k) {
  float res = 1.0;
  float t = mint;
  float maxSteps = mix(14.0, 24.0, uQuality);
  for (int i = 0; i < 24; i++) {
    if (float(i) >= maxSteps) break;
    float h = mapCairn(ro + rd * t).x;
    if (h < 0.001) return 0.0;
    res = min(res, k * h / t);
    t += clamp(h, 0.025, 0.18);
    if (t > maxt) break;
  }
  return clamp(res, 0.0, 1.0);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 4; i++) {
    float h = 0.02 + 0.055 * float(i);
    float d = mapCairn(p + n * h).x;
    occ += (h - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 2.35 * occ, 0.16, 1.0);
}

// ---------------------------------------------------------------------------
// Noir Sanctuary Atmosphere & Floating Incense/Lantern Bokeh Halo
// ---------------------------------------------------------------------------
vec3 noirAtmosphere(vec3 rd, vec3 keyDir, vec3 rimDir) {
  // Deep obsidian void (anchored to #0A0908 via linearized black floor at output)
  vec3 col = vec3(0.0);

  // Subtle nocturnal coastal-jade horizon mist on the cool left flank
  float horizBand = exp(-abs(rd.y - 0.04) * 5.8);
  float coolSide = smoothstep(0.35, -0.55, rd.x);
  col += COL_WATER_JADE * horizBand * (0.28 + 0.32 * coolSide);

  // Warm golden sanctuary lantern halo behind the cairn (#D49A3A fading into obsidian)
  float breath = 0.94 + 0.06 * sin(uTime * 0.52);
  vec3 haloCenter = normalize(vec3(0.06, 0.17, -0.98));
  float haloDot = max(dot(rd, haloCenter), 0.0001);
  float haloWide = pow(haloDot, 7.5);
  float haloCore = pow(haloDot, 28.0);
  col += COL_LANTERN_HALO * (0.26 * haloWide + 0.34 * haloCore) * breath;

  // Grazing warm amber rim glow from the right storefront lantern direction
  float rimGlow = pow(max(dot(rd, rimDir), 0.0001), 10.0);
  col += COL_AMBER_GLOW * 0.16 * rimGlow * horizBand;

  // Subtle floating warm golden incense / lantern ambient bokeh orbs behind the cairn
  float t = uTime;
  vec3 orb1Dir = normalize(vec3(
    0.26 + 0.045 * sin(t * 0.27),
    0.29 + 0.035 * cos(t * 0.33),
    -0.92
  ));
  vec3 orb2Dir = normalize(vec3(
    -0.24 + 0.04 * cos(t * 0.21 + 1.4),
    0.23 + 0.03 * sin(t * 0.29 + 0.8),
    -0.94
  ));
  vec3 orb3Dir = normalize(vec3(
    0.10 + 0.035 * sin(t * 0.19 + 2.6),
    0.42 + 0.025 * cos(t * 0.24 + 1.9),
    -0.90
  ));

  float d1 = length(rd - orb1Dir);
  float d2 = length(rd - orb2Dir);
  float d3 = length(rd - orb3Dir);

  float bokeh1 = exp(-d1 * d1 * 52.0) * (0.68 + 0.32 * sin(t * 0.65));
  float bokeh2 = exp(-d2 * d2 * 64.0) * (0.65 + 0.35 * cos(t * 0.54 + 1.2));
  float bokeh3 = exp(-d3 * d3 * 80.0) * (0.62 + 0.38 * sin(t * 0.48 + 2.4));

  col += COL_MOLTEN_GOLD * (bokeh1 * 0.17 + bokeh2 * 0.11 + bokeh3 * 0.13);

  // Soft overhead fade so upper zenith dissolves cleanly into pure deep obsidian
  float topFade = smoothstep(0.72, 0.08, rd.y);
  col *= 0.25 + 0.75 * topFade;

  return col;
}

// ---------------------------------------------------------------------------
// Wet Obsidian & Smoked Basalt Stone Shading
// ---------------------------------------------------------------------------
vec3 shadeStone(vec3 p, vec3 n, vec3 rd, float matId, vec3 keyDir, vec3 rimDir, vec3 fillDir) {
  // Base dark mineral albedo per stone (#11100E .. #3A3126 tactile progression)
  vec3 baseCol = COL_STONE_BASALT;
  float veinStrength = 0.22;
  float baseRoughness = 0.38;

  if (matId < 1.5) {
    // Stone 1: Deep volcanic obsidian base
    baseCol = COL_STONE_OBSIDIAN;
    veinStrength = 0.24;
    baseRoughness = 0.28;
  } else if (matId < 2.5) {
    // Stone 2: Dark smoked basalt
    baseCol = COL_STONE_BASALT;
    veinStrength = 0.32;
    baseRoughness = 0.34;
  } else if (matId < 3.5) {
    // Stone 3: Warm bronze-veined slate centerpiece
    baseCol = COL_STONE_BRONZE;
    veinStrength = 0.56;
    baseRoughness = 0.32;
  } else if (matId < 4.5) {
    // Stone 4: Satin charcoal river stone
    baseCol = COL_STONE_CHARCOAL;
    veinStrength = 0.28;
    baseRoughness = 0.30;
  } else {
    // Stone 5: Polished volcanic obsidian crown pebble
    baseCol = mix(COL_STONE_OBSIDIAN, COL_STONE_BASALT, 0.55);
    veinStrength = 0.35;
    baseRoughness = 0.24;
  }

  // Subtle mineral mottling + organic bronze micro-veining
  float grain1 = fbm2(p.xz * 7.2 + vec2(p.y * 5.8, matId * 3.7));
  float grain2 = vnoise2(p.xy * 28.0 + p.z * 21.0 + matId * 5.1);
  baseCol *= 0.84 + 0.32 * grain1;
  baseCol += (grain2 - 0.5) * 0.006;

  float veinField = fbm2(p.xz * 4.6 + vec2(p.y * 5.2, matId * 4.1));
  float veinWave = abs(sin(p.x * 8.8 + p.y * 12.5 + veinField * 5.2 + matId * 2.3));
  float veinMask = smoothstep(0.085, 0.0, veinWave) * smoothstep(0.30, 0.74, veinField);
  baseCol = mix(baseCol, baseCol + COL_VEIN_BRONZE * 0.14, veinMask * veinStrength);

  // Tactile mineral micro-grain normal perturbation
  vec3 microN = normalize(n + 0.036 * vec3(
    vnoise2(p.yz * 28.0) - 0.5,
    vnoise2(p.xz * 28.0 + 3.1) - 0.5,
    vnoise2(p.xy * 28.0 + 7.4) - 0.5
  ));

  // Glossy wet dark basalt band near & below waterline (y <= 0.12)
  float wetBand = 1.0 - smoothstep(-0.015, 0.12, p.y);
  baseCol = mix(baseCol, baseCol * vec3(0.52, 0.55, 0.56), wetBand * 0.76);

  // Occlusion & dramatic studio/sanctuary soft shadows
  float ao = calcAO(p, n);
  float keyShadow = calcSoftShadow(p + n * 0.008, keyDir, 0.02, 2.2, 7.5);
  float rimShadow = calcSoftShadow(p + n * 0.008, rimDir, 0.025, 1.9, 6.0);

  // 1) Primary warm molten amber-gold key light (right/upper faces)
  float ndotlKey = max(dot(microN, keyDir), 0.0);
  float wrapKey = clamp((dot(microN, keyDir) + 0.16) / 1.16, 0.0, 1.0);

  // 2) Dramatic warm molten-gold rim light grazing right/upper contours
  float ndotlRim = max(dot(microN, rimDir), 0.0);

  // 3) Subtle cool deep coastal jade/teal fill light from opposite left side
  float ndotlFill = max(dot(microN, fillDir), 0.0);
  float wrapFill = clamp((dot(microN, fillDir) + 0.30) / 1.30, 0.0, 1.0);

  // Soft upward sanctuary bounce & underside pool glow
  float skyFill = 0.5 + 0.5 * microN.y;
  float poolBounce = clamp(-microN.y * 0.75 + 0.25, 0.0, 1.0) * smoothstep(1.30, 0.0, p.y);

  vec3 lit = vec3(0.0);
  lit += baseCol * COL_MOLTEN_GOLD * (2.35 * ndotlKey + 0.24 * wrapKey) * keyShadow;
  lit += baseCol * COL_AMBER_GLOW * (1.25 * ndotlRim) * rimShadow;
  lit += baseCol * COL_JADE_FILL * (0.95 * ndotlFill + 0.34 * wrapFill) * ao;
  lit += baseCol * mix(COL_WATER_JADE, COL_LANTERN_HALO, 0.35) * (0.45 * skyFill) * ao;
  lit += baseCol * mix(COL_JADE_FILL, COL_MOLTEN_GOLD, 0.42) * (0.28 * poolBounce) * ao;

  // Satin-to-wet specular response (mineral veins catch subtle extra sheen)
  float smoothness = clamp(1.0 - baseRoughness + wetBand * 0.34 + veinMask * 0.08, 0.15, 0.96);
  float specPowKey = mix(24.0, 138.0, smoothness);
  float specIntKey = mix(0.24, 0.92, wetBand) + veinMask * veinStrength * 0.18;

  vec3 hKey = normalize(keyDir - rd);
  float specKey = pow(max(dot(microN, hKey), 0.0001), specPowKey) * specIntKey * keyShadow;
  lit += COL_MOLTEN_GOLD * specKey;

  // Crisp molten-gold rim specular tracing right & upper stone contours
  vec3 hRim = normalize(rimDir - rd);
  float specRim = pow(max(dot(microN, hRim), 0.0001), mix(20.0, 72.0, smoothness)) * mix(0.42, 0.85, wetBand) * rimShadow;
  lit += COL_MOLTEN_GOLD * specRim;

  // Subtle cool coastal-jade specular accent on the shadow flank
  vec3 hFill = normalize(fillDir - rd);
  float specFill = pow(max(dot(microN, hFill), 0.0001), mix(18.0, 56.0, smoothness)) * mix(0.14, 0.32, wetBand) * ao;
  lit += COL_JADE_FILL * specFill;

  // Guarded Fresnel rim & glossy wet reflection (strictly guarded on seams to prevent sparkle artifacts)
  float ndotvStone = max(dot(microN, -rd), 0.0);
  float fresnel = pow(clamp(1.0 - ndotvStone, 0.0001, 1.0), 3.8) * smoothstep(0.02, 0.28, ndotvStone);

  // Directional molten-gold grazing contour rim (right/upper silhouette)
  float rightUpperMask = smoothstep(-0.18, 0.68, microN.x * 0.78 + microN.y * 0.55);
  lit += COL_MOLTEN_GOLD * fresnel * rightUpperMask * mix(0.46, 0.82, wetBand) * (0.45 + 0.55 * rimShadow) * ao * ao;

  // Cool jade grazing rim on opposite left flank
  float leftMask = smoothstep(-0.08, 0.72, -microN.x * 0.85 + microN.y * 0.25);
  lit += COL_JADE_FILL * fresnel * leftMask * mix(0.24, 0.44, wetBand) * ao * ao;

  // Glossy sanctuary environment reflection on wet & satin obsidian
  vec3 envRefl = noirAtmosphere(reflect(rd, microN), keyDir, rimDir);
  lit += envRefl * fresnel * mix(0.18, 0.62, wetBand) * ao * ao;

  // Warm golden water caustics shimmering along the glossy wet waterline (y <= 0.12)
  if (p.y < 0.12) {
    float caust = waterCaustics(p.xz, 0.0) * smoothstep(0.12, -0.02, p.y);
    float sideLift = 0.55 + 0.45 * smoothstep(-0.4, 0.6, microN.x);
    lit += COL_MOLTEN_GOLD * caust * 0.34 * sideLift * ao;
  }

  return lit;
}

// ---------------------------------------------------------------------------
// Dark Volcanic River Sand Bed Shading (Beneath Obsidian-Jade Mirror Pool)
// ---------------------------------------------------------------------------
vec3 shadeVolcanicSand(vec3 p, vec3 keyDir, vec3 fillDir, float rippleH, float waterDepth) {
  float e = 0.03;
  float hc = sandBedHeight(p.xz);
  float hx = sandBedHeight(p.xz + vec2(e, 0.0));
  float hz = sandBedHeight(p.xz + vec2(0.0, e));
  vec3 n = normalize(vec3(hc - hx, e, hc - hz));

  float fineGrain = vnoise2(p.xz * 36.0);
  float macroVar = fbm2(p.xz * 1.5 + vec2(4.2, 1.9));
  vec3 sandCol = COL_SAND_VOLCANIC * (0.78 + 0.46 * macroVar);
  sandCol += (fineGrain - 0.5) * 0.005;

  float cairnShadow = calcSoftShadow(p + vec3(0.0, 0.02, 0.0), keyDir, 0.04, 2.8, 5.5);
  float baseDist = length(p.xz);
  float contactAO = smoothstep(0.42, 0.92, baseDist);

  float ndotlKey = max(dot(n, keyDir), 0.0);
  float ndotlFill = max(dot(n, fillDir), 0.0);

  vec3 col = sandCol * COL_MOLTEN_GOLD * (1.25 * ndotlKey) * cairnShadow;
  col += sandCol * COL_JADE_FILL * (0.75 * ndotlFill + 0.26) * (0.52 + 0.48 * contactAO);

  // Warm golden underwater caustics shimmering gently around the obsidian cairn base
  float caustics = waterCaustics(p.xz, rippleH);
  float caustMask = smoothstep(0.01, 0.07, waterDepth) * smoothstep(2.85, 0.52, baseDist);
  col += COL_MOLTEN_GOLD * caustics * 0.28 * caustMask * (0.35 + 0.65 * cairnShadow);

  return col;
}

// ---------------------------------------------------------------------------
// Main Scene Raymarch & Shading
// ---------------------------------------------------------------------------
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // Editorial framing: centered cleanly in hero scene stage (matches projectNormalizedToWater)
  float wideFactor = smoothstep(1.35, 2.0, aspect);
  float camOffsetX = -0.14 * wideFactor;

  // Heavily damped subtle pointer parallax — elevated angle showcases obsidian mirror pool & ripples
  vec2 ptr = uPointer;
  vec3 ta = vec3(camOffsetX, 0.44, 0.0);
  vec3 ro = vec3(
    camOffsetX + 0.16 + ptr.x * 0.28,
    1.88 - ptr.y * 0.14,
    3.42 + abs(ptr.x) * 0.06
  );

  // Camera orthonormal basis
  vec3 cw = normalize(ta - ro);
  vec3 cu = normalize(cross(cw, vec3(0.0, 1.0, 0.0)));
  vec3 cv = cross(cu, cw);
  float focal = 1.68;
  vec3 rd = normalize(uv.x * cu + uv.y * cv + focal * cw);

  // Upscale noir luxury sanctuary 3-point lighting rig
  vec3 keyDir  = normalize(vec3(0.74, 0.58, 0.34));  // Warm molten amber-gold key
  vec3 rimDir  = normalize(vec3(0.84, 0.36, -0.42)); // Glowing golden lotus storefront rim
  vec3 fillDir = normalize(vec3(-0.78, 0.44, 0.44)); // Cool deep coastal jade/teal fill

  vec3 skyCol = noirAtmosphere(rd, keyDir, rimDir);
  vec3 col = skyCol;

  // Intersect ray with obsidian mirror pool plane (y = WATER_LEVEL)
  float tWater = -1.0;
  if (rd.y < -0.001) {
    tWater = (WATER_LEVEL - ro.y) / rd.y;
  }

  // Raymarch the 5-stone wet obsidian cairn
  float maxMarch = (tWater > 0.0) ? min(tWater + 0.55, 8.5) : 7.5;
  vec2 cairnHit = raymarchCairn(ro, rd, maxMarch);

  bool hitStoneAboveWater = false;
  if (cairnHit.x > 0.0) {
    vec3 pStone = ro + rd * cairnHit.x;
    if (pStone.y >= WATER_LEVEL - 0.002) {
      hitStoneAboveWater = true;
      vec3 nStone = calcCairnNormal(pStone);
      col = shadeStone(pStone, nStone, rd, cairnHit.y, keyDir, rimDir, fillDir);
    }
  }

  // If ray hits the obsidian-jade mirror pool before any above-water stone
  if (!hitStoneAboveWater && tWater > 0.0 && tWater < 28.0) {
    vec3 pw = ro + rd * tWater;
    float rippleH = waterRippleHeight(pw.xz);
    vec3 nw = calcWaterNormal(pw.xz);

    // Refracted ray into dark volcanic river sand bed
    vec3 refrDir = refract(rd, nw, 1.0 / 1.333);
    float bedY = sandBedHeight(pw.xz);
    float approxDepth = max(WATER_LEVEL - bedY, 0.02);
    float tBed = approxDepth / max(-refrDir.y, 0.18);
    vec3 pBed = pw + refrDir * tBed;
    float refinedDepth = max(WATER_LEVEL - sandBedHeight(pBed.xz), 0.02);
    pBed = pw + refrDir * (refinedDepth / max(-refrDir.y, 0.18));

    vec3 underCol = shadeVolcanicSand(pBed, keyDir, fillDir, rippleH, refinedDepth);

    // Check if refracted ray meets submerged obsidian base of Stone 1
    if (cairnHit.x > 0.0 && cairnHit.x > tWater) {
      vec3 pSub = ro + rd * cairnHit.x;
      if (pSub.y < WATER_LEVEL) {
        vec3 nSub = calcCairnNormal(pSub);
        float subDepth = max(WATER_LEVEL - pSub.y, 0.01);
        underCol = shadeStone(pSub, nSub, rd, cairnHit.y, keyDir, rimDir, fillDir);
        refinedDepth = subDepth;
      }
    }

    // Deep obsidian-jade mirror absorption (#090B0B to #0E2321)
    float radialFade = smoothstep(3.2, 0.55, length(pw.xz));
    vec3 absorb = exp(-max(refinedDepth, 0.0) * vec3(4.2, 2.2, 2.35) * 1.9);
    vec3 poolTint = mix(COL_WATER_DEEP, COL_WATER_JADE, 0.58 * radialFade);
    vec3 poolUnder = underCol * absorb + poolTint * (1.0 - absorb) * 0.72;

    // Mirror reflection: noir golden atmosphere + reflected 5-stone obsidian cairn
    vec3 reflDir = reflect(rd, nw);
    vec3 reflCol = noirAtmosphere(reflDir, keyDir, rimDir);
    reflCol = mix(reflCol, COL_WATER_JADE * 0.45, 0.18 * radialFade);

    // Lightweight reflected cairn march for luxury obsidian-mirror realism
    if (length(pw.xz) < 2.5 && reflDir.y > 0.0) {
      float rt = 0.04;
      float rSteps = mix(10.0, 18.0, uQuality);
      for (int i = 0; i < 18; i++) {
        if (float(i) >= rSteps) break;
        vec3 rp = pw + reflDir * rt;
        vec2 rh = mapCairn(rp);
        if (rh.x < 0.006) {
          vec3 rn = calcCairnNormal(rp);
          vec3 stoneRefl = shadeStone(rp, rn, reflDir, rh.y, keyDir, rimDir, fillDir);
          reflCol = mix(reflCol, stoneRefl * 0.86, 0.80);
          break;
        }
        rt += rh.x * 0.95;
        if (rt > 2.4) break;
      }
    }

    // Physical Schlick Fresnel tuned for a dark obsidian mirror pool
    float ndotv = max(dot(nw, -rd), 0.0);
    float fresnel = 0.06 + 0.94 * pow(clamp(1.0 - ndotv, 0.0001, 1.0), 3.8);
    fresnel = clamp(fresnel * 0.92, 0.06, 0.88);

    vec3 waterCol = mix(poolUnder, reflCol, fresnel);

    // Luminous molten amber-gold specular glints across expanding wave crests
    vec3 halfKey = normalize(keyDir - rd);
    float ndothKey = max(dot(nw, halfKey), 0.0001);
    float specWide = pow(ndothKey, 36.0) * 0.34;
    float specTight = pow(ndothKey, 165.0) * 1.45;

    vec3 halfRim = normalize(rimDir - rd);
    float ndothRim = max(dot(nw, halfRim), 0.0001);
    float specRimWater = pow(ndothRim, 52.0) * 0.42 + pow(ndothRim, 180.0) * 0.95;

    // Directional wave-crest liquid-gold shimmer: delicate on ambient rings, brilliant on tap ripples
    float slopeMag = length(nw.xz);
    vec2 slopeDir = nw.xz / max(slopeMag, 0.0001);
    float goldAlign = smoothstep(-0.35, 0.85, dot(slopeDir, normalize(keyDir.xz)));
    float jadeAlign = smoothstep(-0.25, 0.85, dot(slopeDir, normalize(fillDir.xz)));
    float crestGold = smoothstep(0.032, 0.22, slopeMag) * (0.25 + 0.75 * goldAlign);
    float crestJade = smoothstep(0.036, 0.22, slopeMag) * jadeAlign;

    float waterCairnShadow = calcSoftShadow(pw + vec3(0.0, 0.015, 0.0), keyDir, 0.05, 2.5, 5.2);
    float poolGoldMask = smoothstep(4.0, 0.85, length(pw.xz));

    waterCol += COL_MOLTEN_GOLD * (specWide * 0.55 + specTight * 0.85) * (0.35 + 0.65 * waterCairnShadow);
    waterCol += COL_AMBER_GLOW * specRimWater * 0.42;
    waterCol += COL_MOLTEN_GOLD * crestGold * 0.28 * poolGoldMask;
    waterCol += COL_JADE_FILL * crestJade * 0.12 * poolGoldMask;

    // Delicate golden meniscus reflection ring where the mirror pool kisses Stone 1
    float dStoneBase = mapCairn(vec3(pw.x, 0.01, pw.z)).x;
    float meniscus = exp(-max(dStoneBase, 0.0) * 26.0);
    float meniscusSide = 0.42 + 0.58 * smoothstep(-0.45, 0.65, pw.x);
    waterCol += COL_MOLTEN_GOLD * meniscus * 0.34 * meniscusSide;

    // Seamless noir atmospheric mist melting far edges cleanly into deep obsidian #0A0908
    float fogDist = max(tWater - 3.3, 0.0001) * 0.19;
    float fog = 1.0 - exp(-pow(fogDist, 1.50));
    col = mix(waterCol, skyCol * 0.45, clamp(fog, 0.0, 1.0));
  }

  // Balanced ACES filmic tone mapping preserving deep volcanic contrast & molten gold brilliance
  col *= 1.04;
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = clamp(col, 0.0, 1.0);

  // Anchor deep obsidian black floor cleanly to linearized #0A0908 before sRGB gamma
  vec3 obsidianLin = pow(COL_OBSIDIAN_SRGB, vec3(2.2));
  col = obsidianLin + col * (1.0 - obsidianLin);

  // sRGB gamma encode
  col = pow(max(col, vec3(0.0001)), vec3(1.0 / 2.2));
  // Subtle micro-dither to prevent 8-bit gradient banding across deep obsidian tones
  float dither = (hash21(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Clamp helper
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Smoothstep helper matching GLSL smoothstep(edge0, edge1, x)
 */
function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

/**
 * Project normalized viewport coordinates [0..1, 0..1] (top-left origin)
 * onto the world water plane (y = 0) using the exact same camera math as the shader.
 */
function projectNormalizedToWater(nx, ny, width, height, pointerX, pointerY) {
  const safeW = Math.max(width, 1);
  const safeH = Math.max(height, 1);
  const aspect = safeW / safeH;

  // Match GLSL: gl_FragCoord.y is bottom-up, whereas DOM ny is top-down
  const uvX = (nx - 0.5) * aspect;
  const uvY = 0.5 - ny;

  const wideFactor = smoothstep(1.35, 2.0, aspect);
  const camOffsetX = -0.14 * wideFactor;

  const taX = camOffsetX;
  const taY = 0.44;
  const taZ = 0.0;

  const roX = camOffsetX + 0.16 + pointerX * 0.28;
  const roY = 1.88 - pointerY * 0.14;
  const roZ = 3.42 + Math.abs(pointerX) * 0.06;

  // Forward cw = normalize(ta - ro)
  let cwX = taX - roX;
  let cwY = taY - roY;
  let cwZ = taZ - roZ;
  const cwLen = Math.hypot(cwX, cwY, cwZ) || 1;
  cwX /= cwLen;
  cwY /= cwLen;
  cwZ /= cwLen;

  // Right cu = normalize(cross(cw, up(0,1,0))) = normalize(-cwZ, 0, cwX)
  let cuX = -cwZ;
  let cuY = 0;
  let cuZ = cwX;
  const cuLen = Math.hypot(cuX, cuY, cuZ) || 1;
  cuX /= cuLen;
  cuZ /= cuLen;

  // Up cv = cross(cu, cw)
  const cvX = cuY * cwZ - cuZ * cwY;
  const cvY = cuZ * cwX - cuX * cwZ;
  const cvZ = cuX * cwY - cuY * cwX;

  const focal = 1.68;
  let rdX = uvX * cuX + uvY * cvX + focal * cwX;
  let rdY = uvX * cuY + uvY * cvY + focal * cwY;
  let rdZ = uvX * cuZ + uvY * cvZ + focal * cwZ;
  const rdLen = Math.hypot(rdX, rdY, rdZ) || 1;
  rdX /= rdLen;
  rdY /= rdLen;
  rdZ /= rdLen;

  // Intersect with y = 0 water plane; if user clicks high sky, place a calm ripple near cairn pool
  if (rdY < -0.025) {
    const t = -roY / rdY;
    if (t > 0 && t < 12.0) {
      return {
        x: clamp(roX + rdX * t, -3.2, 3.2),
        z: clamp(roZ + rdZ * t, -3.2, 3.2),
      };
    }
  }

  return {
    x: clamp((nx - 0.5) * 2.4, -2.0, 2.0),
    z: clamp((ny - 0.55) * 2.0, -1.6, 1.8),
  };
}

/**
 * Compile a WebGL shader safely. Returns null on compilation failure.
 */
function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Link vertex & fragment shaders into a WebGL program. Returns null on failure.
 */
function createProgram(gl, vsSource, fsSource) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  if (!vs) return null;
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!fs) {
    gl.deleteShader(vs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * Initialize the serene coastal 3D cairn & water ripple scene.
 *
 * @param {Object} [options]
 * @param {HTMLElement} [options.container]
 * @param {HTMLCanvasElement} [options.canvas]
 * @param {HTMLElement} [options.fallback]
 * @param {HTMLElement} [options.statusBadge]
 * @param {(mode: string) => void} [options.onModeChange]
 * @returns {{ destroy: () => void, triggerRipple: (nx?: number, ny?: number) => void, getMode: () => string, setReducedMotion: (enabled: boolean) => void }}
 */
export function initCoastalScene({
  container,
  canvas,
  fallback,
  statusBadge,
  onModeChange,
} = {}) {
  let destroyed = false;
  let currentMode = null;
  let hasNotifiedInitialMode = false;

  // Reduced motion media query state
  const reducedMotionMql =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  let manualReducedMotion = null;

  const isReducedMotionActive = () => {
    if (manualReducedMotion !== null) return manualReducedMotion;
    return Boolean(reducedMotionMql && reducedMotionMql.matches);
  };

  // Visibility & intersection pause controls
  let isIntersecting = true;
  let isDocumentVisible =
    typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true;

  // WebGL resources
  let gl = null;
  let program = null;
  let quadBuffer = null;
  let uniforms = null;
  let rafId = 0;

  // Simulation timing & interaction state
  let elapsedTime = 0;
  let lastFrameTs = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let canvasWidth = 1;
  let canvasHeight = 1;
  let adaptiveQualityScale = 1.0;
  let slowFrameCount = 0;

  // 4-slot interactive ripple ring buffer: [x, z, age, strength]
  const ripples = [
    { x: 0, z: 0, age: 99, strength: 0 },
    { x: 0, z: 0, age: 99, strength: 0 },
    { x: 0, z: 0, age: 99, strength: 0 },
    { x: 0, z: 0, age: 99, strength: 0 },
  ];
  const rippleUniformArray = new Float32Array(MAX_RIPPLES * 4);
  let nextRippleSlot = 0;

  // Observers
  let intersectionObserver = null;
  let resizeObserver = null;

  function detectLowPowerDevice() {
    if (typeof window === 'undefined') return false;
    const narrowViewport = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    const lowMemory =
      typeof navigator !== 'undefined' &&
      typeof navigator.deviceMemory === 'number' &&
      navigator.deviceMemory <= 4;
    return narrowViewport || lowCores || lowMemory;
  }

  function computeQuality() {
    const isLowPower = detectLowPowerDevice();
    const base = isLowPower ? 0.56 : 1.0;
    return clamp(base * adaptiveQualityScale, 0.35, 1.0);
  }

  function updateDomForMode(mode) {
    const isWebgl = mode === MODE_WEBGL;

    if (container && container.classList) {
      container.classList.toggle('scene-mode-webgl', isWebgl);
      container.classList.toggle('scene-mode-fallback', !isWebgl);
      container.classList.toggle('is-fallback', !isWebgl);
      container.setAttribute('data-scene-mode', mode);
    }

    if (canvas) {
      canvas.hidden = !isWebgl;
      canvas.style.display = isWebgl ? '' : 'none';
      if (isWebgl) {
        canvas.removeAttribute('aria-hidden');
      } else {
        canvas.setAttribute('aria-hidden', 'true');
      }
    }

    if (fallback) {
      fallback.hidden = isWebgl;
      fallback.style.display = isWebgl ? 'none' : '';
      if (isWebgl) {
        fallback.setAttribute('aria-hidden', 'true');
      } else {
        fallback.removeAttribute('aria-hidden');
      }
    }

    if (statusBadge) {
      statusBadge.textContent = BADGE_LABELS[mode] || BADGE_LABELS[MODE_FALLBACK_NO_WEBGL];
    }
  }

  function setMode(nextMode) {
    if (destroyed) return;
    const changed = currentMode !== nextMode;
    currentMode = nextMode;
    updateDomForMode(nextMode);

    if (changed || !hasNotifiedInitialMode) {
      hasNotifiedInitialMode = true;
      if (typeof onModeChange === 'function') {
        try {
          onModeChange(nextMode);
        } catch {
          // Isolate callback errors so scene lifecycle stays resilient
        }
      }
    }
  }

  function stopRenderLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTs = 0;
  }

  function shouldAnimate() {
    return (
      !destroyed &&
      currentMode === MODE_WEBGL &&
      Boolean(gl) &&
      Boolean(program) &&
      !isReducedMotionActive() &&
      isIntersecting &&
      isDocumentVisible
    );
  }

  function startRenderLoop() {
    if (rafId || !shouldAnimate()) return;
    lastFrameTs = 0;
    rafId = requestAnimationFrame(renderFrame);
  }

  function resizeCanvas() {
    if (!canvas || !gl) return;

    const host = container || canvas;
    const rect = host.getBoundingClientRect
      ? host.getBoundingClientRect()
      : { width: canvas.clientWidth || 640, height: canvas.clientHeight || 480 };

    const cssWidth = Math.max(Math.round(rect.width), 1);
    const cssHeight = Math.max(Math.round(rect.height), 1);
    const isLowPower = detectLowPowerDevice();
    const dprCap = isLowPower ? 1.0 : 1.5;
    const dpr = Math.min(
      typeof window !== 'undefined' && window.devicePixelRatio ? window.devicePixelRatio : 1,
      dprCap
    );

    const targetW = Math.max(Math.round(cssWidth * dpr), 1);
    const targetH = Math.max(Math.round(cssHeight * dpr), 1);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    canvasWidth = targetW;
    canvasHeight = targetH;
    gl.viewport(0, 0, canvasWidth, canvasHeight);
  }

  function teardownWebGL(loseContext = false) {
    stopRenderLoop();
    if (gl) {
      try {
        if (quadBuffer) {
          gl.deleteBuffer(quadBuffer);
        }
        if (program) {
          gl.deleteProgram(program);
        }
        if (loseContext) {
          const loseExt = gl.getExtension('WEBGL_lose_context');
          if (loseExt && typeof loseExt.loseContext === 'function') {
            loseExt.loseContext();
          }
        }
      } catch {
        // Ignore cleanup errors on already-lost contexts
      }
    }
    quadBuffer = null;
    program = null;
    uniforms = null;
    gl = null;
  }

  function initWebGLResources() {
    if (!canvas || typeof canvas.getContext !== 'function') {
      return false;
    }

    try {
      const attrs = {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'default',
        preserveDrawingBuffer: true,
      };

      const ctx =
        canvas.getContext('webgl2', attrs) ||
        canvas.getContext('webgl', attrs) ||
        canvas.getContext('experimental-webgl', attrs);

      if (!ctx || (typeof ctx.isContextLost === 'function' && ctx.isContextLost())) {
        return false;
      }

      const prog = createProgram(ctx, VERTEX_SHADER_SOURCE, FRAGMENT_SHADER_SOURCE);
      if (!prog) {
        return false;
      }

      // Full-screen oversized triangle for zero-seam rendering
      const buffer = ctx.createBuffer();
      if (!buffer) {
        ctx.deleteProgram(prog);
        return false;
      }

      ctx.bindBuffer(ctx.ARRAY_BUFFER, buffer);
      ctx.bufferData(
        ctx.ARRAY_BUFFER,
        new Float32Array([-1.0, -1.0, 3.0, -1.0, -1.0, 3.0]),
        ctx.STATIC_DRAW
      );

      const posLoc = ctx.getAttribLocation(prog, 'aPosition');
      if (posLoc < 0) {
        ctx.deleteBuffer(buffer);
        ctx.deleteProgram(prog);
        return false;
      }

      ctx.useProgram(prog);
      ctx.enableVertexAttribArray(posLoc);
      ctx.vertexAttribPointer(posLoc, 2, ctx.FLOAT, false, 0, 0);

      gl = ctx;
      program = prog;
      quadBuffer = buffer;
      uniforms = {
        uResolution: ctx.getUniformLocation(prog, 'uResolution'),
        uTime: ctx.getUniformLocation(prog, 'uTime'),
        uPointer: ctx.getUniformLocation(prog, 'uPointer'),
        uQuality: ctx.getUniformLocation(prog, 'uQuality'),
        uRipples:
          ctx.getUniformLocation(prog, 'uRipples[0]') ||
          ctx.getUniformLocation(prog, 'uRipples'),
      };

      resizeCanvas();
      return true;
    } catch {
      teardownWebGL(false);
      return false;
    }
  }

  function renderFrame(ts) {
    rafId = 0;
    if (!shouldAnimate()) return;

    const dtRaw = lastFrameTs ? (ts - lastFrameTs) / 1000 : 1 / 60;
    lastFrameTs = ts;
    const dt = clamp(dtRaw, 0.001, 0.05);

    // Lightweight adaptive quality guard for sustained slow frames (> 30ms)
    if (dtRaw > 0.032) {
      slowFrameCount += 1;
      if (slowFrameCount > 18 && adaptiveQualityScale > 0.55) {
        adaptiveQualityScale = Math.max(0.55, adaptiveQualityScale - 0.15);
        slowFrameCount = 0;
      }
    } else if (slowFrameCount > 0) {
      slowFrameCount -= 1;
    }

    elapsedTime += dt;

    // Calm, heavily damped pointer parallax interpolation
    const damp = 1.0 - Math.exp(-dt * 3.2);
    smoothPointerX += (targetPointerX - smoothPointerX) * damp;
    smoothPointerY += (targetPointerY - smoothPointerY) * damp;

    // Advance active interactive ripples
    for (let i = 0; i < MAX_RIPPLES; i += 1) {
      const rp = ripples[i];
      if (rp.age < RIPPLE_MAX_AGE) {
        rp.age += dt;
      }
      const offset = i * 4;
      rippleUniformArray[offset] = rp.x;
      rippleUniformArray[offset + 1] = rp.z;
      rippleUniformArray[offset + 2] = rp.age;
      rippleUniformArray[offset + 3] = rp.strength;
    }

    try {
      gl.useProgram(program);
      gl.uniform2f(uniforms.uResolution, canvasWidth, canvasHeight);
      gl.uniform1f(uniforms.uTime, elapsedTime);
      gl.uniform2f(uniforms.uPointer, smoothPointerX, smoothPointerY);
      gl.uniform1f(uniforms.uQuality, computeQuality());
      gl.uniform4fv(uniforms.uRipples, rippleUniformArray);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } catch {
      teardownWebGL(false);
      setMode(MODE_FALLBACK_CONTEXT_LOST);
      return;
    }

    if (shouldAnimate()) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function triggerRipple(nx = 0.5, ny = 0.58) {
    if (destroyed) return;
    const safeNx = Number.isFinite(nx) ? clamp(nx, 0.0, 1.0) : 0.5;
    const safeNy = Number.isFinite(ny) ? clamp(ny, 0.0, 1.0) : 0.58;

    const worldPt = projectNormalizedToWater(
      safeNx,
      safeNy,
      canvasWidth,
      canvasHeight,
      smoothPointerX,
      smoothPointerY
    );

    const slot = ripples[nextRippleSlot];
    slot.x = worldPt.x;
    slot.z = worldPt.z;
    slot.age = 0.001;
    slot.strength = 1.0;
    nextRippleSlot = (nextRippleSlot + 1) % MAX_RIPPLES;

    // Ensure animation is awake if visible
    if (shouldAnimate()) {
      startRenderLoop();
    }
  }

  function activateBestMode() {
    if (destroyed) return;

    if (isReducedMotionActive()) {
      stopRenderLoop();
      setMode(MODE_FALLBACK_REDUCED_MOTION);
      return;
    }

    if (!gl || !program) {
      const ok = initWebGLResources();
      if (!ok) {
        setMode(MODE_FALLBACK_NO_WEBGL);
        return;
      }
    } else {
      resizeCanvas();
    }

    setMode(MODE_WEBGL);
    startRenderLoop();
  }

  function setReducedMotion(enabled) {
    if (destroyed) return;
    manualReducedMotion = Boolean(enabled);
    if (manualReducedMotion) {
      stopRenderLoop();
      setMode(MODE_FALLBACK_REDUCED_MOTION);
    } else {
      activateBestMode();
    }
  }

  // -------------------------------------------------------------------------
  // Event Listeners
  // -------------------------------------------------------------------------
  function handleReducedMotionChange() {
    if (manualReducedMotion !== null) return;
    activateBestMode();
  }

  function handleVisibilityChange() {
    isDocumentVisible = document.visibilityState !== 'hidden';
    if (isDocumentVisible) {
      startRenderLoop();
    } else {
      stopRenderLoop();
    }
  }

  function handleWindowResize() {
    if (currentMode === MODE_WEBGL) {
      resizeCanvas();
    }
  }

  function handlePointerMove(event) {
    if (currentMode !== MODE_WEBGL || event.pointerType === 'touch') return;
    const host = container || canvas;
    if (!host || !host.getBoundingClientRect) return;
    const rect = host.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    targetPointerX = (nx - 0.5) * 2.0;
    targetPointerY = (ny - 0.5) * 2.0;
  }

  function handlePointerLeave() {
    targetPointerX = 0;
    targetPointerY = 0;
  }

  function handleCanvasPointerDown(event) {
    if (currentMode !== MODE_WEBGL || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    triggerRipple(nx, ny);
  }

  function handleContextLost(event) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    stopRenderLoop();
    program = null;
    quadBuffer = null;
    uniforms = null;
    setMode(MODE_FALLBACK_CONTEXT_LOST);
  }

  function handleContextRestored() {
    if (destroyed) return;
    gl = null;
    activateBestMode();
  }

  // Subscribe to live reduced-motion changes
  if (reducedMotionMql) {
    if (typeof reducedMotionMql.addEventListener === 'function') {
      reducedMotionMql.addEventListener('change', handleReducedMotionChange);
    } else if (typeof reducedMotionMql.addListener === 'function') {
      reducedMotionMql.addListener(handleReducedMotionChange);
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', handleWindowResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  }

  if (canvas) {
    canvas.addEventListener('pointerdown', handleCanvasPointerDown, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);
  }

  // Pause rendering automatically when scene container scrolls offscreen
  const observeTarget = container || canvas;
  if (observeTarget && typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          startRenderLoop();
        } else {
          stopRenderLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(observeTarget);
  }

  if (observeTarget && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (currentMode === MODE_WEBGL) {
        resizeCanvas();
      }
    });
    resizeObserver.observe(observeTarget);
  }

  // Boot initial mode cleanly
  activateBestMode();

  function destroy() {
    if (destroyed) return;
    destroyed = true;

    stopRenderLoop();

    if (intersectionObserver) {
      intersectionObserver.disconnect();
      intersectionObserver = null;
    }

    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }

    if (reducedMotionMql) {
      if (typeof reducedMotionMql.removeEventListener === 'function') {
        reducedMotionMql.removeEventListener('change', handleReducedMotionChange);
      } else if (typeof reducedMotionMql.removeListener === 'function') {
        reducedMotionMql.removeListener(handleReducedMotionChange);
      }
    }

    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    }

    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', handleWindowResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    }

    if (canvas) {
      canvas.removeEventListener('pointerdown', handleCanvasPointerDown);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
    }

    teardownWebGL(true);
  }

  return {
    destroy,
    triggerRipple,
    getMode: () => currentMode,
    setReducedMotion,
  };
}
