/* Shared scenes for the lecture animations 381-388: a gonad in section, and the two pairs of genital ducts from in front. */
import * as THREE from 'three';
import { V, tissue, ellip, lerp } from '../anim.js?v=e40';
import { matte, slab, oval, ring, smooth, MSlab, vtube } from './_repro.js?v=e40';
import { finger, closed } from './_hsec.js?v=e40';
import { pathTube, tipR } from './_gut.js?v=e40';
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
