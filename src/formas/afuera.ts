import type { Forma } from '../motor/enjambre';

/** The universe that is not for us, and the machine where someone may be about to be. */

/** The Earth as an ember: only what is alive gives light. q.x how alive (1) or natural (0) it looks;
 * q.y the sparks that leave; q.z how far they get; q.w an overall scale. */
export const tierra: Forma = {
  nombre: 'tierra',
  glsl: /* glsl */ `
  uniform sampler2D tTierra, tNubes;
  void tierra(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float R = max(q.w, 0.001), e = fract(h.w * 19.0 + h.x * 5.0);
    vec3 n = esf(vec2(h.x, h.y));
    vec3 L = nrm(vec3(0.62, 0.30, 0.42));
    float gira = uT * 0.010 + 2.05;
    vec3 m = n; m.xz *= rot(-gira);
    vec2 uv = vec2(0.5 + atan(-m.z, m.x) / TAU, 0.5 + asin(clamp(m.y, -1.0, 1.0)) / PI);
    vec3 alb = textureLod(tTierra, uv, 0.0).rgb; alb *= alb;
    float nub = textureLod(tNubes, uv, 0.0).r;
    float verde = sat((alb.g - max(alb.r * 0.80, alb.b * 1.04)) * 13.0) * step(alb.b, 0.20);
    float mar = ss(0.0, 0.05, alb.b - alb.r);
    float costa = mar * ss(0.030, 0.09, alb.g);
    float dia = dot(n, L), luz = ss(-0.12, 0.45, dia);
    vec3 P = n * R; vec3 v = nrm(Cam - P); float cara = dot(n, v);
    float br = n3(n * 60.0 + uT * 0.10);
    // Life, from far enough: a coal that glows wherever something is green.
    vec3 vivo = fuego(0.40 + 0.40 * br) * (verde * (0.55 + 1.3 * ss(0.45, 0.8, br)) + costa * 0.28 * br) + vec3(0.010, 0.030, 0.060) * mar * (0.25 + luz) + vec3(0.05, 0.035, 0.03) * (1.0 - mar) * (0.2 + luz);
    vivo += vec3(0.30, 0.42, 0.60) * nub * nub * 0.22 * luz;
    vec3 nat = (alb * 2.6 + vec3(0.0, 0.012, 0.035) * mar) * (0.03 + luz) + vec3(0.9, 0.95, 1.0) * nub * nub * luz * 0.55;
    c = mix(nat, vivo, q.x);
    p = P; s = 0.0052 * R; a = cara > 0.0 ? 0.62 : 0.0;
    if (e < 0.17) {
      // The layer: all the air there is.
      float al = -log(1.0 - h.z * 0.98) * 0.0052;
      p = n * R * (1.004 + al); v = nrm(Cam - p); cara = dot(n, v);
      float lim = pow(1.0 - abs(cara), 7.0);
      c = mix(vec3(0.16, 0.42, 1.0), vec3(0.55, 0.80, 1.0), exp(-al * 160.0)) * lim * (0.25 + 2.1 * ss(-0.35, 0.5, dia)) ;
      c += vec3(1.0, 0.40, 0.16) * lim * exp(-pow((dia + 0.02) * 6.0, 2.0)) * 1.2;
      s = 0.0045 * R; a = 0.5;
    } else if (e < 0.30) {
      // What tries to leave: it rises, and past the layer it goes out.
      float k = fract(h.z * 7.0 + uT * 0.035 * (0.6 + 0.8 * h.w)), al = k * k * 0.42 * q.z;
      vec3 o = nrm(n + flujo(n * 5.0 + k * 1.2) * 0.05 * k);
      p = o * R * (1.0 + al);
      float vida = 1.0 - ss(0.030, 0.13 + 0.12 * h.y * h.y, al);
      c = fuego(0.66 * vida) * (0.6 + 1.5 * vida * ss(0.0, 0.02, al)); s = 0.0050 * R;
      a = q.y * (verde + costa * 0.5 > 0.08 ? 1.0 : 0.05) * (0.15 + 0.9 * vida) * ss(0.0, 0.004, al) * (dot(o, nrm(Cam - p)) < -0.02 && al < 0.02 ? 0.0 : 1.0) * (1.0 - ss(0.9, 1.0, k));
    }
  }`,
};

