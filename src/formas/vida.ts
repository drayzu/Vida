import type { Forma } from '../motor/enjambre';

/** The forms of the first half: from your light to the first cell, and out to the whole tree. */

/** Your light, alone: a few embers turning round it. */
export const punto: Forma = {
  nombre: 'punto',
  glsl: /* glsl */ `
  void punto(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float t = uT * (0.25 + h.x * 0.4);
    float r = 0.05 + 0.9 * h.y * h.y * h.y;
    p = esf(vec2(h.x, h.z)) * r; p.xz *= rot(t); p.xy *= rot(t * 0.3);
    c = mix(TU, fuego(0.75), step(0.35, h.z)); s = 0.0035;
    a = h.w < 0.0016 ? (0.5 + 0.5 * sin(uT * 1.3 + h.x * 40.0)) * 0.9 * q.x : 0.0;
  }`,
};

export const SDF_CORAZON = /* glsl */ `
  // A real heart's plan, simplified and seen from the front: two ventricles wound round each other
  // down to one tip (to your right, as it is in someone facing you), two atria on top, the aorta's
  // arch, the pulmonary trunk and the great veins. The vessels have no ends: they thin out.
  float vasos(vec3 p) {
    float ao = cap(p, vec3(0.04, 0.30, 0.0), vec3(0.12, 0.92, 0.02), 0.150, 0.135);
    vec3 q = p - vec3(-0.13, 0.92, -0.05); q.xz *= rot(0.35);
    float arco = max(length(vec2(length(q.xy) - 0.25, q.z)) - 0.128, -q.y);
    ao = smin(ao, arco, 0.05);
    ao = smin(ao, cap(p, vec3(-0.37, 0.93, -0.14), vec3(-0.36, 0.20, -0.42), 0.12, 0.10), 0.06);
    ao = smin(ao, cap(p, vec3(-0.02, 1.13, -0.02), vec3(0.08, 1.75, 0.02), 0.062, 0.045), 0.07);
    ao = smin(ao, cap(p, vec3(-0.14, 1.16, -0.05), vec3(-0.15, 1.78, -0.05), 0.050, 0.038), 0.06);
    ao = smin(ao, cap(p, vec3(-0.26, 1.12, -0.08), vec3(-0.40, 1.70, -0.10), 0.052, 0.040), 0.06);
    float pu = cap(p, vec3(0.10, 0.22, 0.30), vec3(-0.13, 0.74, 0.17), 0.170, 0.135);
    pu = smin(pu, cap(p, vec3(-0.13, 0.74, 0.14), vec3(-0.92, 0.92, -0.20), 0.115, 0.06), 0.09);
    pu = smin(pu, cap(p, vec3(-0.08, 0.74, 0.06), vec3(0.86, 0.80, -0.30), 0.10, 0.06), 0.09);
    float ve = cap(p, vec3(0.40, 0.30, -0.10), vec3(0.34, 1.60, -0.10), 0.118, 0.095);
    return min(min(ao, pu), ve);
  }
  /** How far a place is from the groove between the ventricles, where the great artery runs. */
  float surco(vec3 p) {
    vec3 g = vec3(p.x, p.y, p.z * 1.08);
    return cap(g, vec3(-0.12, 0.08, -0.08), vec3(-0.44, -0.74, 0.10), 0.45, 0.185) - cap(g, vec3(0.24, 0.06, 0.16), vec3(-0.30, -0.64, 0.20), 0.36, 0.150);
  }
  float cuerpo(vec3 p) {
    // The left ventricle makes the tip; the right one lies across it in front, with a groove between.
    vec3 g = vec3(p.x, p.y, p.z * 1.08);
    float iz = smin(cap(g, vec3(-0.12, 0.08, -0.08), vec3(-0.44, -0.74, 0.10), 0.45, 0.185), elip(g - vec3(-0.25, -0.26, -0.02), vec3(0.45, 0.56, 0.44)), 0.20);
    float de = smin(cap(g, vec3(0.24, 0.06, 0.16), vec3(-0.30, -0.64, 0.20), 0.36, 0.150), elip(g - vec3(0.13, -0.17, 0.18), vec3(0.42, 0.43, 0.34)), 0.18);
    float v = smin(iz, de, 0.075);
    float ai = elip(p - vec3(-0.36, 0.38, -0.20), vec3(0.27, 0.19, 0.27));
    float ad = elip(p - vec3(0.42, 0.28, 0.02), vec3(0.25, 0.32, 0.29));
    // (An atrium's skin is not smooth: soft folds, like a leaf's edge.)
    float pl = 0.018 * sin(p.y * 24.0 + p.x * 9.0);
    return smin(v, min(ai, ad) + pl, 0.05);
  }
  vec3 frente(vec3 p) { return vec3(-p.x, p.yz); }
  float sdf(vec3 p) { p = frente(p); return smin(cuerpo(p), vasos(p), 0.05); }
  /** 0 … 0.45 the muscle, and how much of an artery runs there; 1 … 2 a vessel, and how near it is to where it thins out. */
  float region(vec3 p) {
    p = frente(p);
    float w;
    if (cuerpo(p) < vasos(p)) {
      // The arteries that feed it: one down the groove, and branches that leave it and fork.
      float s = surco(p) + 0.030 * sin(p.y * 13.0) + 0.05 * (n3(p * 5.0) - 0.5);
      float t = p.y * 0.86 - abs(s) * 0.75 + 0.10 * (n3(p * 4.0 + 9.0) - 0.5);
      float rama = abs(fract(t * 4.3) - 0.5) / 4.3, fina = abs(fract(t * 13.0 + 0.8 * n3(p * 7.0)) - 0.5) / 13.0;
      float k = 1.0 - ss(0.005, 0.024, abs(s));
      k = max(k, 0.8 * (1.0 - ss(0.003, 0.013, rama)) * (1.0 - ss(0.35, 0.75, abs(s))));
      k = max(k, 0.4 * (1.0 - ss(0.002, 0.007, fina)) * ss(0.05, 0.2, abs(s)) * (1.0 - ss(0.3, 0.6, abs(s))));
      w = 0.45 * k * (1.0 - ss(0.10, 0.28, p.y));
    } else w = 1.0 + min(max(ss(1.12, 1.62, p.y), ss(0.40, 0.84, abs(p.x)) * ss(0.55, 0.65, p.y)), 0.999);
    return w;
  }`;

