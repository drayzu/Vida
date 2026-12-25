import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './style.css';
import * as THREE from 'three';
import { clamp, damp, smoothstep as ss } from './engine/math';
import { crearEscenario } from './motor/escenario';
import { crearFluidez } from './motor/fluidez';
import { crearEnjambre, type Par } from './motor/enjambre';
import { crearCielo, crearLuces, type Cielo, type Luz } from './motor/luces';
import { crearElla, escribir, hija, leer, PRIMERA, type Genes } from './motor/ella';
import { hornear } from './motor/horno';
import { donde, FIN, RELOJ, TRAMOS, vista, type Tramo } from './guion';
import { SDF_CORAZON, SDF_PEZ } from './formas/vida';
import { SDF_CEREBRO } from './formas/siete';
import { dibujar, FONT, hilo, ink, lamina, titulo, type Extra, type Reloj } from './placa';
import { ROTULOS, UI, type Lang } from './textos';
import { LAMINAS } from './laminas';
import { crearMarco, idiomaInicial } from './marco/marco';
import { sonido, escenaEn, sinNota } from './sonido';
import mapaTierra from './texturas/2k_earth_daymap.jpg';
import mapaNubes from './texturas/2k_earth_clouds.jpg';

/**
 * Vida: one scroll, one swarm of light, no cuts.
 *
 * URL: ?lang=en ?p=beat (start there) &ver=beat (freeze) &cap=1600x900 (render at that size)
 * &n=points &beat (say where we are) &debug (leaves `viaje` in the console) ?vida=genes (someone
 * passed theirs on).
 */

const params = new URLSearchParams(location.search);
const num = (k: string, d: number) => { const v = Number(params.get(k)); return params.has(k) && Number.isFinite(v) ? v : d; };
const capM = /^(\d+)x(\d+)$/.exec(params.get('cap') ?? '');
const fijo = capM ? { w: +capM[1], h: +capM[2] } : null;
if (fijo) document.body.classList.add('is-cap');
const lang: Lang = idiomaInicial();
document.documentElement.lang = lang;
const tactil = matchMedia('(pointer: coarse)').matches;
const calma = matchMedia('(prefers-reduced-motion: reduce)');

const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
const plate = document.querySelector<HTMLCanvasElement>('#placa')!;
const g = plate.getContext('2d')!;

const escenario = (() => {
  try {
    return crearEscenario(canvas, fijo, tactil ? 1.4 : 1.5);
  } catch {
    const p = document.createElement('p');
    p.className = 'sin-gl';
    p.textContent = lang === 'es' ? 'Esta obra necesita WebGL 2, y este navegador no lo tiene encendido.' : 'This piece needs WebGL 2, and this browser does not have it on.';
    document.body.append(p);
    throw new Error('no webgl2');
  }
})();
const { renderer, scene, camera } = escenario;
renderer.getContext().getExtension('EXT_color_buffer_float');

// ---------------------------------------------------------------- the swarm and what it needs

