import * as THREE from 'three';
import { COMUN } from './glsl';

/**
 * The swarm: one cloud of points that is everything the piece shows. It never ends and nothing is
 * ever cut: the same points go from one form to the next.
 *
 * A form is a GLSL function `void NAME(vec4 h, int id, float b, vec4 q, out vec3 p, out vec3 c, out
 * float s, out float a)`: from a point's four random numbers, where it is at beat `b` of the form,
 * its colour (linear, may pass 1), its radius (world units) and how much of it there is. Forms keep
 * no memory: any beat can be drawn at any time, so the journey can be scrubbed both ways.
 *
 * Between two forms the points fly: each one leaves at its own time (`Paso.orden`), swept by a flow.
 * One program per pair of neighbours, compiled at the start.
 */

export interface Forma {
  nombre: string;
  glsl: string;
  /** Its own uniforms (textures from the oven, …). */
  uniforms?: Record<string, THREE.IUniform>;
}

/** How the points go from one form to the next. */
export interface Paso {
  /** How long it takes (beats). */
  dura: number;
  /** How far apart the first and the last leave (0: together). */
  reparto?: number;
  /** How far the flow sweeps them (world units), and how fine it is. */
  barre?: number;
  grano?: number;
  /** Who leaves first: at random; from the middle out; from the outside in; from below. */
  orden?: 'azar' | 'centro' | 'borde' | 'abajo';
  /** How much they glow on the way. */
  brasa?: number;
}

const ORDEN = { azar: 0, centro: 1, borde: 2, abajo: 3 } as const;

