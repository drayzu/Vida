import * as THREE from 'three';
import { clamp, smoothstep as ss } from './engine/math';
import type { Forma, Paso } from './motor/enjambre';
import type { Cielo, Luz } from './motor/luces';
import { arbol, cardumen, celula, corazon, llamas, punto, sol } from './formas/vida';
import { ella, reticula, tierra, vacio } from './formas/afuera';
import { giroide, linea, jardin, mar, vela } from './formas/vienen';
import { agua, anillos, cerebro, copias, enjambreSolar } from './formas/siete';

/**
 * The journey: which form the swarm is at each beat, and from where it is seen. Every number here is
 * a function of the beat alone, so any beat can be drawn on its own.
 *
 * A stretch begins when the swarm starts to leave the form before it (`paso`); its own beats (`b`)
 * count from there. Each has its own origin in the world, so the camera never has to jump.
 */

export type V3 = [number, number, number];
/** beat, camera, what it looks at, lens (degrees), how open the lens is (blur out of focus). */
type Clave = [b: number, cam: V3, mira: V3, fov: number, ap: number];

export interface Tramo {
  id: string;
  forma: Forma;
  /** Journey beat at which the swarm starts to become this. */
  desde: number;
  paso: Paso;
  origen?: V3;
  via: Clave[];
  q?: (b: number) => [number, number, number, number];
  gana?: number;
  cielo: Cielo;
  /** Big soft lights (local), at beat b and ambient seconds t. */
  luces?: (b: number, t: number) => Luz[];
  /** Your light: where (local) and how strong; hidden if absent. */
  tu?: (b: number, t: number) => [number, number, number, number];
  /** Bloom: strength, radius, threshold; exposure. */
  film?: [number, number, number, number];
}

export const FIN = 420;

const ECOS: Record<string, number> = { espacio: 0.0714, tiempoeco: 0.0673, destino: 0.003, mente: 0.0546, abismo: 0.148, infinito: 0.5, };
const NEGRO: Cielo = { arriba: [0.0012, 0.0014, 0.0024], abajo: [0.0014, 0.0011, 0.0012], nube: 0, estrellas: 0 };
const TIBIO: Cielo = { arriba: [0.0022, 0.0013, 0.0016], abajo: [0.007, 0.0028, 0.0018], nube: 0.5, estrellas: 0 };
const AZUL: Cielo = { arriba: [0.0016, 0.0040, 0.0105], abajo: [0.0012, 0.0016, 0.0050], nube: 0.7, estrellas: 0 };
const ESTRELLAS: Cielo = { arriba: [0.0016, 0.0018, 0.0042], abajo: [0.0020, 0.0012, 0.0022], nube: 0.5, estrellas: 0.55 };
const VIOLETA: Cielo = { arriba: [0.0050, 0.0026, 0.0120], abajo: [0.0020, 0.0034, 0.0090], nube: 1.0, estrellas: 0.30 };

/** A flat ramp for the growth of things: 0 before a, 1 after b. */
const r = (a: number, b: number, x: number) => clamp((x - a) / (b - a), 0, 1);

// ---- What the shaders compute that the page also needs (the same sums).

const uh = (x: number) => {
  x = Math.imul((x ^ (x >>> 16)) >>> 0, 0x7feb352d) >>> 0;
  x = Math.imul((x ^ (x >>> 15)) >>> 0, 0x846ca68b) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
};
const h1 = (n: number) => (uh(n >>> 0) >>> 8) / 16777216;
/** Your own branch of the tree, node by node. */
const RAMA: THREE.Vector3[] = (() => {
  const o = new THREE.Vector3();
  let d = new THREE.Vector3(0.25, 0.9, 0.35).normalize();
  const az = new THREE.Vector3(h1(10 * 3 + 5), h1(10 * 3 + 71), h1(10 * 3 + 333)).subScalar(0.5);
  const out = [o.clone()];
  let largo = 0.42;
  for (let f = 0; f < 12; f++) {
    const n = o.clone().addScaledVector(d, 0.01).normalize();
    const dn = d.clone().addScaledVector(az, 1.25 - f * 0.03).addScaledVector(n, 0.55 * ss(0, 4, f)).normalize();
    o.addScaledVector(d.clone().lerp(dn, 0.6), largo);
    out.push(o.clone());
    d = dn;
    largo *= 0.9;
  }
  return out;
})();
const PUNTA = RAMA[12];
const enPunta = (k: number, y = 0): V3 => [PUNTA.x * k, PUNTA.y * k + y, PUNTA.z * k];

