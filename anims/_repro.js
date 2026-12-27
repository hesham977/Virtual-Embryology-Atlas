/* Shared parts for the lecture animations 311-322: mirrored slabs, rods, chromatids, dividing cells and the uterus in coronal section. */
import * as THREE from 'three';
import { V, M, Slab, keyCam, tissue, tube, ellip, ribbonGeom, crv } from '../anim.js?v=e50';
import { varTubeGeo } from './_kit.js?v=e50';
// The left half is a mirror image: the outline is flipped and re-ordered so that its surfaces still face outward.
export class MSlab extends Slab { constructor(m, s = 1) { super(m); this.s = s; } set(loop, a, b) { super.set(this.s > 0 ? loop : loop.map(p => [-p[0], p[1]]).reverse(), a, b); } }
// Camera keys that stay still while a step is explained and move only at its start.
export const holdCam = (K) => keyCam(K.flatMap((k, i) => (i && k[0] - K[i - 1][0] > 0.05 ? [[k[0] - 0.012, ...K[i - 1].slice(1)], [k[0] + 0.03, ...k.slice(1)]] : [k])));
export const matte = (c, o = {}) => { const m = tissue(c, { fade: !!o.op, ...o }); m.userData.skin = true; return m; };
export const oval = (cx, cy, rx, ry, rot = 0, n = 64) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, x = rx * Math.cos(a), y = ry * Math.sin(a); return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; });
export const ring = (o, i) => [...o, o[0], i[0], ...i.slice(1).reverse(), i[0]];
export const smooth = (P, n = 40) => { const c = new THREE.CatmullRomCurve3(P.map(p => V(p[0], p[1], 0)), false, 'centripetal'); return Array.from({ length: n + 1 }, (_, i) => { const p = c.getPointAt(i / n); return [p.x, p.y]; }); };
export const slab = (g, m, loop, a, b, s = 1) => { const k = new MSlab(m, s); k.set(loop, a, b); g.add(k.mesh); return k; };
const CY = new THREE.CylinderGeometry(1, 1, 1, 10, 1); CY.dispose = () => {};
export class Rod { constructor(g, m, r) { this.m = new THREE.Mesh(CY, m); this.r = r; this.d = V(); g.add(this.m); } set(a, b, r = this.r) { const d = this.d.subVectors(b, a), l = d.length(); this.m.visible = l > 0.01 && r > 0.0005; if (!this.m.visible) return; this.m.position.addVectors(a, b).multiplyScalar(0.5); this.m.scale.set(r, l, r); this.m.quaternion.setFromUnitVectors(V(0, 1, 0), d.multiplyScalar(1 / l)); } }
// One chromatid along y: a body and an exchangeable tip, slightly bent away from its sister (sx = -1 or 1).
export function chromatid(g, hex, len, sx) {
  const G = new THREE.Group(); g.add(G); const bm = tissue(hex, { bump: 0.9 }), tm = tissue(hex, { bump: 0.9 }), r = 0.062;
  const p = (u) => V(sx * (0.018 + 0.075 * Math.abs(u - 0.45) * 2), (u - 0.45) * len, 0), pts = (a, b) => Array.from({ length: 9 }, (_, i) => p(a + (b - a) * i / 8));
  const rf = (a, b) => (u) => { const w = a + (b - a) * u, e = Math.min(w, 1 - w) / 0.06; return r * (e < 1 ? Math.sqrt(Math.max(0, 1 - (1 - e) ** 2)) : 1) * (1 - 0.35 * Math.exp(-(((w - 0.45) / 0.04) ** 2))) * (1 + 0.06 * Math.sin(w * 60)); };
  const body = new THREE.Mesh(varTubeGeo(pts(0, 0.68), rf(0, 0.68), { seg: 40, rad: 12 }), bm), tip = new THREE.Mesh(varTubeGeo(pts(0.68, 1), rf(0.68, 1), { seg: 24, rad: 12 }), tm); G.add(body, tip); return { G, body, tip, bm, tm, len };
}
// Surface of a cell that pinches in two along its axis: d = half distance between the centres, n = neck (1 = none, 0 = divided).
export function cellSkin(g, m, axis = 'x') {
  const me = new THREE.Mesh(new THREE.BufferGeometry(), m); if (axis === 'x') me.rotation.z = -Math.PI / 2; g.add(me); let k = '';
  me.userData.set = (R, d, n) => { const kk = [R, d, n].map(v => v.toFixed(3)).join(); if (kk === k) return; k = kk; const P = []; for (let i = 0; i <= 72; i++) { const a = -Math.cos(i / 72 * Math.PI) * (R + d), x = Math.abs(a); const sp = Math.sqrt(Math.max(0, R * R - (x - d) ** 2)); let r = sp; if (d > 0.01 && x < d) r = Math.max(n * R, Math.min(R, Math.cbrt(sp ** 3 + (n * R) ** 3 * (1 - (x / d) ** 2)))); P.push(new THREE.Vector2(Math.max(0.0005, r), a)); } me.geometry.dispose(); me.geometry = new THREE.LatheGeometry(P, 56); };
  return me;
}
// Uterus, tubes, ovaries and vagina from in front, uterus and vagina opened in coronal section.
export function uterusFront(g) {
  const O = {}, N = 44, oR = smooth([[0.3, -0.92], [0.37, -0.6], [0.36, -0.25], [0.52, 0.1], [0.74, 0.58], [0.8, 0.92], [0.5, 1.2], [0, 1.27]], N), iR = smooth([[0.035, -0.94], [0.08, -0.55], [0.05, -0.15], [0.2, 0.35], [0.42, 0.78], [0.44, 0.88], [0.25, 0.84], [0, 0.82]], N);
  const lay = (f) => oR.map((p, i) => [iR[i][0] + (p[0] - iR[i][0]) * f, iR[i][1] + (p[1] - iR[i][1]) * f]), full = (L) => [...L, ...L.slice(0, -1).reverse().map(p => [-p[0], p[1]])], band = (a, b) => [...full(lay(b)), ...full(lay(a)).reverse()];
  O.endoM = matte(0xd8485a); O.myoM = matte(0xe08a88); O.perM = matte(0xf0c8bc); O.backM = matte(0x9a3a48); O.vagM = matte(0xe8a0a0); O.vbM = matte(0xb05a68);
  slab(g, O.backM, full(oR), -0.42, -0.3); O.endo = slab(g, O.endoM, band(0, 0.24), -0.31, 0.12); O.myo = slab(g, O.myoM, band(0.24, 0.93), -0.31, 0.15); slab(g, O.perM, band(0.93, 1.0), -0.42, 0.16);
  [1, -1].forEach(s => slab(g, O.vagM, [...smooth([[0.34, -0.72], [0.46, -0.8], [0.44, -1.1], [0.42, -1.6], [0.4, -2.2]], 40).map(([x, y], i) => [x + 0.018 * Math.sin(i * 1.6) - 0.02, y]), ...smooth([[0.4, -0.56], [0.62, -0.75], [0.6, -1.1], [0.58, -1.6], [0.56, -2.2]], 40).reverse()].reverse(), -0.31, 0.13, s)); slab(g, O.vbM, [[-0.56, -2.2], [0.56, -2.2], [0.6, -0.75], [-0.6, -0.75]], -0.42, -0.3);
  O.tubeM = matte(0xe89088); O.ovM = matte(0xf0d8c0); O.ligM = matte(0xf4e4d0); O.brM = tissue(0xffd8c8, { op: 0.3, fade: true, side: THREE.DoubleSide });
  O.tubePts = (s) => [V(s * 0.72, 0.98, -0.1), V(s * 1.1, 1.18, -0.1), V(s * 1.6, 1.32, -0.08), V(s * 2.15, 1.2, -0.02), V(s * 2.42, 0.85, 0.05), V(s * 2.3, 0.6, 0.08)];
  O.side = [1, -1].map(s => { const T = O.tubePts(s), tb = new THREE.Mesh(varTubeGeo(T, (u) => u < 0.35 ? 0.075 : u < 0.85 ? 0.075 + 0.085 * Math.sin((u - 0.35) / 0.5 * Math.PI / 2) : 0.16 + 0.12 * ((u - 0.85) / 0.15) ** 2, { seg: 80, rad: 24 }), O.tubeM); g.add(tb);
    const e = T[5]; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 0.24; g.add(new THREE.Mesh(varTubeGeo([V(e.x + r * Math.cos(a) * 0.9, e.y + 0.02 + 0.08 * Math.cos(a) * s, e.z + r * Math.sin(a)), V(e.x + 1.25 * r * Math.cos(a) - s * 0.05, e.y - 0.1, e.z + 1.2 * r * Math.sin(a)), V(e.x + 1.05 * r * Math.cos(a) - s * 0.14, e.y - 0.2 - 0.05 * (i % 3), e.z + 1.0 * r * Math.sin(a))], (u) => 0.035 * (1 - 0.6 * u), { seg: 12, rad: 8 }), O.tubeM)); }
    const ov = ellip(O.ovM, V(s * 1.78, 0.42, 0.02), [0.34, 0.22, 0.2]); ov.rotation.z = s * 0.25; g.add(ov);
    const ol = tube([V(s * 0.72, 0.82, -0.1), V(s * 1.1, 0.62, -0.05), V(s * 1.47, 0.4, 0)], 0.045, O.ligM, 16); g.add(ol);
    const rl = tube([V(s * 0.74, 0.86, 0.1), V(s * 1.2, 0.5, 0.42), V(s * 1.9, -0.2, 0.65), V(s * 2.4, -0.95, 0.75)], 0.045, O.ligM, 30); g.add(rl);
    const c = crv(T), A = c.getPoints(24).slice(0, 22).map(p => p.clone().add(V(0, 0, -0.06))), Bt = A.map((p, i) => V(s * (0.42 + 2.1 * i / 21), -0.55 - 0.12 * Math.sin(i / 21 * Math.PI), -0.16)), br = new THREE.Mesh(ribbonGeom(A, Bt), O.brM); br.userData.noShadow = true; g.add(br); return { tb, ov, ol, rl, br }; });
  return O;
}
// varTubeGeo with its surface facing outward (the triangles of the original face inward).
export const vtube = (P, r, o) => { const g = varTubeGeo(P, r, o), I = g.index.array; for (let i = 0; i < I.length; i += 3) { const k = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = k; } g.computeVertexNormals(); return g; };
// A thin sheet (mesentery, omentum) from a function of two coordinates 0-1.
export const sheet = (f, n = 30, m = 16) => { const P = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const p = f(i / n, j / m); P.push(p.x, p.y, p.z); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
// Outline of one cell: a rounded box.
export const cellBox = (cx, cy, w, h, n = 40) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return [cx + w * Math.sign(c) * Math.abs(c) ** 0.45, cy + h * Math.sign(s) * Math.abs(s) ** 0.45]; });