/** Your heart: fibres wound round it, the arteries that feed it, and the heat it gives off.
 * q.x how slow it beats (1: yours); q.y the storm of someone faster around it (0..1). */
export const corazon: Forma = {
  nombre: 'corazon',
  glsl: /* glsl */ `
  uniform sampler2D tCorP, tCorN;
  void corazon(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    ivec2 e = ivec2(id % 1024, (id / 1024) % 1024);
    vec4 P = texelFetch(tCorP, e, 0), N = texelFetch(tCorN, e, 0);
    float T = q.x > 0.5 ? uT * 1.02 : b * 0.11 + 0.02;
    // The wave of a beat starts high and wrings the ventricles from the tip up.
    float onda = latido(T - (0.5 - P.y) * 0.05);
    vec3 n = N.xyz;
    float r = h.x;
    p = P.xyz;
    float apr = onda * (P.w < 0.5 ? 1.0 : -0.35);
    p -= n * apr * 0.055; p.xz *= rot(-apr * 0.10 * (0.4 - p.y));
    // Fibres: the muscle's grain, a helix that turns as it goes in.
    float ang = atan(P.z, P.x), fib = sin(ang * 26.0 + P.y * 30.0 + n3(P.xyz * 5.0) * 5.0);
    float ram2 = 1.0 - ss(0.0, 0.05, abs(n3(P.xyz * 6.5 + 14.0) - 0.5));
    vec3 v = nrm(Cam - p);
    float cara = dot(n, v), borde = pow(1.0 - abs(cara), 2.2);
    // It has a body: a side to the light and a side away from it.
    float lado = 0.5 + 0.5 * dot(n, nrm(vec3(-0.45, 0.65, 0.6)));
    float vaso = P.w > 0.5 ? 1.0 : 0.0, fin = vaso * fract(P.w);
    float art = (1.0 - vaso) * P.w / 0.45;
    float luz = (0.07 + 0.26 * ss(0.2, 1.0, fib) + ram2 * 0.16 * (1.0 - vaso) + vaso * 0.16) * (0.25 + 1.05 * lado * lado) + borde * 0.55 + art * 1.15;
    luz *= 0.62 + 0.95 * onda;
    c = fuego(0.22 + luz * 0.46 + onda * 0.12) * (0.35 + luz);
    if (P.w > 0.5) c = mix(c, vec3(1.0, 0.52, 0.34) * (0.3 + luz), 0.45);
    s = 0.0052; a = (cara < 0.0 ? 0.045 : 1.0) * mix(0.34, 0.27, vaso) * step(0.0, P.w);
    // Where a vessel leaves the picture it comes apart into its own light.
    p += (n * (0.02 + 0.14 * h.y) + flujo(p * 2.0 + uT * 0.12) * 0.10) * fin * fin;
    a *= (1.0 - fin) * (1.0 - fin * h.z);
    if (q.y < 0.001 && h.w > 0.86) {
      // Its heat: slow sparks that leave the skin and go up.
      float vida = fract(h.y + uT * (0.05 + 0.06 * h.x));
      p += n * vida * 0.32 + vec3(0.0, vida * vida * 1.1, 0.0) + flujo(p * 1.4 + uT * 0.15 + h.z * 4.0) * vida * 0.24;
      c = fuego(0.85 - vida * 0.7) * 1.3; s = 0.0045 * (1.0 - vida * 0.5); a = 0.5 * ss(0.0, 0.12, vida) * (1.0 - vida) * step(0.0, P.w);
    }
    if (h.w > 0.52 && q.y > 0.001) {
      // Someone to whom all this is ten days: threads of thought round and round, many turns a second.
      float hilo = floor(h.x * 260.0), k = h.y;
      vec3 eje = esf(h2(uint(hilo) + 11u)); vec3 u1 = nrm(cross(eje, vec3(0.31, 0.83, 0.47))), u2 = cross(eje, u1);
      float R = 1.75 + 2.1 * h1(uint(hilo) + 5u) + 0.10 * sin(k * 30.0 + hilo);
      float vel = 1.3 + 2.2 * h1(uint(hilo) + 9u);
      float cab = fract(uT * vel * 0.35 + h1(uint(hilo) + 3u));
      float cola = fract(cab - k);
      float th = k * TAU;
      vec3 z = (u1 * cos(th) + u2 * sin(th)) * R;
      z.y *= 0.92;
      p = mix(p, z, ss(0.0, 1.0, q.y * 1.6 - h.z * 0.6));
      c = iris(h1(uint(hilo) + 21u) * 0.9 + k * 0.15) * 1.25;
      s = 0.006; a = q.y * (exp(-cola * 9.0) * 1.5 + 0.035);
    }
  }`,
};

