/* Small shared helpers for the later animation batches. */
import * as THREE from 'three';
import { SPHs, M, V, tube, ellip, crv } from '../anim.js?v=e16';
export const R = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
// Reveal a tube (or any indexed geometry built along its length) from its start: f = 0..1.
export function grow(mesh, f) { const g = mesh.geometry, n = g.index ? g.index.count : g.attributes.position.count, k = Math.min(1, Math.max(0, f)); g.setDrawRange(0, Math.floor(n * k / 6) * 6); mesh.visible = k > 0.002; }
// Many small spheres; fn(i, t) returns [position, scale].
export function dots(g, n, mat, fn, geo) {
  const im = new THREE.InstancedMesh(geo || SPHs, mat, n), m4 = new THREE.Matrix4(); im.frustumCulled = false; g.add(im);
  const set = (t) => { for (let i = 0; i < n; i++) { const [p, s] = fn(i, t); const sc = Array.isArray(s) ? s : [s, s, s]; m4.makeScale(sc[0], sc[1], sc[2]).setPosition(p); im.setMatrixAt(i, m4); } im.instanceMatrix.needsUpdate = true; };
  set(0); return { mesh: im, set };
}

/* ---- Anatomical building blocks for clinical scenes ---- */
export const SKIN = 0xe6b096;
export const skinMat = (o = {}) => M(o.c ?? SKIN, { bump: 0.12, rough: 0.55, sheen: 0.6, sheenC: 0xffd0c0, ...o });

// A child's head facing +z: one smooth deformed surface plus eyes, nose, lips and ears.
// o: { mat, jawL, jawR, earL, earR, eyeGap, occiput, neck }. F.set({jawL, jawR, occiput}) reshapes it.
const cl01 = (x) => Math.min(1, Math.max(0, x)), gs = (d2, w) => Math.exp(-d2 / w);
function headPt(x, y, z, P) {
  const low = cl01(-y), side = x < 0 ? P.jawL : P.jawR, jw = 1 + (side - 1) * cl01(low * 1.7);
  let X = x * 0.8 * (1 - 0.3 * Math.pow(low, 1.4)) * jw, Y = y * 0.95, Z = z * 0.86;
  if (z > 0) { Z += 0.07 * z * (1 - Math.abs(y)); Z *= 1 + (jw - 1) * 0.6 * low; Y -= 0.06 * low * z; }
  if (z < 0) { Z *= 1 + 0.18 * P.occiput * (-z) * cl01(y + 0.6); }
  const ax = Math.abs(x), ch = 0.05 * gs((ax - 0.55) ** 2 + (y + 0.15) ** 2 + (z - 0.75) ** 2, 0.05) * (x < 0 ? P.jawL : P.jawR);
  const so = -0.035 * gs((ax - P.eye) ** 2 + (y - 0.22) ** 2, 0.012) * cl01(z * 3);
  const k = 1 + ch + so; return V(X * k, Y * k, Z * k);
}
export function face(g, o = {}) {
  const G = new THREE.Group(); g.add(G);
  const P = { jawL: o.jawL ?? 1, jawR: o.jawR ?? 1, occiput: o.occiput ?? 0, eye: o.eyeGap ?? 0.3 };
  const sk = o.mat || skinMat(), dk = M(0xb9785e, { bump: 0.15 });
  const geo = new THREE.SphereGeometry(1, 72, 56), base = geo.attributes.position.array.slice(); const head = new THREE.Mesh(geo, sk); head.position.y = 0.2; G.add(head);
  const surf = (d) => { const n = d.clone().normalize(); return headPt(n.x, n.y, n.z, P).add(head.position); };
  const reshape = () => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const q = headPt(base[i], base[i + 1], base[i + 2], P); p[i] = q.x; p[i + 1] = q.y; p[i + 2] = q.z; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  reshape();
  const eyes = [-1, 1].map(s => { const E = new THREE.Group(); const w = ellip(M(0xf6f2ec, { coat: 1, coatR: 0.05, rough: 0.2 }), V(), [0.075, 0.055, 0.05]); const ir = ellip(M(0x3a2618, { coat: 1, coatR: 0.05, rough: 0.2 }), V(0, 0, 0.038), [0.036, 0.036, 0.015]); const lid = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 6, 20, Math.PI), sk); lid.position.z = 0.01; lid.scale.y = 0.8; const brow = tube([V(-0.09, 0.12, 0.0), V(0, 0.145, 0.02), V(0.09, 0.12, 0.0)], 0.013, M(0x7a5a46, {}), 8); E.add(w, ir, lid, brow); G.add(E); return E; });
  const nose = new THREE.Group(); nose.add(ellip(sk, V(0, 0.06, -0.02), [0.06, 0.12, 0.06]), ellip(sk, V(0, -0.05, 0.03), [0.075, 0.06, 0.06]), ...[-1, 1].map(s => ellip(dk, V(s * 0.032, -0.085, 0.04), [0.017, 0.011, 0.02]))); G.add(nose);
  const lipM = M(0xc8707a, { bump: 0.1, coat: 0.5 }), mouth = new THREE.Group(); mouth.add(ellip(lipM, V(0, 0.025, 0), [0.13, 0.03, 0.04]), ellip(lipM, V(0, -0.03, -0.005), [0.11, 0.032, 0.04])); G.add(mouth);
  const lips = mouth.children;
  const ears = [-1, 1].map(s => { const E = new THREE.Group(); const I = new THREE.Group(); I.rotation.y = s * 1.25; const hx = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 28, Math.PI * 1.55), sk); hx.rotation.z = -Math.PI * 0.35; hx.scale.set(0.8, 1.15, 1); const cc = ellip(dk, V(0, 0, -0.01), [0.08, 0.11, 0.03]); const lb = ellip(sk, V(0.02, -0.15, 0), [0.05, 0.06, 0.035]); I.add(hx, cc, lb); E.add(I); G.add(E); return E; });
  const chin = new THREE.Object3D(); G.add(chin);
  const cheeks = [-1, 1].map(() => { const o3 = new THREE.Object3D(); G.add(o3); return o3; });
  const jaw = cheeks;
  const neck = o.neck === false ? null : tube([V(0, -0.5, -0.12), V(0, -1.15, -0.12)], 0.34, sk, 10); if (neck) G.add(neck);
  const place = () => {
    eyes.forEach((E, i) => { const s = i ? 1 : -1; E.position.copy(surf(V(s * P.eye, 0.22, 0.93))).multiplyScalar(1).add(V(0, 0, -0.03)); });
    nose.position.copy(surf(V(0, -0.02, 1))).add(V(0, 0, 0.03));
    mouth.position.copy(surf(V(0, -0.4, 0.92))).add(V(0, 0, 0.005));
    chin.position.copy(surf(V(0, -0.72, 0.7)));
    ears.forEach((E, i) => { const s = i ? 1 : -1; E.position.copy(surf(V(s, 0.02, -0.08))).add(V(s * 0.01, 0, 0)); });
    cheeks.forEach((c, i) => c.position.copy(surf(V((i ? 1 : -1) * 0.55, -0.35, 0.75))));
  };
  place();
  const set = (q) => { Object.assign(P, q); reshape(); place(); };
  if (o.earL != null) ears[0].scale.setScalar(o.earL); if (o.earR != null) ears[1].scale.setScalar(o.earR);
  return { G, sk, head, eyes, nose, mouth, lips, ears, chin, cheeks, jaw, neck, set, surf, P };
}

