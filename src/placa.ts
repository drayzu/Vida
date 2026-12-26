import { smoothstep as ss } from './engine/math';
import { CAPITULOS, FRASES, ROTULOS, SIETE, UI, type Lang } from './textos';

/** Everything drawn in 2D over the film (so a capture holds it): the captions, the clock, the thread at the right, the sheet. */

export const FONT = {
  serif: (px: number) => `${px}px "Instrument Serif"`,
  italic: (px: number) => `italic ${px}px "Instrument Serif"`,
  mono: (px: number) => `500 ${px}px "Geist Mono Variable"`,
  sans: (px: number) => `500 ${px}px "Geist Variable"`,
};
export const ink = (a = 1) => `rgba(236,231,219,${a})`;
export const ac = (a = 1) => `rgba(255,196,163,${a})`;
type G = CanvasRenderingContext2D;

export function wrap(g: G, text: string, maxW: number) {
  const out: string[] = [];
  let l = '';
  for (const w of text.split(' ')) {
    const t = l ? `${l} ${w}` : w;
    if (g.measureText(t).width > maxW && l) { out.push(l); l = w; } else l = t;
  }
  if (l) out.push(l);
  return out;
}
export const angosto = (W: number, u: number) => W / u < 760;
/** In and out of a text: up over 1 beat, down over the last 0.8. */
const asoma = (P: number, a: number, b: number) => ss(a, a + 0.9, P) * (1 - ss(b - 0.7, b, P));

export interface Reloj { n: string; u: string; pie: string; a: number }
export interface Extra { desde: number; hasta: number; nombre: string; texto: string }