/** The Sun, huge and at rest per kilo. q.x: how swollen it is (0 now … 1 as it will be); q.yzw where. */
export const sol: Forma = {
  nombre: 'sol',
  glsl: /* glsl */ `
  void sol(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float R = 5.0 + q.x * 3.2;
    vec3 n = esf(vec2(h.x, h.y));
    vec3 g = n * 9.0 + vec3(0.0, uT * 0.03, 0.0);
    float gr = n3(g + 1.7 * n3(g * 0.7 + uT * 0.05)) * 0.55 + n3(g * 2.6 - uT * 0.06) * 0.3 + n3(g * 6.0) * 0.15;
    float man = ss(0.66, 0.82, n3(n * 3.1 + 7.0));
    vec3 o = q.yzw;
    p = o + n * R;
    float cara = dot(n, nrm(Cam - p));
    float luz = ss(0.32, 0.72, gr) * (1.0 - man * 0.85);
    c = mix(fuego(0.16 + 0.50 * luz), vec3(1.0, 0.10, 0.02) * (0.25 + luz), q.x * 0.6) * (0.10 + luz * 0.95);
    // Its edge: a thin fire standing on it, seen against the dark.
    c += fuego(0.5) * pow(1.0 - sat(cara), 5.0) * 0.9;
    s = 0.0105; a = cara > 0.0 ? 0.42 : 0.0;
    if (h.w > 0.80) {
      // Loops and plumes, following its fields.
      float hilo = floor(h.x * 420.0), k = h.y;
      vec3 d1 = esf(h2(uint(hilo) + 3u)), d2 = nrm(d1 + (h3(uint(hilo) + 8u) - 0.5) * 0.9);
      float al = 0.22 + 0.9 * pow(h1(uint(hilo) + 44u), 4.0);
      vec3 m = nrm(mix(d1, d2, k));
      p = o + m * R * (1.0 + al * 0.42 * k * (1.0 - k) * 4.0 * (1.0 + 0.15 * sin(uT * 0.3 + hilo)) ) + (h3(uint(id)) - 0.5) * 0.035;
      float co = fract(k * 1.5 - uT * 0.09 + h1(uint(hilo)));
      c = mix(fuego(0.42 + 0.3 * co), vec3(1.0, 0.16, 0.05), q.x * 0.5); s = 0.010; a = (0.05 + 0.30 * co * co) * step(-0.15, dot(m, nrm(Cam - p)));
    }
  }`,
};

/**
 * Flames, one behind another. q.x: 0 a row that goes back for ever (the mothers); 1 a crowd on a
 * dark plain (the people). q.y: how far along the row the camera is (flames); q.z its speed; q.w,
 * in the crowd, how far your light has gone.
 */
