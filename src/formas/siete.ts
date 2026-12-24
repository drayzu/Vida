import type { Forma } from '../motor/enjambre';

/** The other six pieces, each as one image, for the end of the series. */

/** Tiempo: rings, like a tree's or a clock's, with one of them now. */
export const anillos: Forma = {
  nombre: 'anillos',
  glsl: /* glsl */ `
  void anillos(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float an = h.y * TAU, N = 64.0;
    float j = floor(pow(h.x, 0.62) * N), k = j / N;
    float R = 0.10 + 2.55 * k + 0.035 * n3(vec3(cos(an) * 1.6, sin(an) * 1.6, j * 0.18)) * (1.0 + k * 3.0);
    float gr = (h.z - 0.5) * (0.008 + 0.018 * h1(uint(j) + 3u));
    p = vec3(cos(an) * (R + gr), (h.w - 0.5) * 0.02 + 0.10 * sin(k * 9.0 - uT * 0.8) * k, sin(an) * (R + gr));
    float ahora = 0.72, d = k - ahora;
    float mano = pow(0.5 + 0.5 * cos(an - uT * 0.35), 40.0);
    c = vec3(0.42, 0.60, 1.0) * (0.10 + 0.32 * h1(uint(j) + 9u) + 1.6 * mano) * (d > 0.012 ? 0.16 : 1.0);
    c = mix(c, vec3(0.85, 0.93, 1.0) * 2.6, exp(-d * d * 16000.0));
    s = 0.0062; a = d > 0.012 ? (fract(an * 12.0) < 0.45 ? 0.45 : 0.0) : 0.45;
  }`,
};

/** Destino: a star, and everything somebody could set round it. */
export const enjambreSolar: Forma = {
  nombre: 'enjambreSolar',
  glsl: /* glsl */ `
  void enjambreSolar(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float e = fract(h.w * 29.0);
    if (e < 0.10) { p = esf(vec2(h.x, h.y)) * 0.34; c = fuego(0.85 + 0.15 * n3(p * 20.0 + uT * 0.2)) * 1.2; s = 0.008; a = 0.35; return; }
    float an = floor(h.x * 26.0), L = 340.0, w = floor(h.y * L);
    vec3 eje = nrm(esf(vec2(0.5 + 0.48 * (h1(uint(an) + 3u) - 0.5) * 1.9, h1(uint(an) + 4u))) );
    vec3 u1 = nrm(cross(eje, vec3(0.21, 0.93, 0.33))), u2 = cross(eje, u1);
    float R = 1.35 + 0.95 * h1(uint(an) + 8u), th = w / L * TAU + uT * 0.16 / R;
    vec3 n = u1 * cos(th) + u2 * sin(th), tg = cross(eje, n);
    // Each mirror a small sheet that faces its star.
    vec2 k = vec2(h.z, fract(h.w * 311.0)) - 0.5;
    p = n * R + (tg * k.x + eje * k.y) * 0.030;
    float br = pow(sat(dot(n, nrm(Cam - p)) * 0.5 + 0.5), 3.0);
    c = mix(vec3(0.16, 0.80, 0.62), vec3(1.0, 0.80, 0.55), pow(1.0 - br, 3.0) * 0.8) * (0.20 + 0.9 * br + 2.2 * pow(h1(uint(w) * 7u + uint(an)), 20.0));
    s = 0.0055; a = 0.40;
  }`,
};

/** Infinito: the same small world, again, and again. */
export const copias: Forma = {
  nombre: 'copias',
  glsl: /* glsl */ `
  void copias(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float D = 1.15; vec3 u = h3(uint(id / 90) + 7u) * 2.0 - 1.0; u = sign(u) * pow(abs(u), vec3(1.15)) * vec3(11.0, 7.0, 11.0);
    vec3 cel = floor(Cam / D + 0.5) + floor(u + 0.5); vec3 o = cel * D + D * 0.5;
    vec3 n = esf(vec2(h.x, h.y)); float d = length(o - Cam);
    p = o + n * 0.17;
    float ti = n3(n * 2.4 + 5.0), luz = 0.25 + 0.95 * ss(-0.2, 0.7, dot(n, nrm(vec3(0.6, 0.5, 0.4))));
    c = mix(vec3(0.38, 0.34, 0.95), vec3(0.86, 0.80, 1.0), ss(0.48, 0.60, ti)) * luz * exp(-d * 0.13) * 1.5;
    a = dot(n, Cam - p) > 0.0 ? 0.62 * ss(0.4, 1.4, d) : 0.0; s = 0.0062 + 0.0012 * d;
  }`,
};