const LLENO = 1 << 20;
const cuantos = Math.round(num('n', tactil ? 360000 : LLENO));
const enjambre = crearEnjambre(cuantos);
const ella = crearElla(renderer, tactil ? 40 : 64);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const fijos: Record<string, THREE.IUniform> = {};
{
  const carga = new THREE.TextureLoader();
  const tex = (u: string) => { const t = carga.load(u, () => faltan.delete(u), undefined, () => faltan.delete(u)); faltan.add(u); t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  Object.assign(fijos, {
    tCorP: { value: null }, tCorN: { value: null }, tPezP: { value: null }, tPezN: { value: null }, tCerP: { value: null }, tCerN: { value: null },
    tTierra: { value: null }, tNubes: { value: null }, uLado: { value: ella.lado }, ...ella.uniforms,
  });
  var faltan = new Set<string>();
  fijos.tTierra.value = tex(mapaTierra);
  fijos.tNubes.value = tex(mapaNubes);
}
for (const t of TRAMOS) t.forma.uniforms = fijos;
/** pares[i]: from stretch i − 1 to stretch i. */
const pares: (Par | null)[] = TRAMOS.map((t, i) => (i ? enjambre.par(TRAMOS[i - 1].forma, t.forma, t.paso) : null));
const cielo = crearCielo();
const luces = crearLuces();
scene.add(cielo.malla, enjambre.grupo, luces.malla);
/** With fewer points each gives more light. */
let vivos = cuantos;
const ajustarGana = () => { enjambre.grupo.children.forEach((p) => (p as THREE.Points).geometry.setDrawRange(0, vivos)); enjambre.u.uGana.value = (LLENO / vivos) ** 0.9; };
ajustarGana();

/** Every solid baked and every program compiled at the start: the journey never waits for one. The
 * first two stretches come first, so the piece can open while the rest is made. */
let compilado = false;
const listo = (async () => {
  const horno = async (k: string, sdf: string, caja: [THREE.Vector3, THREE.Vector3], lado: number) => { const h = await hornear(renderer, sdf, caja, lado); fijos[`t${k}P`].value = h.pos; fijos[`t${k}N`].value = h.nor; };
  const hornos = Promise.all([
    horno('Cor', SDF_CORAZON, [V(-0.9, -1.1, -0.8), V(0.9, 1.65, 0.8)], 1024),
    horno('Pez', SDF_PEZ, [V(-0.75, -0.25, -0.14), V(0.52, 0.28, 0.14)], 512),
    horno('Cer', SDF_CEREBRO, [V(-0.9, -1.0, -1.1), V(0.9, 0.85, 1.1)], 1024),
  ]);
  for (const p of pares) if (p) p.pts.visible = true;
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
  renderer.setRenderTarget(rt);
  const lista = renderer.compileAsync(scene, camera);
  renderer.setRenderTarget(null);
  for (const p of pares) if (p) p.pts.visible = false;
  await Promise.all([lista, hornos]);
  while (faltan.size) await new Promise((r) => setTimeout(r, 40));
  rt.dispose();
  // (Asked for by name: a canvas does not wait for a letter it has never used.)
  await Promise.all(['40px "Instrument Serif"', 'italic 40px "Instrument Serif"', '500 16px "Geist Variable"', '500 11px "Geist Mono Variable"'].map((f) => document.fonts.load(f, 'aé¿·⁻¹²')));
  compilado = true;
})();

// ---------------------------------------------------------------- ella: whose she is

interface Guardada { genes: string; visitas: number; dias: string }
const LLAVE = 'horizontes-vida';
const guardada: Guardada | null = (() => { try { return JSON.parse(localStorage.getItem(LLAVE) ?? 'null'); } catch { return null; } })();
const madre = leer(params.get('vida'));
const mia: Genes = (() => {
  const suya = guardada && leer(guardada.genes);
  // The same link opened again is the same daughter; otherwise the one you already had; otherwise a new one.
  if (madre) { const o = `de:${params.get('vida')}`; try { const ya = leer(localStorage.getItem(o)); if (ya) return ya; } catch {} const n = hija(madre); try { localStorage.setItem(o, escribir(n)); } catch {} return n; }
  if (suya) return suya;
  return fijo ? { g: PRIMERA, pasos: 0 } : { ...hija({ g: PRIMERA, pasos: 0 }, Math.random, 0.09), pasos: 0 };
})();
if (!fijo) try { localStorage.setItem(LLAVE, JSON.stringify({ genes: escribir(mia), visitas: (guardada?.visitas ?? 0) + 1, dias: guardada?.dias ?? new Date().toISOString().slice(0, 10) })); } catch {}
ella.genes(mia.g);
ella.nacer(1 + (fijo ? 0 : Math.floor(Math.random() * 1e4)));
/** When you first saw her, in this visit (ms). */
let vistaDesde = 0;

const T = UI[lang];
const tiempoJuntos = () => { const m = Math.max(1, Math.round((performance.now() - vistaDesde) / 60000)); return lang === 'es' ? `${m} ${m === 1 ? 'minuto' : 'minutos'}` : `${m} ${m === 1 ? 'minute' : 'minutes'}`; };
const suyos: Extra[] = [];
if (madre) suyos.push({ desde: 183.2, hasta: 188.2, nombre: T.llego, texto: mia.pasos > 1 ? T.llegotx1.replace('{n}', String(mia.pasos)) : T.llegotx0 });
else if (guardada && leer(guardada.genes)) suyos.push({ desde: 183.2, hasta: 188.2, nombre: T.volvio, texto: T.volviotx });
if (suyos.length) { const i = ROTULOS.findIndex((r) => r[0] === 183.2); if (i >= 0) ROTULOS.splice(i, 1); }
const extras = (): Extra[] => [...suyos, { desde: 385.6, hasta: 392.2, nombre: T.sigue, texto: T.siguetx.replace('{t}', tiempoJuntos()) }, { desde: 392.6, hasta: 399.2, nombre: T.luz, texto: T.luztx }];

// Pasarla.
const caja = document.createElement('div');
caja.className = 'pasala';
caja.innerHTML = `<button type="button">${T.pasala}</button><p aria-live="polite">${T.pie}</p>`;
document.body.append(caja);
caja.querySelector('button')!.addEventListener('click', async () => {
  const url = `${location.origin}${location.pathname}?${lang === 'en' ? 'lang=en&' : ''}vida=${escribir(mia)}`;
  const nota = caja.querySelector('p')!;
  try {
    if (tactil && navigator.share) await navigator.share({ title: 'Vida · Horizontes', url });
    else { await navigator.clipboard.writeText(url); nota.textContent = T.copiada; }
  } catch (e) {
    if ((e as Error).name !== 'AbortError') nota.textContent = url;
  }
});

// ---------------------------------------------------------------- scroll and autoplay

const PX = 420;
/** Beats a second with ▷. */
const RITMO = 0.6;
const spacer = document.querySelector<HTMLElement>('#spacer')!;
spacer.style.height = `${FIN * PX + innerHeight}px`;
addEventListener('resize', () => (spacer.style.height = `${FIN * PX + innerHeight}px`));
let P = clamp(num('p', 0), 0, FIN);
let meta = P;
let auto = false;
const quieta: number | null = params.has('ver') ? num('ver', 0) : null;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, P * PX);
addEventListener('scroll', () => { if (!auto || Math.abs(scrollY / PX - meta) > 0.5) meta = clamp(scrollY / PX, 0, FIN); });
addEventListener('wheel', () => (auto = false), { passive: true });
let toque: [number, number] | null = null;
addEventListener('touchstart', (e) => (toque = [e.touches[0].clientX, e.touches[0].clientY]), { passive: true });
// Only a drag takes the wheel from ▷; a tap is a hand near her.
addEventListener('touchmove', (e) => { if (toque && Math.abs(e.touches[0].clientY - toque[1]) > 12) auto = false; }, { passive: true });
addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) auto = false; });