export const llamas: Forma = {
  nombre: 'llamas',
  glsl: /* glsl */ `
  /** The way the row winds. */
  float cx(float k) { return 1.2 * sin(k * 0.21) + (h1(uint(int(k) + 900)) - 0.5) * 3.4 + (fract(k * 0.5) < 0.25 ? 0.7 : -0.7); }
  void llamas(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float cq = mix(cx(floor(q.y)), cx(floor(q.y) + 1.0), ss(0.0, 1.0, fract(q.y))) * exp(-max(q.z, 0.0) * 0.5); vec3 base; float quien, alto = 1.0, tinte = 0.0, luzL = 1.0;
    if (q.x < 0.5) {
      // Most of the points go to the flames that are near.
      float j = floor(-log(1.0 - h.x * 0.9995) * 8.0);
      quien = floor(q.y) + j - 1.0;
      base = vec3(cx(quien) - cq, 0.0, -(quien - q.y) * 1.6);
      alto = 0.82 + 0.4 * h1(quien * 5.0 + 2.0);
      luzL = exp(-j * 0.035);
      a = 0.10 + 0.012 * j;
    } else {
      float j = floor(h.x * h.x * 420.0);
      quien = j + 3.0;
      float r = j < 0.5 ? 0.0 : 1.15 * sqrt(j) * (0.9 + 0.2 * h1(quien)), an = j * 2.39996 + h1(quien * 7.0) * 0.5;
      base = vec3(cos(an) * r, 0.0, sin(an) * r);
      alto = 0.75 + 0.5 * h1(quien * 5.0 + 2.0);
      tinte = j < 0.5 ? 1.0 : (h1(quien * 11.0) < 0.55 ? ss(0.0, 1.6, q.w - r) * (0.25 + 0.6 * h1(quien * 13.0)) : 0.0);
      a = 0.13 * (0.5 + j * 0.02);
    }
    // One flame: it is fed at the wick, swells, and is drawn up to a point that never holds still.
    float t = fract(h.y + uT * (0.55 + 0.35 * h.z)), T = uT * 1.1 + quien * 3.7;
    float lad = pow(h.z, 0.55);
    float ancho = 0.17 * pow(t + 0.04, 0.42) * pow(1.0 - t, 0.75) * 2.0;
    float an = h.w * TAU + t * 1.3;
    vec3 f = vec3(cos(an) * ancho * lad, t * 0.98, sin(an) * ancho * lad);
    float mece = t * t;
    f.x += (n3(vec3(T * 0.9, t * 1.6 - T * 1.4, quien)) - 0.5) * 0.42 * mece;
    f.z += (n3(vec3(T * 0.8, t * 1.6 - T * 1.4, quien + 9.0)) - 0.5) * 0.34 * mece;
    f *= alto;
    float nucleo = 1.0 - lad;
    c = fuego(0.95 - t * 0.55 - lad * 0.30) * (0.8 + 0.9 * nucleo) * (1.0 - 0.35 * t);
    c = mix(c, vec3(0.12, 0.22, 0.9) * 0.8, ss(0.14, 0.0, t) * 0.7);
    s = 0.0085; a *= ss(0.0, 0.05, t) * (1.0 - t * t) * 1.5;
    float e = fract(h.w * 37.0 + h.x * 11.0);
    if (e < 0.035 && q.x < 0.5) {
      // What goes from each to the next: sparks in an arc, always lit from the other.
      float k = fract(h.y + uT * 0.22 + quien * 0.37);
      vec3 sig = vec3(cx(quien - 1.0) - cq, 0.0, -(quien - 1.0 - q.y) * 1.6);
      f = mix(vec3(0.0, 0.55, 0.0), sig - base + vec3(0.0, 0.22, 0.0), k) + vec3(0.0, sin(k * PI) * 0.36, 0.0) + bola(h3(uint(id))) * (0.02 + 0.20 * sin(k * PI)) + flujo(vec3(quien, k * 2.0, h.w * 40.0) + uT * 0.3) * 0.10 * sin(k * PI);
      float br = pow(h1(uint(id) + 3u), 10.0); c = fuego(0.60 + 0.35 * br) * (0.5 + 5.0 * br); s = 0.005 + 0.007 * br; a = 0.40 * sin(k * PI);
    } else if (e < 0.11) {
      float k = fract(h.y + uT * (0.10 + 0.1 * h.z));
      f = vec3((h.w * 7.0 - floor(h.w * 7.0) - 0.5) * 0.2, 0.7 + k * 1.9, (h.z - 0.5) * 0.2) + flujo(vec3(quien, k * 2.0 - uT * 0.2, h.z * 3.0)) * 0.22 * k;
      c = fuego(0.8 - k * 0.7); s = 0.006; a = 0.22 * (1.0 - k);
    } else if (e > 0.72) {
      // A dark floor, wet: each flame again, upside down, broken by it.
      f.y = -f.y * 0.92; f.x += (n3(vec3(base.xz * 3.0 + f.xz * 6.0, f.y * 9.0 + uT * 0.4)) - 0.5) * 0.20 * (0.3 + t);
      c *= 0.50; a *= 0.8 * (1.0 - t);
    }
    c = mix(c, TU * (0.45 + dot(c, vec3(0.45))) , tinte * 0.85);
    p = base + f;
    // As it speeds up each flame is drawn out along the way: a river of fire.
    p.z += (fract(h.x * 91.0 + h.w * 13.0) - 0.5) * min(q.z * 0.12, 1.3);
    p.y += (n3(vec3(p.z * 0.5, h.x * 9.0, uT * 0.5)) - 0.3) * min(q.z * 0.02, 0.5);
    c *= luzL * (1.0 + (q.x < 0.5 ? min(q.z * 0.45, 2.6) : 0.0));
  }`,
};

