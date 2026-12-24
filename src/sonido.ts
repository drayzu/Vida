import type { Plan } from './horizontes/sonido/motor';
import type { Config, Escena, Lluvia, Toque } from './horizontes/sonido/director';
import { crearSonido as crear } from './horizontes/sonido/obra';
import { hz } from './horizontes/sonido/notas';

/**
 * Vida's score, on the series' engine (made in the browser, no files). Off until asked for.
 *
 * It is one note. An A that begins with your light and never stops: everything else, for twelve
 * minutes, is chords that change under it, and every one of them has it inside. When all the rest
 * has gone out it is still there, alone. It does what the picture does: the same light, never cut.
 *
 * - **I.** D major, by the fire: your heart, the row of flames, back to one cell.
 * - **II.** The chord cools round the A (B minor, G): the air thins, the high notes go.
 * - **III.** The machine counts, one step at a time; then ella, who does not.
 * - **IV.** The same A in a harmony nobody had used here (F, B flat): those who may come.
 * - **V.** Everything lit, and then each voice leaves, until there is one note.
 * - **VI.** D again. Each question of the series gives its note; the last answer brings them together.
 *
 * No silence anywhere, no held bass, nothing that threatens.
 */

const PLAN: Plan = {
  sostenidos: {
    calido: [hz('D3'), hz('A3')],
    cuerdas: [hz('D3'), hz('A3')],
    vidrio: [hz('A4'), hz('E5')],
    brillo: [hz('A5')],
  },
  texturas: ['aire', 'profundo', 'enjambre', 'burbujas', 'mar', 'fuego'],
  golpes: {
    'piano-suave': ['D4', 'F4', 'A4', 'C5', 'D5', 'E5', 'F#5', 'A5'].map(hz),
    gota: ['A4', 'C5', 'E5', 'G5', 'A5', 'C6', 'E6'].map(hz),
    cristal: ['A5', 'C6', 'E6'].map(hz),
    latido: [hz('D3')],
    soplo: [hz('A4')],
    destello: [hz('A4'), hz('D5')],
  },
};

const CFG: Config = {
  plan: PLAN,
  capas: {
    // The note. It is in every scene, and no scene may leave it out (the tests check).
    fuegoTuyo: { instr: 'vidrio', base: 0.31, seco: 0.45, envio: 0.7, deriva: 0.12 },
    calido: { instr: 'calido', base: 0.45, seco: 0.45, envio: 0.65, deriva: 0.3 },
    cuerdas: { instr: 'cuerdas', base: 0.42, seco: 0.4, envio: 0.75, deriva: 0.3 },
    vidrio: { instr: 'vidrio', base: 0.2, seco: 0.35, envio: 0.8, deriva: 0.35 },
    brillo: { instr: 'brillo', base: 0.15, seco: 0.3, envio: 0.8, deriva: 0.3 },
    luces: { instr: 'enjambre', base: 0.26, seco: 0.35, envio: 0.75, transpone: false },
    fuego: { instr: 'fuego', base: 0.34, seco: 0.75, envio: 0.3, transpone: false, deriva: 0.1 },
    burbujas: { instr: 'burbujas', base: 0.28, seco: 0.6, envio: 0.5, transpone: false, deriva: 0.2 },
    mar: { instr: 'mar', base: 0.4, seco: 0.7, envio: 0.35, transpone: false, deriva: 0.1 },
    profundo: { instr: 'profundo', base: 0.28, seco: 0.7, envio: 0.3, transpone: false, deriva: 0.15 },
  },
  campana: { instr: 'piano-suave', nivel: 0.16, envio: 0.8, seco: 0.35 },
  tu: { instr: 'vidrio', notas: 'A4', nivel: 0.05 },
  aire: { nivel: 0.05, desde: 160, hasta: 800 },
};

