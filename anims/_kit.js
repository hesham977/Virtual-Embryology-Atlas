/* Small shared helpers for the later animation batches. */
import * as THREE from 'three';
import { keep, SPH, SPHs, M, V, tube, ellip, crv, Blobs, reTube } from '../anim.js?v=e26';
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
// Exact ellipsoids for small facial parts (the irregular organ surfaces of ellip() would hide the iris or the lips).
const sph = (mat, p, r) => { const m = new THREE.Mesh(SPH, mat); m.position.copy(p); m.scale.set(r[0], r[1], r[2]); return m; };
export function face(g, o = {}) {
  const G = new THREE.Group(); g.add(G);
  const P = { jawL: o.jawL ?? 1, jawR: o.jawR ?? 1, occiput: o.occiput ?? 0, eye: o.eyeGap ?? 0.3, bridge: o.bridge ?? 1, philtrum: o.philtrum ?? 1, zyg: o.zyg ?? 1 };
  const sk = o.mat || skinMat(), dk = M(0xb9785e, { bump: 0.15 });
  const geo = new THREE.SphereGeometry(1, 72, 56), base = geo.attributes.position.array.slice(); const head = new THREE.Mesh(geo, sk); head.position.y = 0.2; G.add(head);
  const surf = (d) => { const n = d.clone().normalize(); return headPt(n.x, n.y, n.z, P).add(head.position); };
  const reshape = () => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const q = headPt(base[i], base[i + 1], base[i + 2], P); p[i] = q.x; p[i + 1] = q.y; p[i + 2] = q.z; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  reshape();
  const eyes = [-1, 1].map(s => { const E = new THREE.Group(); const w = sph(M(0xf6f2ec, { coat: 1, coatR: 0.05, rough: 0.2 }), V(), [0.075, 0.055, 0.05]); const ir = sph(M(0x3a2618, { coat: 1, coatR: 0.05, rough: 0.2 }), V(0, 0, 0.038), [0.036, 0.036, 0.015]); const lid = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 6, 20, Math.PI), sk); lid.position.z = 0.01; lid.scale.y = 0.8; const brow = tube([V(-0.09, 0.12, 0.0), V(0, 0.145, 0.02), V(0.09, 0.12, 0.0)], 0.013, M(0x7a5a46, {}), 8); const ul = new THREE.Mesh(new THREE.SphereGeometry(0.082, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.3), sk); ul.rotation.x = -0.15; ul.position.z = -0.005; const llid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 24, 8, 0, Math.PI * 2, Math.PI * 0.72, Math.PI * 0.28), sk); llid.position.z = -0.006; const lash = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.006, 5, 24, Math.PI * 0.9), M(0x2a1a14, { flat: true })); lash.rotation.z = Math.PI * 0.05; lash.position.set(0, 0.03, 0.03); lash.rotation.x = -0.6; E.add(w, ir, lid, brow, ul, llid, lash); lid.visible = false; G.add(E); return E; });
  const nose = new THREE.Group(); nose.add(sph(sk, V(0, 0.0, -0.05), [0.035, 0.07, 0.035]), sph(sk, V(0, -0.05, -0.01), [0.05, 0.04, 0.04]), ...[-1, 1].map(s => sph(dk, V(s * 0.032, -0.085, 0.04), [0.017, 0.011, 0.02]))); G.add(nose);
  const lipM = M(0xc98884, { bump: 0.05, coat: 0.2, rough: 0.45 }), mouth = new THREE.Group(); mouth.add(sph(lipM, V(0, 0.022, -0.012), [0.12, 0.026, 0.03]), sph(lipM, V(0, -0.028, -0.016), [0.1, 0.03, 0.03])); G.add(mouth);
  const lips = mouth.children;
  const ears = [-1, 1].map(s => { const E = new THREE.Group(); const I = new THREE.Group(); I.rotation.y = s * 1.25; const hx = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 28, Math.PI * 1.55), sk); hx.rotation.z = -Math.PI * 0.35; hx.scale.set(0.8, 1.15, 1); const cc = sph(dk, V(0, 0, -0.01), [0.08, 0.11, 0.03]); const lb = sph(sk, V(0.02, -0.15, 0), [0.05, 0.06, 0.035]); I.add(hx, cc, lb); E.add(I); G.add(E); return E; });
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
  const mat = skinMat({ c: 0xffffff, vc: true, bump: 0.08, sheen: 0.7, sheenC: 0xffd8c8, rough: 0.5 }), B = new Blobs(o.res ?? 96, mat, 1.45);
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
      const ra = Math.max(0.058, 0.07 * lb) * pf, rl = Math.max(0.075, 0.1 * lb) * pf;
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