export const SDF_PEZ = /* glsl */ `
  float aleta(vec3 p, vec3 o, vec3 d, vec3 u, float largo, float an) {
    // A fin: a thin blade from o along d, wide along u.
    vec3 q = p - o; float x = dot(q, d), y = dot(q, u); vec3 w = cross(d, u); float z = dot(q, w);
    float k = clamp(x / largo, 0.0, 1.0); float an2 = an * (0.35 + 0.9 * k) ;
    return max(max(abs(y - k * k * an * 0.5) - an2, abs(z) - 0.006), max(-x, x - largo * (1.0 - 0.25 * abs(y / an2))));
  }
  float sdf(vec3 p) {
    // Nose at +x, one unit long.
    float x = clamp(p.x + 0.5, 0.0, 1.0);
    float alto = 0.165 * pow(max(1.0 - x, 0.0) + 0.002, 0.52) * pow(x + 0.05, 0.72) * 1.55 + 0.012;
    float gr = alto * 0.52;
    float cu = (length(vec2(p.y / alto, p.z / gr)) - 1.0) * gr * 0.8;
    cu = max(cu, abs(p.x) - 0.5);
    // The tail: two lobes that leave a notch between them.
    float ct = (-p.x - 0.44) / 0.27, ya = abs(p.y);
    float fuera = 0.020 + 0.21 * pow(max(ct, 0.0), 0.62), muesca = 0.22 * pow(max(ct - 0.30, 0.0), 1.4);
    float co = max(max(max(ya - fuera, muesca - ya) * 0.7, abs(p.z) - 0.005), max(-ct, ct - 1.0 + 6.0 * (ya - 0.15) * (ya - 0.15)) * 0.27);
    float d1 = aleta(p, vec3(0.12, 0.10, 0.0), normalize(vec3(-0.90, 0.36, 0.0)), normalize(vec3(-0.36, -0.90, 0.0)), 0.24, 0.06);
    float a1 = aleta(p, vec3(-0.12, -0.085, 0.0), normalize(vec3(-0.8, -0.6, 0.0)), normalize(vec3(-0.6, 0.8, 0.0)), 0.12, 0.05);
    vec3 m = vec3(p.x, p.y, abs(p.z));
    float pe = aleta(m, vec3(0.20, -0.03, 0.06), normalize(vec3(-0.75, -0.30, 0.6)), normalize(vec3(-0.5, 0.8, -0.2)), 0.17, 0.035);
    return min(min(cu, co), min(min(d1, a1), pe));
  }
  float region(vec3 p) {
    float ojo = length(vec3(p.x - 0.385, p.y - 0.025, abs(p.z) - 0.042)) - 0.02;
    if (ojo < 0.012) return 2.0;
    float x = clamp(p.x + 0.5, 0.0, 1.0); float alto = 0.165 * pow(max(1.0 - x, 0.0) + 0.002, 0.52) * pow(x + 0.05, 0.72) * 1.55 + 0.02;
    return abs(p.y) > alto || p.x < -0.47 || abs(p.z) > alto * 0.6 ? 1.0 : 0.0;
  }`;

/** A shoal round a slow whirl. q.x: 0 fish; 1 those who come, sails instead of fish, in a stream
 * between the stars. q.y how close the one we follow is lit. */
