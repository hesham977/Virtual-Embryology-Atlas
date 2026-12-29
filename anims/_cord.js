/* Shared parts for the nervous system animations 397-406: section of the spinal cord, nerve cells and impulses. The back is up. */
import * as THREE from 'three';
import { V, tissue, lerp } from '../anim.js?v=e65';
import { MSlab, matte, vtube, slab } from './_repro.js?v=e65';
import { closed } from './_hsec.js?v=e65';
import { R, dots } from './_kit.js?v=e65';
export const NC = { white: 0xf4e8cc, grey: 0xc89098, sens: 0x5a8ee0, mot: 0xe0605a, symp: 0xb070d8, crest: 0x37b877, canal: 0x3a2850, bone: 0xeadfcf, dura: 0x70a8d8, skin: 0xe8b8a0, musc: 0xc05058 };
// right half listed from the front to the back, mirrored and closed
export const sym = (P, n = 170) => closed([...P, ...P.filter(p => p[0] > 0.001).reverse().map(p => [-p[0], p[1]])], n);
export const cordSec = (g, Z = 0.35) => {
  const mk = (c) => { const s = new MSlab(matte(c)); g.add(s.mesh); return s; }, w = mk(NC.white), gr = mk(NC.grey), ca = mk(NC.canal); let k0 = '';
  const O = { w, gr, ca, set(p = {}) { const { rx = 1.2, ry = 1.0, vh = 0.55, dh = 0.4, lat = 0, s = 1 } = p, k = [rx, ry, vh, dh, lat, s].map(v => v.toFixed(3)).join(); if (k === k0) return; k0 = k; const q = (P) => P.map(([x, y]) => [x * s, y * s]);
    w.set(sym(q([[0, -ry + 0.5], [0.035, -ry + 0.2], [0.13, -ry + 0.02], [rx * 0.55, -ry * 0.93], [rx * 0.92, -ry * 0.5], [rx, 0], [rx * 0.9, ry * 0.5], [rx * 0.55, ry * 0.88], [0.12, ry * 1.0], [0, ry * 0.94]])), -Z, Z);
    gr.set(sym(q([[0, -0.17], [0.16, -0.2], [0.2, -0.45], [vh * 0.7, -0.7], [vh + 0.06, -0.6], [vh + 0.1, -0.36], [Math.max(0.3, vh * 0.62), -0.12], [0.3 + lat, 0.0], [0.27, 0.13], [dh, 0.42], [dh + 0.12, 0.74 * ry], [dh - 0.02, 0.78 * ry], [dh * 0.55, 0.45], [0.13, 0.13], [0, 0.1]])), -Z, Z + 0.03);
    ca.set(sym(q([[0, -0.09], [0.05, -0.04], [0.04, 0.03], [0, 0.05]]), 40), -Z, Z + 0.05); } }; O.set(); return O; };
// a nerve cell or glial cell: round body and n tapering processes
export const star = (g, m, p, r, n, len, o = {}) => { const G = new THREE.Group(); G.position.copy(p); g.add(G); const b = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), m); G.add(b); const nu = new THREE.Mesh(new THREE.SphereGeometry(r * 0.5, 20, 14), o.nm || matte(0x503868)); nu.position.z = r * 0.62; G.add(nu); const P = [];
  for (let i = 0; i < n; i++) { const a = (o.a0 ?? 0.3) + i / n * Math.PI * 2, L = len * (0.8 + 0.4 * R(i + 3)), d = V(Math.cos(a), Math.sin(a), 0), e = V(-d.y, d.x, 0).multiplyScalar(0.18 * L * (R(i) - 0.5)), at = (u) => d.clone().multiplyScalar(r * 0.7 + L * u).addScaledVector(e, Math.sin(u * 5)); const w = o.w ?? r * 0.28; P.push(new THREE.Mesh(vtube([at(0), at(0.35), at(0.7), at(1)], (u) => w * (1 - 0.75 * u) + 0.006, { seg: 20, rad: 10 }), m)); if (o.br !== false) [-1, 1].forEach(s => { const q = at(0.62), f = q.clone().add(d.clone().multiplyScalar(0.33 * L)).addScaledVector(V(-d.y, d.x, 0), s * 0.26 * L); P.push(new THREE.Mesh(vtube([q, q.clone().lerp(f, 0.5).addScaledVector(d, 0.03), f], (u) => w * 0.5 * (1 - 0.7 * u) + 0.005, { seg: 10, rad: 8 }), m)); }); }
  P.forEach(x => G.add(x)); return { G, b, nu, P }; };
// impulses running along a path; set(phase 0-1, on)
export const spark = (g, pts, c = 0xffe860, n = 5, r = 0.055) => { const cv = new THREE.CatmullRomCurve3(pts), D = dots(g, n, tissue(c, { em: c, emI: 0.8 }), () => [V(), 0]); D.mesh.userData.noShadow = true; return { cv, set: (ph, on = 1) => { D.mesh.visible = on > 0.02; if (D.mesh.visible) { for (let i = 0; i < n; i++) { const u = (((ph + i / n) % 1) + 1) % 1, m = new THREE.Matrix4(), s = r * on * Math.min(1, 12 * Math.min(u, 1 - u)); m.makeScale(s, s, s).setPosition(cv.getPointAt(u)); D.mesh.setMatrixAt(i, m); } D.mesh.instanceMatrix.needsUpdate = true; } } }; };
export const wire = (g, m, pts, r = 0.04, seg = 60) => { const x = new THREE.Mesh(vtube(pts, () => r, { seg, rad: 12 }), m); g.add(x); return x; };
