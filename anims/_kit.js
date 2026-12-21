/* Small shared helpers for the later animation batches. */
import * as THREE from 'three';
import { SPHs, M, V, tube, ellip, crv, Blobs } from '../anim.js?v=e16';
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
export const skinMat = (o = {}) => { const m = M(o.c ?? SKIN, { bump: 0.12, rough: 0.55, sheen: 0.6, sheenC: 0xffd0c0, coat: 0.15, coatR: 0.6, ...o }); m.userData.skin = true; return m; };

// A child's head facing +z: one smooth deformed surface plus eyes, nose, lips and ears.
// o: { mat, jawL, jawR, earL, earR, eyeGap, occiput, neck }. F.set({jawL, jawR, occiput}) reshapes it.
const cl01 = (x) => Math.min(1, Math.max(0, x)), gs = (d2, w) => Math.exp(-d2 / w);
function headPt(x, y, z, P) {
  const low = cl01(-y), side = x < 0 ? P.jawL : P.jawR, jw = 1 + (side - 1) * cl01(low * 1.7);
  let X = x * 0.8 * (1 - 0.3 * Math.pow(low, 1.4)) * jw, Y = y * 0.95, Z = z * 0.86;
  if (z > 0) { Z += 0.07 * z * (1 - Math.abs(y)); Z *= 1 + (jw - 1) * 0.6 * low; Y -= 0.06 * low * z; }
  if (z < 0) { Z *= 1 + 0.18 * P.occiput * (-z) * cl01(y + 0.6); }
  const ax = Math.abs(x), fr = cl01(z * 2.5), sj = x < 0 ? P.jawL : P.jawR;
  const ch = 0.06 * gs((ax - 0.5) ** 2 + (y + 0.2) ** 2 + (z - 0.75) ** 2, 0.06) * sj;                        // full baby cheeks
  const so = -0.05 * gs((ax - P.eye) ** 2 * 0.8 + (y - 0.2) ** 2 * 1.4, 0.012) * fr;                         // eye sockets
  const br = 0.03 * gs((y - 0.36) ** 2, 0.006) * gs(ax * ax, 0.12) * fr;                                    // brow
  const nb = 0.11 * (P.bridge ?? 1) * gs(x * x, 0.004) * cl01((0.3 - y) / 0.38) * gs((y + 0.05) ** 2, 0.06) * fr;              // nasal bridge
  const nt = 0.09 * gs(x * x + (y + 0.07) ** 2, 0.006) * fr + 0.035 * gs((ax - 0.085) ** 2 + (y + 0.11) ** 2, 0.0025) * fr;  // tip and alae
  const ul = 0.03 * gs(x * x * 0.35 + (y + 0.33) ** 2, 0.003) * fr - 0.012 * (P.philtrum ?? 1) * gs(x * x + (y + 0.25) ** 2 * 0.3, 0.0012) * fr; // upper lip, philtrum
  const ml = -0.025 * gs(x * x * 0.2 + (y + 0.385) ** 2, 0.0006) * fr, ll = 0.03 * gs(x * x * 0.4 + (y + 0.44) ** 2, 0.003) * fr;
  const cn = 0.035 * gs(x * x + (y + 0.66) ** 2, 0.012) * fr * Math.min(P.jawL, P.jawR);                    // chin
  const zy = 0.045 * (P.zyg ?? 1) * gs((ax - 0.62) ** 2 + (y - 0.08) ** 2 * 2, 0.012) * cl01(z * 2);
  const k = 1 + ch + so + br + nb + nt + ul + ml + ll + cn + zy; return V(X * k, Y * k, Z * k);
}
export function face(g, o = {}) {
  const G = new THREE.Group(); g.add(G);
  const P = { jawL: o.jawL ?? 1, jawR: o.jawR ?? 1, occiput: o.occiput ?? 0, eye: o.eyeGap ?? 0.3, bridge: o.bridge ?? 1, philtrum: o.philtrum ?? 1, zyg: o.zyg ?? 1 };
  const sk = o.mat || skinMat(), dk = M(0xb9785e, { bump: 0.15 });
  const geo = new THREE.SphereGeometry(1, 72, 56), base = geo.attributes.position.array.slice(); const head = new THREE.Mesh(geo, sk); head.position.y = 0.2; G.add(head);
  const surf = (d) => { const n = d.clone().normalize(); return headPt(n.x, n.y, n.z, P).add(head.position); };
  const reshape = () => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const q = headPt(base[i], base[i + 1], base[i + 2], P); p[i] = q.x; p[i + 1] = q.y; p[i + 2] = q.z; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  reshape();
  const eyes = [-1, 1].map(s => { const E = new THREE.Group(); const w = ellip(M(0xf6f2ec, { coat: 1, coatR: 0.05, rough: 0.2 }), V(), [0.075, 0.055, 0.05]); const ir = ellip(M(0x3a2618, { coat: 1, coatR: 0.05, rough: 0.2 }), V(0, 0, 0.038), [0.036, 0.036, 0.015]); const lid = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 6, 20, Math.PI), sk); lid.position.z = 0.01; lid.scale.y = 0.8; const brow = tube([V(-0.09, 0.12, 0.0), V(0, 0.145, 0.02), V(0.09, 0.12, 0.0)], 0.013, M(0x7a5a46, {}), 8); const ul = new THREE.Mesh(new THREE.SphereGeometry(0.082, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.3), sk); ul.rotation.x = -0.15; ul.position.z = -0.005; const llid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 24, 8, 0, Math.PI * 2, Math.PI * 0.72, Math.PI * 0.28), sk); llid.position.z = -0.006; const lash = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.006, 5, 24, Math.PI * 0.9), M(0x2a1a14, { flat: true })); lash.rotation.z = Math.PI * 0.05; lash.position.set(0, 0.03, 0.03); lash.rotation.x = -0.6; E.add(w, ir, lid, brow, ul, llid, lash); lid.visible = false; G.add(E); return E; });
  const nose = new THREE.Group(); nose.add(ellip(sk, V(0, 0.0, -0.05), [0.035, 0.07, 0.035]), ellip(sk, V(0, -0.05, -0.01), [0.05, 0.04, 0.04]), ...[-1, 1].map(s => ellip(dk, V(s * 0.032, -0.085, 0.04), [0.017, 0.011, 0.02]))); G.add(nose);
  const lipM = M(0xc98884, { bump: 0.05, coat: 0.2, rough: 0.45 }), mouth = new THREE.Group(); mouth.add(ellip(lipM, V(0, 0.022, -0.012), [0.12, 0.026, 0.03]), ellip(lipM, V(0, -0.028, -0.016), [0.1, 0.03, 0.03])); G.add(mouth);
  const lips = mouth.children;
  const ears = [-1, 1].map(s => { const E = new THREE.Group(); const I = new THREE.Group(); I.rotation.y = s * 1.25; const hx = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 28, Math.PI * 1.55), sk); hx.rotation.z = -Math.PI * 0.35; hx.scale.set(0.8, 1.15, 1); const cc = ellip(dk, V(0, 0, -0.01), [0.08, 0.11, 0.03]); const lb = ellip(sk, V(0.02, -0.15, 0), [0.05, 0.06, 0.035]); I.add(hx, cc, lb); E.add(I); G.add(E); return E; });
  const chin = new THREE.Object3D(); G.add(chin);
  const cheeks = [-1, 1].map(() => { const o3 = new THREE.Object3D(); G.add(o3); return o3; });
  const jaw = cheeks;
  const neck = o.neck === false ? null : new THREE.Mesh(new THREE.LatheGeometry([[0.0, -1.5], [0.62, -1.48], [0.46, -1.32], [0.36, -1.12], [0.33, -0.85], [0.34, -0.55], [0.3, -0.42]].map(([r, y]) => new THREE.Vector2(r, y)), 40), sk); if (neck) { neck.position.z = -0.12; neck.scale.z = 0.9; G.add(neck); }
  const place = () => {
    eyes.forEach((E, i) => { const s = i ? 1 : -1; E.position.copy(surf(V(s * P.eye, 0.22, 0.93))).multiplyScalar(1).add(V(0, 0, -0.03)); });
    nose.position.copy(surf(V(0, -0.02, 1))).add(V(0, 0, 0.03));
    mouth.position.copy(surf(V(0, -0.4, 0.92))).add(V(0, 0, 0.005));
    chin.position.copy(surf(V(0, -0.72, 0.7)));
    ears.forEach((E, i) => { const s = i ? 1 : -1; E.position.copy(surf(V(s, 0.02, -0.08))).add(V(s * 0.01, 0, 0)); });
    cheeks.forEach((c, i) => c.position.copy(surf(V((i ? 1 : -1) * 0.55, -0.35, 0.75))));
  };
  place();
  [nose, mouth, ...eyes, ...ears].forEach(o => o.traverse(c => { c.userData.noShadow = true; }));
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

