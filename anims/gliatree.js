/* ---------- 399. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, reTube, Flow, RBC, makeTree, splitDirs, setOp } from '../anim.js?v=e43';
import { grow, dots, R } from './_kit.js?v=e43';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e43';
import { finger, closed } from './_hsec.js?v=e43';
import { pathTube, tipR } from './_gut.js?v=e43';
import { ridge, GON, rim, WD, PD, mir, sinus, funnel, GO } from './_gonad.js?v=e43';

import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e43';

export default {
  id: 'gliatree', look: 'real', title: 'The family tree of neurons and glia', ch: 'Systemic embryology', sys: 'Nervous system', dur: 82, poster: 0.95,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.15, 0.1, 6.9, 0, -0.05, 0], [0.18, 0.15, 0.1, 6.9, 0, -0.05, 0], [0.38, 0.15, 0.1, 6.9, 0, -0.05, 0], [0.6, 0.15, 0.1, 6.9, 0, -0.05, 0], [0.78, 0.15, 0.1, 6.9, 0, -0.05, 0], [1, 0.15, 0.1, 6.9, 0, -0.05, 0]]),
  steps: [
    [0, 'The mother cell', 'Almost all cells of the brain and the spinal cord come from one mother cell: the neuroepithelial cell beside the canal. We will build its family tree.'],
    [0.18, 'First the neurons', 'The first daughters are neuroblasts. Each neuroblast becomes a neuron. A neuron does not divide again.'],
    [0.38, 'Then the glia', 'Later the same mother cells make glioblasts. Some become astrocytes, which hold and feed the neurons and touch the blood vessels. Others become oligodendrocytes, which make myelin for many axons.'],
    [0.6, 'What stays is ependyma', 'At the end, the cells that remain beside the canal become the ependyma. It lines the ventricles and the central canal. In the ventricles it also covers the choroid plexus.'],
    [0.78, 'Microglia are strangers', 'Microglia are different. They come from blood-forming mesoderm in the wall of the yolk sac. They travel in the blood and enter the neural tube very early. They are the macrophages of the brain. So microglia are not from ectoderm.'],
  ],
  build(S) {
    const g = S.root, nm = matte(0x503868), Y = 0.55, mother = new THREE.Group(); mother.position.set(-3.0, Y, 0); g.add(mother); mother.add(ellip(matte(0x9b7fe0), V(), [0.24, 0.62, 0.22]), ellip(nm, V(0, 0, 0.18), [0.13, 0.22, 0.1]));
    slab(g, matte(0x241c34), [[-3.9, -0.62], [3.9, -0.62], [3.9, 1.75], [-3.9, 1.75]], -0.6, -0.5); const ms = slab(g, matte(0x4a2028), [[-3.9, -1.75], [3.9, -1.75], [3.9, -0.7], [-3.9, -0.7]], -0.6, -0.5);
    const nb = star(g, matte(0xf0c030), V(-1.2, 1.2, 0), 0.22, 0, 0, { nm }), neu = star(g, matte(0xf0a020), V(1.6, 1.22, 0), 0.19, 6, 0.3, { nm, a0: 0.5 }), axn = wire(g, matte(0xf0a020), [V(1.7, 1.22, 0), V(2.4, 1.18, 0), V(3.4, 1.24, 0)], 0.045), gb = star(g, matte(0x58b8c8), V(-1.2, 0.3, 0), 0.22, 0, 0, { nm }), as = star(g, matte(0x40c0a0), V(1.0, 0.36, 0), 0.15, 9, 0.3, { nm, w: 0.05 }), ol = star(g, matte(0x4890e0), V(2.75, 0.36, 0), 0.17, 4, 0.34, { nm, w: 0.05, br: false, a0: 0.78 }), ep = new THREE.Group(); ep.position.set(-0.9, -0.36, 0); g.add(ep);
    [[2.75 + 0.36, 0.36 + 0.36], [2.75 - 0.36, 0.36 + 0.36], [2.75 - 0.36, 0], [2.75 + 0.36, 0]].forEach(([x, y]) => { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.24, 6, 14), matte(0x90c0f8)); a.rotation.z = Math.PI / 2; a.position.set(x, y, 0.02); ol.G.add(a); a.position.sub(ol.G.position); });
    for (let i = 0; i < 6; i++) { ep.add(ellip(matte(0xc0a0f0), V(i * 0.27, 0, 0), [0.125, 0.15, 0.12]), ellip(nm, V(i * 0.27, 0, 0.1), [0.055, 0.06, 0.04])); for (let j = -1; j < 2; j++) ep.add(new THREE.Mesh(vtube([V(i * 0.27 + j * 0.05, -0.13, 0), V(i * 0.27 + j * 0.05 + 0.02, -0.19, 0), V(i * 0.27 + j * 0.05, -0.25, 0)], () => 0.009, { seg: 6, rad: 6 }), matte(0xe0d0ff))); }
    const ys = ellip(matte(0xe8b050), V(-3.0, -1.25, 0), [0.5, 0.36, 0.3]); g.add(ys); for (let i = 0; i < 9; i++) g.add(ellip(matte(0xd03840), V(-3.0 + 0.36 * Math.cos(i * 0.7), -1.25 + 0.26 * Math.sin(i * 0.7), 0.24), [0.055, 0.055, 0.05]));
    const mm = matte(0xf06078), mg = Array.from({ length: 4 }, (_, i) => star(g, mm, V(), 0.1, 5, 0.17, { nm, w: 0.035, a0: i })), way = new THREE.CatmullRomCurve3([V(-2.5, -1.2, 0.1), V(-1.2, -1.3, 0.1), V(0.4, -1.2, 0.1), V(1.4, -0.9, 0.2), V(2.0, -0.3, 0.3)]), E = [[1.9, 0.72], [0.2, 0.1], [1.95, -0.25], [3.4, -0.3]], ves = wire(g, matte(0xa02838), [V(-2.6, -1.25, -0.2), V(-1.2, -1.32, -0.2), V(0.4, -1.25, -0.2), V(2.2, -1.22, -0.2), V(3.8, -1.25, -0.2)], 0.17); let k0 = '';
    const lk = matte(0xf4f0ff), L = [[[-2.7, 0.75], [-2.1, 1.15], [-1.5, 1.2], 0.2], [[-0.9, 1.22], [0.1, 1.24], [1.05, 1.22], 0.27], [[-2.7, 0.5], [-2.1, 0.35], [-1.5, 0.3], 0.39], [[-0.92, 0.32], [-0.3, 0.36], [0.45, 0.36], 0.45], [[-0.95, 0.2], [0.6, -0.16], [2.2, 0.16], 0.51], [[-2.75, 0.2], [-2.0, -0.3], [-1.15, -0.36], 0.61]].map(([a, b, c, t0]) => [wire(g, lk, [a, b, c].map(p => V(p[0], p[1], -0.12)), 0.022, 40), t0]);
    S.lab('Neuroepithelial cell', V(-3.0, 1.15, 0.1), 0.03, 1, [-10, -50]); S.lab('Neuroblast', V(-1.2, 1.4, 0.1), 0.24, 1, [30, -40]); S.lab('Neuron', V(1.6, 1.42, 0.1), 0.31, 1, [40, -45]); S.lab('Glioblast', V(-1.2, 0.5, 0.1), 0.43, 1, [-20, 62]); S.lab('Astrocyte', V(1.0, 0.6, 0.1), 0.49, 1, [-60, -26]); S.lab('Oligodendrocyte', V(2.95, 0.36, 0.1), 0.55, 1, [70, -45]); S.lab('Ependyma', V(-0.75, -0.4, 0.1), 0.65, 1, [170, 6]); S.lab('Wall of the yolk sac', V(-3.0, -1.5, 0.2), 0.79, 1, [10, 40]); S.lab('Microglia', () => mg[2].G.position.clone(), 0.9, 1, [60, 45]); S.lab('Neural tube: ectoderm', V(-3.8, -0.5, -0.4), 0.8, 1, [70, -20]); S.lab('Mesoderm', V(3.4, -1.55, -0.4), 0.8, 1, [20, 20]);
    const sh = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(Math.max(0.001, k)); };
    return (t) => { sh(nb.G, ss(t, 0.22, 0.25)); sh(neu.G, ss(t, 0.29, 0.33)); grow(axn, ss(t, 0.31, 0.36)); sh(gb.G, ss(t, 0.41, 0.44)); sh(as.G, ss(t, 0.47, 0.51)); sh(ol.G, ss(t, 0.53, 0.57)); sh(ep, ss(t, 0.63, 0.67)); L.forEach(([m, a]) => grow(m, ss(t, a, a + 0.04))); const v = t > 0.77; ys.visible = ves.visible = ms.mesh.visible = true; mg.forEach((m, i) => { const u = ss(t, 0.79 + 0.015 * i, 0.89 + 0.012 * i); m.G.visible = v; const p = way.getPointAt(Math.min(1, u * 1.25) * 0.8), q = ss(u, 0.75, 1); m.G.position.copy(p.lerp(V(E[i][0], E[i][1], 0.25), q)); m.P.forEach(x => x.scale.setScalar(0.35 + 0.65 * q)); }); };
  },
};
