/* Shared parts for the brain and nerve animations 407-426. */
import * as THREE from 'three';
import { V, lerp, ss, tissue } from '../anim.js?v=e44';
import { MSlab, matte, slab, vtube, holdCam } from './_repro.js?v=e44';
import { closed } from './_hsec.js?v=e44';
export const BC = { fore: 0xf0a878, mid: 0x78c088, hind: 0x7898e0, cord: 0xf0e4c0, wall: 0xe8b8b0, cav: 0x2a2440, csf: 0x4888c0, plex: 0xd84858, pia: 0xf0d070, bone: 0xeadfcf, crest: 0x37b877, plac: 0x4890f0, skin: 0xe8b8a0 };
const area = (P) => P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
export const ccw = (P) => (area(P) < 0 ? [...P].reverse() : P);
export const sh = (P, n = 140) => ccw(closed(P, n));
export const both = (P, n = 170) => sh([...P, ...P.filter(p => p[0] > 0.001).reverse().map(p => [-p[0], p[1]])], n);
export const mixP = (A, B, u) => A.map((p, i) => p.map((v, j) => lerp(v, B[i][j], u)));
export const K = (g, c, P, a, b, s = 1) => slab(g, typeof c === 'number' ? matte(c) : c, ccw(P), a, b, s);
export const dyn = (g, c, s = 1) => { const k = new MSlab(typeof c === 'number' ? matte(c) : c, s); g.add(k.mesh); let q = ''; return { m: k.mesh, set(P, a, b) { const n = P.map(p => p[0].toFixed(3) + p[1].toFixed(3)).join('') + a + b; if (n === q) return; q = n; k.set(ccw(P), a, b); } }; };
export const ball = (g, m, x, y, z, r, sx = 1, sy = 1) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 26, 18), typeof m === 'number' ? matte(m) : m); e.position.set(x, y, z); e.scale.set(sx, sy, 1); g.add(e); e.userData.s = [sx, sy]; return e; };
export const pop = (o, k) => { const e = o.G || o, s = e.userData.s || [1, 1]; e.visible = k > 0.02; e.scale.set(s[0] * k + 0.001, s[1] * k + 0.001, k + 0.001); };
export const still = (z = 6.2, x = 0, y = 0, rx = 0.2) => holdCam([[0, rx, 0.1, z, x, y, 0], [1, rx, 0.1, z, x, y, 0]]);
export const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const pv = (P, z = 0) => P.map(p => V(p[0], p[1], p[2] ?? z));
export const arrow = (g, c, a, b, z = 0.2, r = 0.03) => { const G = new THREE.Group(), A = V(a[0], a[1], z), B = V(b[0], b[1], z), d = B.clone().sub(A), l = d.length(), m = tissue(c, { em: c, emI: 0.25 }); d.normalize(); const C = B.clone().addScaledVector(d, -r * 5); G.add(new THREE.Mesh(vtube([A, A.clone().lerp(C, 0.5), C], () => r, { seg: 8, rad: 10 }), m)); const h = new THREE.Mesh(new THREE.ConeGeometry(r * 2.8, r * 6, 18), m); h.position.copy(B).addScaledVector(d, -r * 3); h.quaternion.setFromUnitVectors(V(0, 1, 0), d); G.add(h); g.add(G); return G; };
// a hindbrain seen from behind, lying on its side with the head on the left: eight segments
export const RX = (i) => -2.35 + i * 0.6;
export const RC = [0x9098b8, 0x58a8e0, 0x48c0b0, 0x58c060, 0xc8c840, 0xf0a840, 0xe87050, 0xc858a0];
