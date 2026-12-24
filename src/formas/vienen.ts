import type { Forma } from '../motor/enjambre';

/** Those who may come: how they would leave, what they would make, and what they would be. */

/** One of them opening: folded like a bud, then a flower of thin light as wide as a city.
 * q.x how open (0..1); q.y how far it leans; q.z its pulse. */
export const vela: Forma = {
  nombre: 'vela',
  glsl: /* glsl */ `
  void vela(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float e = fract(h.w * 23.0 + h.z * 3.0);
    // Three whorls of petals, the inner ones open last.
    float cor = floor(h.z * 3.0), np = 8.0 + cor * 5.0;
    float ab = ss(0.0, 1.0, q.x * 1.7 - (2.0 - cor) * 0.35);
    float largo = 1.15 + cor * 0.95;
    float pet = floor(h.w * np), giro = cor * 0.31 + uT * 0.015 * (cor - 1.0);
    float u = pow(h.x, 0.72), v = h.y * 2.0 - 1.0;
    float marca = 0.0;
    // Half of the light is on its ribs and its cross threads: that is what makes it cloth.
    if (e < 0.30) { v = (floor(h.y * 9.0) + 0.5) / 4.5 - 1.0; marca = 1.0; }
    else if (e < 0.46) { u = pow((floor(h.x * 26.0) + 0.5) / 26.0, 0.72); marca = 0.8; }
    else if (e < 0.58) { v = sign(v) * (1.0 - 0.012 * h.x); marca = 2.4; }
    float ancho = sin(pow(u, 0.62) * PI) * (0.60 / np * TAU) * (0.45 + 0.55 * ab);
    float an = (pet + 0.5) / np * TAU + giro + v * ancho * 0.72;
    float onda = sin(u * 5.0 - uT * 0.9 + pet * 1.7) * 0.05 * u + 0.028 * sin(v * 6.0 + uT * 0.7 + pet);
    // From a bud (along the axis) to a dish (across it).
    float ele = mix(1.42, 0.10 + 0.12 * (2.0 - cor) - 0.20 * u, ab) + onda + 0.16 * (1.0 - v * v) * ab;
    float r = u * largo * mix(0.62, 1.0, ab);
    p = vec3(cos(an) * cos(ele) * r, sin(ele) * r, sin(an) * cos(ele) * r);
    p.xz += vec2(cos(an), sin(an)) * 0.03;
    float iri = 0.12 + cor * 0.16 + u * 0.38 + v * v * 0.12 + 0.12 * sin(ele * 6.0 + uT * 0.2);
    float pul = pow(0.5 + 0.5 * sin(u * 7.0 - uT * 1.5), 10.0) * q.z;
    c = iris(iri) * (0.075 + 0.30 * marca + 1.5 * pul * (0.3 + marca)) * (0.6 + 0.7 * u);
    s = 0.0056; a = 0.42;
    if (e > 0.90) {
      // The heart it carries, and the threads that hang from it.
      if (h.x < 0.35) { p = bola(h3(uint(id))) * 0.13 * (1.0 + 0.15 * latido(uT * 0.4)); c = mix(fuego(0.9), FRIO, 0.25) * 1.4; s = 0.006; a = 0.32; }
      else {
        float f = floor(h.y * 40.0), k = h.z; float fa = f * 2.39996;
        p = vec3(cos(fa) * 0.10, -k * (1.6 + 1.6 * h1(uint(f) + 3u)) * mix(0.4, 1.0, ab), sin(fa) * 0.10) * vec3(1.0 + k * 3.0, 1.0, 1.0 + k * 3.0);
        p += flujo(vec3(f, k * 2.0 - uT * 0.25, f * 0.3)) * 0.16 * k;
        c = iris(0.55 + k * 0.4) * (0.35 + 1.8 * pow(0.5 + 0.5 * sin(k * 9.0 + uT * 2.2 + f), 10.0)); s = 0.0052; a = 0.26 * (1.0 - k);
      }
    }
    p.yz *= rot(q.y);
  }`,
};