export const cardumen: Forma = {
  nombre: 'cardumen',
  glsl: /* glsl */ `
  uniform sampler2D tPezP, tPezN;
  vec3 ruta(float f, float t, vec4 r, float q) {
    if (q < 0.5) {
      // A ring of fish wound on itself, breathing.
      float R = 3.1 + 1.0 * r.y, v = 0.20 + 0.05 * r.z;
      float th = r.x * TAU + t * v, ph = r.w * TAU + t * 0.31 + th * 2.0;
      float gr = (0.35 + 1.05 * sqrt(r.y)) * (0.8 + 0.25 * sin(th * 3.0 + t * 0.35));
      vec3 o = vec3(cos(th) * (R + cos(ph) * gr), sin(ph) * gr * 1.05 + 0.6 * sin(th * 2.0 + t * 0.2), sin(th) * (R + cos(ph) * gr));
      return o;
    }
    // A river of them, bending through the dark.
    float x = mod(r.x * 60.0 + t * (1.6 + 0.35 * r.z), 60.0) - 44.0;
    float gr = 0.6 + 3.4 * r.y, ph = r.w * TAU + x * 0.10 + t * 0.05;
    return vec3(x * 0.9, cos(ph) * gr * 0.62 + 2.1 * sin(x * 0.13 + 0.6), sin(ph) * gr + 3.0 * sin(x * 0.09) + 0.02 * x * x * 0.25);
  }
  void cardumen(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float cu = fract(h.w * 17.0 + h.y * 3.0); bool cerca = cu < 0.38;
    int f = cu < 0.07 ? 0 : cerca ? (id / 7) % 60 : 60 + (id / 7) % 1500;
    vec4 r = vec4(h2(uint(f) + 100u), h2(uint(f) + 9000u));
    float t = f == 0 ? b * 0.5 : uT * 0.75 + b * 0.5, guia = f == 0 ? 1.0 : 0.0;
    if (f == 0) r = q.x < 0.5 ? vec4(0.03, 0.88, 0.5, 0.42) : vec4(0.55, 0.12, 0.5, 0.2);
    vec3 o = ruta(float(f), t, r, q.x), o2 = ruta(float(f), t + 0.06, r, q.x);
    vec3 fw = nrm(o2 - o), up = nrm(vec3(0.0, 1.0, 0.0) - fw * fw.y), si = cross(fw, up);
    if (q.x < 0.5) {
      ivec2 e = ivec2(id % 512, (id / 512) % 512);
      vec4 P = texelFetch(tPezP, e, 0); vec3 n = texelFetch(tPezN, e, 0).xyz;
      float L = 0.60 * (0.75 + 0.5 * h1(uint(f) + 40u)) * (1.0 + guia * 0.35);
      vec3 l = P.xyz;
      float ag = 0.012 + 0.085 * pow(sat(0.45 - l.x), 1.7);
      l.z += sin(l.x * 6.0 + t * 9.0 + r.x * 40.0) * ag;
      p = o + (fw * l.x + up * l.y + si * l.z) * L;
      vec3 N = fw * n.x + up * n.y + si * n.z;
      float cara = dot(N, nrm(Cam - p));
      float esc = P.w < 0.5 ? ss(0.1, 0.9, 0.5 + 0.5 * sin(P.x * 95.0 + 1.6 * sin(P.y * 130.0))) : ss(0.0, 1.0, 0.5 + 0.5 * sin(atan(P.y, -P.x - 0.30) * 60.0));
      // Silver would shine; these carry fire: a line of it along the side, the edges, the eye.
      float lin = exp(-pow((P.y - 0.012) * 60.0, 2.0)) * step(P.w, 0.5);
      float luz = 0.10 + 0.75 * esc * (0.4 + 0.6 * ss(-0.12, 0.14, P.y)) + 0.34 * pow(1.0 - abs(cara), 2.0) + lin * 1.1 + (P.w > 0.5 && P.w < 1.5 ? 0.10 : 0.0) + (P.w > 1.5 ? 2.2 : 0.0);
      c = (mix(vec3(0.13, 0.30, 0.60), vec3(0.55, 0.80, 1.0), sat(luz)) * (0.20 + 0.9 * luz) + fuego(0.6) * lin * 1.3 + fuego(0.8) * (P.w > 1.5 ? 2.0 : 0.0)) * 0.8;
      c = mix(c, fuego(0.75) * (0.4 + luz) * 1.6, guia * q.y);
      s = cerca ? 0.0050 : 0.0072; a = (cara < 0.0 && P.w < 0.5 ? 0.18 : 1.0) * (cerca ? 0.20 : 0.70) * step(0.0, P.w) * (P.w > 0.5 && P.w < 1.5 ? 0.45 : 1.0);
      if (f == 0) { a *= 0.22; s = 0.0044; }
    } else {
      // A sail: eight thin petals round a heart, flat to the light that pushes it.
      float u = pow(h.x * 0.98 + 0.01, 0.62), v = h.y, L = 0.62 * (0.6 + 0.8 * h1(uint(f) + 40u));
      float pet = floor(v * 8.0), vv = fract(v * 8.0) * 2.0 - 1.0; vv = sign(vv) * pow(abs(vv), 0.55);
      float an = (pet + 0.5 + vv * 0.46 * sin(min(u * 1.25, 1.0) * PI * 0.62 + 0.15)) / 8.0 * TAU + t * 0.12;
      float bat = 0.30 * u * u * (1.0 + 0.6 * sin(t * 1.3 + r.x * 30.0 - u * 2.0));
      vec3 l = vec3(-bat, cos(an) * u, sin(an) * u);
      p = o + (fw * l.x + up * l.y + si * l.z) * L;
      float borde = pow(abs(vv), 5.0);
      c = iris(0.15 + 0.5 * h1(uint(f) + 77u) + u * 0.35) * (0.16 + 0.9 * borde + 0.8 * exp(-u * 9.0) + 0.3 * pow(u, 6.0));
      s = cerca ? 0.0052 : 0.010; a = (cerca ? 0.26 : 0.70) * (f == 0 ? 0.15 : 1.0);
      if (fract(h.z * 23.0) < 0.10) { float k = h.x; p = o - fw * k * 2.6 * L + (h3(uint(id)) - 0.5) * 0.05; c = FRIO; s = 0.006; a = 0.10 * (1.0 - k); }
    }
  }`,
};

