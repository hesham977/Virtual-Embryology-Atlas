/* Shared scenes for the lecture animations 381-388: a gonad in section, and the two pairs of genital ducts from in front. */
import * as THREE from 'three';
import { V, tissue, ellip, lerp } from '../anim.js?v=e59';
import { matte, slab, oval, ring, smooth, MSlab, vtube } from './_repro.js?v=e59';
import { finger, closed } from './_hsec.js?v=e59';
import { pathTube, tipR } from './_gut.js?v=e59';
export const Z = 0.32, GO = { st: 0xe8b0a0, ep: 0xf0d080, me: 0xe09070, wd: 0x4898c8, pd: 0xd868a0 };
// the ridge in section: mesonephros on the left, gonad on the right, back wall at the top
export function ridge(g) {
  const sl = (c, o, a = -Z, b = Z) => slab(g, matte(c), o, a, b);
  sl(GO.st, closed([[-2.6, 2.1], [2.2, 2.1], [2.0, 1.75], [0.6, 1.6], [-0.4, 1.55], [-2.3, 1.75]], 80)); sl(GO.me, closed([[-2.2, 1.7], [-0.5, 1.65], [-0.55, 0.9], [-0.95, -0.1], [-1.6, -0.55], [-2.35, -0.1], [-2.45, 0.9]], 90));
  sl(GO.wd, ring(oval(-1.68, 0.3, 0.2, 0.2, 0, 50), oval(-1.68, 0.3, 0.12, 0.12, 0, 50)), -Z, Z + 0.03); sl(0x2a1a20, oval(-1.68, 0.3, 0.13, 0.13, 0, 40), -Z, Z + 0.02); sl(GO.pd, ring(oval(-1.98, -0.15, 0.2, 0.19, 0, 50), oval(-1.98, -0.15, 0.11, 0.1, 0, 50)), -Z, Z + 0.03); sl(0x2a1a20, oval(-1.98, -0.15, 0.12, 0.11, 0, 40), -Z, Z + 0.02);
  [[-1.35, 1.2], [-0.95, 0.75], [-1.3, 0.45]].forEach(([x, y]) => { sl(0xf0c070, ring(oval(x, y, 0.15, 0.15, 0, 40), oval(x, y, 0.08, 0.08, 0, 40)), -Z, Z + 0.02); }); sl(GO.me, closed([[-0.75, 0.95], [-0.2, 0.75], [0.15, 0.55], [0.15, 0.1], [-0.3, 0.15], [-0.85, 0.2]], 50), -Z, Z - 0.03);
}
export const GON = [1.0, 0.1, 1.22, 1.05];                                     // centre and radii of the gonad
export const rim = (k, w) => { const [x, y, a, b] = GON; return ring(oval(x, y, a * k, b * k, 0, 90), oval(x, y, a * k - w, b * k - w, 0, 90)); };
// ducts from in front, s = 1 or -1; W: mesonephric, P: paramesonephric
export const WD = [[1.15, 1.7, 0], [1.28, 1.0, 0], [1.25, 0.2, 0], [1.12, -0.45, -0.05], [0.8, -1.0, -0.12], [0.45, -1.4, -0.15], [0.2, -1.72, 0.0]];
export const PD = [[1.45, 1.75, 0.12], [1.55, 1.0, 0.12], [1.5, 0.2, 0.12], [1.25, -0.3, 0.18], [0.75, -0.62, 0.22], [0.3, -0.85, 0.12], [0.1, -1.2, 0.06], [0.09, -1.78, 0.1]];
export const mir = (P, s) => P.map(([x, y, z]) => [s * x, y, z ?? 0]);
export const sinus = (g) => { const m = tissue(0xf0c850, { op: 0.5, fade: true }), a = pathTube(g, [[0, -1.35, 0.62], [0, -1.8, 0.42], [0, -2.3, 0.36], [0, -2.7, 0.36]], (u) => 0.3 * (1 - 0.45 * u), m); g.add(ellip(m, V(0, -1.35, 0.62), [0.42, 0.36, 0.32])); return a; };
export const funnel = (g, s, m) => pathTube(g, mir([[1.38, 1.98, 0.12], [1.42, 1.86, 0.12], [1.45, 1.74, 0.12]], s), (u) => 0.2 - 0.12 * u, m);
// The way of the testis from the back wall to the scrotum, seen from in front; s = 1 or -1, w = 0 (week 8) to 1 (scrotum).
import { grow } from './_kit.js?v=e59';
export const WAY = (s) => new THREE.CatmullRomCurve3([[0.62, 1.15, -0.35], [0.8, 0.5, -0.25], [0.95, -0.2, -0.05], [0.88, -0.72, 0.2], [0.6, -1.12, 0.42], [0.42, -1.65, 0.42]].map(p => V(s * p[0], p[1], p[2])));
export function pelvis(g) {
  const red = matte(0xd83c48), skin = tissue(0xe8b0a0, { op: 0.16, fade: true, side: THREE.DoubleSide }); pathTube(g, [[0, 2.3, -0.6], [0, 0.6, -0.6], [0, -0.1, -0.6]], 0.13, red); const bn = matte(0xe0d4b0);
  [1, -1].forEach(s => { pathTube(g, [[0, -0.08, -0.6], [s * 0.3, -0.5, -0.45], [s * 0.7, -0.9, -0.1], [s * 0.95, -1.35, 0.15]], 0.09, red); const k = ellip(tissue(0xb85048), V(s * 0.72, 1.75, -0.45), [0.3, 0.44, 0.22]); g.add(k); pathTube(g, [[s * 1.75, 0.5, -0.1], [s * 1.7, 0.0, 0.05], [s * 1.35, -0.45, 0.2], [s * 0.85, -0.85, 0.35], [s * 0.3, -1.08, 0.42]], 0.05, matte(0xf0e8d8)); });
  g.add(ellip(bn, V(0, -1.08, 0.38), [0.32, 0.16, 0.16])); const sc = [1, -1].map(s => { const m = ellip(skin, V(s * 0.36, -1.72, 0.42), [0.42, 0.52, 0.4]); m.userData.noShadow = true; g.add(m); return m; });
  const rg = [1, -1].map(s => [[0.95, -0.42, 0.06, 0xf0c040], [0.68, -1.0, 0.36, 0x70d0a0]].map(([x, y, z, c]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 12, 40), matte(c)); m.position.set(s * x, y, z); m.rotation.set(1.05, s * 0.35, 0); g.add(m); return m; })); return { sc, rg };
}
export function testis(g, s, c = 0xf0d8b0) {
  const W = WAY(s), G = new THREE.Group(); g.add(G); G.add(ellip(tissue(c), V(0, 0, 0), [0.2, 0.28, 0.19])); G.add(pathTube(G, [[s * 0.17, 0.24, 0], [s * 0.24, 0, 0], [s * 0.15, -0.26, 0]], 0.05, matte(0x5090c8))); const art = new THREE.Mesh(new THREE.BufferGeometry(), matte(0xe85058)), gub = new THREE.Mesh(new THREE.BufferGeometry(), matte(0xe8c870)); g.add(art, gub); let k0 = -1;
  return { G, art, gub, W, set(w, fat = 1) { const k = w + fat * 7; if (Math.abs(k - k0) < 1e-4) return; k0 = k; const p = W.getPoint(w); G.position.copy(p); const n = 10, A = [V(s * 0.08, 0.95, -0.55)]; for (let i = 1; i <= n; i++) A.push(W.getPoint(w * i / n * 0.999).add(V(-s * 0.1 * (1 - i / n), 0.0, 0.02))); A[A.length - 1].y += 0.22; art.geometry.dispose(); art.geometry = vtube(w < 0.06 ? [A[0], A[0].clone().lerp(p, 0.5), p.clone().add(V(0, 0.2, 0))] : A, () => 0.035, { seg: 90, rad: 14 }); gub.visible = w < 0.95; if (gub.visible) { const B = Array.from({ length: 9 }, (_, i) => W.getPoint(Math.min(1, lerp(w, 1, i / 8)))); B[0].y -= 0.22; gub.geometry.dispose(); gub.geometry = vtube(B, (u) => (0.05 + 0.1 * fat * Math.exp(-(((u - 0.3) / 0.35) ** 2))), { seg: 60, rad: 16 }); } } };
}
