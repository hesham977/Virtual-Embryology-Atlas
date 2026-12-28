/* ---------- 397. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, reTube, Flow, RBC, makeTree, splitDirs, setOp } from '../anim.js?v=e58';
import { grow, dots, R } from './_kit.js?v=e58';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e58';
import { finger, closed } from './_hsec.js?v=e58';
import { pathTube, tipR } from './_gut.js?v=e58';
import { ridge, GON, rim, WD, PD, mir, sinus, funnel, GO } from './_gonad.js?v=e58';

import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e58';

const Y0 = -1.45;
export default {
  id: 'neuroepi', look: 'real', title: 'The wall of the neural tube: how one layer of cells makes three', ch: 'Systemic embryology', sys: 'Nervous system', dur: 82, poster: 0.72,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.3, 0.2, 6.2, 0, 0, 0], [0.2, 0.2, 0, 5.4, 0, -0.2, 0], [0.42, 0.2, 0.1, 6.0, 0, 0, 0], [0.62, 0.3, 0.2, 6.4, 0, 0.05, 0], [0.82, 0.3, 0.2, 6.4, 0, 0.05, 0], [1, 0.3, 0.2, 6.4, 0, 0.05, 0]]),
  steps: [
    [0, 'One layer that looks like many', 'This is a small piece of the wall of the young neural tube. The canal is below and the outside is above. Every cell reaches from the canal to the outer surface, so there is only one layer. The nuclei lie at different heights, so it looks like many layers. This is the neuroepithelium.'],
    [0.2, 'The nucleus goes up and down', 'Follow the green cell. Its nucleus moves to the outer side and copies its DNA there. Then it comes back down to the canal, the cell becomes round, and it divides. All these divisions happen beside the canal.'],
    [0.42, 'One daughter leaves', 'One daughter stays and will divide again. The other one, in yellow, leaves the canal and moves outward. It is now a neuroblast, a young neuron, and it will never divide again.'],
    [0.62, 'Three layers', 'Many neuroblasts collect outside the dividing cells and form the mantle layer. This becomes the grey matter. Their axons grow out to the surface and form the marginal layer. This becomes the white matter. The dividing cells stay inside, as the ventricular layer.'],
    [0.82, 'The end: ependyma', 'After the neurons the same cells make glia. At last they stop dividing, and one simple row of cells with cilia stays around the canal. This is the ependyma.'],
  ],
  build(S) {
    const g = S.root, N = 25, W = 3.3, X = (i) => lerp(-W, W, i / (N - 1)), fl = slab(g, matte(0x2c2140), [[-3.8, -1.95], [3.8, -1.95], [3.8, Y0 - 0.02], [-3.8, Y0 - 0.02]], -0.5, 0.1), mk = (c) => { const s = new MSlab(matte(c)); g.add(s.mesh); return s; }, vz = mk(0xd8c4e8), mz = mk(0xe8b0b4), wz = mk(0xf6ecd0), base = mk(0xb89870);
    const cm = matte(0x9b7fe0), nm = matte(0x5a3c98), gm = matte(0x40c080), ngm = matte(0x187048), ym = matte(0xf0c030), nym = matte(0x8a5a08), axm = matte(0xe8a820), G = 12;
    const CY = new THREE.CylinderGeometry(1, 1, 1, 12, 1), sp = new THREE.SphereGeometry(1, 28, 20), pr = Array.from({ length: N * 2 }, (_, i) => { const m = new THREE.Mesh(CY, i % N === G ? gm : cm); g.add(m); return m; }), nu = Array.from({ length: N * 2 }, (_, i) => { const m = new THREE.Mesh(sp, i % N === G ? ngm : nm), b = new THREE.Mesh(sp, i % N === G ? gm : cm); g.add(b, m); return [m, b]; });
    const d2 = new THREE.Group(); g.add(d2); const yb = new THREE.Mesh(sp, ym), yn = new THREE.Mesh(sp, nym); yb.scale.setScalar(0.15); yn.scale.setScalar(0.08); yn.position.z = 0.1; d2.add(yb, yn);
    const Q = Array.from({ length: 46 }, (_, i) => { const x = lerp(-3.2, 3.2, ((i * 17) % 46) / 45), row = i % 3, y = 0.0 + row * 0.27 + 0.05 * R(i), a = 0.62 + 0.1 * R(i + 7), b = new THREE.Mesh(sp, ym), n = new THREE.Mesh(sp, nym), z = 0.42 + 0.04 * R(i + 2), ax = new THREE.Mesh(vtube([V(x, y, z), V(x + 0.05, y + 0.35, z), V(x + 0.1, 1.05 + 0.1 * R(i + 4), z), V(x + (i % 2 ? 0.55 : -0.55), 1.15 + 0.14 * R(i + 5), z)], (u) => 0.03, { seg: 24, rad: 8 }), axm); g.add(b, n, ax); return { x, y, a, b, n, ax, z }; });
    const cil = Array.from({ length: 50 }, (_, i) => { const x = lerp(-W, W, i / 49), m = new THREE.Mesh(vtube([V(x, Y0, 0.3), V(x + 0.03, Y0 - 0.1, 0.3), V(x + 0.07, Y0 - 0.2, 0.3)], (u) => 0.013, { seg: 6, rad: 6 }), cm); g.add(m); return m; });
    S.lab('Canal of the neural tube', V(-1.6, -1.75, 0.12), 0.02, 1, [-90, -2]); S.lab('Outer surface', V(2.6, 0.72, 0.4), 0.03, 0.42, [70, -60]); S.lab('Nuclei at different heights', V(-1.65, -0.2, 0.45), 0.05, 0.19, [-120, -90]);
    const E = { y: 0 }; S.lab('Copies its DNA', () => V(0.06, E.y, 0.4), 0.24, 0.29, [150, -20]); S.lab('Divides beside the canal', () => V(0.1, Y0 + 0.2, 0.4), 0.345, 0.42, [170, 10]); S.lab('Neuroblast: divides no more', () => d2.position.clone(), 0.46, 0.62, [160, -30]); S.lab('Stays and divides again', V(0, Y0 + 0.4, 0.4), 0.47, 0.62, [-190, 0]);
    S.lab('Marginal layer: white matter', V(2.9, 1.3, 0.4), 0.72, 1, [50, -50]); S.lab('Mantle layer: grey matter', V(3.0, 0.35, 0.45), 0.7, 1, [60, -10]); S.lab('Ventricular layer', V(2.9, -0.8, 0.45), 0.66, 0.86, [70, 20]); S.lab('Ependyma with cilia', V(1.6, Y0 + 0.12, 0.4), 0.91, 1, [130, -30]); let k0 = '';
    return (t) => { const f = ss(t, 0.62, 0.73), e = ss(t, 0.84, 0.92), top = lerp(lerp(1.05, -0.25, f), -1.1, e), m1 = lerp(top, 0.85, f), w1 = lerp(m1, 1.5, f), k = top.toFixed(3) + f.toFixed(3); if (k !== k0) { k0 = k; vz.set([[-3.8, Y0], [3.8, Y0], [3.8, top], [-3.8, top]], -0.5, 0); mz.mesh.visible = wz.mesh.visible = f > 0.02; if (f > 0.02) { mz.set([[-3.8, top], [3.8, top], [3.8, m1], [-3.8, m1]], -0.5, 0.1); wz.set([[-3.8, m1], [3.8, m1], [3.8, w1], [-3.8, w1]], -0.5, 0.1); } base.set([[-3.8, w1], [3.8, w1], [3.8, w1 + 0.05], [-3.8, w1 + 0.05]], -0.5, 0.3); }
      const c = (t - 0.2) / 0.22, H = top - Y0;
      for (let i = 0; i < N * 2; i++) { const j = i % N, back = i >= N, x = X(j) + (back ? 0.13 : 0), z = back ? 0.08 : 0.28; if (back && j === N - 1) { pr[i].visible = nu[i][0].visible = nu[i][1].visible = false; continue; }
        const ph = R(i * 3) + t * 1.6 * (1 - e); let u = 0.5 - 0.42 * Math.cos(ph * Math.PI * 2), rd = 0; if (j === G && !back) { const q = t < 0.2 ? 0 : Math.min(1, c); u = q < 0.35 ? lerp(0.45, 0.85, ss(q, 0.02, 0.3)) : lerp(0.85, 0.06, ss(q, 0.45, 0.66)); if (t > 0.42) u = lerp(0.06, lerp(0.5, 0.3, f), ss(t, 0.46, 0.56)); rd = win(t, 0.345, 0.45, 0.015); E.y = Y0 + 0.13 + u * (H - 0.28); } u = lerp(u, 0.5, e); const y = Y0 + 0.13 + u * (H - 0.28), L = lerp(H, 0.32, rd), r = lerp(0.028, 0.02, back ? 1 : 0) * lerp(1, 3.4, e); pr[i].position.set(x, Y0 + L / 2, z); pr[i].scale.set(r, L, r); const s = lerp(1, 0.9, back ? 1 : 0); nu[i][0].position.set(x, y, z + 0.05); nu[i][0].scale.set(0.066 * s, lerp(lerp(0.12, 0.08, rd), 0.09, e) * s, 0.066 * s); nu[i][1].position.set(x, y, z); nu[i][1].scale.set(0.1 * s, lerp(lerp(0.19, 0.12, rd), 0.15, e) * s, 0.09 * s); }
      const dv = ss(t, 0.365, 0.39), go = ss(t, 0.45, 0.56); d2.visible = t > 0.36 && t < 0.66; yb.material = ym; d2.position.set(lerp(0, 0.25, dv) + 0.12 * go, lerp(Y0 + 0.15, 0.84, go) , 0.42); if (t > 0.61) d2.position.y = lerp(0.84, 0.5, f);
      Q.forEach((q, i) => { const a = ss(t, 0.6 + 0.08 * R(i + 9), 0.68 + 0.04 * R(i + 9)), y = lerp(top - 0.4, q.y, a); q.b.visible = q.n.visible = a > 0.02; q.b.position.set(q.x, y, q.z); q.b.scale.setScalar(0.12 * a + 0.001); q.n.position.set(q.x, y, q.z + 0.08); q.n.scale.setScalar(0.065 * a + 0.001); grow(q.ax, ss(t, q.a + 0.06, q.a + 0.1 + 0.03)); });
      cil.forEach((m, i) => { m.visible = e > 0.5; m.rotation.z = 0; m.position.x = 0.02 * Math.sin(t * 500 + i * 0.5); }); };
  },
};
