import * as THREE from 'three';
import { COMUN } from './glsl';

/**
 * Ella: the one thing in Horizontes that nobody drew. A few thousand grains of six kinds; her genes
 * say which kind goes after which, which runs from which, and how far each one notices. Everything
 * else (the body, its organs, how it moves) is what comes out of running that, live, on the graphics
 * card of whoever is looking.
 *
 * Genes are 36 numbers for who wants whom, and 6 for how far each kind sees. They fit in an address
 * (`?vida=`), so she can be passed on: whoever opens the link gets a daughter, a little different.
 */

export const CLASES = 6;
const NG = CLASES * CLASES + CLASES;
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

export interface Genes {
  g: number[];
  /** Through how many people she has come. */
  pasos: number;
}

/** The first one. Nobody designed her either: her genes were thrown at random, many times, and of
 * the ones that came out she was the one that held together and seemed most alive. */
// prettier-ignore
export const PRIMERA: number[] = [
  0.66, -0.47, 0.22, 0.71, 0.29, 0.65,
  0.05, 0.23, 0.53, 0.54, 0.9, -0.53,
  0.92, 0.55, 0.79, 0.27, 0.17, 0.9,
  -0.05, -0.21, -0.77, 0.2, 0.29, -0.37,
  -0.38, -0.33, -0.1, 0.01, 0.36, 0.32,
  -0.71, 0.61, 0.72, 0.87, -0.76, 0.28,
  -0.56, 0.28, -0.46, 0.19, 0.49, 0.91,
];

export function leer(s: string | null): Genes | null {
  const m = /^(\d{1,5})\.([A-Za-z0-9_-]+)$/.exec(s ?? '');
  if (!m || m[2].length !== NG) return null;
  return { pasos: Number(m[1]), g: [...m[2]].map((c) => (ABC.indexOf(c) / 63) * 2 - 1) };
}
export const escribir = (x: Genes) => `${x.pasos}.${x.g.map((v) => ABC[Math.round(((Math.min(1, Math.max(-1, v)) + 1) / 2) * 63)]).join('')}`;

/** A daughter: her mother's genes, each a little moved, and a light pull to the first (or in a few
 * dozen steps the lineage would drift into things that do not hold together). */
export function hija(m: Genes, azar = Math.random, cuanto = 0.13): Genes {
  const gauss = () => (azar() + azar() + azar() + azar() - 2) * 0.866;
  return { pasos: m.pasos + 1, g: m.g.map((v, i) => Math.min(1, Math.max(-1, v + gauss() * cuanto + (PRIMERA[i] - v) * 0.06))) };
}

