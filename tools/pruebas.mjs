// The journey's tests, without a window: headless Chrome (with the GPU) against the dev server.
//   node tools/pruebas.mjs barrido:1/3     (1: console, black, burnt and still; one part of three)
//   node tools/pruebas.mjs saltos:1/3      (2: a jump draws the same frame as getting there)
//   node tools/pruebas.mjs scroll          (3: the scroll, ?p, genes, the link)
//   node tools/pruebas.mjs ritmo           (4: alone, or the times mean nothing)
// The parts of 1 and 2 can run at once. Exit code 1 if any fails.
import { abrir } from './cromo.mjs';
import { setTimeout as sleep } from 'node:timers/promises';

const [parte, trozo] = (process.argv[2] ?? 'todo').split(':');
const [n, de] = (trozo ?? '1/1').split('/').map(Number);
const hace = (x) => parte === 'todo' || parte === x;
const fallos = [];
const falla = (s) => { fallos.push(s); console.log('  FALLA ·', s); };
const dif = (a, b) => { let d = 0, s = 0; for (let i = 0; i < a.length; i++) { d += Math.abs(a[i] - b[i]); s += Math.max(a[i], b[i]); } return d / (s + 50); };
const c = await abrir({ port: 11500 + { todo: 0, barrido: 10 + n, saltos: 20 + n, scroll: 30, ritmo: 31 }[parte] });
await c.ir('index.html?debug&cap=1600x900', 200);
await c.evaluar('viaje.listo()');
await c.evaluar('viaje.grabar()');
const total = await c.evaluar('viaje.total');
const tramos = await c.evaluar('viaje.tramos()');

if (hace('barrido')) {
  const a = (total / de) * (n - 1), b = (total / de) * n, PASO = 0.25;
  const S = await c.evaluar(`(() => { const o = []; for (let b = ${a}; b <= ${b}; b += ${PASO}) o.push([b, viaje.sonda(b)]); return o; })()`);
  const negros = S.filter(([, s]) => s.max < 260).map(([b]) => b);
  const quema = S.filter(([, s]) => s.quema > 0.05).map(([b, s]) => `${b.toFixed(1)} (${(s.quema * 100).toFixed(0)} %)`);
  if (S.some(([, s]) => s.pos.some((v) => !Number.isFinite(v)))) falla('la cámara tiene un valor que no es un número');
  const quietos = []; let desde = 0;
  for (let i = 1; i <= S.length; i++) { if (i < S.length && dif(S[i][1].firma, S[i - 1][1].firma) < 0.004) continue; if ((i - 1 - desde) * PASO >= 1.5) quietos.push(`${S[desde][0].toFixed(1)}–${S[i - 1][0].toFixed(1)}`); desde = i; }
  // Nothing changes at once: the light of the whole frame moves by little from one step to the next.
  const saltos = S.slice(1).map(([b, s], i) => [b, dif(s.firma, S[i][1].firma)]).filter(([, d]) => d > 0.72).map(([b, d]) => `${b.toFixed(2)} (${(d * 100).toFixed(0)} %)`);
  console.log(`1 · beats ${a.toFixed(0)}–${b.toFixed(0)}: ${S.length} cuadros, ${c.errores} errores · negros: ${negros.join(', ') || 'no'} · quemados: ${quema.join(', ') || 'no'} · quietos: ${quietos.join(', ') || 'no'} · cambios bruscos: ${saltos.join(', ') || 'no'}`);
  if (negros.length) falla('la luz se corta'); if (quema.length) falla('cuadros quemados'); if (quietos.length) falla('tramos quietos'); if (saltos.length) falla('cambios bruscos');
  const sn = await c.evaluar('viaje.sinNota()'); if (sn.length) falla(`escenas sin la nota: ${sn}`);
}

if (hace('saltos')) {
  // (Not where ella is on: she lives, so no two visits draw her the same.)
  const bs = tramos.slice(1).flatMap(([, d]) => [d + 1.6, d + 7]).filter((b) => b < 380 && !(b > 166 && b < 201)).filter((_, i) => i % de === n - 1);
  const antes = await c.evaluar(`${JSON.stringify(bs)}.map((b) => viaje.sonda(b).firma)`);
  let peor = 0;
  for (const [i, b] of bs.entries()) { await c.ir(`index.html?debug&cap=1600x900&p=${b}`, 200); await c.evaluar('viaje.listo()'); const d = dif(antes[i], await c.evaluar(`viaje.sonda(${b}).firma`)); peor = Math.max(peor, d); if (d > 0.02) falla(`saltar a ${b} no da el mismo cuadro (${(d * 100).toFixed(1)} %)`); }
  console.log(`2 · saltar = llegar: ${bs.length} saltos, diferencia máxima ${(peor * 100).toFixed(2)} %`);
}