// ---- cells and chromosomes ----
const BANDS = {};
function bandTex(hex) {
  if (BANDS[hex]) return BANDS[hex];
  const c = document.createElement('canvas'); c.width = 16; c.height = 128; const x = c.getContext('2d'), col = new THREE.Color(hex);
  for (let i = 0; i < 128; i += 4) { const k = 0.7 + 0.45 * R(i * 3.1); x.fillStyle = `rgb(${Math.min(255, col.r * 255 * k)},${Math.min(255, col.g * 255 * k)},${Math.min(255, col.b * 255 * k)})`; x.fillRect(0, i, 16, 4 + Math.floor(4 * R(i))); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; BANDS[hex] = t; return t;
}
// A replicated chromosome: two banded sister chromatids joined at the centromere. o.single: one chromatid only.
export function chromosome(hex = 0x4a8ae0, len = 0.5, o = {}) {
  const G = new THREE.Group(), mat = M(0xffffff, { coat: 0.8, coatR: 0.3, rough: 0.35, bump: 0.15, fade: !!o.fade }); mat.map = bandTex(hex);
  const arm = (sx) => { const c = new THREE.CatmullRomCurve3([V(sx * 0.06, -len / 2, 0), V(sx * 0.02, -len * 0.12, 0), V(sx * 0.005, 0, 0), V(sx * 0.02, len * 0.12, 0), V(sx * 0.06, len / 2, 0)]); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 24, len * 0.11, 12, false), mat); const cap = (p) => { const s = new THREE.Mesh(new THREE.SphereGeometry(len * 0.11, 12, 8), mat); s.position.copy(p); m.add(s); }; cap(c.getPoint(0)); cap(c.getPoint(1)); return m; };
  G.add(arm(-1)); if (!o.single) G.add(arm(1));
  const cen = new THREE.Mesh(new THREE.SphereGeometry(len * 0.09, 12, 8), M(0xf0f0f0, { em: 0x606060, emI: 0.2, fade: !!o.fade })); G.add(cen);
  G.userData.mats = [mat, cen.material]; return G;
}
// A cell: translucent membrane, granular cytoplasm and an optional nucleus.
export function cellBody(g, o = {}) {
  const G = new THREE.Group(); g.add(G); const r = o.r ?? 1;
  const mem = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), M(o.c ?? 0xf2d6c8, { op: o.op ?? 0.32, fade: true, coat: 1, coatR: 0.1, rough: 0.15, sheen: 0.8, sheenC: 0xffffff, bump: 0.4 })); G.add(mem);
  const gr = dots(G, o.gran ?? 60, M(0xe8c0a8, { op: 0.6, fade: true }), (i) => { const a = R(i) * 6.283, b = Math.acos(2 * R(i + 1) - 1), q = r * 0.85 * Math.cbrt(R(i + 2)); return [V(q * Math.sin(b) * Math.cos(a), q * Math.cos(b), q * Math.sin(b) * Math.sin(a)), r * 0.03]; });
  let nuc = null; if (o.nucleus) { nuc = new THREE.Mesh(new THREE.SphereGeometry(r * 0.38, 32, 20), M(0x9a6ab0, { op: 0.55, fade: true, coat: 0.6, bump: 0.5 })); nuc.position.set(r * 0.1, r * 0.05, 0); G.add(nuc); }
  G.userData.mats = [mem.material, gr.mesh.material].concat(nuc ? [nuc.material] : []);
  return { G, mem, nuc, setOp: (k) => G.userData.mats.forEach(m => setOpK(m, k)) };
}
const setOpK = (m, k) => { m.opacity = (m.userData.op ?? 1) * k; m.visible = k > 0.003; m.depthWrite = m.opacity > 0.985; };
// A spermatozoon pointing along -y: acrosome cap, nucleus, midpiece and a beating flagellum; returns { G, beat(sec) }.
export function sperm(g, o = {}) {
  const G = new THREE.Group(); g.add(G); const s = o.s ?? 1;
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.1 * s, 24, 16), M(0xc8d8f0, { coat: 1, rough: 0.2 })); hd.scale.set(0.75, 1.3, 0.45); G.add(hd);
  const ac = new THREE.Mesh(new THREE.SphereGeometry(0.105 * s, 24, 12, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), M(0x9adcf0, { coat: 1, op: 0.85, fade: true })); ac.scale.set(0.78, 1.32, 0.5); G.add(ac);
  const mp = tube([V(0, 0.12 * s, 0), V(0, 0.3 * s, 0)], 0.025 * s, M(0xe0b878, { bump: 0.6 }), 8); G.add(mp);
  const N = 40, pts = [...Array(N)].map((_, i) => V(0, (0.3 + 1.1 * i / (N - 1)) * s, 0)), tail = tube(pts, 0.012 * s, M(0xe8eef6, { coat: 0.5 }), 60); G.add(tail);
  const beat = (sec) => { for (let i = 0; i < N; i++) { const u = i / (N - 1); pts[i].x = 0.09 * s * u * Math.sin(u * 9 - sec * 14); } reTube(tail, pts, 0.012 * s); };
  G.userData.mats = [hd.material, ac.material, mp.material, tail.material]; return { G, beat };
}