let laminaAbierta = params.has('lamina');
let laminaK = laminaAbierta ? 1 : 0;
const marco = crearMarco({
  obra: 'vida',
  lang,
  acciones: {
    play: () => { if (!auto && meta >= FIN - 0.05) { scrollTo(0, 0); meta = 0; } auto = !auto; },
    lamina: () => (laminaAbierta = !laminaAbierta),
    sonido: () => sonido.toggle(),
    idioma: () => { const q = new URLSearchParams(location.search); q.set('lang', lang === 'es' ? 'en' : 'es'); q.set('p', meta.toFixed(1)); location.search = q.toString(); },
  },
});
marco.espera(listo);

// Your hand: where it is, and how lately it moved.
const raton = new THREE.Vector2(), ratonMeta = new THREE.Vector2();
let mano = 0;
addEventListener('pointermove', (e) => { ratonMeta.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); mano = 1; });
addEventListener('pointerdown', (e) => { ratonMeta.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); mano = 1.6; });

// ---------------------------------------------------------------- one frame

const suave = (x: number) => x * x * (3 - 2 * x);
const mez = (a: number, b: number, k: number) => a + (b - a) * k;
const mezC = (a: Cielo, b: Cielo, k: number): Cielo => ({ arriba: a.arriba.map((x, i) => mez(x, b.arriba[i], k)) as Cielo['arriba'], abajo: a.abajo.map((x, i) => mez(x, b.abajo[i], k)) as Cielo['abajo'], nube: mez(a.nube, b.nube, k), estrellas: mez(a.estrellas, b.estrellas, k) });
const FILM: [number, number, number, number] = [0.6, 0.6, 0.14, 1.1];
const TU: [number, number, number] = [0.42, 1.0, 0.82];
const rayo = new THREE.Vector3(), plano = new THREE.Vector3();
let pasoViejo = 0;