/**
 * A world somebody made. q.x how long it has been changing (beats): first a sea of light; then its
 * water goes up, to another sea that is its sky; then three suns; then what lives in it.
 */
export const mar: Forma = {
  nombre: 'mar',
  glsl: /* glsl */ `
  const vec3 S1 = vec3(1.0, 0.16, 0.42), S2 = vec3(0.10, 0.95, 0.70), S3 = vec3(0.40, 0.34, 1.0);
  float olas(vec2 x, float t, out float cresta) {
    float y = 0.0, c = 0.0, am = 0.42, fr = 0.34; vec2 d = vec2(0.8, 0.6);
    for (int i = 0; i < 5; i++) { float f = dot(x, d) * fr + t * (0.55 + 0.18 * float(i)); float o = pow(0.5 + 0.5 * sin(f + 0.5 * sin(f * 0.5)), 2.4); y += o * am; c += o * o * am; am *= 0.56; fr *= 1.83; d = mat2(0.45, -0.89, 0.89, 0.45) * d; }
    cresta = c; return y;
  }
  void mar(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float e = fract(h.w * 41.0 + h.z * 7.0), B = q.x, t = uT * 0.55;
    float sube = ss(6.5, 13.0, B), soles = ss(14.0, 19.0, B), vivos = ss(19.0, 24.0, B);
    float techo = 9.5;
    if (e < 0.60) {
      bool arr = e > 0.40;
      float r = 0.5 + pow(h.x, 1.9) * 46.0, an = h.y * TAU;
      vec2 x = Cam.xz + vec2(cos(an), sin(an)) * r;
      float cr; float y = olas(arr ? x * 0.9 + 31.0 : x, t * (arr ? -0.8 : 1.0), cr);
      p = vec3(x.x, arr ? techo - y * 0.9 : y - 0.9, x.y);
      float cres = ss(0.24, 0.80, cr);
      float fil = n3(vec3(x * 2.2, t * 0.5));
      vec3 prop = mix(vec3(0.015, 0.05, 0.14), mix(vec3(0.10, 0.42, 0.95), vec3(0.62, 0.86, 1.0), cres), cres);
      // Under three suns each wave has three sides, and no shadow is black.
      vec3 sol3 = S1 * ss(0.25, 0.9, sin(x.x * 0.30 + x.y * 0.10 + y * 2.6 + 1.0) * 0.5 + 0.5) + S2 * ss(0.25, 0.9, sin(-x.x * 0.16 + x.y * 0.28 + y * 2.9 + 3.0) * 0.5 + 0.5) + S3 * ss(0.25, 0.9, sin(-x.x * 0.12 - x.y * 0.30 + y * 2.4) * 0.5 + 0.5);
      c = mix(prop, sol3 * (0.05 + 0.95 * cres), soles * 0.86) * (0.45 + 1.1 * fil);
      float br = pow(h1(uint(id) + 3u), 40.0); c *= 1.7 + 7.0 * br * cres;
      s = 0.0085 + 0.0010 * r; a = 0.62 * exp(-r * 0.034) * (arr ? sube : 1.0);
    } else if (e < 0.76) {
      // The columns: a sea that rains upward.
      float k0 = floor(h.x * 13.0); vec2 o = vec2(h1(uint(k0) + 5u), h1(uint(k0) + 25u)); o = vec2(cos(o.x * TAU), sin(o.x * TAU)) * (3.5 + 15.0 * o.y) + vec2(0.0, -7.0);
      float k = fract(h.y + t * 0.10 * (0.7 + 0.6 * h.z)); float cu = k * k * (3.0 - 2.0 * k);
      float R = 0.10 + 0.85 * pow(abs(k * 2.0 - 1.0), 3.5) + 0.05 * sin(k * 20.0 - uT);
      float an = h.z * TAU + k * 5.0;
      p = vec3(o.x + cos(an) * R * rz(fract(h.w * 91.0)), -0.5 + cu * (techo - 0.4), o.y + sin(an) * R * rz(fract(h.w * 91.0)));
      c = mix(mix(vec3(0.25, 0.60, 1.0), vec3(0.85, 0.95, 1.0), k), (k0 < 4.0 ? S1 : k0 < 8.0 ? S2 : S3) * 1.2 + 0.2, soles * 0.75) * 0.8;
      s = 0.013; a = sube * step(k, sube * 1.35) * 0.40;
    } else {
      // What lives in it: bells that hang in the air between the two seas, each its own colour.
      int f = (id / 5) % 34; if (h.z < 0.42) f = f % 3;
      vec2 r1 = h2(uint(f) + 50u), r2 = h2(uint(f) + 90u);
      vec3 o = f == 0 ? vec3(1.7, 3.9, -6.2) : f == 1 ? vec3(-4.4, 5.4, -10.0) : f == 2 ? vec3(5.8, 5.9, -11.5) : vec3((r1.x - 0.5) * 40.0, 2.6 + 5.0 * r2.x, -10.0 - 30.0 * r1.y);
      float T = (f == 0 ? 1.05 : 0.8 + 0.5 * r2.y), G = f == 0 ? 1.55 : 0.8 + 0.8 * r2.x;
      float pu = latido(uT * 0.22 * T + r1.x); o.y += sin(uT * 0.22 * T + r1.x * 9.0) * 0.35; o.x += sin(uT * 0.09 + r1.y * 9.0) * 0.5;
      float w = fract(h.w * 173.0), an = h.x * TAU, k = h.y;
      vec3 tin = f == 0 ? vec3(1.0, 0.62, 0.34) : iris(r1.x * 0.95);
      vec3 l;
      if (w < 0.46) {
        // The bell, with its ribs.
        if (fract(h.w * 911.0) < 0.42) an = (floor(h.x * 24.0) + 0.5) / 24.0 * TAU;
        float th = pow(k, 0.62) * 1.95; float R = sin(min(th, 1.75)) * (1.0 - 0.10 * pu * k); 
        l = vec3(cos(an) * R, cos(th) * 0.86 + 0.05 * pu, sin(an) * R) ; l.xz *= 1.0 + 0.045 * cos(an * 8.0) * k;
        vec3 N = nrm(vec3(l.x, l.y * 1.3, l.z)); float bo = 1.0 - abs(dot(N, nrm(Cam - o - l * G)));
        c = tin * (0.05 + 0.80 * bo * bo * bo + 0.9 * exp(-pow((k - 0.97) * 26.0, 2.0)) + 0.55 * exp(-pow((k - pu * 1.1) * 7.0, 2.0)) * pu);
        a = 0.36;
      } else if (w < 0.58) {
        l = bola(h3(uint(id))) * vec3(0.34, 0.26, 0.34) + vec3(0.0, 0.28, 0.0); c = mix(tin, vec3(1.0, 0.92, 0.82), 0.5) * (0.5 + 1.3 * pu); a = 0.26;
      } else {
        // Threads, kilometres of them, with the beat going down.
        float hi = floor(h.x * 46.0); float fa = hi * 2.39996, R0 = 0.10 + 0.82 * h1(uint(hi) + 7u);
        l = vec3(cos(fa) * R0, -0.30 - k * (1.5 + 2.6 * h1(uint(hi) + 17u)), sin(fa) * R0);
        l.xz *= 1.0 - 0.35 * k; l += flujo(vec3(hi * 0.7, k * 1.7 + uT * 0.16, r1.x * 9.0)) * 0.22 * k;
        c = tin * (0.07 + 1.5 * pow(0.5 + 0.5 * sin(k * 8.0 - uT * 1.4 * T + hi * 0.2), 14.0)); a = 0.44 * (1.0 - k * 0.8);
      }
      p = o + l * G; s = 0.0070 + 0.0009 * length(o - Cam); c *= 1.15; a *= vivos;
      p.y -= (1.0 - vivos) * 3.0;
      float lej = length(o - Cam); a *= exp(-max(lej - 10.0, 0.0) * 0.045) * (f > 2 ? 2.2 : 1.0);
    }
  }`,
};