// ---- a histology-style block of skin: wavy dermal papillae, then basal, spinous, granular and cornified layers of cells ----
export function skinBlock(g, o = {}) {
  const G = new THREE.Group(); g.add(G); const W = o.w ?? 4, Dp = o.d ?? 2, H = o.h ?? 1.3;
  const wave = (x, z) => 0.09 * Math.sin(x * 4.2) * Math.cos(z * 3.1) + 0.04 * Math.sin(x * 9 + z * 5);
  const dg = new THREE.BoxGeometry(W, H, Dp, 80, 4, 40), dp = dg.attributes.position;
  for (let i = 0; i < dp.count; i++) { const y = dp.getY(i); if (y > H / 2 - 1e-4) dp.setY(i, y + wave(dp.getX(i), dp.getZ(i))); }
  dg.computeVertexNormals();
  const derM = M(0xe9c2b2, { bump: 1.1, rough: 0.6, fade: !!o.fadeDermis, op: o.dermisOp ?? 1 }), der = new THREE.Mesh(dg, derM); der.position.y = -H / 2; G.add(der);
  const top = (x, z) => wave(x, z);
  const nx = Math.round(W / 0.13), nz = Math.round(Dp / 0.13), lay = (n, fn, geo, mat) => { const d = dots(G, n, mat, fn, geo); return d; };
  const basM = M(0xb87a6a, { bump: 0.3, rough: 0.5 }), spM = M(0xe8b8a4, { bump: 0.4, rough: 0.5 }), grM = M(0xd8a090, { bump: 0.3 }), coM = M(0xf2e2cc, { bump: 0.8, rough: 0.7 }), khM = M(0x6a4038, {});
  const nB = nx * nz;
  const bas = lay(nB, (i) => { const x = -W / 2 + 0.065 + (i % nx) * 0.13, z = -Dp / 2 + 0.065 + Math.floor(i / nx) * 0.13; return [V(x, top(x, z) + 0.06, z), [0.058, 0.075, 0.058]]; }, null, basM);
  const sp = lay(nB * 2, (i) => { const k = i % nB, l = Math.floor(i / nB), x = -W / 2 + 0.065 + (k % nx) * 0.13 + (l ? 0.065 : 0), z = -Dp / 2 + 0.065 + Math.floor(k / nx) * 0.13 + (l ? 0.065 : 0); return [V(Math.min(W / 2 - 0.05, x), top(x, z) * (1 - 0.4 * l) + 0.19 + 0.12 * l, Math.min(Dp / 2 - 0.05, z)), [0.07, 0.065, 0.07]]; }, new THREE.DodecahedronGeometry(1, 0), spM);
  const gr = lay(nB, (i) => { const x = -W / 2 + 0.065 + (i % nx) * 0.13, z = -Dp / 2 + 0.065 + Math.floor(i / nx) * 0.13; return [V(x, top(x, z) * 0.3 + 0.42, z), [0.07, 0.03, 0.07]]; }, null, grM);
  const kh = lay(nB, (i) => { const x = -W / 2 + 0.065 + (i % nx) * 0.13 + 0.03 * (R(i) - 0.5), z = -Dp / 2 + 0.065 + Math.floor(i / nx) * 0.13; return [V(x, top(x, z) * 0.3 + 0.455, z), 0.012]; }, null, khM);
  const cg = new THREE.BoxGeometry(1, 1, 1);
  const co = lay(nB * 3, (i) => { const k = i % nB, l = Math.floor(i / nB), x = -W / 2 + 0.065 + (k % nx) * 0.13 + 0.05 * l, z = -Dp / 2 + 0.065 + Math.floor(k / nx) * 0.13 + 0.03 * l; return [V(Math.min(W / 2 - 0.08, x), 0.5 + 0.03 * l, Math.min(Dp / 2 - 0.08, z)), [0.16, 0.014, 0.15]]; }, cg, coM);
  return { G, top, der, derM, layers: { bas, sp, gr, kh, co }, mats: { basM, spM, grM, coM, khM } };
}

