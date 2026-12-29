/* ---------- 402. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, reTube, Flow, RBC, makeTree, splitDirs, setOp } from '../anim.js?v=e65';
import { grow, dots, R } from './_kit.js?v=e65';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e65';
import { finger, closed } from './_hsec.js?v=e65';
import { pathTube, tipR } from './_gut.js?v=e65';
import { ridge, GON, rim, WD, PD, mir, sinus, funnel, GO } from './_gonad.js?v=e65';

import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e65';

const DM = [['PAX3, PAX7', 0x4a80e0, 1.0, 0.16], ['PAX6', 0x40b0a0, 0.16, -0.24], ['NKX6.1', 0xe8a030, -0.24, -0.58], ['NKX2.2', 0xe05050, -0.58, -0.9]];
export default {
  id: 'cordcode', look: 'real', title: 'Two signals draw the map of the spinal cord', ch: 'Systemic embryology', sys: 'Nervous system', dur: 84, poster: 0.7,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.2, 0.1, 6.0, 0, 0, 0], [0.18, 0.2, 0.1, 6.0, 0, 0, 0], [0.38, 0.2, 0.1, 6.0, 0, 0, 0], [0.6, 0.2, 0.1, 6.0, 0, 0, 0], [0.8, 0.2, 0.1, 6.0, 0, 0, 0], [1, 0.2, 0.1, 6.0, 0, 0, 0]]),
  steps: [
    [0, 'Two sources', 'This is a cut through the neural tube, with the back above. Two signals come from opposite sides. In front lies the notochord. It makes sonic hedgehog, SHH, and it makes the floor plate produce SHH too. Behind, the roof plate makes BMP.'],
    [0.18, 'Two gradients', 'Each signal is strong near its source and becomes weaker with distance. So every cell receives its own mixture. Cells in front read much SHH, and cells at the back read much BMP. In this way a cell knows where it lies.'],
    [0.38, 'Genes switch on in bands', 'At each dose the cells switch on different genes. At the back we find PAX3 and PAX7. In the front half we find PAX6, then NKX6.1, and nearest to the floor plate NKX2.2. In the embryo these bands partly overlap. Here they are drawn side by side.'],
    [0.6, 'Bands become neurons', 'Each band makes its own kind of neuron. The front half is the basal plate and makes the motor neurons. The back half is the alar plate and makes the cells of the sensory pathway.'],
    [0.8, 'The proof', 'The experiment was done in the chick embryo. Without a notochord there is no floor plate, and no motor neurons form. If a second notochord is placed at the side, a second floor plate forms there, with new motor neurons beside it.'],
  ],
  build(S) {
    const g = S.root, T = new THREE.Group(); g.add(T); const oy = oval(0, 0, 0.92, 1.18, 0, 140), cn = sym([[0, -0.86], [0.07, -0.7], [0.1, -0.1], [0.13, 0.05], [0.09, 0.4], [0, 0.88]], 140), W = matte(0xb0a4c8), wall = slab(T, W, oy, -0.4, 0.0), can = slab(T, matte(0x2a1c3c), cn, -0.3, 0.09);
    const clip = (a, b) => { const P = oy.filter(p => p[0] >= 0).map(p => [p[0], p[1]]).sort((p, q) => p[1] - q[1]).filter(p => p[1] > b && p[1] < a); const ex = (y) => 0.92 * Math.sqrt(Math.max(0, 1 - (y / 1.18) ** 2)); return [[0.02, b], [ex(b), b], ...P, [ex(a), a], [0.02, a]]; };
    const bands = DM.map(([n, c, a, b]) => [1, -1].map(s => { const m = matte(c, { op: 1 }); const k = new MSlab(m, s); k.set(clip(a, b), -0.35, 0.05); T.add(k.mesh); return { m, k }; }));
    const fpM = matte(0xf0d040), rpM = matte(0x7060e0), fp = slab(T, fpM, sym([[0, -1.2], [0.16, -1.17], [0.2, -0.95], [0.1, -0.82], [0, -0.82]], 60), -0.35, 0.1), rp = slab(T, rpM, sym([[0, 0.84], [0.1, 0.86], [0.2, 0.98], [0.16, 1.17], [0, 1.2]], 60), -0.35, 0.1);
    const nM = matte(0xf0a060), no = ellip(nM, V(0, -1.55, 0), [0.24, 0.2, 0.3]); g.add(no); const n2 = ellip(nM, V(1.3, -0.1, 0), [0.24, 0.24, 0.3]), f2 = slab(g, fpM, closed([[0.94, -0.3], [0.94, 0.1], [0.72, 0.06], [0.72, -0.26]], 50), -0.35, 0.12); g.add(n2); slab(g, matte(NC.skin), Array.from({ length: 40 }, (_, i) => [lerp(3.4, -3.4, i / 39), 1.34 + 0.05 * Math.cos(lerp(-3.4, 3.4, i / 39))]).concat(Array.from({ length: 40 }, (_, i) => [lerp(-3.4, 3.4, i / 39), 1.44 + 0.05 * Math.cos(lerp(-3.4, 3.4, i / 39))])).reverse().reverse(), -0.4, 0.1);
    const sm = tissue(0xffe050, { em: 0xffc020, emI: 0.6 }), bm = tissue(0x80a0ff, { em: 0x5070ff, emI: 0.6 }), E = { t: 0 }, cloud = (up, m, n) => dots(g, n, m, (i) => { const t = E.t, a = ss(t, 0.18, 0.28) * (1 - ss(t, 0.4, 0.48)), lone = t > 0.79 ? 0 : 1; const q = Math.pow(R(i * 5 + (up ? 3 : 0)), 2.1), y = up ? 1.05 - 2.1 * q : -1.05 + 2.1 * q, w = 0.86 * Math.sqrt(Math.max(0.02, 1 - (y / 1.18) ** 2)), x = lerp(0.13, w, R(i * 7 + 1)) * (i % 2 ? 1 : -1); const go = ss(a, R(i) * 0.5, R(i) * 0.5 + 0.5), src = up ? 1.05 : -1.05; return [V(x * go, lerp(src, y, go) + 0.02 * Math.sin(t * 150 + i), 0.13), 0.03 * Math.min(1, a * 3) * lone]; }), c1 = cloud(false, sm, 170), c2 = cloud(true, bm, 170);
    const bar = (x, m, up) => { const b = slab(g, m, up ? [[x, -1.1], [x + 0.32, 1.1], [x - 0.32, 1.1]] : [[x - 0.32, -1.1], [x + 0.32, -1.1], [x, 1.1]], -0.1, 0.05); return b.mesh; }, b1 = bar(-2.3, matte(0xf0c030), false), b2 = bar(2.3, matte(0x6080f0), true);
    const mk = (x, y, c) => star(g, c, V(x, y, 0.1), 0.085, 5, 0.12, { w: 0.03, br: false }), mo = matte(NC.mot), se = matte(NC.sens), MN = [[0.3, -0.45], [0.7, -0.43], [0.5, -0.4], [-0.3, -0.45], [-0.7, -0.43], [-0.5, -0.4]].map(p => mk(p[0], p[1], mo)), SN = [[0.45, 0.45], [0.58, 0.22], [0.34, 0.7], [-0.45, 0.45], [-0.58, 0.22], [-0.34, 0.7]].map(p => mk(p[0], p[1], se)), XN = [[0.62, 0.32], [0.45, 0.2], [0.5, -0.16], [0.4, 0.02]].map(p => mk(p[0], p[1], mo));
    S.lab('Notochord', V(0.2, -1.6, 0.1), 0.02, 0.8, [120, 10]); S.lab('Floor plate: SHH', V(0.1, -1.05, 0.12), 0.05, 0.8, [150, 10]); S.lab('Roof plate: BMP', V(0.1, 1.08, 0.12), 0.08, 0.8, [150, 0]); S.lab('SHH: strong in front', V(-2.3, -0.8, 0.06), 0.22, 0.38, [-70, 40]); S.lab('BMP: strong at the back', V(2.3, 0.8, 0.06), 0.24, 0.38, [60, -40]); DM.forEach(([n, , a, b], i) => S.lab(n, V(0.62, i ? (a + b) / 2 : 0.55, 0.06), 0.42 + 0.02 * i, 0.6, [190, i ? -26 + 8 * i : -20])); S.lab('Alar plate: sensory pathway', V(-0.5, 0.45, 0.2), 0.65, 0.8, [-150, -20]); S.lab('Basal plate: motor neurons', V(-0.5, -0.42, 0.2), 0.65, 0.8, [-150, 30]);
    S.lab('Notochord removed: no floor plate, no motor neurons', V(0, -1.55, 0), 0.81, 0.9, [170, -20]); S.lab('Second notochord', V(1.35, -0.1, 0.25), 0.91, 1, [130, 40]); S.lab('Second floor plate', V(0.84, -0.1, 0.13), 0.925, 1, [130, -60]); S.lab('New motor neurons', V(0.6, 0.35, 0.2), 0.95, 1, [150, -110]); const pop = (A, k) => A.forEach((c, i) => { const q = ss(k, i * 0.1, i * 0.1 + 0.4); c.G.visible = q > 0.02; c.G.scale.setScalar(q + 0.001); });
    return (t) => { E.t = t; c1.set(t); c2.set(t); const ex = t > 0.8, two = t > 0.9, gone = ex && !two; b1.visible = b2.visible = t > 0.18 && t < 0.38; bands.forEach((B, i) => { const a = ss(t, 0.4 + 0.02 * i, 0.45 + 0.02 * i) * (1 - 0.0 * i); B.forEach(({ m, k }) => { setOp(m, ex ? 0 : a); k.mesh.visible = !ex && a > 0.02; }); }); fp.mesh.visible = !gone; no.visible = !gone; n2.visible = two; f2.mesh.visible = t > 0.92; pop(MN, gone ? 0 : ss(t, 0.61, 0.69)); pop(SN, ss(t, 0.61, 0.69)); if (two) SN[1].G.visible = false; pop(XN, ss(t, 0.93, 0.965)); };
  },
};