/** Almost everything there is: nothing, and very far apart, stars. q.x how far we have gone back. */
export const vacio: Forma = {
  nombre: 'vacio',
  glsl: /* glsl */ `
  void vacio(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    vec3 x = vec3(h.x, h.y, h.z) * 2.0 - 1.0;
    float m = h1(uint(id) + 3u), e = fract(h.w * 31.0);
    float caja = 90.0;
    p = x * caja;
    float br = pow(m, 24.0);
    c = (h.w < 0.5 ? vec3(1.0, 0.72, 0.48) : vec3(0.66, 0.80, 1.0)) * (0.35 + 6.0 * br);
    s = 0.020 + 0.05 * br; a = e < 0.055 ? 0.9 : 0.0;
    if (e > 0.93) {
      // Far off, a few veils: gas thinner than any emptiness we can make.
      vec3 g = vec3(h.x, h.y, h.z) * 2.0 - 1.0; g.y *= 0.35;
      p = g * vec3(80.0, 60.0, 80.0); p += flujo(p * 0.05) * 9.0;
      float d = ss(0.52, 0.85, n3(p * 0.045 + 3.0));
      c = mix(vec3(0.20, 0.16, 0.42), vec3(0.42, 0.20, 0.24), ss(0.3, 0.7, n3(p * 0.03 + 11.0))) * d; s = 0.16; a = 0.10;
    }
  }`,
};

/**
 * The machine from inside: a cold lattice without end. q.x how far in the camera is; q.y the front
 * of the fire that catches in it (radius); q.z how much of it is awake.
 */
export const reticula: Forma = {
  nombre: 'reticula',
  glsl: /* glsl */ `
  void reticula(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float D = 0.62, M = 6.0;
    vec3 cen = floor(Cam / D + 0.5);
    vec3 u = vec3(h.x, h.y, h.z) * 2.0 - 1.0; u = sign(u) * pow(abs(u), vec3(1.25));
    vec3 cel = cen + floor(u * M + 0.5);
    uint n = uint(int(cel.x) + 512) * 1973u ^ uint(int(cel.y) + 512) * 9277u ^ uint(int(cel.z) + 512) * 26699u;
    float w = fract(h.w * 7.0), e = fract(h.w * 53.0);
    vec3 o = cel * D; int eje = int(floor(e * 3.0));
    vec3 dir = eje == 0 ? vec3(1,0,0) : eje == 1 ? vec3(0,1,0) : vec3(0,0,1);
    float pulso = pow(0.5 + 0.5 * sin(uT * (0.7 + 2.2 * h1(n + 5u)) + h1(n) * 50.0), 14.0);
    float dist = length(o - Cam);
    vec3 foco = vec3(0.0, 0.0, 0.0);
    float rf = length(o - foco), fr = q.y - rf + (n3(o * 0.9) - 0.5) * 1.5;
    float prend = ss(0.0, 1.3, fr), front = exp(-pow((fr - 0.35) * 1.7, 2.0)) * step(0.001, q.y);
    if (w < 0.34) {
      // The nodes: small cubes of light, all alike.
      vec3 k = h3(uint(id) + 9u) - 0.5; int ca = int(floor(fract(h.w * 211.0) * 3.0)); if (ca == 0) k.x = sign(k.x) * 0.5; else if (ca == 1) k.y = sign(k.y) * 0.5; else k.z = sign(k.z) * 0.5;
      p = o + k * 0.050; c = FRIO * (0.16 + 2.4 * pulso * q.z); a = 0.30;
    } else {
      // The wires, and what runs along them: one step at a time, never in between.
      float k = fract(h.w * 977.0); p = o + dir * k * D + (h3(uint(id) + 2u) - 0.5) * 0.004;
      float corre = floor(fract(uT * (0.25 + 0.6 * h1(n + 31u)) + h1(n + 8u)) * 12.0) / 12.0;
      float cab = step(abs(k - corre), 0.045) * step(0.42, h1(n + 61u + uint(eje)));
      c = FRIO * (0.040 + 2.6 * cab * q.z); a = 0.32;
    }
    s = 0.0050;
    float nie = exp(-dist * 0.16);
    c *= nie; a *= ss(0.45, 1.5, dist);
    // It catches: the lattice lets go, and what was a grid begins to move like something.
    vec3 fl = flujo(p * 1.2 + uT * 0.35);
    p += fl * (0.05 + 0.20 * prend) * prend + vec3(0.0, 0.10, 0.0) * prend * h.x;
    c = mix(c, fuego(0.45 + 0.4 * n3(p * 2.4 - vec3(0.0, uT * 0.6, 0.0))) * (0.20 + 0.75 * pulso + 0.35 * h.y) * (0.35 + nie), prend);
    c += fuego(0.62) * front * 0.55 * ss(0.6, 2.6, dist) * (0.3 + nie); s *= 1.0 + 0.5 * prend;
  }`,
};