/** The line of all who carried it (k −1 … 1). */
export const hebra = (k: number): V3 => [5.5 * Math.sin(k * 1.9), 1.7 * Math.sin(k * 1.5), k * 60];
const FINAL = hebra(1);
const O_LINEA: V3 = [-FINAL[0], -FINAL[1], -FINAL[2]];
const junto = (k: number, x: number, y: number, z: number): V3 => { const h = hebra(k); return [h[0] + x, h[1] + y, h[2] + z]; };

/** Where the fish we follow is at beat b of its stretch. */
function pez(b: number): V3 {
  const t = b * 0.5, [rx, ry, rz, rw] = [0.03, 0.88, 0.5, 0.42];
  const R = 3.1 + ry, v = 0.2 + 0.05 * rz, th = rx * 2 * Math.PI + t * v, ph = rw * 2 * Math.PI + t * 0.31 + th * 2;
  const gr = (0.35 + 1.05 * Math.sqrt(ry)) * (0.8 + 0.25 * Math.sin(th * 3 + t * 0.35));
  return [Math.cos(th) * (R + Math.cos(ph) * gr), Math.sin(ph) * gr * 1.05 + 0.6 * Math.sin(th * 2 + t * 0.2), Math.sin(th) * (R + Math.cos(ph) * gr)];
}
const PEZ = [0, 3, 6, 9, 12, 15].map(pez);

/** An ember: small, warm, never quite still. */
const ascua = (k: number, t: number, p: V3): Luz => { const f = k * (0.9 + 0.12 * Math.sin(t * 7) + 0.07 * Math.sin(t * 11.3)); return { p, r: 0.022, c: [1.9 * f, 0.95 * f, 0.42 * f] }; };

const fila = (b: number) => 0.3 * b + 0.05 * (Math.exp(Math.max(b - 9, 0) * 0.55) - 1);