function reloj(P: number): Reloj | null {
  const a = (d: number, h: number) => ss(d, d + 1.2, P) * (1 - ss(h - 1, h, P));
  const cifra = (v: number): [string, string] => {
    if (v >= 1e9 * 0.95) return [String(Math.round(v / 1e8) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'es' ? ' ' : ','), T.millones];
    if (v >= 1e6 && v < 1.5e6) return ['1', T.millon];
    if (v >= 1e6) return [String(Math.round(v / 1e6)), T.millones];
    const n = v < 1000 ? Math.round(v) : v < 1e5 ? Math.round(v / 100) * 100 : Math.round(v / 1e4) * 1e4;
    return [String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'es' ? ' ' : ','), T.anios];
  };
  if (P > 29.5 && P < 76.5) {
    let i = 0; while (i < RELOJ.length - 2 && P > RELOJ[i + 1][0]) i++;
    const [b0, v0] = RELOJ[i], [b1, v1] = RELOJ[i + 1], k = clamp((P - b0) / (b1 - b0), 0, 1);
    const v = Math.exp(mez(Math.log(v0 + 1), Math.log(v1 + 1), k)) - 1;
    const [n, u] = cifra(v); return { n, u, pie: T.atras, a: a(29.5, 76.5) };
  }
  if (P >= 78 && P < 141.5) { const [n, u] = cifra(4e9); return { n, u, pie: T.sin, a: a(78, 141.5) }; }
  if (P >= 198 && P < 277.5) { const [n, u] = cifra(4e9); return { n: `${n} +`, u: `${u} ${lang === 'es' ? 'y' : 'and'} ¿?`.replace('and ¿?', 'and ?'), pie: `${T.sin}, ${T.quiza}`, a: a(198, 277.5) }; }
  if (P >= 300 && P < 313.5) return { n: '100', u: T.billones, pie: T.ultima, a: a(300, 313.5) };
  if (P >= 330 && P < 340.6) { const [n, u] = cifra(4e9); return { n, u, pie: T.hastaahora, a: a(330, 340.6) }; }
  return null;
}