export function dibujar(g: G, u: number, W: number, H: number, P: number, lang: Lang, o: { reloj: Reloj | null; k: number; hilo: number; extras: Extra[] }) {
  const L = lang === 'es' ? 0 : 1, chico = angosto(W, u);
  const x = (chico ? 26 : 44) * u, ancho = chico ? W - 2 * x : 440 * u;
  const cap = CAPITULOS.filter(([d]) => P >= d).at(-1)![1][L];
  const rot = [...ROTULOS.map(([d, h, n, t]) => ({ desde: d, hasta: h, nombre: n[L], texto: t[L] })), ...o.extras];
  const hay = rot.filter((r) => P > r.desde && P < r.hasta);
  const kr = o.reloj ? o.reloj.a : 0;
  const velo = Math.max(kr, ...hay.map((r) => asoma(P, r.desde, r.hasta)), 0) * o.k;
  g.save();
  if (velo > 0.01) {
    // A soft shade under the words, never a box.
    const gr = g.createRadialGradient(x, H, 0, x, H, 620 * u);
    gr.addColorStop(0, `rgba(0,0,0,${0.62 * velo})`); gr.addColorStop(0.5, `rgba(0,0,0,${0.36 * velo})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, H - 640 * u, x + 660 * u, 640 * u);
  }
  g.textBaseline = 'alphabetic';
  g.shadowColor = 'rgba(0,0,0,0.9)';
  g.shadowBlur = 14 * u;
  for (const r of hay) {
    const vecino = (b: number) => rot.some((s) => s !== r && s.nombre === r.nombre && Math.abs(s.desde - b) < 0.8 || s !== r && s.nombre === r.nombre && Math.abs(s.hasta - b) < 0.8);
    const a = asoma(P, r.desde, r.hasta) * o.k;
    // Two sentences under the same name: the name stays while the sentence changes.
    const an = Math.max(a, (vecino(r.hasta) && P > (r.desde + r.hasta) / 2) || (vecino(r.desde) && P < (r.desde + r.hasta) / 2) ? o.k : 0);
    g.font = FONT.sans(16 * u);
    const lineas = wrap(g, r.texto, ancho);
    const sube = Math.max(0, lineas.length - 3) * 23 * u;
    g.globalAlpha = an;
    if (cap) { g.font = FONT.mono(10.5 * u); g.letterSpacing = `${1.6 * u}px`; g.fillStyle = ac(0.95); g.fillText(cap.toUpperCase(), x, H - 262 * u - sube); g.letterSpacing = '0px'; }
    g.font = FONT.italic(34 * u); g.fillStyle = ink(); g.fillText(r.nombre, x, H - 222 * u - sube);
    g.globalAlpha = a; g.font = FONT.sans(16 * u); g.fillStyle = ink(0.86);
    lineas.forEach((l, i) => g.fillText(l, x, H - 192 * u - sube + i * 23 * u));
  }
  if (o.reloj && kr > 0.01) {
    g.globalAlpha = kr * o.k; g.font = FONT.serif(58 * u); g.fillStyle = ink();
    g.fillText(o.reloj.n, x, H - 72 * u);
    const w = g.measureText(o.reloj.n).width; g.font = FONT.serif(24 * u); g.fillStyle = ink(0.66);
    if (o.reloj.u) {
      // (On a phone it must still fit beside the number.)
      const cabe = W - x - 11 * u - (x + w), mide = g.measureText(o.reloj.u).width;
      if (mide > cabe) g.font = FONT.serif(24 * u * Math.max(0.6, cabe / mide));
      g.fillText(o.reloj.u, x + w + 11 * u, H - 74 * u);
    }
    g.font = FONT.mono(10.5 * u); g.letterSpacing = `${1.2 * u}px`; g.fillStyle = ink(0.72); g.fillText(o.reloj.pie.toUpperCase(), x, H - 44 * u); g.letterSpacing = '0px';
  }
  // ---- Alone, in the middle.
  g.textAlign = 'center';
  for (const [d, h, t, y, tam] of FRASES) {
    const a = ss(d, d + 1.4, P) * (1 - ss(h - 1, h, P)) * o.k;
    if (a <= 0.01) continue;
    g.globalAlpha = a; const px = Math.max(tam * (chico ? 0.72 : 1), 17) * u; g.font = FONT.italic(px); g.fillStyle = ink(0.97); g.shadowBlur = 26 * u;
    const ls = wrap(g, t[L], W * (chico ? 0.86 : 0.7));
    ls.forEach((l, i) => g.fillText(l, W / 2, H * y + (i - (ls.length - 1) / 2) * px * 1.16));
  }
  for (const [d, h, obra, q, r, color] of SIETE) {
    if (P < d || P > h) continue;
    const vida = obra === 'Vida', e = vida ? 1.6 : 0.8, a = ss(d, d + e, P) * (1 - ss(h - 0.6, h, P)) * o.k, b = ss(d + (vida ? 2.4 : 1.1), d + (vida ? 4.2 : 1.9), P) * (1 - ss(h - 0.6, h, P)) * o.k;
    const y = vida ? H * 0.17 : H * (chico ? 0.76 : 0.80), z = chico ? 0.74 : 1;
    // A soft shade behind, so the words are read over anything.
    g.globalAlpha = a; g.save(); g.translate(W / 2, y + 14 * u); g.scale(1, vida ? 0.3 : 0.42); const so = g.createRadialGradient(0, 0, 0, 0, 0, 420 * u * z);
    so.addColorStop(0, `rgba(0,0,0,${vida ? 0.35 : 0.72})`); so.addColorStop(0.55, `rgba(0,0,0,${vida ? 0.2 : 0.46})`); so.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = so; g.fillRect(-430 * u * z, -430 * u * z, 860 * u * z, 860 * u * z); g.restore();
    g.shadowBlur = 24 * u;
    g.globalAlpha = a; g.font = FONT.mono(10.5 * u); g.letterSpacing = `${2 * u}px`; g.fillStyle = color; g.fillText(obra.toUpperCase(), W / 2, y - 46 * u * z); g.letterSpacing = '0px';
    g.font = FONT.italic(30 * u * z); g.fillStyle = ink(0.78); g.fillText(q[L], W / 2, y - 6 * u);
    g.globalAlpha = b; g.font = FONT.italic(50 * u * z); g.fillStyle = ink(); 
    const ls = wrap(g, r[L], W * 0.88); ls.forEach((l, i) => g.fillText(l, W / 2, y + 52 * u * z + i * 52 * u * z));
  }
  g.textAlign = 'left';
  g.restore();
}

/** The title, over your light. */
export function titulo(g: G, u: number, W: number, H: number, P: number, lang: Lang) {
  const a = ss(1.6, 3.2, P) * (1 - ss(6.0, 7.4, P));
  if (a < 0.01) return;
  g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(0,0,0,0.8)'; g.shadowBlur = 20 * u; g.globalAlpha = a;
  g.font = FONT.mono(11 * u); g.letterSpacing = `${3 * u}px`; g.fillStyle = ac(); g.fillText('HORIZONTES · 07', W / 2, H * 0.27 - 78 * u); g.letterSpacing = '0px';
  g.font = FONT.serif(104 * u); g.fillStyle = ink(); g.fillText('Vida', W / 2, H * 0.27 + 14 * u);
  g.font = FONT.italic(26 * u); g.fillStyle = ink(0.8); g.fillText(lang === 'es' ? '¿Qué hacemos con ella?' : 'What do we do with it?', W / 2, H * 0.27 + 56 * u);
  g.restore();
}

/** The thread at the right: every one who had it, below you; whoever may, above, dotted. */
const MARCAS: [y: number, clave: string][] = [[0.0, 'primera'], [0.38, 'peces'], [0.58, 'tu'], [0.76, 'ellas'], [1.0, 'estrella']];
const POR: [beat: number, y: number][] = [[0, 0.58], [29, 0.58], [47, 0.52], [52, 0.38], [60, 0.38], [65, 0], [77, 0], [86, 0.58], [165, 0.58], [200, 0.7], [277, 0.84], [300, 0.92], [310, 1], [317, 1], [331, 0.58], [420, 0.58]];
export function hilo(g: G, u: number, W: number, H: number, P: number, lang: Lang, a: number) {
  if (a <= 0.01) return;
  const chico = angosto(W, u), x = chico ? W - 16 * u : W - 58 * u, y0 = H - 96 * u, y1 = 110 * u, Y = (k: number) => y0 + (y1 - y0) * k;
  let i = 0; while (i < POR.length - 2 && P > POR[i + 1][0]) i++;
  const yo = POR[i][1] + (POR[i + 1][1] - POR[i][1]) * ss(POR[i][0], POR[i + 1][0], P);
  g.save(); g.globalAlpha = a; g.lineWidth = Math.max(1, 1.2 * u);
  g.strokeStyle = ac(0.42); g.beginPath(); g.moveTo(x, Y(0)); g.lineTo(x, Y(0.58)); g.stroke();
  g.strokeStyle = ink(0.32); g.setLineDash([1.5 * u, 6 * u]); g.beginPath(); g.moveTo(x, Y(0.58)); g.lineTo(x, Y(1)); g.stroke(); g.setLineDash([]);
  g.font = FONT.mono(9 * u); g.letterSpacing = `${u}px`; g.textAlign = 'right'; g.textBaseline = 'middle';
  for (const [k, c] of MARCAS) {
    const d = Math.abs(k - yo); g.fillStyle = ink(0.4); g.fillRect(x - 3 * u, Y(k) - 0.5 * u, 6 * u, Math.max(1, u));
    if (!chico) { g.globalAlpha = a * (0.22 + 0.7 * (1 - ss(0.02, 0.12, d))); g.fillStyle = ink(); g.fillText(UI[lang][c].toUpperCase(), x - 14 * u, Y(k)); g.globalAlpha = a; }
  }
  g.fillStyle = yo > 0.56 && yo < 0.6 ? 'rgb(120,255,214)' : ac(); g.shadowColor = g.fillStyle; g.shadowBlur = 12 * u; g.beginPath(); g.arc(x, Y(yo), 3.6 * u, 0, 7); g.fill();
  g.restore();
}

/** The sheet (key I). */
export function lamina(g: G, u: number, W: number, H: number, l: { titulo: string; parrafos: string[]; fuentes: string }, a: number, lang: Lang) {
  if (a <= 0.01) return;
  const chico = angosto(W, u), w = chico ? W - 48 * u : 440 * u, x = W - w - (chico ? 24 : 44) * u + (1 - a) * 30 * u;
  g.save(); g.globalAlpha = a; g.fillStyle = chico ? 'rgba(6,6,9,0.97)' : 'rgba(6,6,9,0.92)'; g.fillRect(x - 30 * u, 0, w + 90 * u, H);
  g.fillStyle = ink(0.18); g.fillRect(x - 30 * u, 0, Math.max(1, u), H);
  g.textBaseline = 'alphabetic'; g.font = FONT.mono(10.5 * u); g.letterSpacing = `${1.6 * u}px`; g.fillStyle = ac(); g.fillText(UI[lang].lamina.toUpperCase(), x, 96 * u); g.letterSpacing = '0px';
  g.font = FONT.italic(34 * u); g.fillStyle = ink(); g.fillText(l.titulo, x, 140 * u);
  // The words shrink before they leave the screen.
  let z = 15; const alto = () => { g.font = FONT.sans(z * u); let y = 184 * u; for (const p of l.parrafos) y += wrap(g, p, w).length * z * 1.5 * u + z * 0.9 * u; g.font = FONT.sans(z * 0.8 * u); return y + wrap(g, l.fuentes, w).length * z * 1.2 * u + 20 * u; };
  while (z > 9 && alto() > H - 30 * u) z -= 0.5;
  let y = 184 * u; g.font = FONT.sans(z * u); g.fillStyle = ink(0.84);
  for (const p of l.parrafos) { for (const s of wrap(g, p, w)) { g.fillText(s, x, y); y += z * 1.5 * u; } y += z * 0.9 * u; }
  g.font = FONT.sans(z * 0.8 * u); g.fillStyle = ink(0.5); for (const s of wrap(g, l.fuentes, w)) { g.fillText(s, x, y); y += z * 1.2 * u; }
  g.restore();
}