export const TRAMOS: Tramo[] = [
  {
    id: 'punto', forma: punto, desde: 0, paso: { dura: 0 },
    // (It starts a little high, clear of the words that say how to begin.)
    via: [[0, [0, 0, 6.6], [0, -0.62, 0], 38, 0], [3, [0, 0, 5.9], [0, -0.08, 0], 38, 0], [8, [0, 0, 5.2], [0, 0, 0], 38, 0]],
    q: () => [1, 0, 0, 0],
    cielo: NEGRO, tu: (_, t) => [0, 0, 0, 1.15 + 0.35 * Math.sin(t * 1.35)],
  },
  {
    id: 'corazon', gana: 0.066, forma: corazon, desde: 7, paso: { dura: 5, reparto: 0.9, barre: 0.9, grano: 0.7, brasa: 0.3, orden: 'centro' },
    via: [[0, [0, 0, 5.2], [0, 0, 0], 38, 0.004], [4, [0.6, 0.35, 5.6], [-0.1, 0.25, 0], 38, 0.012], [9, [2.3, 0.5, 3.9], [-0.25, 0.25, 0], 38, 0.02], [13, [2.2, 0.1, 3.0], [-0.1, 0.05, 0], 38, 0.03], [17, [0.4, 0, 6], [0, 0, 0], 38, 0.01]],
    q: () => [1, 0, 0, 0],
    cielo: TIBIO, tu: (b, t) => [0, 0, 0, (1.2 - 0.95 * r(1, 5, b)) * (1 + 0.2 * Math.sin(t * 6.4))],
    film: [0.55, 0.6, 0.16, 1.1],
  },
  {
    id: 'sol', gana: 0.652, forma: sol, desde: 19, paso: { dura: 4.5, reparto: 1.1, barre: 1.6, grano: 0.35, brasa: 0.3 },
    via: [[0, [0.4, 0, 6], [0, 0, 0], 38, 0.006], [5, [0.3, 0, 6.4], [0, 0, -1], 40, 0.006], [12, [-0.3, 0.1, 5.4], [0, 0, -1], 40, 0.006]],
    q: () => [0, -5.0, 1.2, -7.5],
    cielo: { arriba: [0.004, 0.0018, 0.0014], abajo: [0.0025, 0.0012, 0.0012], nube: 0.4, estrellas: 0.1 },
    luces: (b, t) => [{ p: [1.55, -0.35, 1.0], r: 0.045 * (1 + 0.06 * Math.sin(t * 6.4)), c: [3.2 * r(1.5, 4.5, b), 1.55 * r(1.5, 4.5, b), 0.75 * r(1.5, 4.5, b)], rayos: 1 }],
    tu: (b) => [1.55 * r(0, 4, b), -0.35 * r(0, 4, b), r(0, 4, b), 0.35 * (1 - r(3, 5, b))],
    film: [0.6, 0.7, 0.16, 1.05],
  },
  {
    id: 'llamas', gana: 0.0418, forma: llamas, desde: 28.6, paso: { dura: 4, reparto: 1.0, barre: 0.9, grano: 0.5, brasa: 0.3, orden: 'borde' },
    via: [[0, [-0.2, 0.2, 5], [0, 0, 0], 40, 0.012], [4, [0.9, 0.62, 3.4], [0.35, 0.5, -0.5], 42, 0.010], [9, [1.1, 1.0, 3.2], [0.4, 0.45, -3], 46, 0.007], [14, [0.7, 0.95, 2.8], [0.2, 0.55, -5], 56, 0.004], [21, [0.1, 0.80, 2.2], [0, 0.65, -7], 74, 0.003], [25, [0.0, 1.0, 3.0], [0, 0.5, -6], 62, 0.002]],
    q: (b) => [0, fila(b), (fila(b + 0.05) - fila(b - 0.05)) / 0.1, 0],
    cielo: TIBIO, film: [0.6, 0.62, 0.14, 1.08],
  },
  {
    id: 'cardumen', gana: 0.118, forma: cardumen, desde: 50, paso: { dura: 5, reparto: 1.2, barre: 1.8, grano: 0.3, brasa: 0.35 },
    via: [[0, [0, 1.0, 3.2], [0, 0.5, -4], 56, 0.006], [4, [1.4, 1.2, 7.4], [0.6, 0.1, 0], 46, 0.01], [7.5, [PEZ[2][0] + 0.6, PEZ[2][1] + 0.35, PEZ[2][2] + 1.9], PEZ[2], 40, 0.022], [10.5, [PEZ[3][0] + 0.2, PEZ[3][1] + 0.25, PEZ[3][2] + 1.45], pez(10.6), 38, 0.026], [14, [0.4, 0.6, 5.4], [0, 0, 0], 38, 0.01]],
    q: (b) => [0, r(4.5, 7, b), 0, 0],
    cielo: AZUL, film: [0.55, 0.6, 0.16, 1.12],
  },
  {
    id: 'celula', gana: 0.0221, forma: celula, desde: 62, paso: { dura: 4.5, reparto: 1.1, barre: 1.0, grano: 0.8, brasa: 0.3 },
    via: [[0, [0.4, 0.5, 5.4], [0, 0, 0], 38, 0.01], [4, [0.2, 0.3, 4.3], [0, 0, 0], 36, 0.012], [8, [-0.6, 0.35, 3.5], [0, 0, 0], 36, 0.018], [13, [0.2, 0.7, 5.4], [0, 0, 0], 36, 0.012], [17, [0.6, 0.9, 6.4], [0, 0.2, 0], 36, 0.006]],
    q: (b) => [ss(8, 13.2, b), 0, 0, 0],
    luces: (b, t) => { const s = 0.92 * ss(8, 13.2, b) + 0.3 * ss(12.2, 13.2, b), k = 0.8 * r(12, 14.5, b); return [ascua(k, t, [s, 0, 0]), ascua(k, t + 3, [-s, 0, 0])]; },
    cielo: AZUL, film: [0.5, 0.6, 0.18, 1.12],
  },
  {
    id: 'arbol', gana: 0.03, forma: arbol, desde: 76, paso: { dura: 3.6, reparto: 0.8, barre: 0.6, grano: 0.9, brasa: 0.4, orden: 'borde' },
    via: [[0, [0.6, 0.9, 6.2], [0, 0.2, 0], 36, 0.004], [4, [2.2, 0.9, 5.4], [0, 0.1, 0], 40, 0.004], [8.4, [5.6, 1.7, 5.4], [0, 0, 0], 40, 0.004], [11.5, [PUNTA.x + 2.6, PUNTA.y + 1.0, PUNTA.z + 2.6], enPunta(0.7), 38, 0.012], [15, [PUNTA.x + 0.8, PUNTA.y + 0.45, PUNTA.z + 1.35], enPunta(0.98), 36, 0.02], [20, enPunta(2.6, 0.6), enPunta(0.4), 38, 0.004]],
    q: (b) => [12.2 * ss(1.2, 8.6, b) + 0.02, 1 - r(4, 9, b), r(7, 10, b), 0],
    luces: (b, t) => [ascua(r(0, 1.2, b) * (1 - r(4, 7, b)), t, [0, 0, 0])],
    cielo: { arriba: [0.0030, 0.0016, 0.0036], abajo: [0.0036, 0.0018, 0.0020], nube: 0.6, estrellas: 0.08 },
    tu: (b, t) => { const g = 12.2 * ss(1.2, 8.6, b), i = Math.min(11, Math.floor(g)), p = RAMA[i].clone().lerp(RAMA[i + 1], clamp(g - i, 0, 1)); return [p.x, p.y, p.z, r(8, 11, b) * (0.9 + 0.25 * Math.sin(t * 1.35))]; },
    film: [0.6, 0.62, 0.14, 1.1],
  },
  {
    id: 'tierra', gana: 0.045, forma: tierra, desde: 91.5, paso: { dura: 5, reparto: 1.0, barre: 1.0, grano: 0.4, brasa: 0.3 },
    via: [[0, enPunta(2.4, 0.6), [0, 0, 0], 38, 0.003], [5, [1.6, 1.6, 8.6], [0.9, 0, 0], 36, 0.002], [9.5, [1.2, 2.2, 6.2], [0.7, 0.8, 0], 36, 0.003], [13.5, [-1.0, 2.78, 2.0], [1.3, 2.44, -0.9], 42, 0.004], [19, [-1.5, 2.95, 1.75], [1.2, 2.72, -1.2], 44, 0.004], [24.5, [-1.6, 3.5, 3.2], [0.6, 2.0, -0.5], 44, 0.002], [28, [-1.2, 3.2, 12], [0, 0, 0], 42, 0]],
    q: (b) => [1, r(6, 10, b), 1, 2.6],
    cielo: ESTRELLAS, film: [0.5, 0.6, 0.16, 1.12],
  },
  {
    id: 'vacio', gana: 5.9, forma: vacio, desde: 116.8, paso: { dura: 6, reparto: 1.4, barre: 3.5, grano: 0.2, brasa: 0.0, orden: 'centro' },
    via: [[0, [-1.2, 3.1, 11], [0, 0, 0], 42, 0], [4, [-1, 3, 22], [0, 0, 0], 44, 0], [9, [0, 2, 40], [0, 0, 0], 46, 0], [15, [1.5, 1, 52], [0, 0, 0], 46, 0], [20, [1, 0.5, 30], [0, 0, 0], 44, 0]],
    q: () => [0, 0, 0, 0],
    luces: (b, t) => [{ p: [0, 0, 0], r: 0.05, c: [0.55 * r(3, 6, b), 0.80 * r(3, 6, b), 1.6 * r(3, 6, b) * (1 + 0.05 * Math.sin(t))] }],
    cielo: ESTRELLAS, film: [0.6, 0.6, 0.12, 1.12],
  },
  {
    id: 'ventana', gana: 1, forma: sol, desde: 130.6, paso: { dura: 5, reparto: 1.0, barre: 2.0, grano: 0.2, brasa: 0.2, orden: 'borde' },
    via: [[0, [1, 0.5, 32], [0, 0, 0], 44, 0], [5, [0.3, 0.2, 7.4], [0, 0, -1], 42, 0.004], [11, [0, 0, 6], [0, 0, -1], 42, 0.006], [15, [0, 0, 5.6], [0, 0, 0], 44, 0.006]],
    q: (b) => [r(1, 10, b), 6.8, 2.2, -10],
    luces: (b, t) => { const k = r(2, 5, b), f = 1 - 0.72 * r(6, 10.5, b) + 0.05 * Math.sin(t * 9) * r(6, 9, b); return [{ p: [-1.1, 0.05, 0.6], r: 0.035 * (0.6 + 0.4 * f), c: [2.4 * k * f, 1.1 * k * f, 0.5 * k * f], rayos: f }]; },
    cielo: { arriba: [0.0050, 0.0014, 0.0010], abajo: [0.0022, 0.0010, 0.0012], nube: 0.4, estrellas: 0.15 }, film: [0.6, 0.75, 0.16, 1.05],
  },
  {
    id: 'reticula', gana: 0.5, forma: reticula, desde: 140.6, paso: { dura: 5, reparto: 0.7, barre: 0.5, grano: 0.6, brasa: 0.1 },
    via: [[0, [0, 0, 5.8], [0, 0, 0], 44, 0.006], [5, [0.31, 0.31, 5.0], [0.31, 0.31, -2], 50, 0.008], [13, [0.31, 0.31, 2.6], [0.9, 0.5, -4], 54, 0.012], [20, [0.6, 0.55, 3.2], [0.1, 0.1, 0], 50, 0.012], [26, [1.0, 0.7, 4.6], [0, 0, 0], 44, 0.012], [31, [0.6, 0.5, 4.8], [0, 0, 0], 42, 0.01]],
    q: (b) => [0, 13 * Math.pow(r(20.0, 28, b), 1.5), 0.25 + 0.75 * r(2, 8, b), 0],
    cielo: { arriba: [0.0014, 0.0022, 0.0050], abajo: [0.0010, 0.0014, 0.0034], nube: 0, estrellas: 0 }, film: [0.5, 0.55, 0.16, 1.1],
  },
  {
    id: 'ella', gana: 0.06, forma: ella, desde: 166.4, paso: { dura: 5, reparto: 1.2, barre: 0.7, grano: 0.9, brasa: 0.3 },
    via: [[0, [0.7, 0.6, 4.7], [0, 0, 0], 42, 0.008], [6, [0.4, 0.3, 4.5], [0.0, 0, 0], 40, 0.012], [14, [-1.6, 0.5, 3.7], [0, 0, 0], 40, 0.02], [22, [-0.6, -0.1, 3.3], [0, 0, 0], 40, 0.024], [29, [1.0, 0.5, 4.4], [0, 0, 0], 40, 0.012], [34, [0.8, 0.9, 5], [0, 0, 0], 40, 0.006]],
    q: () => [1, 0, 0, 0],
    cielo: { arriba: [0.0030, 0.0020, 0.0052], abajo: [0.0040, 0.0020, 0.0024], nube: 0.8, estrellas: 0 }, film: [0.55, 0.6, 0.16, 1.1],
  },
  {
    id: 'vela', gana: 0.0205, forma: vela, desde: 196, paso: { dura: 5, reparto: 1.2, barre: 1.0, grano: 0.6, brasa: 0.25, orden: 'centro' },
    via: [[0, [0.8, 0.8, 4.8], [0, 0, 0], 40, 0.006], [4, [1.6, 0.9, 4.2], [0, 0.5, 0], 40, 0.012], [9, [3.2, 2.6, 6.2], [0, 0.2, 0], 42, 0.008], [14, [-1.4, 4.6, 5.4], [0, 0, 0], 42, 0.008], [19, [-5, 2.0, 7.0], [0, 0, 0], 46, 0.003]],
    q: (b) => [ss(3, 12, b), 0.35 + 0.1 * b * 0.1, r(8, 11, b), 0],
    luces: (b) => [{ p: [-16, 7, -30], r: 0.9, c: [1.6 * r(2, 6, b), 1.5 * r(2, 6, b), 1.7 * r(2, 6, b)], rayos: 1 }],
    cielo: { ...VIOLETA, estrellas: 0.55 }, film: [0.6, 0.65, 0.14, 1.12],
  },
  {
    id: 'bandada', gana: 0.22, forma: cardumen, desde: 210.8, paso: { dura: 5, reparto: 1.2, barre: 1.6, grano: 0.3, brasa: 0.2 },
    via: [[0, [-5, 2.2, 7.2], [0, 0, 0], 46, 0.003], [5, [-1.5, 1.0, 6.4], [-3, 0.6, -1], 50, 0.006], [10, [2.6, 0.2, 5.6], [-5, 0.8, -1], 54, 0.008], [15, [3.5, 1.2, 7.5], [-3, 0.5, -2], 52, 0.004]],
    q: () => [1, 0, 0, 0],
    luces: () => [{ p: [-60, 9, -52], r: 1.0, c: [1.7, 1.3, 1.0], rayos: 1 }],
    cielo: { ...VIOLETA, estrellas: 0.7 }, film: [0.6, 0.65, 0.14, 1.12],
  },
  {
    id: 'mar', gana: 0.377, forma: mar, desde: 223, paso: { dura: 5, reparto: 1.3, barre: 1.6, grano: 0.3, brasa: 0.15, orden: 'abajo' },
    via: [[0, [3.4, 1.6, 7.5], [-1, 0.5, -3], 52, 0.003], [5, [1.0, 1.0, 6.8], [0, 0.7, -8], 52, 0.003], [10, [0, 1.6, 4.6], [0, 3.8, -8], 58, 0.003], [15, [-0.6, 2.6, 3.0], [0, 4.4, -9], 58, 0.003], [20, [-0.4, 3.0, 2.0], [0.4, 4.2, -9], 54, 0.004], [25, [0.4, 3.0, -0.6], [1.1, 3.7, -7], 50, 0.006], [30, [0.9, 3.0, -2.6], [1.6, 3.8, -6.2], 50, 0.006]],
    q: (b) => [b, 0, 0, 0],
    luces: (b, t) => { const k = ss(14, 19, b), y = (k - 1) * 9; return [
      { p: [-20 + 0.2 * Math.sin(t * 0.05), 7.5 + y, -46], r: 2.7, c: [2.0 * k, 0.24 * k, 0.75 * k] },
      { p: [3, 4.2 + y * 0.8, -52], r: 1.5, c: [0.14 * k, 1.5 * k, 1.05 * k] },
      { p: [25, 8.6 + y * 1.2, -44], r: 2.0, c: [0.55 * k, 0.45 * k, 1.9 * k] }]; },
    cielo: { arriba: [0.0060, 0.0070, 0.0190], abajo: [0.0030, 0.0060, 0.0140], nube: 0.8, estrellas: 0.12 }, film: [0.6, 0.65, 0.16, 1.1],
  },
  {
    id: 'giroide', gana: 1.5, forma: giroide, desde: 252, paso: { dura: 5.5, reparto: 1.2, barre: 1.2, grano: 0.4, brasa: 0.2 },
    via: [[0, [1.0, 3.0, -2.8], [1.6, 3.4, -7], 52, 0.004], [6, [0.785, 2.2, -4.6], [0.4, 1.6, -9], 62, 0.004], [12, [0.4, 1.4, -8.4], [2.0, 0.6, -13], 66, 0.004], [17, [1.2, 0.8, -11], [2.5, 0.5, -15], 60, 0.004]],
    q: () => [0, 0, 0, 0],
    cielo: { arriba: [0.0034, 0.0030, 0.0110], abajo: [0.0060, 0.0028, 0.0060], nube: 0.4, estrellas: 0 }, film: [0.55, 0.65, 0.16, 1.1],
  },
  {
    id: 'tiempo', gana: 0.0919, forma: corazon, desde: 264.4, origen: [1.6, 0.8, -15.5], paso: { dura: 4.5, reparto: 1.0, barre: 1.0, grano: 0.5, brasa: 0.25 },
    via: [[0, [-0.4, 0, 4.5], [0.4, 0, 0], 58, 0.004], [4.5, [0.4, 0.2, 6.4], [0, 0.2, 0], 42, 0.004], [13, [-1.6, 0.6, 5.6], [0, 0.2, 0], 42, 0.008], [17, [-1.8, 0.8, 9], [0, 0, 0], 44, 0.002]],
    q: (b) => [0, r(1.5, 6, b), 0, 0],
    cielo: TIBIO, film: [0.55, 0.62, 0.16, 1.1],
  },
  {
    id: 'red', gana: 0.9, forma: jardin, desde: 276.6, origen: [1.6, 0.8, -15.5], paso: { dura: 6, reparto: 1.2, barre: 2.0, grano: 0.3, brasa: 0.3, orden: 'centro' },
    via: [[0, [-1.8, 0.8, 9], [0, 0, 0], 44, 0.002], [6, [-1.4, 1.2, 8.4], [0, 0, 0], 50, 0.003], [14, [1.0, 0.7, 6.0], [0, 0, -1], 54, 0.004], [23, [2.6, 0.5, 4.6], [0, 0, 0], 52, 0.004], [30, [1.4, 0.3, 2.8], [0, 0, 0], 46, 0.004], [36, [0.4, 0.12, 1.9], [0, 0.02, 0], 40, 0.002], [40, [0.4, 0.2, 2.2], [0, 0, 0], 40, 0.001]],
    q: (b) => [r(0, 7, b), r(22.5, 33, b), ss(10.5, 13, b) * (1 - ss(21.5, 24.5, b)), 0],
    luces: (b, t) => [ascua(r(30.5, 34, b), t, [0, 0.03, 0])],
    cielo: { arriba: [0.0030, 0.0022, 0.0066], abajo: [0.0040, 0.0020, 0.0036], nube: 0.5, estrellas: 0 }, film: [0.62, 0.65, 0.13, 1.1],
  },
  {
    id: 'linea', gana: 0.2, forma: linea, desde: 313, origen: [1.6 + O_LINEA[0], 0.8 + O_LINEA[1], -15.5 + O_LINEA[2]], paso: { dura: 3, reparto: 0.6, barre: 0.2, grano: 0.5, brasa: 0.1 },
    via: [[0, junto(1, 0.4, 0.15, 2.0), junto(1, 0, 0, 0), 40, 0.001], [4, junto(1, 1.4, 0.9, 2.4), junto(0.9, 0, 0, 0), 46, 0.002], [9, junto(0.62, 1.0, 1.4, 0), junto(0.30, 0, 0, 0), 56, 0.001], [13.5, junto(0.24, 0.9, 0.9, 0), junto(0.03, 0, 0, 0), 48, 0.002], [18, junto(0.02, 1.2, 0.55, 1.9), junto(0, 0, 0.0, 0), 40, 0.010], [23, junto(0, 0.28, 0.16, 0.95), junto(0, 0, 0.02, 0), 36, 0.014], [27, junto(0, 0.1, 0.4, 2.4), junto(0, 0, 0.2, 0), 38, 0.006]],
    q: (b) => [r(1, 8.5, b), r(17.5, 22, b), 0, 0],
    // The last ember is still lit when she looks back; and yours, from here to the crowd.
    luces: (b, t) => [ascua(1 - r(4.5, 8, b), t, [FINAL[0], FINAL[1] + 0.03, FINAL[2]])],
    tu: (b, t) => [0, 0.03, 0, 0.9 * r(16, 20, b) * (1 + 0.2 * Math.sin(t * 1.35))],
    cielo: { ...NEGRO, estrellas: 0.05 }, film: [0.6, 0.6, 0.13, 1.12],
  },
  {
    id: 'campo', gana: 0.292, forma: llamas, desde: 339.4, origen: [1.6 + O_LINEA[0], 0.8 + O_LINEA[1], -15.5 + O_LINEA[2]], paso: { dura: 4.5, reparto: 1.1, barre: 0.7, grano: 0.7, brasa: 0.3, orden: 'centro' },
    via: [[0, [0.1, 0.42, 2.4], [0, 0.25, 0], 38, 0.006], [4.5, [0.5, 0.95, 3.8], [0, 0.45, 0], 42, 0.014], [10, [2.4, 2.0, 5.6], [0, 0.3, -1], 46, 0.010], [15, [3.2, 4.2, 8.2], [0, 0, -2], 48, 0.004], [19, [1.5, 2, 6], [0, 0, 0], 40, 0.002]],
    q: (b) => [1, 0, 0, 18 * r(4, 14, b)],
    tu: (b, t) => [0, 0.03 + 0.42 * r(0.5, 4, b), 0, (1.15 - 0.55 * r(4, 6, b)) * (1 + 0.2 * Math.sin(t * 1.35))],
    cielo: TIBIO, film: [0.6, 0.62, 0.14, 1.08],
  },
  ...(() => {
    const O: V3 = [1.6 + O_LINEA[0], 0.8 + O_LINEA[1], -15.5 + O_LINEA[2]];
    const eco = (id: string, forma: Forma, desde: number, via: Clave[], cielo: Cielo, mas: Partial<Tramo> = {}): Tramo => ({ id, forma, desde, gana: ECOS[id], origen: O, paso: { dura: 2.4, reparto: 0.9, barre: 1.0, grano: 0.5, brasa: 0.3 }, via, cielo, film: [0.55, 0.62, 0.15, 1.1], ...mas });
    return [
      eco('espacio', tierra, 353.8, [[0, [2, 2.4, 7], [0, 0, 0], 40, 0.002], [2.4, [0.6, 0.6, 6.2], [0, 0, 0], 38, 0], [7, [-0.4, 0.4, 5.6], [0, 0, 0], 38, 0]], ESTRELLAS, { q: () => [0, 0, 0, 1.25], tu: (b, t) => [0.12, 0.62, 1.12, r(1.6, 3, b) * (0.8 + 0.2 * Math.sin(t * 1.35))] }),
      eco('tiempoeco', anillos, 358.2, [[0, [-0.3, 0.6, 5.7], [0, 0, 0], 38, 0.002], [2.4, [0.2, 3.6, 4.4], [0, 0, 0], 40, 0.006], [7, [0.6, 3.0, 4.0], [0, 0, 0], 40, 0.006]], NEGRO),
      eco('destino', enjambreSolar, 362.6, [[0, [0.5, 3.1, 4.1], [0, 0, 0], 40, 0.004], [2.4, [0.6, 1.2, 5.6], [0, 0, 0], 40, 0.005], [7, [-0.8, 0.8, 5.0], [0, 0, 0], 40, 0.005]], ESTRELLAS, { luces: (b) => [{ p: [0, 0, 0], r: 0.22, c: [1.5 * r(1, 2.4, b) * (1 - r(4.6, 6, b)), 0.9 * r(1, 2.4, b) * (1 - r(4.6, 6, b)), 0.5 * r(1, 2.4, b) * (1 - r(4.6, 6, b))], rayos: 0.6 }] }),
      eco('infinito', copias, 367.0, [[0, [-0.7, 0.8, 5.1], [0, 0, 0], 40, 0.004], [2.4, [-0.2, 0.5, 4.2], [0.6, 0.2, -3], 54, 0.004], [7, [0.3, 0.3, 3.0], [1.0, 0.0, -3], 56, 0.004]], NEGRO),
      eco('mente', cerebro, 371.4, [[0, [0.3, 0.3, 3.2], [0.6, 0.1, -1], 54, 0.004], [2.4, [3.0, 0.9, 3.4], [0, 0, 0], 38, 0.01], [7, [3.7, 0.6, 2.0], [0, 0, 0], 38, 0.01]], { arriba: [0.0030, 0.0022, 0.0020], abajo: [0.0034, 0.0022, 0.0014], nube: 0.4, estrellas: 0 }),
      eco('abismo', agua, 375.8, [[0, [3.6, 0.6, 2.4], [0, 0, 0], 40, 0.006], [2.4, [0.4, -1.0, 6.0], [0, 0.9, 0], 50, 0.003], [7, [0, -0.8, 5.4], [0, 0.8, 0], 50, 0.003]], { arriba: [0.030, 0.0085, 0.0130], abajo: [0.0012, 0.0030, 0.0100], nube: 0.2, estrellas: 0 }, { tu: (b, t) => [-0.26, -0.5, 1, r(1.4, 2.8, b) * (0.9 + 0.2 * Math.sin(t * 1.35))], luces: (b, t) => { const k = r(1.8, 3.2, b) * (1 - r(5, 6.6, b)) * (0.9 + 0.2 * Math.sin(t * 1.1 + 1)); return [{ p: [0.26, -0.44, 1], r: 0.026, c: [2.6 * k, 0.75 * k, 1.05 * k] }]; } }),
      { id: 'final', gana: 0.06, forma: ella, desde: 380.6, origen: O, paso: { dura: 4.5, reparto: 1.2, barre: 0.9, grano: 0.7, brasa: 0.3 },
        via: [[0, [0, -0.7, 5.4], [0, 0.6, 0], 48, 0.004], [4.5, [0.5, 0.2, 4.7], [0.1, 0, 0], 40, 0.01], [12, [-0.6, 0.35, 4.1], [0.0, 0, 0], 40, 0.018], [19, [-0.2, 0.1, 6.4], [0, 0.05, 0], 40, 0.008], [30.5, [0.2, 0.1, 7.6], [0, 0.05, 0], 40, 0.004], [35, [0.2, -0.3, 8.6], [0, -1.3, 0], 40, 0.003], [40, [0.2, -0.3, 9.0], [0, -1.4, 0], 40, 0.003]] as Clave[],
        q: () => [1, 0, 0, 0], cielo: { arriba: [0.0030, 0.0020, 0.0048], abajo: [0.0044, 0.0022, 0.0024], nube: 0.7, estrellas: 0.05 } as Cielo,
        tu: (b: number, t: number): [number, number, number, number] => [1.75, -0.55, 0.4, r(5, 8, b) * (0.95 + 0.25 * Math.sin(t * 1.35))],
        film: [0.55, 0.6, 0.16, 1.1] as [number, number, number, number] } satisfies Tramo,
    ];
  })(),
];