const VS = `in vec3 position; void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export function crearElla(renderer: THREE.WebGLRenderer, lado: number) {
  const op = { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false, count: 2 } as const;
  let a = new THREE.WebGLRenderTarget(lado, lado, op);
  let b = new THREE.WebGLRenderTarget(lado, lado, op);
  const genes = { value: new Float32Array(NG) };
  const tri = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const cab = /* glsl */ `precision highp float; precision highp int; precision highp sampler2D;
    layout(location = 0) out vec4 oP; layout(location = 1) out vec4 oV; ${COMUN}`;
  const nacer = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { uS: { value: 1 } },
    vertexShader: VS,
    fragmentShader: `${cab} uniform float uS;
      void main() { uint n = uint(gl_FragCoord.x) + uint(gl_FragCoord.y) * ${lado}u + uint(uS) * 7919u;
        vec3 q = h3(n); oP = vec4(bola(q) * 1.25, floor(h1(n + 77u) * ${CLASES}.0)); oV = vec4(0.0); }`,
    depthTest: false, depthWrite: false,
  });
  const vivir = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { tP: { value: null }, tV: { value: null }, uG: genes, uDt: { value: 1 }, uT: { value: 0 }, uMano: { value: new THREE.Vector4() }, uCalor: { value: 1 }, uR: { value: 1.0 }, uK: { value: new THREE.Vector4(4, 0.0012, 0.9, 0.07) } },
    vertexShader: VS,
    fragmentShader: `${cab}
      uniform sampler2D tP, tV; uniform float uG[${NG}]; uniform float uDt, uT, uCalor; uniform vec4 uK; uniform float uR; uniform vec4 uMano;
      void main() {
        ivec2 yo = ivec2(gl_FragCoord.xy);
        vec4 P = texelFetch(tP, yo, 0); vec3 v = texelFetch(tV, yo, 0).xyz;
        int k = int(P.w);
        float R = uR * (1.0 + 0.3 * uG[${CLASES * CLASES} + k]);
        vec3 f = vec3(0.0); float cerca = 0.0;
        for (int y = 0; y < ${lado}; y++) for (int x = 0; x < ${lado}; x++) {
          vec4 Q = texelFetch(tP, ivec2(x, y), 0);
          vec3 d = Q.xyz - P.xyz; float r2 = dot(d, d);
          if (r2 < 1e-8 || r2 > R * R) continue;
          float r = sqrt(r2), q = r / R;
          // Too near, everything pushes; further out, each kind wants or avoids the other.
          float F = q < 0.42 ? (q / 0.42 - 1.0) * uK.x : uG[k * ${CLASES} + int(Q.w)] * (1.0 - abs(2.0 * q - 1.42) / 0.58);
          f += d / r * F; cerca += 1.0 - q;
        }
        f *= ${(4096 / (lado * lado)).toFixed(3)} * uK.y;
        // She keeps herself together, loosely, and comes to a hand that comes near.
        float l = length(P.xyz); f -= P.xyz * uK.w * (0.25 + 1.6 * ss(0.95, 1.7, l));
        vec3 m = uMano.xyz - P.xyz; float dm = length(m);
        f += m / max(dm, 0.15) * uMano.w * 0.30 * exp(-dm * dm * 0.55);
        f += flujo(P.xyz * 1.1 + uT * 0.12) * 0.02 * uCalor;
        v = (v + f * uDt) * pow(uK.z, uDt);
        float s = length(v); if (s > 0.09) v *= 0.09 / s;
        oP = vec4(P.xyz + v * uDt, P.w); oV = vec4(v, cerca);
      }`,
    depthTest: false, depthWrite: false,
  });
  const malla = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(tri, nacer);
  malla.frustumCulled = false;
  const esc = new THREE.Scene();
  esc.add(malla);
  const cam = new THREE.Camera();
  const pintar = (mat: THREE.Material, rt: THREE.WebGLRenderTarget) => {
    malla.material = mat;
    const antes = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.render(esc, cam);
    renderer.setRenderTarget(antes);
  };
  const uniforms = { tElla: { value: a.textures[0] as THREE.Texture }, tEllaV: { value: a.textures[1] as THREE.Texture } };
  let pasos = 0;
  const api = {
    lado,
    uniforms,
    ajuste: vivir.uniforms.uK.value as THREE.Vector4,
    alcance: vivir.uniforms.uR as { value: number },
    mano: vivir.uniforms.uMano.value as THREE.Vector4,
    /** How many steps she has lived in this visit. */
    get pasos() { return pasos; },
    genes(x: number[]) { genes.value.set(x); },
    nacer(semilla = 1) {
      nacer.uniforms.uS.value = semilla;
      pintar(nacer, a);
      uniforms.tElla.value = a.textures[0];
      uniforms.tEllaV.value = a.textures[1];
      pasos = 0;
    },
    vivir(n: number, t: number) {
      for (let i = 0; i < n; i++) {
        vivir.uniforms.tP.value = a.textures[0];
        vivir.uniforms.tV.value = a.textures[1];
        vivir.uniforms.uT.value = t;
        pintar(vivir, b);
        [a, b] = [b, a];
        pasos++;
      }
      uniforms.tElla.value = a.textures[0];
      uniforms.tEllaV.value = a.textures[1];
    },
  };
  api.genes(PRIMERA);
  api.nacer(1);
  return api;
}
export type Ella = ReturnType<typeof crearElla>;