export function crearEnjambre(cuantos: number) {
  // Four random numbers per point. Plain chance, always the same: an even sequence would leave
  // combs and grids wherever a form cuts it.
  const H = new Float32Array(cuantos * 3);
  const G = new Float32Array(cuantos);
  let e = 0x9e3779b9;
  const azar = () => { e ^= e << 13; e ^= e >>> 17; e ^= e << 5; return (e >>> 0) / 4294967296; };
  for (let i = 0; i < cuantos; i++) { H[i * 3] = azar(); H[i * 3 + 1] = azar(); H[i * 3 + 2] = azar(); G[i] = azar(); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(H, 3));
  geo.setAttribute('aW', new THREE.BufferAttribute(G, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

  /** Shared by every program. */
  const u = {
    uT: { value: 0 },
    uCam: { value: new THREE.Vector3() },
    uFocal: { value: 900 },
    uFoco: { value: 5 },
    uApertura: { value: 0 },
    uMano: { value: new THREE.Vector4() },
    uGana: { value: 1 },
    uMax: { value: 64 },
    uPx: { value: 1 },
    uN: { value: cuantos },
  } satisfies Record<string, THREE.IUniform>;

  const grupo = new THREE.Group();

  function par(A: Forma, B: Forma | null, paso: Paso) {
    const propios = {
      uW: { value: 0 },
      uBA: { value: 0 },
      uBB: { value: 0 },
      uQA: { value: new THREE.Vector4() },
      uQB: { value: new THREE.Vector4() },
      uPaso: { value: new THREE.Vector4(paso.reparto ?? 1.2, paso.barre ?? 0.6, paso.grano ?? 0.8, paso.brasa ?? 0.25) },
      uOA: { value: new THREE.Vector3() },
      uOB: { value: new THREE.Vector3() },
      uGanaA: { value: 1 },
      uGanaB: { value: 1 },
    };
    const orden = ORDEN[paso.orden ?? 'azar'];
    const vertexShader = /* glsl */ `
      precision highp int;
      attribute float aW;
      uniform float uT, uFocal, uFoco, uApertura, uGana, uMax, uPx, uN;
      uniform vec3 uCam;
      uniform vec4 uMano;
      uniform float uW, uBA, uBB, uGanaA, uGanaB;
      uniform vec4 uQA, uQB, uPaso;
      uniform vec3 uOA, uOB;
      /** The camera in the frame of the form being drawn (each form has its own origin). */
      vec3 Cam;
      varying vec4 vC;
      varying float vD;
      ${COMUN}
      ${[...new Set([A, ...(B ? [B] : [])])].map((f) => f.glsl).join('\n')}
      void main() {
        vec4 h = vec4(position, aW);
        int id = gl_VertexID;
        vec3 p, c; float s, a;
        ${B ? /* glsl */ `
        vec3 pA = vec3(0.0), cA = vec3(0.0), pB = vec3(0.0), cB = vec3(0.0); float sA = 0.0, aA = 0.0, sB = 0.0, aB = 0.0;
        if (uW < 1.0) { Cam = uCam - uOA; ${A.nombre}(h, id, uBA, uQA, pA, cA, sA, aA); pA += uOA; }
        if (uW > 0.0) { Cam = uCam - uOB; ${B.nombre}(h, id, uBB, uQB, pB, cB, sB, aB); pB += uOB; }
        aA *= uGanaA; aB *= uGanaB;
        if (uW <= 0.0) { p = pA; c = cA; s = sA; a = aA; }
        else if (uW >= 1.0) { p = pB; c = cB; s = sB; a = aB; }
        else {
          float r = fract(h.x * 7.31 + h.w * 3.17 + h.z);
          float o = ${orden === 0 ? 'r' : orden === 1 ? 'sat(length(pA - uOA) * 0.35) * 0.75 + r * 0.25' : orden === 2 ? '(1.0 - sat(length(pA - uOA) * 0.35)) * 0.75 + r * 0.25' : 'sat((pA.y - uOA.y) * 0.25 + 0.5) * 0.75 + r * 0.25'};
          float w = clamp(uW * (1.0 + uPaso.x) - o * uPaso.x, 0.0, 1.0);
          w = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
          float v = 4.0 * w * (1.0 - w);
          // (Points neither form shows keep still, unseen; one shown only by one side fades with it.)
          p = mix(pA, pB, w) + flujo(mix(pA, pB, 0.5) * uPaso.z + vec3(uT * 0.13, r * 0.6, w * 1.3)) * uPaso.y * v;
          c = mix(cA, cB, w);
          a = mix(aA, aB, w) + v * uPaso.w * min(aA, aB);
          s = mix(sA, sB, w);
        }` : `Cam = uCam - uOA; ${A.nombre}(h, id, uBA, uQA, p, c, s, a); p += uOA; a *= uGanaA;`}
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float z = -mv.z;
        gl_Position = projectionMatrix * mv;
        if (a <= 0.0 || z < 0.02) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vC = vec4(0.0); vD = 0.0; return; }
        // Its size on the film, the blur of a real lens around the focus, and the same light spread
        // over whatever it covers.
        float r = s * uFocal / z;
        float coc = uApertura * uFocal * abs(z - uFoco) / (z * max(uFoco, 0.05));
        coc = min(coc, uMax * 0.5);
        float R = max(sqrt(r * r + coc * coc), 0.62 * uPx);
        R = min(R, uMax * 0.5);
        a *= min(1.0, (r * r) / (R * R)) * smoothstep(0.02, 0.35, z);
        gl_PointSize = 2.0 * R + 1.0;
        vD = sat(coc / max(R, 0.001) * 1.4 - 0.35);
        vC = vec4(c * uGana, a);
        if (a * max(c.r, max(c.g, c.b)) < 0.00002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
      }`;
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...u, ...propios, ...(A.uniforms ?? {}), ...(B?.uniforms ?? {}) },
      vertexShader,
      fragmentShader: /* glsl */ `
        varying vec4 vC;
        varying float vD;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float d = dot(q, q);
          if (d > 1.0) discard;
          // In focus, a small sun; out of it, the round of the lens.
          float punto = exp(-d * 3.6) * (1.0 - d) * 1.9;
          float disco = smoothstep(1.0, 0.72, d) * (0.62 + 0.5 * d);
          gl_FragColor = vec4(vC.rgb * vC.a * mix(punto, disco, vD), 1.0);
        }`,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.visible = false;
    grupo.add(pts);
    return { pts, mat, u: propios };
  }
  return { grupo, u, par, cuantos };
}
export type Enjambre = ReturnType<typeof crearEnjambre>;
export type Par = ReturnType<Enjambre['par']>;