// A curled fetus modelled as one smooth surface (metaballs), facing +z, head near (0, 0.55, 0.05), about 2 units tall.
// set({ head, girth, limbs, puffy }) rebuilds it when a value changes: microcephaly, macrosomia, growth restriction, hydrops.
export function fetus(g, o = {}) {
  const mat = skinMat({ c: 0xffffff, vc: true, bump: 0.08, sheen: 0.7, sheenC: 0xffd8c8, rough: 0.5 }), B = new Blobs(o.res ?? 84, mat, 1.25);
  B.mc.position.set(0, -0.05, 0.15); g.add(B.mc);
  const P = { head: 1, girth: 1, limbs: 1, puffy: 0 }, key = () => [P.head, P.girth, P.limbs, P.puffy].map(v => v.toFixed(3)).join();
  const SK = o.c ?? 0xe6a68e, RD = 0xd8867a, d = V(0, -0.05, 0.15);
  const cap = (a, b, r0, r1, col = SK) => { const n = Math.max(2, Math.ceil(a.distanceTo(b) / (Math.min(r0, r1) * 0.55))); for (let i = 0; i <= n; i++) { const u = i / n, r = r0 + (r1 - r0) * u; B.add(a.clone().lerp(b, u).sub(d), [r, r, r], col); } };
  const ball = (p, r, col = SK) => B.add(p.clone().sub(d), r, col);
  let last = '';
  const build = () => {
    const h = P.head, gi = P.girth, lb = P.limbs, pf = 1 + 0.35 * P.puffy; last = key();
    B.begin();
    ball(V(0, 0.55, 0.05), [0.4 * h, 0.42 * h, 0.4 * h]); ball(V(0, 0.62 - 0.02 * (1 - h), -0.07), [0.37 * h, 0.39 * h, 0.35 * h]);
    ball(V(0, 0.5, 0.42 * h), [0.05, 0.045, 0.05], RD); [-1, 1].forEach(sx => { ball(V(sx * 0.16 * h, 0.42, 0.33 * h), [0.1 * pf, 0.09 * pf, 0.08], 0xe89a88); ball(V(sx * 0.39 * h, 0.52, 0.02), [0.045, 0.09, 0.07], 0xeeb09c); });
    ball(V(0, 0.29, 0.3 * h), [0.09, 0.07, 0.08]); ball(V(0, 0.37, 0.38 * h), [0.06, 0.025, 0.04], 0xd07070);
    ball(V(0, 0.18, 0.06), [0.19 * pf, 0.17, 0.19 * pf]);
    ball(V(0, -0.04, 0.06), [0.32 * gi * pf, 0.28, 0.29 * gi * pf]); ball(V(0, -0.34, 0.12), [0.31 * gi * gi * pf, 0.3, 0.31 * gi * gi * pf]);
    ball(V(0, -0.63, 0.03), [0.29 * gi * pf, 0.23, 0.26 * gi * pf]); ball(V(0, -0.28, -0.09), [0.28 * gi, 0.4, 0.22 * gi]);
    [-1, 1].forEach(sx => {
      const ra = 0.07 * lb * pf, rl = 0.1 * lb * pf;
      cap(V(sx * 0.27, 0.06, 0.04), V(sx * 0.33, -0.2, 0.3), ra * 1.25, ra); cap(V(sx * 0.33, -0.2, 0.3), V(sx * 0.12, 0.18, 0.47), ra, ra * 0.85);
      ball(V(sx * 0.1, 0.22, 0.5), [0.07 * pf, 0.055 * pf, 0.06], 0xe4a088);
      cap(V(sx * 0.2, -0.62, 0.12), V(sx * 0.26, -0.24, 0.6), rl * 1.4, rl); cap(V(sx * 0.26, -0.24, 0.6), V(sx * 0.17, -0.74, 0.62), rl, rl * 0.75);
      ball(V(sx * 0.13, -0.8, 0.72), [0.07 * pf, 0.05, 0.13], 0xe4a088);
    });
    B.end();
  };
  build();
  const lids = [-1, 1].map(sx => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16, Math.PI), M(0x9a5a50, { flat: true })); m.rotation.z = Math.PI; g.add(m); return m; });
  const place = () => lids.forEach((m, i) => { m.position.set((i ? 1 : -1) * 0.13 * P.head, 0.56, 0.39 * P.head + 0.005); });
  place();
  return { G: g, mc: B.mc, mat, P, set(q) { Object.assign(P, q); if (key() !== last) { build(); place(); } } };
}