/** Many that are one: a single skin that folds through all of space and parts it in two halves that
 * never meet. Nobody in it can say where she ends. */
export const giroide: Forma = {
  nombre: 'giroide',
  glsl: /* glsl */ `
  float gG(vec3 p) { return sin(p.x) * cos(p.y) + sin(p.y) * cos(p.z) + sin(p.z) * cos(p.x); }
  vec3 gN(vec3 p) { return vec3(cos(p.x) * cos(p.y) - sin(p.z) * sin(p.x), cos(p.y) * cos(p.z) - sin(p.x) * sin(p.y), cos(p.z) * cos(p.x) - sin(p.y) * sin(p.z)); }
  void giroide(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    vec3 u = vec3(h.x, h.y, h.z) * 2.0 - 1.0; u = sign(u) * pow(abs(u), vec3(1.35));
    float M = 15.0; vec3 base = floor(Cam / 0.5) * 0.5;
    p = base + u * M;
    bool raya = fract(h.w * 61.0) < 0.45;
    for (int i = 0; i < 5; i++) { vec3 g = gN(p); p -= g * gG(p) / max(dot(g, g), 0.15); }
    // Its ribs: where a second wave crosses the skin.
    vec3 n = nrm(gN(p));
    float fib = sin(p.x * 5.0 + 2.0 * sin(p.y)) * sin(p.y * 5.0 + 2.0 * sin(p.z)) * sin(p.z * 5.0 + 2.0 * sin(p.x));
    float lin = 1.0 - ss(0.0, 0.14, abs(fib));
    float d = length(p - Cam);
    float cara = abs(dot(n, nrm(Cam - p)));
    // One pulse, through all of it at once; and in it, smaller ones that pass through each other.
    float on = pow(0.5 + 0.5 * sin(d * 0.75 - uT * 0.9), 6.0);
    float on2 = pow(0.5 + 0.5 * sin(dot(p, vec3(0.5, 0.31, -0.42)) * 1.5 + uT * 0.7), 12.0) + pow(0.5 + 0.5 * sin(dot(p, vec3(-0.35, 0.55, 0.3)) * 1.7 + uT * 0.9), 14.0);
    vec3 col = iris(0.10 + 0.10 * p.y + 0.07 * p.x + 0.25 * cara);
    c = col * (0.05 + 0.30 * lin + 0.55 * pow(1.0 - cara, 3.0) + (0.30 + lin) * (0.75 * on + 0.8 * on2));
    c = mix(c, fuego(0.8) * (on + on2) * 0.9, 0.22);
    s = 0.0085 + 0.0007 * d; a = 0.62 * exp(-d * 0.105) * ss(0.5, 1.8, d);
  }`,
};

