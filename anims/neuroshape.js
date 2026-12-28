/* ---------- 398. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, reTube, Flow, RBC, makeTree, splitDirs, setOp } from '../anim.js?v=e54';
import { grow, dots, R } from './_kit.js?v=e54';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e54';
import { finger, closed } from './_hsec.js?v=e54';
import { pathTube, tipR } from './_gut.js?v=e54';
import { ridge, GON, rim, WD, PD, mir, sinus, funnel, GO } from './_gonad.js?v=e54';

import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e54';

export default {
  id: 'neuroshape', look: 'real', title: 'From neuroblast to neuron: how a nerve cell gets its shape', ch: 'Systemic embryology', sys: 'Nervous system', dur: 78, poster: 0.68,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.2, 0.1, 5.2, 0, 0, 0], [0.2, 0.2, 0.1, 5.4, 0, 0, 0], [0.38, 0.2, 0.1, 6.0, 0.4, 0, 0], [0.58, 0.2, 0.1, 6.2, 0.4, 0, 0], [0.8, 0.2, 0, 6.6, 0, 0, 0], [1, 0.2, 0, 6.6, 0, 0, 0]]),
  steps: [
    [0, 'Round: no processes', 'The canal of the neural tube is on the left and the outside is on the right. A neuroblast has just left the canal. It is round and has no processes, so we call it apolar.'],
    [0.2, 'Two processes: bipolar', 'Two short processes grow, one on each side. One goes back toward the canal and the other goes outward. The cell is now bipolar.'],
    [0.38, 'One goes, one grows', 'The process on the canal side disappears. The outer one grows long: this is the axon. Its tip, the growth cone, feels the way and leads it to its target.'],
    [0.58, 'Many branches: multipolar', 'Now small branches grow from the cell body. These are the dendrites, and they receive signals. The cell is a multipolar neuron, like the motor neuron of the ventral horn. It cannot divide any more, so a lost neuron is usually not replaced.'],
    [0.8, 'A different way: the ganglion cell', 'The cells of the dorsal root ganglion come from the neural crest. They also begin with two processes, but the two come together near the cell body and join into one stem. One branch goes to the skin and the other goes to the spinal cord. This cell is called pseudounipolar.'],
  ],
  build(S) {
    const A = new THREE.Group(), B = new THREE.Group(); S.root.add(A, B); const m = matte(0xf0c030, { op: 1 }), nm = matte(0x8a5a08, { op: 1 }), cone = matte(0xf8e080, { op: 1 }), CX = -1.0, sph = (g, p, r, mt) => { const x = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 26), mt); x.position.copy(p); g.add(x); return x; };
    slab(A, matte(0x2c2140), [[-4.6, -2.4], [-3.0, -2.4], [-2.95, 0], [-3.0, 2.4], [-4.6, 2.4]], -0.4, -0.1); const wall = Array.from({ length: 16 }, (_, i) => { const y = lerp(-2.1, 2.1, i / 15), e = ellip(matte(0x9b7fe0), V(-2.72, y, -0.05), [0.26, 0.125, 0.16]), n = ellip(matte(0x5a3c98), V(-2.7, y, 0.08), [0.11, 0.06, 0.05]); A.add(e, n); return e; });
    const body = sph(A, V(CX, 0, 0), 0.4, m), nuc = sph(A, V(CX, 0, 0.24), 0.2, nm); const back = new THREE.Mesh(new THREE.BufferGeometry(), m), ax = new THREE.Mesh(new THREE.BufferGeometry(), m); A.add(back, ax); const path = new THREE.CatmullRomCurve3([V(CX + 0.25, 0, 0), V(0, 0.05, 0), V(1.0, -0.12, 0), V(2.0, 0.1, 0), V(2.9, 0.0, 0)]), tip = new THREE.Group(); A.add(tip); sph(tip, V(), 0.1, cone); for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.5; tip.add(new THREE.Mesh(vtube([V(), V(0.13 * Math.cos(a), 0.13 * Math.sin(a), 0), V(0.27 * Math.cos(a), 0.27 * Math.sin(a), 0)], (u) => 0.03 * (1 - 0.7 * u), { seg: 8, rad: 8 }), cone)); }
    const den = star(A, m, V(CX, 0, 0), 0.38, 7, 0.75, { a0: 0.55, w: 0.095, nm }); den.b.visible = den.nu.visible = false; const dd = den.P.filter((_, i) => i < 18); den.P.forEach((p, i) => { p.visible = false; }); const mus = slab(A, matte(NC.musc), closed([[3.1, -0.9], [3.45, -0.5], [3.45, 0.5], [3.1, 0.9], [2.95, 0.4], [2.95, -0.4]], 60), -0.2, 0.2);
    // ganglion cell
    const gm = matte(NC.crest, { op: 1 }), gn = matte(0x105838, { op: 1 }), gb = sph(B, V(0, 0.75, 0), 0.4, gm), gnn = sph(B, V(0, 0.75, 0.24), 0.2, gn), l = new THREE.Mesh(new THREE.BufferGeometry(), gm), r = new THREE.Mesh(new THREE.BufferGeometry(), gm), st = new THREE.Mesh(new THREE.BufferGeometry(), gm); B.add(l, r, st);
    const cs = new THREE.Group(); cs.position.set(-3.1, -0.2, -0.1); cs.scale.setScalar(0.75); B.add(cs); cordSec(cs, 0.3); slab(B, matte(NC.skin), [[2.95, -1.3], [3.3, -1.3], [3.3, 1.1], [2.95, 1.1]], -0.25, 0.25); const s1 = spark(B, [V(2.9, -0.35, 0.09), V(1.5, -0.35, 0.09), V(0, -0.35, 0.09), V(-1.3, -0.1, 0.12), V(-2.55, 0.12, 0.3)], 0xffe860, 6);
    S.lab('Canal', V(-3.25, 0.7, 0), 0.02, 0.8, [-10, -50]); S.lab('Neuroblast: apolar', V(CX + 0.1, 0.38, 0.1), 0.04, 0.2, [90, -70]); S.lab('Toward the canal', () => V(CX - 0.85, 0, 0.1), 0.27, 0.38, [-60, 90]); S.lab('Outward', () => V(CX + 0.85, 0, 0.1), 0.27, 0.38, [70, 90]); S.lab('Disappears', V(CX - 0.6, 0, 0), 0.41, 0.47, [-60, 90]); S.lab('Growth cone', () => tip.position.clone(), 0.44, 0.58, [30, -90]); S.lab('Axon', V(0.6, -0.02, 0.05), 0.47, 0.8, [30, 80]); S.lab('Dendrites', V(CX - 0.35, 0.95, 0), 0.66, 0.8, [-80, -40]); S.lab('Target: muscle', V(3.2, 0.7, 0.1), 0.6, 0.8, [20, -70]);
    S.lab('Ganglion cell, from the neural crest', V(0.1, 1.1, 0.1), 0.83, 1, [150, -50]); S.lab('One stem', V(0.03, 0.1, 0.05), 0.92, 1, [120, 0]); S.lab('To the spinal cord', V(-1.3, -0.08, 0.1), 0.93, 1, [-20, 90]); S.lab('From the skin', V(1.7, -0.35, 0.05), 0.93, 1, [30, 80]); let k0 = '';
    return (t) => { A.visible = t < 0.8; B.visible = !A.visible; const b = ss(t, 0.21, 0.27), gone = ss(t, 0.4, 0.46), a = ss(t, 0.4, 0.55), d = ss(t, 0.59, 0.67), q = ss(t, 0.84, 0.92), k = [b, gone, a, q].map(v => v.toFixed(3)).join(); if (k !== k0) { k0 = k; const bl = b * (1 - gone); back.visible = bl > 0.02; if (bl > 0.02) { back.geometry.dispose(); back.geometry = vtube([V(CX - 0.25, 0, 0), V(CX - 0.4 - 0.35 * bl, 0.02, 0), V(CX - 0.4 - 0.75 * bl, 0, 0)], (u) => 0.13 * (1 - 0.65 * u), { seg: 24, rad: 14 }); } const L = lerp(0.03 + 0.25 * b, 1, a); ax.visible = b > 0.02; tip.visible = b > 0.3 && a < 0.995; const P = Array.from({ length: 14 }, (_, i) => path.getPointAt(L * i / 13)); if (ax.visible) { ax.geometry.dispose(); ax.geometry = vtube(P, (u) => lerp(0.14, 0.065, Math.min(1, u * 4 * L + (1 - a) * u)), { seg: 60, rad: 14 }); } tip.position.copy(P[13]);
        const j = lerp(0.75, -0.35, q); [l, r].forEach((x, i) => { const s = i ? 1 : -1, end = i ? V(2.95, -0.35, 0) : V(-2.45, 0.12, 0.25); x.geometry.dispose(); x.geometry = vtube([V(0, j, 0), V(s * lerp(0.5, 0.35, q), j, 0), V(s * 1.3, lerp(0.35, i ? -0.35 : -0.1, q), 0), end], () => 0.065, { seg: 60, rad: 12 }); }); st.visible = q > 0.03; if (st.visible) { st.geometry.dispose(); st.geometry = vtube([V(0, 0.55, 0), V(0, (0.6 + j) / 2, 0), V(0, j, 0)], () => 0.08, { seg: 14, rad: 12 }); } }
      den.P.forEach((p) => { p.visible = d > 0.02; p.scale.setScalar(Math.max(0.01, d)); }); const s = lerp(1, 0.95, d); body.scale.set(lerp(1, 1.08, b), s, 1); mus.mesh.visible = t > 0.38; s1.set(t * 14, ss(t, 0.92, 0.94)); };
  },
};