// Painted iris for any flat iris disc or ring (planar UVs): radial stroma fibres, crypts, collarette and a dark limbal rim.
const IRIS = {};
export function irisTex(hex = 0x4a7aa0) {
  if (IRIS[hex]) return IRIS[hex];
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), col = new THREE.Color(hex), cx = N / 2;
  const css = (k, a = 1) => `rgba(${Math.round(Math.min(255, col.r * 255 * k))},${Math.round(Math.min(255, col.g * 255 * k))},${Math.round(Math.min(255, col.b * 255 * k))},${a})`;
  x.fillStyle = css(0.75); x.fillRect(0, 0, N, N);
  for (let i = 0; i < 900; i++) { const a = R(i) * Math.PI * 2, r0 = N * (0.08 + 0.1 * R(i + 1)), r1 = N * (0.32 + 0.18 * R(i + 2)); x.strokeStyle = R(i + 3) > 0.5 ? css(1.35, 0.35) : css(0.5, 0.35); x.lineWidth = 0.6 + 1.6 * R(i + 4); x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cx + Math.sin(a) * r0); x.quadraticCurveTo(cx + Math.cos(a + 0.05) * (r0 + r1) / 2, cx + Math.sin(a + 0.05) * (r0 + r1) / 2, cx + Math.cos(a) * r1, cx + Math.sin(a) * r1); x.stroke(); }
  for (let i = 0; i < 60; i++) { const a = R(i + 50) * Math.PI * 2, r = N * (0.2 + 0.2 * R(i + 51)); x.fillStyle = css(0.35, 0.5); x.beginPath(); x.ellipse(cx + Math.cos(a) * r, cx + Math.sin(a) * r, 2 + 5 * R(i + 52), 1.5 + 2 * R(i + 53), a, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = css(1.5, 0.55); x.lineWidth = 5; x.beginPath(); x.arc(cx, cx, N * 0.2, 0, Math.PI * 2); x.stroke();
  const gr = x.createRadialGradient(cx, cx, N * 0.38, cx, cx, N * 0.5); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,10,20,0.85)'); x.fillStyle = gr; x.fillRect(0, 0, N, N);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; IRIS[hex] = t; return t;
}
export function irisSkin(mesh, hex) { const m = mesh.material; m.map = irisTex(hex ?? m.color.getHex()); m.color.set(0xffffff); m.bumpScale = 0; if (m.normalMap) m.normalScale.set(0.15, 0.15); m.needsUpdate = true; }