/** The first cell, and the first time it was passed on. q.x: 0 one … 1 two. */
export const celula: Forma = {
  nombre: 'celula',
  glsl: /* glsl */ `
  void celula(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    float sg = (id & 1) == 0 ? 1.0 : -1.0, d = q.x, sep = d * 0.92 + ss(0.8, 1.0, d) * 0.30;
    float R = mix(1.0, 0.80, d);
    vec3 n = esf(vec2(h.x, h.y)); vec3 cen = vec3(sg * sep, 0.0, 0.0);
    float vivo = 0.030 * sin(uT * 0.9 + n.y * 3.0 + sg) + 0.045 * (n3(n * 2.4 + uT * 0.22 + sg * d) - 0.5);
    float e = fract(h.w * 13.0 + h.z);
    vec3 v = nrm(Cam);
    if (e < 0.52) {
      // The skin: two sheets of oily grains, open here and there by a gate.
      float hoja = step(0.5, h.z) * 0.035;
      p = n * (R + vivo - hoja);
      // The waist: what would cross the middle stays on its side of it.
      float x = p.x * sg + sep; float cint = 0.03 + 0.22 * d; float m = ss(0.0, 0.30, d), oculta = x < 0.0 ? 1.0 - ss(0.0, 0.16, m) * (1.0 - ss(0.78, 1.0, m)) : 1.0; x = x < cint ? mix(x, cint * exp((x - cint) * 1.3), m) : x;
      p.x = x * sg;
      float cara = abs(dot(nrm(p - cen * 0.7), nrm(Cam - p)));
      float grano = n3(n * 34.0 + uT * 0.12), puer = ss(0.74, 0.80, n3(n * 6.5 + 3.0));
      float borde = pow(1.0 - cara, 3.0);
      c = mix(vec3(0.16, 0.36, 0.72), vec3(0.42, 0.72, 1.0), grano) * (0.10 + 0.22 * ss(0.5, 0.75, grano) + 1.05 * borde);
      c = mix(c, fuego(0.7) * 1.2, puer * 0.8);
      s = 0.0066; a = 0.55 * oculta;
    } else if (e < 0.74) {
      // Its writing: one closed thread, wound many times.
      float k = h.x * TAU, m = floor(h.y * 3.0);
      float ra = 0.27 + 0.13 * cos(k * 21.0); vec3 w = vec3(cos(k * 34.0) * ra, sin(k * 21.0) * 0.24, sin(k * 34.0) * ra) * R * (0.8 + 0.18 * m);
      w.xy *= rot(uT * 0.05 + m * 1.05); w.yz *= rot(0.5 + m * 1.05);
      float he = k * 420.0; vec3 lado = nrm(vec3(sin(he), cos(he), sin(he + 1.0)));
      p = cen + w + lado * 0.013 * (h.z > 0.5 ? 1.0 : -1.0);
      float corre = pow(0.5 + 0.5 * sin(k * 5.0 - uT * 1.3), 8.0);
      c = fuego(0.58 + 0.35 * corre) * (0.40 + 1.2 * corre); s = 0.0052; a = 0.42;
    } else if (e < 0.90) {
      // Inside, everything moving: thousands of small machines.
      p = cen + bola(vec3(h.x, h.y, h.z)) * R * 0.90; p += flujo(p * 3.0 + uT * 0.3) * 0.06;
      { float xx = p.x * sg; p.x = mix(xx, abs(xx), ss(0.0, 0.3, d)) * sg; }
      float br = pow(h1(uint(id) + 5u), 6.0);
      c = mix(vec3(0.95, 0.42, 0.22), vec3(0.95, 0.75, 0.55), h.w) * (0.20 + 1.6 * br); s = 0.0055 + 0.012 * br; a = 0.34;
    } else {
      // The warm water it came from: minerals that rise.
      float k = fract(h.y + uT * 0.012 * (0.5 + h.x));
      p = vec3((h.x - 0.5) * 15.0, k * 12.0 - 6.0, (h.z - 0.5) * 13.0 - 2.0) + flujo(vec3(h.x * 9.0, k * 5.0, h.z * 9.0) + uT * 0.05) * 0.5;
      c = mix(vec3(0.26, 0.42, 0.62), fuego(0.45), step(0.8, h.w * 10.0 - floor(h.w * 10.0))) * 0.8; s = 0.009; a = 0.34 * sin(k * PI);
    }
  }`,
};