// ---------------------------------------------------------------- the camera between its keys

export interface Vista { pos: THREE.Vector3; mira: THREE.Vector3; fov: number; ap: number }
/** Through every key, with the speed at each one taken from its neighbours (no stops, no corners). */
export function vista(t: Tramo, b: number): Vista {
  const K = t.via;
  const x = clamp(b, K[0][0], K[K.length - 1][0]);
  let i = 0;
  while (i < K.length - 2 && x > K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1], d = B[0] - A[0], k = (x - A[0]) / d;
  const h00 = 2 * k ** 3 - 3 * k * k + 1, h10 = k ** 3 - 2 * k * k + k, h01 = -2 * k ** 3 + 3 * k * k, h11 = k ** 3 - k * k;
  const val = (f: (c: Clave) => number) => {
    const tan = (j: number) => { const P = K[Math.max(0, j - 1)], N = K[Math.min(K.length - 1, j + 1)]; return (f(N) - f(P)) / Math.max(N[0] - P[0], 1e-6); };
    return h00 * f(A) + h10 * d * tan(i) + h01 * f(B) + h11 * d * tan(i + 1);
  };
  const o = t.origen ?? [0, 0, 0];
  const v = (w: 1 | 2) => new THREE.Vector3(val((c) => c[w][0]) + o[0], val((c) => c[w][1]) + o[1], val((c) => c[w][2]) + o[2]);
  return { pos: v(1), mira: v(2), fov: val((c) => c[3]), ap: Math.max(0, val((c) => c[4])) };
}

/** Which stretch is on at beat P, the one it comes from, and how far the change is (0 … 1). */
export function donde(P: number) {
  let i = 0;
  while (i < TRAMOS.length - 1 && P >= TRAMOS[i + 1].desde) i++;
  const T = TRAMOS[i], w = T.paso.dura ? clamp((P - T.desde) / T.paso.dura, 0, 1) : 1;
  return { i, w: i ? w : 1 };
}

/** «Time without going out», in years, along the journey: what the big number says. */
export const RELOJ: [beat: number, anios: number][] = [
  [28.6, 0], [33, 30], [38, 120], [42, 3000], [46, 3e5], [49.6, 6e6], [52, 4e8], [61.5, 4e8], [65.5, 4e9], [70.5, 4e9],
];