/** One frame at journey beat `P`, ambient seconds `t`, step `dt`. */
function cuadro(P: number, t: number, dt: number) {
  const { W, H } = escenario;
  const { i, w } = donde(P);
  const en = i > 0 && w < 1;
  const A: Tramo = en ? TRAMOS[i - 1] : TRAMOS[i], B: Tramo | null = en ? TRAMOS[i] : (TRAMOS[i + 1] ?? null);
  const bA = P - A.desde, bB = B ? P - B.desde : 0, k = en ? suave(w) : 0;
  const par = (en ? pares[i] : (pares[i + 1] ?? pares[i]))!;
  const ultimo = !en && !pares[i + 1];
  for (const p of pares) if (p) p.pts.visible = p === par;

  // ---- The camera, between the two.
  const vA = vista(A, bA), vB = B && en ? vista(B, bB) : vA;
  camera.position.copy(vA.pos).lerp(vB.pos, k);
  const mira = vA.mira.clone().lerp(vB.mira, k);
  let fov = mez(vA.fov, vB.fov, k);
  // On a screen taller than wide the same things must still fit.
  const asp = camera.aspect;
  if (asp < 1.35) fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov / 2)) * Math.min(1.9, (1.35 / asp) ** 0.72)));
  camera.fov = fov;
  camera.up.set(0, 1, 0);
  camera.lookAt(mira);
  if (!fijo && !calma.matches) {
    raton.x = damp(raton.x, ratonMeta.x, 2.5, dt);
    raton.y = damp(raton.y, ratonMeta.y, 2.5, dt);
    // The hand leans the whole view a little, round what it looks at.
    const d = camera.position.distanceTo(mira) * 0.035;
    camera.translateX(raton.x * d); camera.translateY(raton.y * d * 0.6);
    camera.lookAt(mira);
  }
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  // ---- Ella lives while she is on.
  const suya = A.id === 'ella' || A.id === 'final' ? A : en && B && (B.id === 'ella' || B.id === 'final') ? B : null;
  if (suya) {
    if (!vistaDesde && !fijo) vistaDesde = performance.now();
    const o = V(...(suya.origen ?? [0, 0, 0]));
    // The hand, on the plane through her that faces you.
    rayo.set(ratonMeta.x, ratonMeta.y, 0.5).unproject(camera).sub(camera.position).normalize();
    camera.getWorldDirection(plano);
    const s = o.clone().sub(camera.position).dot(plano) / Math.max(rayo.dot(plano), 0.05);
    const m = camera.position.clone().addScaledVector(rayo, s).sub(o);
    ella.mano.set(m.x, m.y, m.z, fijo ? 0 : mano);
    pasoViejo = Math.min(pasoViejo + dt * 60, 3);
    const n = Math.floor(pasoViejo);
    pasoViejo -= n;
    if (n) ella.vivir(n, t);
  }
  mano = damp(mano, 0, 0.5, dt);

  // ---- The swarm.
  const u = enjambre.u;
  u.uT.value = t;
  u.uCam.value.copy(camera.position);
  u.uFocal.value = H / 2 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
  u.uFoco.value = camera.position.distanceTo(mira);
  u.uApertura.value = mez(vA.ap, vB.ap, k);
  u.uMax.value = 0.06 * H;
  u.uPx.value = Math.max(1, H / 1000);
  const pu = par.u;
  if (ultimo) { pu.uW.value = 1; pu.uGanaB.value = A.gana ?? 1; pu.uBB.value = bA; pu.uQB.value.set(...(A.q?.(bA) ?? [0, 0, 0, 0])); pu.uOB.value.set(...(A.origen ?? [0, 0, 0])); }
  else {
    pu.uW.value = en ? w : 0; pu.uGanaA.value = A.gana ?? 1; pu.uGanaB.value = B?.gana ?? 1;
    pu.uBA.value = bA; pu.uQA.value.set(...(A.q?.(bA) ?? [0, 0, 0, 0])); pu.uOA.value.set(...(A.origen ?? [0, 0, 0]));
    if (B) { pu.uBB.value = Math.max(bB, 0); pu.uQB.value.set(...(B.q?.(Math.max(bB, 0)) ?? [0, 0, 0, 0])); pu.uOB.value.set(...(B.origen ?? [0, 0, 0])); }
  }

  // ---- Lights, sky, you, the film.
  const ll: Luz[] = [];
  const poner = (x: Tramo, b: number, f: number) => { const o = x.origen ?? [0, 0, 0]; for (const l of x.luces?.(b, t) ?? []) if (f > 0.001) ll.push({ ...l, p: [l.p[0] + o[0], l.p[1] + o[1], l.p[2] + o[2]], c: [l.c[0] * f, l.c[1] * f, l.c[2] * f] }); };
  poner(A, bA, 1 - k); if (en && B) poner(B, bB, k);
  const tA = A.tu?.(bA, t), tB = en && B ? B.tu?.(bB, t) : tA, oA = A.origen ?? [0, 0, 0], oB = (en && B ? B.origen : A.origen) ?? [0, 0, 0];
  if (tA || tB) {
    const a = tA ? tA.map((x, j) => (j < 3 ? x + oA[j] : x)) : null, b = tB ? tB.map((x, j) => (j < 3 ? x + oB[j] : x)) : null;
    const p = a && b ? a.map((x, j) => mez(x, b[j], k)) : a ? [a[0], a[1], a[2], a[3] * (1 - k)] : [b![0], b![1], b![2], b![3] * k];
    const d = V(p[0], p[1], p[2]).distanceTo(camera.position);
    if (p[3] > 0.01) ll.push({ p: [p[0], p[1], p[2]], r: 0.0050 * d * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * 2.0, c: [TU[0] * 1.7 * p[3], TU[1] * 1.7 * p[3], TU[2] * 1.7 * p[3]] });
  }
  luces.poner(ll, asp, H);
  cielo.poner(en && B ? mezC(A.cielo, B.cielo, k) : A.cielo, camera, H, t);
  const fA = A.film ?? FILM, fB = en && B ? (B.film ?? FILM) : fA;
  escenario.bloom.strength = mez(fA[0], fB[0], k); escenario.bloom.radius = mez(fA[1], fB[1], k); escenario.bloom.threshold = mez(fA[2], fB[2], k); renderer.toneMappingExposure = mez(fA[3], fB[3], k);
  if (!fijo && compilado) fluidez.antes();
  escenario.render(t);
  if (!fijo) fluidez.despues();

  // ---- The words, on their own sheet: as sharp as the page, whatever the film is.
  { const W = escenario.papelW, H = escenario.papelH;
  if (plate.width !== W || plate.height !== H) { plate.width = W; plate.height = H; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, W, H);
  const uu = Math.min(H / 860, W / 400);
  titulo(g, Math.min(uu, W / 480), W, H, P, lang);
  const kf = 1 - marco.final;
  dibujar(g, uu, W, H, P, lang, { reloj: reloj(P), k: 1, hilo: 1, extras: extras() });
  hilo(g, uu, W, H, P, lang, ss(28, 31, P) * (1 - ss(351, 354, P)) * kf * (1 - marco.reposo) * (1 - laminaK));
  laminaK = damp(laminaK, laminaAbierta ? 1 : 0, 9, dt);
  lamina(g, uu, W, H, LAMINAS.filter(([d]) => P >= d).at(-1)![1][lang], laminaK, lang);
  if (params.has('beat')) { g.font = FONT.mono(12 * uu); g.fillStyle = ink(0.7); g.fillText(`beat ${P.toFixed(1)}`, 44 * uu, 96 * uu); }
  }
}