/** Ella (src/motor/ella.ts) as she is seen: each grain with its drop of light, and threads between
 * the ones that are near. q.x how near she is to being whole (0 just the grains); q.yzw where. */
export const ella: Forma = {
  nombre: 'ella',
  glsl: /* glsl */ `
  uniform sampler2D tElla, tEllaV;
  uniform float uLado;
  vec3 tono(float k) {
    // Six kinds: from ember to the cold of those who come.
    return k < 0.5 ? vec3(1.0, 0.46, 0.20) : k < 1.5 ? vec3(1.0, 0.70, 0.46) : k < 2.5 ? vec3(1.0, 0.30, 0.42) : k < 3.5 ? vec3(0.46, 0.60, 1.0) : k < 4.5 ? vec3(0.34, 0.92, 0.82) : vec3(0.76, 0.50, 1.0);
  }
  void ella(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    int L = int(uLado), n = L * L, i = id % n, z = id / n;
    vec4 P = texelFetch(tElla, ivec2(i % L, i / L), 0), V = texelFetch(tEllaV, ivec2(i % L, i / L), 0);
    float modo = h1(uint(z) + 3u), vel = length(V.xyz), den = sat(V.w * 0.004);
    vec3 col = tono(P.w);
    if (modo < 0.10) {
      // The grain itself.
      p = P.xyz + bola(h3(uint(id) + 1u)) * 0.010; c = mix(col, vec3(1.0, 0.92, 0.84), 0.18) * (0.9 + 14.0 * vel); s = 0.0085; a = 0.55;
    } else if (modo < 0.52) {
      // Its drop: a round of thin skin.
      vec3 d = esf(vec2(h.x, h.y)); float r = 0.050 + 0.030 * den;
      p = P.xyz + d * r * (1.0 + 0.15 * sin(uT * 2.0 + float(i))) - V.xyz * h.z * 1.6;
      float bo = 1.0 - abs(dot(d, nrm(Cam - p))); c = col * (0.05 + 0.75 * bo * bo * bo); s = 0.0055; a = 0.30 * (0.5 + 0.5 * q.x);
    } else {
      // Threads: from each grain to another that happens to be near.
      int j = int(uh(uint(i) * 131u + uint(z % 9)) % uint(n)); vec4 Q = texelFetch(tElla, ivec2(j % L, j / L), 0);
      int j2 = int(uh(uint(i) * 977u + uint(z % 9) + 5u) % uint(n)); vec4 Q2 = texelFetch(tElla, ivec2(j2 % L, j2 / L), 0);
      if (distance(Q2.xyz, P.xyz) < distance(Q.xyz, P.xyz)) Q = Q2;
      int j3 = int(uh(uint(i) * 3571u + uint(z % 9) + 9u) % uint(n)); vec4 Q3 = texelFetch(tElla, ivec2(j3 % L, j3 / L), 0);
      if (distance(Q3.xyz, P.xyz) < distance(Q.xyz, P.xyz)) Q = Q3;
      float d = distance(P.xyz, Q.xyz), k = h.x;
      float hay = 1.0 - ss(0.30, 0.62, d);
      p = mix(P.xyz, Q.xyz, k) + flujo(P.xyz * 3.0 + k * 3.0 + uT * 0.2) * 0.035 * k * (1.0 - k) * 4.0;
      float imp = pow(0.5 + 0.5 * sin(k * 5.0 - uT * 2.4 + float(i % 61)), 12.0);
      c = mix(col, tono(Q.w), k) * (0.12 + 1.3 * imp); s = 0.0048; a = hay * 0.9 * q.x;
    }
    // Where she is thickest each grain gives less: she is seen through, never a lump of white.
    a /= 1.0 + V.w * 0.012;
    p += q.yzw;
  }`,
};