/** The whole tree, from the first cell out. q.x how far it has grown (levels); q.y the light left on
 * the branches that ended; q.z how lit your own line is. */
export const arbol: Forma = {
  nombre: 'arbol',
  glsl: /* glsl */ `
  void arbol(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out float s, out float a) {
    bool tuya = fract(h.w * 29.0 + h.x * 3.0) < 0.05;
    const float NIV = 12.0;
    float t = (tuya ? h.x : pow(h.x, 0.50)) * NIV;
    uint rama = 1u, bits = uh(uint(id) * 3u + 1u);
    vec3 o = vec3(0.0), d = nrm(vec3(0.25, 0.9, 0.35)); if (!tuya) { uint k0 = bits % 9u; bits /= 9u; rama = 2u + k0; if (k0 > 0u) d = esf(h2(k0 * 31u + 4u)); }
    float largo = 0.42, fin = NIV, viva = 1.0; vec3 dp = d;
    p = o;
    for (int i = 0; i < 12; i++) {
      float f = float(i);
      float tr = clamp(t - f, 0.0, 1.0);
      // Each stretch leaves along the last one and bends to its own way.
      vec3 az = h3(rama * 7u + 3u) - 0.5;
      vec3 dn = nrm(d + az * (1.25 - f * 0.03) + nrm(o + d * 0.01) * 0.55 * ss(0.0, 4.0, f));
      p = o + mix(d, dn, tr * 0.6) * largo * tr;
      dp = dn;
      if (t < f + 1.0) break;
      o = o + mix(d, dn, 0.6) * largo; d = dn; largo *= 0.90;
      bool yo = rama == 1u;
      if (yo && tuya) { rama = 1u; }
      else { uint z = bits & 1u; bits >>= 1; rama = uh(rama * 2u + z + 77u) | 2u;
        if (h1(rama + 13u) < 0.10 + 0.016 * f && fin > f + 1.0) { fin = f + 1.0 + 0.8 * h1(rama + 19u); viva = 0.0; } }
    }
    float muerta = step(fin, t);
    float frente = exp(-pow((t - q.x) * 1.5, 2.0));
    float k = t / NIV;
    // How thick the bundle is, and the fire that runs along it.
    p += (h3(uint(id) + 3u) - 0.5) * (0.020 * (1.0 - k) + 0.006) * (tuya ? 0.45 : 1.0);
    p += flujo(p * 1.3 + uT * 0.10) * 0.018 * k;
    float corre = pow(0.5 + 0.5 * sin(t * 3.4 - uT * 1.9 + float(rama % 97u)), 6.0);
    c = mix(fuego(0.66 - k * 0.12), mix(fuego(0.5), vec3(0.75, 0.34, 0.60), 0.35), k * 0.6) * (0.20 + 0.45 * corre);
    c = viva > 0.5 ? c * (1.0 + 2.4 * ss(0.82, 1.0, k)) : mix(vec3(0.16, 0.12, 0.14) * 0.55, c * 0.55, q.y);
    c += fuego(1.0) * frente * 1.5 * (1.0 - muerta);
    s = mix(0.0095, 0.0062, k); a = (1.0 - muerta) * step(t, q.x) * mix(0.30, 0.55, k);
    if (tuya) { c = mix(c, vec3(1.0, 0.90, 0.76) * (0.7 + 1.8 * corre), q.z); a = step(t, q.x) * mix(a, 0.17, q.z); }
  }`,
};