// ---- bones ----
// Long bone along y (length L): epiphyses, flared metaphyses, waisted diaphysis. o.cut: angle left open (cut-away), o.r: shaft radius.
export function longBoneGeo(L = 2.8, o = {}) {
  const r = o.r ?? 0.24, e = o.e ?? 2.0, h = L / 2, prof = [];
  const R = (y) => { const u = Math.abs(y) / h; return r * (1 + (e - 1) * Math.pow(Math.max(0, (u - 0.55) / 0.45), 1.8)) * (u > 0.93 ? Math.sqrt(Math.max(0, 1 - ((u - 0.93) / 0.07) ** 2)) * 0.9 + 0.1 : 1); };
  for (let i = 0; i <= 60; i++) { const y = -h + L * i / 60; prof.push(new THREE.Vector2(Math.max(0.001, R(y)), y)); }
  const cut = o.cut ?? 0, ge = new THREE.LatheGeometry(prof, 48, cut / 2, Math.PI * 2 - cut); ge.computeVertexNormals(); return ge;
}
export const BONE = 0xeadfcf, CART = 0xa8c4e4;
// Proximal femur: head on an angled neck, greater trochanter, shaft down the -y axis from the head at the origin.
export function femur(g, mat, o = {}) {
  const G = new THREE.Group(); g.add(G);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 40, 28), o.headMat || mat); G.add(head);
  const neck = tube([V(0, 0, 0), V(0.38, -0.3, 0), V(0.62, -0.55, 0)], 0.2, mat, 20); G.add(neck);
  const gt = ellip(mat, V(0.82, -0.42, -0.05), [0.24, 0.3, 0.24]); G.add(gt);
  const sh = new THREE.Mesh(longBoneGeo(2.6, { r: 0.21, e: 1.5 }), mat); sh.position.set(0.7, -1.9, 0); G.add(sh);
  return { G, head, neck, shaft: sh };
}
// A foot from metaballs (heel at origin, toes toward +z, sole at y = -0.3).
export function foot(g, o = {}) {
  const B = new Blobs(o.res ?? 72, skinMat({ c: 0xffffff, vc: true, bump: 0.08 }), 1.5); g.add(B.mc); const C = 0xd8957c, T = 0xd88a78;
  B.begin();
  for (let i = 0; i <= 8; i++) { const u = i / 8; B.add(V(0, (o.ankle ?? 0.9) * (1 - u), -0.05), [0.24 - 0.04 * u, 0.2, 0.24 - 0.04 * u], C); }
  B.add(V(0, -0.1, -0.12), [0.27, 0.26, 0.3], C);
  for (let i = 0; i <= 10; i++) { const u = i / 10; B.add(V(-0.04 + 0.06 * u, -0.12 - 0.05 * u + 0.08 * Math.sin(u * 3), 0.05 + 0.85 * u), [0.26 + 0.06 * u, 0.17 - 0.03 * u, 0.2], C); }
  [-0.2, -0.08, 0.04, 0.15, 0.25].forEach((x, i) => { const z = 1.08 - Math.abs(i - 0.6) * 0.05 - (i ? 0.04 * i : 0); B.add(V(x * 1.05, -0.2, z), [i ? 0.055 : 0.08, 0.06, 0.1], T); B.add(V(x * 1.05, -0.2, z - 0.08), [i ? 0.06 : 0.085, 0.065, 0.08], C); });
  B.end(); return B.mc;
}

