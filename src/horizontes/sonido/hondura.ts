import { azar, desdeEspectro, type Azar } from './fft';

/**
 * Abismo's own sounds (not in horizontes-sonido yet): the water deep down, a voice that calls from
 * far away, a sperm whale's click (they do not sing: they click), and something huge going past.
 */

export interface Tabla {
  L: Float32Array;
  R: Float32Array;
  raiz: number;
  lazo: boolean;
}

const TAU = 2 * Math.PI;
const lp = (f: number, fc: number, orden = 2) => 1 / Math.sqrt(1 + Math.pow(f / fc, 2 * orden));
const hp = (f: number, fc: number, orden = 2) => 1 / Math.sqrt(1 + Math.pow(fc / f, 2 * orden));
const gauss = (x: number, c: number, b: number) => Math.exp(-(((x - c) / b) ** 2));
const suave = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export const TEXTURAS_HONDAS: Record<string, (sr: number) => Tabla> = {
  /** The water a thousand metres down: a soft, dark hush that comes and goes, with nothing much under 135 Hz (a held bass is dread). */
  profundo: (sr) => {
    const corto = 1 << 18;
    const n = 1 << 20;
    const forma = (f: number) => Math.pow(f, -0.85) * hp(f, 135, 3) * lp(f, 620, 2);
    const mag = new Float64Array(corto / 2 + 1);
    for (let i = 1; i < corto / 2; i++) mag[i] = forma((i * sr) / corto);
    const r = azar(211);
    const a = desdeEspectro(mag, corto, r);
    const b = desdeEspectro(mag, corto, r);
    const L = new Float32Array(n);
    const R = new Float32Array(n);
    let s = 0;
    for (let i = 0; i < n; i++) {
      const x = (TAU * i) / n;
      const e = 0.68 + 0.2 * Math.sin(2 * x + 1) + 0.12 * Math.sin(5 * x + 4);
      const q = 0.68 + 0.2 * Math.sin(2 * x + 2.2) + 0.12 * Math.sin(3 * x);
      L[i] = a[i % corto] * e;
      R[i] = b[i % corto] * q;
      s += L[i] * L[i] + R[i] * R[i];
    }
    const k = 0.12 / Math.sqrt(s / (2 * n));
    for (let i = 0; i < n; i++) {
      L[i] *= k;
      R[i] *= k;
    }
    return { L, R, raiz: 0, lazo: true };
  },
};

function golpeado(sr: number, largo: number, voz: (t: number) => [number, number]): Tabla {
  const n = Math.floor(largo * sr);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let pico = 1e-9;
  for (let i = 0; i < n; i++) {
    const [l, r] = voz(i / sr);
    const cola = Math.min(1, (n - i) / (0.03 * sr));
    L[i] = l * cola;
    R[i] = r * cola;
    pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]));
  }
  for (let i = 0; i < n; i++) {
    L[i] *= 0.5 / pico;
    R[i] *= 0.5 / pico;
  }
  return { L, R, raiz: 0, lazo: false };
}

export const GOLPES_HONDOS: Record<string, (sr: number, f: number, r: Azar) => Tabla> = {
  /**
   * Someone calling, a very long way off: one breath on «oo», two notes, the second a fourth lower.
   * They are your own two notes (A, D) the other way round.
   */
  llamada: (sr, f, r) => {
    const armonicos = Array.from({ length: 18 }, (_, i) => i + 1);
    let ph = 0;
    let soplo = 0;
    return golpeado(sr, 5.6, (t) => {
      const nota = f * (0.95 + 0.05 * suave(0, 0.3, t)) * Math.pow(2, (-5 / 12) * suave(1.7, 2.25, t));
      const vib = 1 + 0.006 * suave(0.8, 1.6, t) * Math.sin(TAU * 4.9 * t) + 0.002 * Math.sin(TAU * 1.3 * t + 1);
      const fi = nota * vib;
      ph += (TAU * fi) / sr;
      const env = suave(0, 0.45, t) * (1 - suave(3.4, 5.5, t)) * (1 - 0.3 * gauss(t, 2, 0.22));
      soplo += 0.06 * (r.normal() - soplo);
      let l = 0;
      let d = 0;
      for (const k of armonicos) {
        const fk = fi * k;
        if (fk > 5000) break;
        const a = Math.pow(k, -0.9) * (0.12 + gauss(fk, 420, 150) + 0.5 * gauss(fk, 800, 170) + 0.06 * gauss(fk, 2600, 300));
        l += a * Math.sin(k * ph);
        d += a * Math.sin(k * ph + 0.35 * k);
      }
      const aire = 0.12 * soplo;
      return [env * (l + aire), env * (d + aire)];
    });
  },
  /** A sperm whale's click: a few pulses some milliseconds apart (the sound going up and down its head), each a short burst. */
  clic: (sr, f, r) => {
    let previo = 0;
    return golpeado(sr, 0.35, (t) => {
      const x = r.normal();
      const y = x - 0.55 * previo;
      previo = x;
      let e = 0;
      for (let k = 0; k < 4; k++) {
        const d = t - k * 0.0068;
        if (d >= 0) e += Math.pow(0.42, k) * Math.min(1, d / 0.0003) * Math.exp(-d / 0.0011);
      }
      const cuerpo = 0.55 * Math.min(1, t / 0.002) * Math.exp(-t / 0.022) * Math.sin(TAU * f * t);
      const s = 0.8 * e * y + cuerpo;
      return [s, s];
    });
  },
  /** Something huge going past: the water it moves, swelling and thinning from one side to the other. */
  masa: (sr, f, r) => {
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    return golpeado(sr, 9, (t) => {
      const u = t / 9;
      const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 2);
      const g = 1 - Math.exp((-TAU * f * (0.6 + 1.2 * env)) / sr);
      a += g * (r.normal() - a);
      b += g * (a - b);
      c += g * (r.normal() - c);
      d += g * (c - d);
      const pan = 0.25 + 0.5 * u;
      return [env * (0.8 * b + 0.2 * d) * Math.sqrt(1 - pan), env * (0.8 * d + 0.2 * b) * Math.sqrt(pan)];
    });
  },
};