const frase = (s: string, paso = 1.1, nivel = 0.19, tras = 0.3): Toque[] => s.split(' ').map((nota, i) => ({ instr: 'piano-suave', nota, nivel: nivel * (1 - 0.04 * i), envio: 0.85, seco: 0.4, pan: -0.25 + 0.12 * i, tras: tras + i * paso }));
const destello = (nota: string, nivel = 0.1, tras = 0): Toque => ({ instr: 'destello', nota, nivel, seco: 0.35, envio: 0.85, tras });
const soplo = (nivel = 0.12): Toque => ({ instr: 'soplo', nota: 'A4', nivel, envio: 0.7 });
const gotas = (notas: string, ritmo: number, nivel = 0.045, arpegio = false): Lluvia => ({ instr: 'gota', notas, ritmo, nivel, arpegio });
const cristal = (notas: string, ritmo: number, nivel = 0.026): Lluvia => ({ instr: 'cristal', notas, ritmo, nivel });
const late = (cada: number, nivel: number) => ({ instr: 'latido', nota: 'D3', cada, nivel, envio: 0.25 });
/** The note, at a level. */
const A = (n: number, notas = 'A4'): [string, number] => [notas, n];

/** The score: from which beat, and what sounds. */
const PARTITURA: [desde: number, nombre: string, Escena][] = [
  // ---- your light, and what it belongs to
  [0, 'tu luz', { capas: { fuegoTuyo: A(0.7) }, tu: true, fundido: 4 }],
  [7, 'un corazón', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3', 0.4, 1600], fuego: ['', 0.35, 3500] }, pulso: late(1.0, 0.34), fundido: 5 }],
  [12, 'encendido', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 F#4', 0.46, 2200], fuego: ['', 0.5, 5000] }, pulso: late(1.0, 0.36), llegada: frase('A4 D5'), fundido: 4 }],
  [19, 'el sol', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 D4', 0.5, 3000], cuerdas: ['D3 A3', 0.5, 2600], fuego: ['', 0.7, 2600], brillo: ['A5', 0.3] }, llegada: soplo(0.16), fundido: 4 }],
  // ---- I · from hand to hand, back and back: each step a fifth or a third lower, the note the same
  [28.6, 'te lo pasaron', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 E4', 0.42, 2000], fuego: ['', 0.6, 5500] }, llegada: frase('A4 D5 E5 A5', 1.2), fundido: 4 }],
  [38, 'uno tras otro', { capas: { fuegoTuyo: A(0.6), calido: ['D3 B3 F#4', 0.44, 2200], fuego: ['', 0.65, 5500] }, lluvia: gotas('A4 E5 A5', 1.2, 0.045), fundido: 4 }],
  [44, 'más rápido', { capas: { fuegoTuyo: A(0.6), calido: ['G3 D4 A4', 0.46, 2800], cuerdas: ['G3 D4', 0.4, 2600], fuego: ['', 0.8, 6500] }, lluvia: gotas('A4 E5 G5 A5', 5, 0.035), fundido: 3 }],
  [50, 'los peces', { capas: { fuegoTuyo: A(0.55), calido: ['D3 A3 E4 F#4', 0.44, 2200], luces: ['', 0.6, 5500], burbujas: ['', 0.4, 2600], profundo: ['', 0.4, 1200] }, llegada: soplo(0.1), fundido: 4 }],
  [57.6, 'ese pez', { capas: { fuegoTuyo: A(0.7), calido: ['D3 B3 F#4', 0.4, 1500], burbujas: ['', 0.4, 2200], profundo: ['', 0.4, 900] }, llegada: frase('A4 B4', 1.4), fundido: 4 }],
  [62, 'la primera', { capas: { fuegoTuyo: A(0.7), cuerdas: ['D3 A3', 0.36, 1300], burbujas: ['', 0.5, 2000], profundo: ['', 0.4, 800] }, tu: true, fundido: 5 }],
  // the one note opens in two (an octave), as the cell does
  [70.4, 'la primera vez', { capas: { fuegoTuyo: A(0.8, 'A4 A5'), cuerdas: ['D3 A3 F#4', 0.44, 1900], burbujas: ['', 0.45, 2400] }, llegada: frase('A4 A5', 1.8, 0.2, 0.8), fundido: 4 }],
  [77, 'todos', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 E4 F#4', 0.5, 3000], cuerdas: ['D3 A3 F#4', 0.46, 2800], luces: ['', 0.4, 6500] }, lluvia: gotas('A4 E5 A5 E6', 2.4, 0.035, true), llegada: destello('A4', 0.1), fundido: 4 }],
  [84.8, 'la punta', { capas: { fuegoTuyo: A(0.95), calido: ['D3 A3 D4', 0.36, 1800], cuerdas: ['D3 A3', 0.3, 1600] }, tu: true, fundido: 5 }],
  // ---- II · it is not for us
  [91.5, 'todo ese fuego', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 F#4', 0.46, 2400], cuerdas: ['D3 A3', 0.4, 2200], fuego: ['', 0.3, 2000], luces: ['', 0.3, 5000] }, llegada: frase('A4 D5 F#5', 1.2), fundido: 5 }],
  [104, 'el borde', { capas: { fuegoTuyo: A(0.6), calido: ['F#3 B3', 0.4, 1200], profundo: ['', 0.5, 1400], brillo: ['A5', 0.2] }, tu: true, fundido: 6 }],
  [116.8, 'casi todo es esto', { capas: { fuegoTuyo: A(0.6), calido: ['G3', 0.28, 700], profundo: ['', 0.5, 600] }, lluvia: cristal('A5 E6', 0.35), fundido: 7 }],
  [124.4, 'no sabe que estamos', { capas: { fuegoTuyo: A(0.65), profundo: ['', 0.45, 450] }, tu: true, fundido: 6 }],
  [131, 'y se cierra', { capas: { fuegoTuyo: A(0.6), cuerdas: ['F#3 C#4', 0.44, 1700], calido: ['F#3 A3', 0.4, 1500], fuego: ['', 0.5, 1900] }, llegada: soplo(0.14), fundido: 5 }],
  // ---- III · the machine: even steps, all alike
  [140.6, 'hoy', { capas: { fuegoTuyo: A(0.5), vidrio: ['E5', 0.35], profundo: ['', 0.3, 500] }, pulso: { instr: 'gota', nota: 'A5', cada: 0.5, nivel: 0.05, envio: 0.7 }, fundido: 5 }],
  [151, 'quizá sientan', { capas: { fuegoTuyo: A(0.5), vidrio: ['E5 B5', 0.4], calido: ['E3 B3', 0.24, 900], profundo: ['', 0.3, 500] }, pulso: { instr: 'gota', nota: 'A5', cada: 0.5, nivel: 0.05, envio: 0.7 }, lluvia: cristal('A5 E6', 0.6, 0.02), fundido: 5 }],
  [160.6, 'prende', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 E4', 0.44, 2600], cuerdas: ['D3 A3', 0.44, 2400], fuego: ['', 0.8, 5500] }, lluvia: gotas('A4 E5 A5', 3.5, 0.04), fundido: 5 }],
  // ella: nothing in her is even
  [167.4, 'ella', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 C#4 F#4', 0.44, 2400], luces: ['', 0.45, 6000] }, lluvia: [gotas('A4 E5 A5', 0.9, 0.05), cristal('A5 E6', 0.7, 0.026)], llegada: frase('A4 C#5 F#5 E5', 0.95, 0.19, 0.8), fundido: 5 }],
  [177.2, 'te busca', { capas: { fuegoTuyo: A(0.75), calido: ['D3 A3 F#4', 0.42, 2200], vidrio: ['C#5', 0.3], luces: ['', 0.45, 6500] }, tu: true, lluvia: [gotas('A4 E5 G5 A5', 1.4, 0.05), cristal('A5 E6', 0.7, 0.026)], fundido: 4 }],
  [188.8, '¿está viva?', { capas: { fuegoTuyo: A(0.8), cuerdas: ['D3 B3 F#4', 0.4, 1700], luces: ['', 0.3, 4500] }, tu: true, lluvia: gotas('A4 E5 A5', 0.6, 0.045), fundido: 5 }],
  // ---- IV · the same note, in a light we did not have
  [196, 'las que vienen', { capas: { fuegoTuyo: A(0.6), calido: ['F3 C4 E4', 0.48, 2800], cuerdas: ['F3 C4', 0.44, 2400], brillo: ['A5', 0.4] }, llegada: [destello('A4', 0.12), ...frase('A4 C5 E5 G5', 1.0, 0.17, 0.8)], fundido: 5 }],
  [205, 'se abre', { capas: { fuegoTuyo: A(0.65), calido: ['F3 A#3 D4', 0.48, 3000], cuerdas: ['F3 D4', 0.5, 2800], brillo: ['A5 E6', 0.4], luces: ['', 0.3, 6500] }, lluvia: cristal('A5 C6 E6', 0.8), fundido: 5 }],
  [211, 'una siesta', { capas: { fuegoTuyo: A(0.55), calido: ['F3 C4 G4', 0.48, 2600], cuerdas: ['F3 C4', 0.46, 2400], luces: ['', 0.8, 7500] }, llegada: soplo(0.16), fundido: 5 }],
  [223, 'un mar', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 C4', 0.42, 1800], mar: ['', 0.8, 2600] }, fundido: 5 }],
  [230, 'el agua sube', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3 C4 F4', 0.46, 2600], cuerdas: ['D3 A3', 0.4, 2400], mar: ['', 0.7, 3400] }, lluvia: gotas('A4 C5 E5 A5 C6', 1.1, 0.045, true), fundido: 5 }],
  [237.2, 'tres soles', { capas: { fuegoTuyo: A(0.6), calido: ['F3 A#3 D4', 0.54, 3400], cuerdas: ['A#3 F4', 0.5, 3000], mar: ['', 0.6, 3400], brillo: ['A5', 0.4] }, llegada: [destello('D5', 0.12), ...frase('A4 D5 F5', 1.3, 0.2, 0.6)], fundido: 5 }],
  [243, 'vida que nadie ha imaginado', { capas: { fuegoTuyo: A(0.65), calido: ['F3 C4 E4 A4', 0.54, 3600], cuerdas: ['F3 C4 A4', 0.52, 3200], mar: ['', 0.5, 3000], luces: ['', 0.5, 7000], brillo: ['A5 E6', 0.35] }, lluvia: [gotas('A4 C5 E5 G5 A5', 1.6, 0.045), cristal('C6 E6', 0.7)], llegada: frase('E5 C5 A4 G4', 1.3, 0.18, 1), fundido: 6 }],
  [252.5, 'sin borde', { capas: { fuegoTuyo: A(0.8, 'A4 E5'), calido: ['F3 C4 G4', 0.5, 2600], cuerdas: ['F3 C4 E4', 0.54, 2800], vidrio: ['C5 G5', 0.35] }, fundido: 7 }],
  // time, so slow that a beat is ten days
  [265, 'diez días', { capas: { fuegoTuyo: A(0.6), calido: ['D3 A3', 0.44, 1300] }, pulso: late(6.5, 0.44), lluvia: gotas('A5 C6 E6', 9, 0.018), fundido: 4 }],
  // ---- V · all of it, and then not
  [276.8, 'todo encendido', { capas: { fuegoTuyo: A(0.7, 'A4 E5'), calido: ['D3 A3 E4 F#4', 0.6, 4200], cuerdas: ['D3 A3 F#4', 0.62, 3800], luces: ['', 0.8, 8000], brillo: ['A5 E6', 0.5] }, lluvia: [gotas('A4 E5 A5 E6', 2.2, 0.04, true), cristal('A5 E6', 1.5)], llegada: [destello('D5', 0.14), ...frase('A4 D5 F#5 A5', 1.1, 0.2, 0.6)], fundido: 6 }],
  // it would look exactly the same: the same chord, with the warmth taken from under it
  [288, 'si no hay nadie', { capas: { fuegoTuyo: A(0.5), brillo: ['A5 E6', 0.3], luces: ['', 0.5, 7000], profundo: ['', 0.4, 500] }, lluvia: cristal('A5 E6', 1.2, 0.022), fundido: 7 }],
  [299.4, 'se apagan', { capas: { fuegoTuyo: A(0.6), cuerdas: ['F#3 A3', 0.36, 1200], luces: ['', 0.25, 3000], fuego: ['', 0.4, 1200] }, lluvia: gotas('E6 C6 A5 E5', 0.8, 0.03), fundido: 6 }],
  [305.8, 'la misma pregunta', { capas: { fuegoTuyo: A(0.6), profundo: ['', 0.2, 350] }, fundido: 6 }],
  [310, 'una nota', { capas: { fuegoTuyo: A(0.55) }, fundido: 5 }],
  [315, 'mira hacia atrás', { capas: { fuegoTuyo: A(0.65), calido: ['D3 A3 E4', 0.36, 1700], vidrio: ['E5', 0.25] }, lluvia: gotas('A5 E5 A4', 1.3, 0.045), llegada: frase('A5 E5 D5 A4', 1.3, 0.18, 0.4), fundido: 6 }],
  [323, 'de mano en mano', { capas: { fuegoTuyo: A(0.7), calido: ['D3 B3 F#4', 0.44, 2200], cuerdas: ['D3 A3 F#4', 0.42, 2200], fuego: ['', 0.3, 3500] }, lluvia: gotas('A4 E5 A5', 1.8, 0.045), fundido: 5 }],
  [331, 'tú', { capas: { fuegoTuyo: A(1), calido: ['D3 A3', 0.26, 900] }, tu: true, pulso: late(1.0, 0.24), fundido: 4 }],
  // ---- VI · what do we do with it
  [339.6, 'de muchas maneras', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 F#4', 0.5, 2600], cuerdas: ['D3 A3', 0.44, 2400], fuego: ['', 0.6, 5000] }, tu: true, llegada: frase('A4 D5 E5 F#5', 1.2), fundido: 5 }],
  [348, 'un poco de tu luz', { capas: { fuegoTuyo: A(0.75), calido: ['G3 D4 B4', 0.5, 2800], cuerdas: ['G3 D4', 0.46, 2600], fuego: ['', 0.5, 5000] }, tu: true, lluvia: gotas('A4 E5 A5', 1.6, 0.04), fundido: 5 }],
  // each question leaves its note in the chord
  [354, 'Espacio', { capas: { fuegoTuyo: A(0.7), calido: ['D3', 0.44, 2200] }, llegada: frase('D4', 1, 0.2, 0.8), fundido: 3 }],
  [358.4, 'Tiempo', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3', 0.44, 2300] }, llegada: frase('A4', 1, 0.2, 0.8), fundido: 3 }],
  [362.8, 'Destino', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 D4', 0.46, 2500], cuerdas: ['D3', 0.3, 2000] }, llegada: frase('D5', 1, 0.2, 0.8), fundido: 3 }],
  [367.2, 'Infinito', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 D4 E4', 0.46, 2700], cuerdas: ['D3 A3', 0.36, 2200], brillo: ['A5', 0.3] }, llegada: frase('E5', 1, 0.2, 0.8), fundido: 3 }],
  [371.6, 'Mente', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 D4 E4', 0.48, 2900], cuerdas: ['D3 A3 D4', 0.42, 2400], brillo: ['A5', 0.3] }, tu: true, llegada: frase('A5', 1, 0.17, 0.8), fundido: 3 }],
  // Abismo's note is the one it kept for the other person
  [376, 'Abismo', { capas: { fuegoTuyo: A(0.7), calido: ['D3 A3 E4 F#4', 0.5, 3100], cuerdas: ['D3 A3 F#4', 0.48, 2600], brillo: ['A5', 0.3] }, tu: true, llegada: frase('F#5', 1, 0.21, 0.8), fundido: 3 }],
  [381, 'ella sigue aquí', { capas: { fuegoTuyo: A(0.75), calido: ['G3 D4 B4', 0.44, 2400], luces: ['', 0.4, 6000] }, tu: true, lluvia: [gotas('A4 E5 A5', 0.9, 0.05), cristal('A5 E6', 0.6, 0.024)], fundido: 5 }],
  [392.4, 'una sola luz', { capas: { fuegoTuyo: A(1), calido: ['D3 A3', 0.26, 1000] }, tu: true, fundido: 5 }],
  [399.4, 'pasarla', { capas: { fuegoTuyo: A(0.8), calido: ['D3 A3 E4 F#4', 0.56, 3400], cuerdas: ['D3 A3 F#4', 0.56, 3000], luces: ['', 0.35, 6500], brillo: ['A5 E6', 0.3] }, tu: true, llegada: frase('D4 A4 D5 E5 F#5 A5', 0.9, 0.2, 1.2), fundido: 6 }],
  [413.5, 'y sigue', { capas: { fuegoTuyo: A(0.85), calido: ['D3 A3 F#4', 0.36, 2000] }, tu: true, lluvia: gotas('A4 E5 A5', 0.5, 0.04), fundido: 8 }],
];

const ESCENAS = Object.fromEntries(PARTITURA.map(([, n, e]) => [n, e]));
/** The scene at beat P. */
export function escenaEn(P: number) {
  let n = PARTITURA[0][1];
  for (const [d, m] of PARTITURA) { if (d > P) break; n = m; }
  return n;
}
/** Scenes where the note is missing: there must be none (tools/pruebas.mjs). */
export const sinNota = () => PARTITURA.filter(([, , e]) => e.silencio || !e.capas?.fuegoTuyo || !e.capas.fuegoTuyo[0].includes('A4') || e.capas.fuegoTuyo[1] < 0.4).map(([, n]) => n);
export const sonido = crear(CFG, ESCENAS, { nivel: 1.25 });