// A vertebra seen from the front/side: body, pedicles and arch, spinous and transverse processes. Returns a Group with userData.mat.
export function vertebra(mat, o = {}) {
  const G = new THREE.Group(), s = o.s ?? 1;
  const body = new THREE.Mesh(new THREE.LatheGeometry([[0.001, -0.07], [0.2, -0.07], [0.22, -0.05], [0.205, 0], [0.22, 0.05], [0.2, 0.07], [0.001, 0.07]].map(([r, y]) => new THREE.Vector2(r * s, y * s)), 28), mat); body.scale.z = 0.85; G.add(body);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.17 * s, 0.035 * s, 8, 24, Math.PI), mat); arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI; arch.position.z = -0.2 * s; G.add(arch);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, (o.spine ?? 0.22) * s, 10), mat); sp.rotation.x = -Math.PI / 2 - 0.5; sp.position.set(0, -0.04 * s, -0.47 * s); G.add(sp);
  [-1, 1].forEach(sd => { const tp = new THREE.Mesh(new THREE.CapsuleGeometry(0.03 * s, (o.tp ?? 0.16) * s, 4, 8), mat); tp.rotation.z = Math.PI / 2; tp.rotation.y = sd * 0.35; tp.position.set(sd * 0.26 * s, 0, -0.27 * s); G.add(tp); });
  G.userData.mat = mat; return G;
}
// A hand plate with digits and interdigital webs as one smooth surface; set(webs[0..1] x4) rebuilds.
export function handPlate(g, o = {}) {
  const B = new Blobs(o.res ?? 72, skinMat({ c: 0xffffff, vc: true, bump: 0.08 }), 1.3); g.add(B.mc); const C = o.c ?? 0xdc9a82, Wc = 0xe6a892;
  const X = [-0.6, -0.3, 0, 0.3, 0.6], Lg = [0.62, 0.78, 0.85, 0.78, 0.66]; let last = '';
  const set = (w) => { const k = w.map(v => v.toFixed(2)).join(); if (k === last) return; last = k; B.begin();
    B.add(V(0, 0, -0.55), [0.78, 0.13, 0.55], C);
    X.forEach((x, i) => { const n = 7; for (let j = 0; j <= n; j++) { const u = j / n; B.add(V(x * (1 + 0.08 * u), 0, -0.05 + Lg[i] * u), [0.11 - 0.015 * u, 0.1, 0.11], C); } });
    for (let i = 0; i < 4; i++) { const x = (X[i] + X[i + 1]) / 2, k = w[i]; if (k < 0.02) continue; const L = 0.62 * k; for (let j = 0; j <= 5; j++) B.add(V(x, 0, -0.05 + L * j / 5), [0.12, 0.05, 0.1], Wc); }
    B.end(); };
  set([1, 1, 1, 1]); return { mc: B.mc, set };
}