/**
 * Everything there is, lit: them, open like flowers in the dark, as far as one can see, and light
 * going straight from one to another. q.x how many are on; q.y the end that comes for them (0..1):
 * each reddens, closes, and goes out, until there is one. q.z how much it steps back (for the words).
 */
export const jardin: Forma = {
  nombre: 'jardin',
  glsl: /* glsl */ `
  const float NF = 520.0;
  vec3 jDonde(float f) {
    vec3 r = h3(uint(f) * 3u + 11u); vec3 x = bola(r) * 17.0; x.y *= 0.62;
    // None right on the camera's way in.
    float l = length(x.xy); if (x.z > -1.0 && l < 1.6) x.xy *= 1.6 / max(l, 0.1);
    return f < 0.5 ? vec3(0.0) : x;
  }
  void jardin(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float e = fract(h.w * 67.0), g = h1(uint(id) + 5u);
    // Most points go to the ones that will be seen from near.
    float f = floor(pow(g, 2.0) * NF); if (e > 0.985) f = 0.0;
    vec3 o = jDonde(f); vec3 r = h3(uint(f) + 700u);
    float orden = f < 0.5 ? 9.0 : 0.02 + 0.80 * h1(uint(f) * 5u + 9u);
    float fin = ss(orden, orden + 0.10, q.y), roj = ss(orden - 0.22, orden + 0.04, q.y);
    float on = ss(0.0, 0.18, q.x - 0.80 * r.x);
    float G = (0.60 + 0.80 * r.y * r.y) * (f < 0.5 ? 0.42 : 1.0), T = uT * (0.10 + 0.10 * r.z);
    float cor = floor(h.z * 3.0), np = 5.0 + floor(r.x * 4.0) + cor * 2.0;
    float ab = on * (1.0 - roj * 0.92) * (0.84 + 0.16 * sin(uT * 0.35 + r.z * 20.0));
    if (f < 0.5) ab = on * (1.0 - ss(0.55, 0.95, q.y));
    float u = pow(h.x, 0.62), v = h.y * 2.0 - 1.0, w = fract(h.w * 907.0), marca = 0.0;
    if (w < 0.34) { v = sign(v) * (1.0 - 0.02 * h.y); marca = 1.6; } else if (w < 0.56) { v = (floor(h.y * 5.0) + 0.5) / 2.5 - 1.0; marca = 0.6; }
    float pet = floor(h.w * np), ancho = sin(pow(u, 0.70) * PI) * (PI / np) * 1.15 * (0.40 + 0.60 * ab);
    float an = (pet + 0.5) / np * TAU + cor * 0.5 + T + v * ancho;
    float ele = mix(1.40, 0.10 + 0.34 * (2.0 - cor) - 0.35 * u, ab) + 0.14 * (1.0 - v * v) * ab + 0.05 * sin(u * 4.0 - uT * 0.8 + pet);
    float R = u * (0.55 + 0.24 * cor) * mix(0.55, 1.0, ab);
    vec3 l = vec3(cos(an) * cos(ele), sin(ele), sin(an) * cos(ele)) * R;
    l.xy *= rot((r.x - 0.5) * 1.7); l.yz *= rot(1.05 + (r.y - 0.5) * 1.6);
    vec3 col = mix(iris(0.05 + 0.85 * r.z + 0.22 * u), fuego(0.70), step(0.62, r.x) * 0.85);
    float pul = pow(0.5 + 0.5 * sin(u * 5.0 - uT * 1.2 + r.y * 40.0), 8.0);
    c = col * (0.10 + 0.34 * marca + 0.8 * pul * (0.25 + marca)) * (0.55 + 0.7 * u);
    s = 0.0052; a = 0.42;
    if (h.x < 0.075) { l = bola(h3(uint(id) + 31u)) * 0.085; c = mix(fuego(0.92), col, 0.25) * 1.5; s = 0.0056; a = 0.30; }
    p = o + l * G * 1.5;
    if (e < 0.05 && f > 0.5) {
      // What one says to another: a short straight flash, there and gone.
      float o2 = floor(h1(uint(f) + 41u) * NF); vec3 d = jDonde(o2) - o; float L = length(d); d *= min(1.0, 5.0 / L);
      float k = fract(uT * 0.16 + r.y); p = o + d * clamp(k * 1.3 - h.x * 0.10, 0.0, 1.0); c = mix(col, vec3(1.0), 0.5) * (1.0 - h.x) * 1.4; s = 0.0050; a = 0.40 * sin(k * PI) * (1.0 - roj);
    }
    float lej = length(o - Cam);
    s *= 1.0 + 0.05 * lej; a *= on * (1.0 - fin) * exp(-lej * 0.035) * ss(0.8, 2.4, lej + (f < 0.5 ? 2.0 : 0.0));
    c = mix(c, vec3(1.0, 0.17, 0.05) * (0.15 + dot(c, vec3(0.5))), f < 0.5 ? 0.0 : roj);
    a *= 1.0 - 0.62 * q.z * (f < 0.5 ? 0.0 : 1.0);
    // More points per flower at the front of the list: each gives less there, so all look alike.
    a *= f < 0.5 ? 0.030 : 0.10 + 0.90 * sqrt(f / NF);
    if (f < 0.5) {
      // The last ember.
      float ul = ss(0.60, 0.98, q.y), t = fract(h.y + uT * 0.10);
      vec3 d = bola(h3(uint(id) + 31u)); vec3 z = d * 0.030 + vec3(0.0, t * 0.10, 0.0) * step(0.55, h.x);
      p = mix(p, z, ul); c = mix(c, fuego(0.55 + 0.3 * h.z) * 0.8, ul); s = mix(s, 0.0035, ul); a = mix(a, 0.012 * (1.0 - t * step(0.55, h.x)), ul);
    }
  }`,
};

