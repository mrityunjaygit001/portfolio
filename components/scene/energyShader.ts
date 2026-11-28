/**
 * Fragment shader for the energy hero: orbiting rings of light in a smoky arena with a wet,
 * reflective floor and slow-motion sparks. Rendered on two canvases — `uSide` 0 draws the
 * background (fog, floor, far half of each ring), `uSide` 1 draws the near half of each ring,
 * sparks and the flash, composited over the name with `mix-blend-mode: screen`.
 * GLSL ES 1.0 (WebGL 1) for the widest device support.
 */
export const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

export const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uIntro;
uniform float uZoom;
uniform float uFlash;
uniform float uFade;
uniform float uSide;
uniform float uScale;
uniform vec2 uPointer;

const vec3 BLUE = vec3(0.20, 0.52, 1.0);
const vec3 EMBER = vec3(1.0, 0.46, 0.10);
const float HORIZON = -0.58;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

/* mode 0: far half of each ring, 1: near half, 2: whole ring (for reflections). */
vec3 ringField(vec2 p, float t, float mode) {
  vec3 col = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float ig = smoothstep(fi * 0.13, fi * 0.13 + 0.38, uIntro);
    if (ig <= 0.0) continue;
    float R = (0.40 + 0.135 * fi) * uScale * uZoom;
    float tilt = 1.12 + 0.1 * sin(fi * 1.9) + uPointer.y * 0.12;
    float roll = -0.32 + 0.16 * fi + 0.06 * sin(t * 0.12 + fi * 1.3) + uPointer.x * 0.08;
    vec2 q = rot(roll) * (p - vec2(0.0, 0.04));
    vec2 ab = vec2(R, R * cos(tilt));
    float th = atan(q.y / ab.y, q.x / ab.x);
    ab *= 1.0 + 0.012 * sin(th * 5.0 + t * 0.9 + fi);
    float k1 = length(q / ab);
    float k2 = max(length(q / (ab * ab)), 1e-4);
    float d = abs(k1 * (k1 - 1.0) / k2);
    float front = smoothstep(-0.25, 0.25, -sin(th));
    float mask = mode < 0.5 ? 1.0 - front : (mode < 1.5 ? front : 1.0);
    float dir = mod(fi, 2.0) < 0.5 ? 1.0 : -1.0;
    float s1 = pow(0.5 + 0.5 * cos(th * 3.0 * dir - t * (0.9 + 0.2 * fi) + fi * 2.1), 10.0);
    float s2 = pow(0.5 + 0.5 * cos(th * 7.0 * dir + t * 1.7 + fi), 30.0);
    float streak = s1 + s2 * 0.6;
    float glow = pow(0.006 / (d + 0.006), 1.7);
    float halo = 0.035 / (d + 0.035);
    float core = exp(-d * d * 90000.0);
    vec3 c = mod(fi, 2.0) < 0.5 ? BLUE : EMBER;
    col += (c * glow * (0.3 + streak * 1.9) + c * halo * 0.05 * (1.0 + streak) + mix(c, vec3(1.0), 0.65) * core * (0.3 + streak * 2.2)) * ig * mask;
  }
  return col;
}

vec3 coreGlow(vec2 p) {
  return mix(BLUE, EMBER, 0.45) * 0.18 * exp(-length(p * vec2(0.9, 1.8)) * 2.2) * uIntro;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / (0.5 * uRes.y);
  float t = uTime;
  float aspect = uRes.x / uRes.y;
  vec3 col = vec3(0.0);

  if (uSide < 0.5) {
    // Smoke, lit blue from one side and ember from the other.
    vec2 fp = p * 1.25 + vec2(t * 0.015, -t * 0.008);
    float n = fbm(fp + 1.3 * fbm(fp * 1.6 - t * 0.02));
    vec3 tint = mix(BLUE, EMBER, smoothstep(-0.9, 0.9, p.x + 0.25 * sin(t * 0.05)));
    float lit = exp(-length(p * vec2(0.7, 1.1)) * 1.6);
    float wisp = smoothstep(0.42, 0.9, fbm(fp * 2.1 + vec2(t * 0.035, t * 0.01)));
    col = vec3(0.008, 0.010, 0.018) + tint * (n * n * 1.5 + wisp * 0.35) * (0.1 + 0.9 * lit) * (0.35 + 0.65 * uIntro);
    // Soft light rays fanning out from behind the rings.
    float ang = atan(p.y - 0.04, p.x);
    float rays = pow(noise(vec2(ang * 7.0, t * 0.06)), 3.0) * exp(-length(p) * 1.1) * smoothstep(0.08, 0.45, length(p - vec2(0.0, 0.04)));
    col += mix(BLUE, EMBER, 0.5 + 0.5 * sin(ang)) * rays * 0.16 * uIntro;
    col += coreGlow(p);
    col += ringField(p, t, 0.0);

    // Wet floor with rippled reflections.
    if (p.y < HORIZON) {
      float depth = HORIZON - p.y;
      vec2 rp = vec2(p.x, 2.0 * HORIZON - p.y);
      rp.x += (noise(vec2(p.x * 6.0, p.y * 40.0 - t * 0.6)) - 0.5) * 0.025 * (0.3 + depth * 2.0);
      vec3 refl = ringField(rp, t, 2.0) + coreGlow(rp) * 0.7;
      float wet = 0.35 + 0.4 * smoothstep(0.4, 0.75, noise(p * vec2(3.0, 9.0)));
      vec3 floorCol = vec3(0.012, 0.014, 0.024) + tint * 0.05 * exp(-depth * 3.0) + refl * wet * (0.85 - min(depth, 0.6));
      col = mix(col, floorCol, smoothstep(0.0, 0.14, depth));
    }
    col += tint * 0.14 * exp(-abs(p.y - HORIZON) * 9.0) * uIntro;
  } else {
    col = ringField(p, t, 1.0);

    // Slow-motion sparks drifting up from the floor.
    for (int i = 0; i < 40; i++) {
      float fi = float(i);
      float h1 = hash(vec2(fi, 1.7));
      float h2 = hash(vec2(fi, 9.2));
      float h3 = hash(vec2(fi, 4.4));
      float life = fract(t * (0.025 + 0.035 * h3) + h1);
      vec2 sp = vec2((h2 - 0.5) * 1.8 * aspect, HORIZON + life * 1.9);
      sp.x += sin(life * 9.0 + fi) * 0.05;
      float dd = length(p - sp);
      float size = 0.0016 + 0.0024 * h3;
      float fade = smoothstep(0.0, 0.12, life) * (1.0 - life) * uIntro;
      vec3 sc = h2 > 0.62 ? mix(BLUE, vec3(0.8, 0.9, 1.0), 0.5) : mix(EMBER, vec3(1.0, 0.86, 0.6), h1);
      col += sc * fade * (size * size) / (dd * dd + size * size * 0.6);
    }
    col += vec3(0.85, 0.92, 1.0) * uFlash * exp(-length(p) * 1.9) * 2.2;
  }

  col *= 1.0 - uFade;
  float v = smoothstep(1.9, 0.55, length(p * vec2(0.75, 1.0)));
  col *= mix(0.35, 1.0, v);
  col = 1.0 - exp(-col * 1.35);
  if (uSide < 0.5) col += (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}
`;