// ---------------------------------------------------------------- keeping up

/** If the machine cannot keep up, first the film gets less sharp, then the swarm smaller. */
const fluidez = crearFluidez(escenario, (parte) => { vivos = Math.round(cuantos * parte); ajustarGana(); });

let antes = performance.now();
let grabando = false;
function bucle(now: number) {
  if (grabando) return;
  const dt = clamp((now - antes) / 1000, 0, 0.1);
  antes = now;
  // (Nothing is drawn before its programs are ready: a single picture asked for too soon stops the page until all of them are.)
  if (!compilado) { P = quieta ?? meta; requestAnimationFrame(bucle); return; }
  if (auto && compilado) {
    meta = Math.min(FIN, meta + dt * RITMO);
    scrollTo(0, meta * PX);
    if (meta >= FIN) auto = false;
  }
  const Pa = P;
  P = quieta ?? damp(P, meta, 4.2, dt);
  if (Math.abs(P - meta) < 0.0005) P = quieta ?? meta;
  if (sonido.on) sonido.update({ escena: escenaEn(P), ritmo: dt > 0 ? (P - Pa) / dt : 0, salto: Math.abs(P - Pa) > 2, tiempo: now / 1000 });
  cuadro(P, now / 1000, dt);
  if (!fijo) fluidez.sigue(dt);
  const fin = ss(413, 415, P);
  caja.classList.toggle('is-in', P > 402.6 && P < 413.4);
  marco.update({ p: P / FIN, playing: auto, cromo: ss(7, 8.5, P), inicio: compilado ? 1 - ss(0.1, 0.9, P) : 0, fin });
  requestAnimationFrame(bucle);
}
requestAnimationFrame(bucle);