/**
 * Every one who carried the fire, from the first cell to the last ember: lamps let go one after
 * another in the dark, a long loose flight of them, none touching the next. q.x how many show
 * (0 none … 1 all); q.y how much only one is lit.
 */
export const linea: Forma = {
  nombre: 'linea',
  glsl: /* glsl */ `
  vec3 hebra(float k) { return vec3(5.5 * sin(k * 1.9), 1.7 * sin(k * 1.5), k * 60.0); }
  void linea(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    const float N = 190.0;
    float e = fract(h.w * 83.0), w = fract(h.w * 911.0);
    // More points where the camera ends, so each has a body when you pass it.
    float k = h.x * 2.0 - 1.0; if (e > 0.45) k = sign(k) * pow(abs(k), 2.4);
    float j = floor(k * N + 0.5); k = j / N;
    uint n = uint(int(j) + 4096);
    // Each one to its own side; yours in the middle of the way.
    float lado = ss(0.0, 5.0, abs(j)), an0 = j * 2.39996 + h1(n + 40u) * 1.4, r0 = (0.9 + 2.0 * h1(n + 50u)) * lado + (abs(j) < 0.5 ? 0.0 : 0.55);
    vec3 o = hebra(k) + vec3(cos(an0) * r0, sin(an0) * r0 * 0.62 + 0.10 * sin(uT * 0.3 + j), (h1(n + 60u) - 0.5) * 0.5);
    float t = fract(h.y + uT * (0.35 + 0.3 * h.z)), G = 0.115 + 0.055 * h1(n + 3u);
    float R = pow(t + 0.05, 0.4) * pow(1.0 - t, 0.8) * 0.75 * rz(h.z), an = w * TAU;
    vec3 f = vec3(cos(an) * R, t * 1.7 - 0.45, sin(an) * R); f.xz += vec2(sin(t * 4.0 - uT * 2.0 + j), cos(t * 3.0 - uT * 1.7 + j)) * 0.20 * t;
    if (e < 0.05) f = vec3((h.z - 0.5) * 1.0, 1.0 + t * 3.5, (w - 0.5) * 1.0) + flujo(vec3(j, t * 2.0, h.z * 3.0)) * 0.8 * t;
    p = o + f * G;
    // Behind you, embers; those who come, other colours.
    float v = ss(-0.01, 0.10, k + 0.05 * (h1(n + 9u) - 0.5));
    vec3 cv = mix(iris(0.15 + 0.75 * h1(n + 15u)), vec3(1.0), 0.45 * (1.0 - t)) * (1.1 - 0.6 * t);
    c = mix(fuego(0.92 - t * 0.5) * 1.1, cv, v); s = 0.0066; a = 0.34 * (1.0 - t * 0.6) * (e < 0.05 ? 0.5 : 1.0);
    float yo = abs(j) < 0.5 ? 1.0 : 0.0, dC = length(o - Cam);
    s *= 1.0 + 0.035 * dC; a *= (0.35 + min(abs(k) * 6.0, 1.0)) * mix(1.0, 0.45, yo);
    a *= ss(0.0, 0.15, q.x * 2.3 - (1.0 - k)) * exp(-dC * 0.012);
    // Now: every other one is out, or is not lit yet.
    float ap = q.y * (1.0 - yo); a *= mix(1.0, 0.05, ap); c = mix(c, vec3(0.30, 0.28, 0.34), ap * 0.7);
    if (yo > 0.5) c = mix(c, TU * (0.5 + dot(c, vec3(0.4))), 0.90);
  }`,
};