if (hace('ritmo')) {
  const ms = await c.evaluar(`(() => { const o = []; for (let b = 0.5; b <= viaje.total; b += 2) o.push([b, viaje.ritmo(b, 8)]); return o; })()`);
  const t = ms.reduce((a, x) => (x[1] > a[1] ? x : a));
  console.log(`4 · ritmo: el cuadro más caro ${t[1].toFixed(1)} ms (beat ${t[0]}); media ${(ms.reduce((a, x) => a + x[1], 0) / ms.length).toFixed(1)} ms`);
  // What the page does when a frame costs too much: a film less sharp, and fewer points (src/motor/fluidez.ts). It fails if not even so.
  const caros = ms.filter(([, m]) => m > 16.6); if (caros.length) {
    const alivio = await c.evaluar(`(async () => { const o = []; for (const b of ${JSON.stringify(caros.map(([b]) => b))}) {  o.push([b, viaje.costo(b, 8, 0.75, 0.43)]); } return o; })()`), l = alivio.filter(([, m]) => m > 16.6);
    console.log(`    a calidad completa pasan de 16,6 ms: ${caros.map(([b, m]) => `${b} (${m.toFixed(0)})`).join(', ')}`);
    if (l.length) falla(`ni aligerado llega a 60 por segundo en: ${l.map(([b, m]) => `${b} (${m.toFixed(0)})`).join(', ')}`);
  }
}

if (hace('scroll')) {
  await c.ir('index.html?debug', 200); await c.evaluar('viaje.listo()');
  for (const b of [120, 330, 40]) { await c.evaluar(`scrollTo(0, viaje.pxDe(${b}))`); let P; for (let i = 0; i < 40; i++) { await sleep(300); P = await c.evaluar('viaje.P'); if (Math.abs(P - b) <= 0.05) break; } if (Math.abs(P - b) > 0.05) falla(`el scroll a ${b} dejó el viaje en ${P.toFixed(2)}`); }
  await c.ir('index.html?debug&p=210', 200); await c.evaluar('viaje.listo()');
  let P = await c.evaluar('viaje.P'); if (Math.abs(P - 210) > 0.05) falla(`?p=210 dejó el viaje en ${P}`);
  await c.ir('index.html?debug&p=basura&vida=basura', 200); await c.evaluar('viaje.listo()');
  P = await c.evaluar('viaje.P'); if (P !== 0) falla(`?p=basura dejó el viaje en ${P}`);
  // She is the same one when you come back; a link gives a daughter, the same one each time.
  const mia = await c.evaluar('viaje.genes()');
  await c.ir('index.html?debug', 200); if ((await c.evaluar('viaje.genes()')) !== mia) falla('al volver no es la misma');
  await c.ir(`index.html?debug&vida=${mia}`, 200); const h1 = await c.evaluar('viaje.genes()');
  await c.ir(`index.html?debug&vida=${mia}`, 200); const h2 = await c.evaluar('viaje.genes()');
  if (h1 === mia || Number(h1.split('.')[0]) !== Number(mia.split('.')[0]) + 1) falla(`el enlace no da una hija (${mia} → ${h1})`);
  if (h1 !== h2) falla('el mismo enlace da otra hija cada vez');
  // ▷ moves it, to the end and past the button.
  await c.ir('index.html?debug&p=410', 200); await c.evaluar('viaje.listo()'); await sleep(300);
  await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'a', code: 'KeyA', text: 'a' }); await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'a', code: 'KeyA' });
  await sleep(4000); P = await c.evaluar('viaje.P'); if (P < 411) falla(`con A el viaje no avanza (${P})`);
  console.log(`3 · scroll, ?p, genes y autoplay: hecho (P ${P.toFixed(1)})`);
}

const errores = await c.cerrar();
if (errores) falla(`${errores} errores en la consola`);
console.log(fallos.length ? `${fallos.length} FALLAS` : 'Todo bien.');
process.exit(fallos.length ? 1 : 0);