export const SDF_CEREBRO = /* glsl */ `
  float pliegue(vec3 p) { vec3 w = p * 3.4 + 1.1 * vec3(n3(p * 2.6), n3(p * 2.6 + 9.0), n3(p * 2.6 + 19.0)) * 2.0; return abs(sin(w.x * 1.2 + sin(w.y * 1.5) * 1.3) * cos(w.z * 1.25 + sin(w.x) * 1.2)); }
  float sdf(vec3 p) {
    vec3 q = vec3(abs(p.x) - 0.34, p.y - 0.08, p.z);
    float d = elip(q - vec3(0.02, 0.10 - 0.10 * q.z * q.z, 0.0), vec3(0.40, 0.56, 0.98));
    d = smin(d, elip(q - vec3(0.12, -0.26, 0.20), vec3(0.30, 0.24, 0.50)), 0.12);
    d = max(d, -(abs(p.x) - 0.016));
    d += 0.055 * (1.0 - ss(0.0, 0.30, pliegue(p))) ;
    float ce = elip(vec3(abs(p.x) - 0.20, p.y + 0.42, p.z + 0.60), vec3(0.34, 0.21, 0.30)) + 0.014 * sin(p.y * 70.0);
    float tr = cap(p, vec3(0.0, -0.22, -0.18), vec3(0.0, -0.92, -0.42), 0.13, 0.085);
    return min(min(d, ce), tr);
  }
  float region(vec3 p) { return 1.0 - ss(0.0, 0.30, pliegue(p)); }`;

/** Mente: a brain, and what goes through it. */
export const cerebro: Forma = {
  nombre: 'cerebro',
  glsl: /* glsl */ `
  uniform sampler2D tCerP, tCerN;
  void cerebro(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    ivec2 e = ivec2(id % 1024, (id / 1024) % 1024); vec4 P = texelFetch(tCerP, e, 0); vec3 n = texelFetch(tCerN, e, 0).xyz;
    p = P.xyz * 1.25; float cara = dot(n, nrm(Cam - p));
    float on = 0.0; for (int i = 0; i < 4; i++) { float T = uT * 0.45 + float(i) * 0.25; uint k = uint(int(floor(T))) * 7u + uint(i); vec3 o = (h3(k) - 0.5) * vec3(1.5, 1.2, 2.2); float f = fract(T); on += exp(-pow((distance(P.xyz, o) - f * 1.6) * 7.0, 2.0)) * (1.0 - f); }
    c = vec3(1.0, 0.74, 0.36) * (0.07 + 0.34 * (1.0 - P.w) * pow(sat(cara), 0.7) + 0.45 * pow(1.0 - abs(cara), 3.0) + 1.5 * on * (1.0 - 0.6 * P.w));
    s = 0.0058; a = (cara > 0.0 ? 0.46 : 0.03) * step(0.0, P.w);
  }`,
};

/** Abismo: seen from under the water, the light above, and two lights, side by side. */
export const agua: Forma = {
  nombre: 'agua',
  glsl: /* glsl */ `
  void agua(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float e = fract(h.w * 37.0);
    if (e < 0.52) {
      float r = pow(h.x, 0.8) * 13.0, an = h.y * TAU; vec2 x = vec2(cos(an), sin(an)) * r;
      float y = 0.16 * sin(x.x * 1.7 + uT * 0.8) + 0.13 * sin(x.y * 2.1 - uT * 0.7 + x.x) + 0.10 * n3(vec3(x * 1.6, uT * 0.3));
      p = vec3(x.x, 3.0 + y, x.y);
      float ca = pow(1.0 - abs(n3(vec3(x * 1.3, uT * 0.22)) * 2.0 - 1.0), 7.0) + pow(1.0 - abs(n3(vec3(x * 2.6 + 7.0, uT * 0.3)) * 2.0 - 1.0), 9.0);
      c = mix(vec3(1.0, 0.45, 0.52), vec3(1.0, 0.84, 0.76), sat(ca)) * (0.05 + 1.5 * ca) * exp(-r * 0.20) * 1.4; s = 0.013; a = 0.6;
    } else if (e < 0.86) {
      // Shafts of dawn, leaning.
      float j = floor(h.x * 15.0), k = h.y; vec2 o = (h2(uint(j) + 4u) - 0.5) * vec2(9.0, 5.0);
      float w = 0.10 + 0.22 * h1(uint(j) + 9u); p = vec3(o.x + k * 1.5 + (h.z - 0.5) * w * (1.0 + k), 3.0 - k * 6.0, o.y + (fract(h.w * 517.0) - 0.5) * w);
      c = mix(vec3(1.0, 0.62, 0.58), vec3(0.20, 0.30, 0.62), k) * (0.5 + 0.5 * sin(uT * 0.3 + j * 2.0)) ; s = 0.020; a = 0.14 * (1.0 - k) * ss(0.0, 0.1, k);
    } else {
      vec3 u = vec3(h.x, fract(h.y + uT * 0.008), h.z) - 0.5; p = u * vec3(11.0, 6.0, 9.0) + flujo(u * 5.0 + uT * 0.08) * 0.2; c = vec3(0.55, 0.62, 0.85) * 0.7; s = 0.012; a = 0.35;
    }
  }`,
};