// A smooth trunk (lathe of a body profile), flattened front to back. Height ~ y -1.6..2.0.
const PROF = [[0.0, 2.05], [0.3, 2.0], [0.32, 1.75], [0.7, 1.58], [1.02, 1.42], [1.05, 1.1], [0.95, 0.6], [0.82, 0.05], [0.86, -0.5], [0.95, -1.0], [0.9, -1.35], [0.6, -1.55], [0.0, -1.6]];
export const torsoR = (y) => { for (let i = 0; i < PROF.length - 1; i++) { const [r0, y0] = PROF[i], [r1, y1] = PROF[i + 1]; if (y <= y0 && y >= y1) return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return 0; };
export const TZ = 0.6;
// Point on the trunk surface: a = angle (0 = front/+z, +pi/2 = patient's left/-x... ) measured around the y axis.
export const torsoPt = (y, a, out = 1) => { const r = torsoR(y) * out; return V(-r * Math.sin(a), y, r * Math.cos(a) * TZ); };
export function torso(g, o = {}) {
  const pts = PROF.map(([r, y]) => new THREE.Vector2(r, y)), c = new THREE.SplineCurve(pts), sp = c.getPoints(60);
  const geo = new THREE.LatheGeometry(sp, 64); geo.scale(1, 1, TZ); geo.computeVertexNormals();
  const mat = o.mat || skinMat(o.op != null ? { op: o.op, fade: true, side: THREE.DoubleSide } : {}), m = new THREE.Mesh(geo, mat); g.add(m);
  const arms = o.arms === false ? [] : [-1, 1].map(s => { const a = tube([V(s * 0.98, 1.38, 0), V(s * 1.25, 0.6, 0.05), V(s * 1.32, -0.3, 0.15), V(s * 1.3, -0.9, 0.25)], 0.2, mat, 24); g.add(a); return a; });
  return { mesh: m, mat, arms };
}