// ---- organ shapes ----
// Tube along points with radius r(u) (u = 0..1), closed with rounded ends: stomach, gut, ducts with varying calibre.
export function varTubeGeo(pts, rf, o = {}) {
  const c = new THREE.CatmullRomCurve3(pts), N = o.seg ?? 80, S2 = o.rad ?? 24, fr = c.computeFrenetFrames(N, false), P = [], I = [];
  for (let i = 0; i <= N; i++) { const u = i / N, p = c.getPointAt(u), r = rf(u), n = fr.normals[i], b = fr.binormals[i]; for (let j = 0; j <= S2; j++) { const a = j / S2 * Math.PI * 2, sx = o.sx ?? 1; P.push(p.x + r * (Math.cos(a) * n.x * sx + Math.sin(a) * b.x), p.y + r * (Math.cos(a) * n.y * sx + Math.sin(a) * b.y), p.z + r * (Math.cos(a) * n.z * sx + Math.sin(a) * b.z)); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < S2; j++) { const a = i * (S2 + 1) + j, b = a + S2 + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.setIndex(I); ge.computeVertexNormals(); return ge;
}
// J-shaped stomach: fundus up-left, greater curvature on the left (+x... here -x), pylorus down-right; origin near the body.
export function stomachGeo(s = 1) {
  const pts = [V(-0.05, 1.25, 0), V(-0.3, 1.0, 0), V(-0.45, 0.4, 0), V(-0.35, -0.3, 0), V(0.05, -0.75, 0), V(0.5, -0.85, 0), V(0.8, -0.7, 0)].map(p => p.multiplyScalar(s));
  const r = (u) => s * (u < 0.08 ? 0.12 + 1.6 * u : u < 0.3 ? 0.3 + 0.35 * Math.sin((u - 0.08) / 0.22 * Math.PI / 2) : 0.65 - 0.48 * Math.pow((u - 0.3) / 0.7, 1.3)) * (u > 0.94 ? 0.75 : 1);
  return varTubeGeo(pts, r, { seg: 90, rad: 28, sx: 1 });
}
// Bean-shaped kidney with a medial hilum (hilum toward -x for side = 1).
export function kidneyGeo(side = 1, s = 1) {
  const ge = new THREE.SphereGeometry(1, 48, 32), p = ge.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const med = -x * side; const dent = Math.max(0, med) * Math.exp(-(y * y) / 0.12) * 0.45; x = x * (1 - dent * 0.9); p.setXYZ(i, x * 0.55 * s, y * 1.0 * s, z * 0.38 * s); }
  ge.computeVertexNormals(); return ge;
}
// Spleen: flattened, smooth convex diaphragmatic face and a notched superior border.
export function spleenGeo(s = 1) {
  const ge = new THREE.SphereGeometry(1, 48, 32), p = ge.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (z < 0) z *= 0.35; const notch = x > 0.6 ? 0.08 * Math.max(0, Math.sin(y * 18)) : 0; p.setXYZ(i, (x * 0.42 - notch) * s, y * 0.75 * s, z * 0.28 * s); }
  ge.computeVertexNormals(); return ge;
}
// Suprarenal gland: a crescent cap that sits on the upper pole of the kidney.
export function adrenalGeo(s = 1) {
  const ge = new THREE.SphereGeometry(1, 40, 24), p = ge.attributes.position;
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); y = y > 0 ? y * (1 - 0.35 * Math.abs(x)) : y * 0.25; p.setXYZ(i, x * 0.45 * s, y * 0.42 * s, z * 0.16 * s); }
  ge.computeVertexNormals(); return ge;
}

// Drop-in replacement for ellip() that gives a bean-shaped kidney (unit-radius shape, so the same scale numbers work).
const KGEO = {};
function kidneyUnit(side) {
  if (KGEO[side]) return KGEO[side];
  const ge = new THREE.SphereGeometry(1, 48, 32), p = ge.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), med = -x * side, dent = Math.max(0, med) * Math.exp(-(y * y) / 0.14) * 0.5; p.setXYZ(i, x * (1 - dent * 0.85) + side * 0.08 * (1 - y * y), y, z * (1 - 0.15 * dent)); }
  ge.computeVertexNormals(); KGEO[side] = keep(ge); return ge;
}
export function kidneyE(mat, pos, s, side) { const sd = side ?? (pos.x >= 0 ? 1 : -1), m = new THREE.Mesh(kidneyUnit(sd), mat); m.position.copy(pos); m.scale.set(s[0], s[1], s[2]); return m; }
// Drop-in adrenal (crescent cap), same scale semantics as ellip().
let AGEO = null;
export function adrE(mat, pos, s) { if (!AGEO) { AGEO = keep(new THREE.SphereGeometry(1, 32, 20)); const p = AGEO.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setY(i, y > 0 ? y * (1 - 0.4 * Math.abs(x)) + 0.15 * (1 - x * x) : y * 0.4); } AGEO.computeVertexNormals(); } const m = new THREE.Mesh(AGEO, mat); m.position.copy(pos); m.scale.set(s[0], s[1], s[2]); return m; }

// Left-right mirror for a scene drawn the wrong way round: returns a stand-in for S whose root is flipped and whose labels follow.
// Label points must be given in scene coordinates (vectors or functions returning scene coordinates).
export function mirrored(S) {
  const root = new THREE.Group(); root.scale.x = -1; S.root.add(root);
  return { root, lab: (txt, at, a, b, off = [26, -24]) => S.lab(txt, () => { const p = typeof at === 'function' ? at() : at; if (!p) return p; const q = p.isObject3D ? p.position.clone() : p.clone(); q.x = -q.x; return q; }, a, b, [-off[0], off[1]]) };
}