// ---------------------------------------------------------------- captures and tests (?debug)

async function guardar(ruta: string, c: HTMLCanvasElement, q = 0.88) {
  const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), 'image/jpeg', q));
  await fetch(`/__guardar?f=${encodeURIComponent(ruta)}`, { method: 'POST', body: blob });
}
const enElla = (b: number) => (b > 166 && b < 201) || b > 380;
/** A still at beat b: she has lived long enough by then to be herself. */
function foto(b: number, t = 40 + b, marcas = true) {
  if (enElla(b)) while (ella.pasos < 700) ella.vivir(20, t);
  cuadro(b, t, 1 / 60);
  const o = document.createElement('canvas');
  o.width = escenario.W; o.height = escenario.H;
  const x = o.getContext('2d')!;
  x.drawImage(canvas, 0, 0);
  if (marcas) x.drawImage(plate, 0, 0);
  return o;
}
const espera = () => new Promise((r) => setTimeout(r, 0));
let lienzo: HTMLCanvasElement | undefined;
const api = {
  listo: async () => { await listo; },
  get total() { return FIN; },
  get P() { return P; },
  get destino() { return meta; },
  get estado() { return { dpr: escenario.dpr, vivos, ...fluidez.estado, auto, pasos: ella.pasos }; },
  pxDe: (b: number) => b * PX,
  tramos: () => TRAMOS.map((t) => [t.id, t.desde]),
  grabar() { grabando = true; },
  genes: () => escribir(mia),
  poner(s: string, semilla = 1) { const x = leer(s); if (x) { ella.genes(x.g); ella.nacer(semilla); } },
  hija: (s: string, azar = 1) => { let a = azar; return escribir(hija(leer(s)!, () => ((a = (a * 16807) % 2147483647) / 2147483647))); },
  /** Tests: one frame (needs ?cap): the camera, the brightest pixel, the share of lit pixels, a 32×18 signature. */
  sonda(b: number, t = 50) {
    cuadro(b, t, 1 / 60);
    const c = (lienzo ??= document.createElement('canvas'));
    c.width = 320; c.height = 180;
    const x = c.getContext('2d', { willReadFrequently: true })!;
    x.drawImage(canvas, 0, 0, 320, 180);
    const d = x.getImageData(0, 0, 320, 180).data;
    const firma = new Array<number>(32 * 18).fill(0);
    let max = 0, con = 0, quema = 0;
    for (let j = 0; j < 180; j++) for (let n = 0; n < 320; n++) {
      const o = (j * 320 + n) * 4, v = d[o] + d[o + 1] + d[o + 2];
      if (v > max) max = v; if (v > 45) con++; if (v > 690) quema++;
      firma[Math.floor(j / 10) * 32 + Math.floor(n / 10)] += v;
    }
    return { pos: camera.position.toArray(), fov: camera.fov, max, luz: con / 57600, quema: quema / 57600, firma: firma.map((v) => Math.round(v / 100)) };
  },
  /** Tests: the mean cost of a frame at beat b (ms, waiting for the card). */
  ritmo(b: number, n = 20) {
    const gl = renderer.getContext(), px = new Uint8Array(4);
    const fin = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    cuadro(b, 50, 1 / 60); fin();
    const t0 = performance.now();
    for (let j = 0; j < n; j++) cuadro(b, 50 + j / 60, 1 / 60);
    fin();
    return (performance.now() - t0) / n;
  },
  /** The same with a film less sharp, and with fewer points. */
  costo(b: number, n = 4, nitidez = 1, parte = 1) {
    const antes = [escenario.nitidez, vivos]; escenario.nitidez = nitidez; vivos = Math.round(cuantos * parte); ajustarGana();
    const ms = api.ritmo(b, n); [escenario.nitidez, vivos] = antes; ajustarGana(); return ms;
  },
  momentos: () => ROTULOS.map(([d, , n]) => [d, n[0]]),
  sinNota,
  async sonar(desde = 0, hasta = FIN, nombre = 'viaje') {
    const fps = 15, cuadros = [];
    for (let b = desde, k = 0; b < hasta; b += RITMO / fps, k++) cuadros.push({ escena: escenaEn(b), ritmo: RITMO, salto: false, tiempo: k / fps });
    const datos = await sonido.renderizar(cuadros, fps);
    await fetch(`/__guardar?f=capturas/sonido/${nombre}.wav`, { method: 'POST', body: datos });
    return { segundos: cuadros.length / fps };
  },
  /** A sheet of several of her: each a set of genes and settings, at several ages. */
  async explora(ruta: string, lista: { g: number[]; k?: number[]; R?: number; semilla?: number }[], edades: number[], tw = 320, b = 185) {
    grabando = true; await listo; TRAMOS.find((t) => t.id === 'ella')!.gana = 0.06;
    const th = Math.round(tw * 0.75), out = document.createElement('canvas'), dat: string[] = [];
    out.width = edades.length * tw; out.height = lista.length * th; const o = out.getContext('2d')!;
    for (const [n, l] of lista.entries()) {
      ella.genes(l.g); if (l.k) ella.ajuste.set(...(l.k as [number, number, number, number])); if (l.R) ella.alcance.value = l.R; ella.nacer(l.semilla ?? 1);
      for (const [j, e] of edades.entries()) { while (ella.pasos < e) ella.vivir(10, ella.pasos / 60); cuadro(b, 50 + ella.pasos / 60, 0); const h = escenario.H, w = h / 0.75; o.drawImage(canvas, (escenario.W - w) / 2, 0, w, h, j * tw, n * th, tw, th); await espera(); }
      o.fillStyle = '#ffc4a3'; o.font = '16px monospace'; o.fillText(String(n), 6, n * th + 18);
    }
    await guardar(ruta, out); return dat;
  },
  /** Finds the gain of the stretch on at beats `bs` that leaves `meta` of the frame at its brightest. */
  calibra(bs: number[], meta = 0.004) {
    const i = donde(bs[0]).i, t = TRAMOS[i];
    let a = Math.log(0.003), b = Math.log(6);
    for (let n = 0; n < 9; n++) { const m = (a + b) / 2; t.gana = Math.exp(m); let q = 0; for (const x of bs) q = Math.max(q, api.sonda(x).quema); if (q > meta) b = m; else a = m; }
    const x = Math.exp((a + b) / 2); t.gana = x; return [t.id, +x.toFixed(4)];
  },
  jpg: (b: number, t: number, q = 0.95, marcas = false) => foto(b, t, marcas).toDataURL('image/jpeg', q),
  async hoja(ruta: string, beats: number[], cols = 4, tw = 480, marcas = true) {
    grabando = true;
    await listo;
    const th = Math.round((tw * escenario.H) / escenario.W), out = document.createElement('canvas');
    out.width = cols * tw; out.height = Math.ceil(beats.length / cols) * th;
    const o = out.getContext('2d')!;
    o.imageSmoothingQuality = 'high';
    for (const [n, b] of beats.entries()) {
      const x = (n % cols) * tw, y = Math.floor(n / cols) * th;
      o.drawImage(foto(b, 40 + b, marcas), x, y, tw, th);
      o.font = `500 ${Math.round(tw / 32)}px "Geist Mono Variable"`; o.fillStyle = '#ffc4a3'; o.fillText(b.toFixed(1), x + 8, y + tw / 26);
      await espera();
    }
    await guardar(ruta, out);
    return [out.width, out.height];
  },
};
if (params.has('debug')) Object.assign(window, { viaje: api });
