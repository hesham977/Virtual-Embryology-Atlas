/* ---------- 420. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e49';
import { grow, dots, R } from './_kit.js?v=e49';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e49';
import { finger, closed } from './_hsec.js?v=e49';
import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e49';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow, RX, RC } from './_brain.js?v=e49';

const CG = { s: 0x4890f0, e: 0xe05050, a: 0x38b068, x: 0xc0a040 };
const CN = [['I', [-2.9, 0.35], [-3.45, -0.35], 's', 0.03], ['II', [-2.35, -0.2], [-2.75, -0.95], 's', 0.06], ['III', [-0.95, -0.12], [-1.75, -1.2], 'e', 0.21], ['IV', [-0.08, 0.52], [-1.35, -1.0], 'e', 0.25], ['VI', [0.75, -0.42], [-0.9, -1.35], 'e', 0.29], ['XII', [2.3, -0.32], [1.6, -1.0], 'e', 0.33], ['V', [0.45, -0.05], [-0.35, -1.25], 'a', 0.41], ['VII', [0.95, -0.18], [0.3, -1.45], 'a', 0.45], ['IX', [1.5, -0.1], [0.85, -1.5], 'a', 0.49], ['X', [1.85, -0.08], [1.9, -1.55], 'a', 0.53], ['VIII', [1.15, 0.05], [1.0, -0.85], 's', 0.62], ['XI', [3.1, -0.05], [2.75, -1.5], 'x', 0.67]];
export default {
  id: 'cnorigin', look: 'real', title: 'Twelve cranial nerves: where each one leaves the brain', ch: 'Systemic embryology', sys: 'Nervous system', dur: 86, poster: 0.95,
  cam: [0, 0, 6, 0, 0, 0], view: still(7.8, 0, -0.1),
  steps: [
    [0, 'I and II: the forebrain', 'This is the brain of the embryo from the side, with the front on the left. Two nerves belong to the forebrain. The olfactory nerve, I, brings smell. Its fibres grow from the nose into the olfactory bulb. The optic nerve, II, is really a part of the brain itself.'],
    [0.2, 'Somatic motor: eyes and tongue', 'The red nerves move the eyes and the tongue. The oculomotor nerve, III, comes from the midbrain. The trochlear nerve, IV, begins at the very front of the hindbrain, and its nucleus later lies in the midbrain. It is the only one that leaves at the back. The abducens nerve, VI, comes from the pons, and the hypoglossal nerve, XII, from the medulla.'],
    [0.4, 'Nerves of the arches', 'The green nerves belong to the pharyngeal arches. The trigeminal, V, goes to the first arch, the facial, VII, to the second, and the glossopharyngeal, IX, to the third. The vagus, X, goes to the fourth and sixth arches, and then down to the heart and the gut.'],
    [0.6, 'VIII and XI', 'The eighth nerve is a special sense nerve for hearing and balance. It comes from the otic vesicle. The accessory nerve, XI, comes from the upper part of the spinal cord. It supplies two muscles, the sternocleidomastoid and the trapezius.'],
    [0.8, 'A simple order', 'Now see the order from front to back. I and II belong to the forebrain, III to the midbrain, and IV to XII to the hindbrain. Only the spinal root of XI comes from the cord. So if several neighbouring nerves fail together, the order helps to find the place of the lesion.'],
  ],
  build(S) {
    const g = S.root; K(g, BC.fore, sh([[-3.1, 0.1], [-2.6, -0.35], [-1.6, -0.3], [-1.25, 0.0], [-1.25, 0.7], [-1.8, 1.25], [-2.7, 1.25], [-3.2, 0.75]], 110), -0.3, 0.1); K(g, BC.mid, sh([[-1.22, -0.1], [-0.7, -0.25], [-0.25, -0.05], [-0.2, 0.5], [-0.55, 0.85], [-1.05, 0.8], [-1.22, 0.55]], 90), -0.3, 0.12); K(g, BC.hind, sh([[-0.2, -0.05], [0.4, -0.5], [1.0, -0.48], [1.8, -0.35], [2.6, -0.3], [2.6, 0.3], [1.8, 0.45], [0.9, 0.55], [0.2, 0.65], [-0.15, 0.5]], 120), -0.3, 0.1); K(g, 0xa8b8f0, sh([[-0.05, 0.55], [0.6, 0.5], [0.85, 0.75], [0.5, 1.15], [0.05, 1.0]], 70), -0.25, 0.12); K(g, BC.cord, box(2.6, -0.28, 3.9, 0.28), -0.3, 0.08); const T = { eye: ball(g, 0xf4f0e8, -2.95, -1.15, 0, 0.25), pu: ball(g, 0x304860, -3.12, -1.17, 0.1, 0.12), ot: ball(g, 0x70b0f0, 1.02, -0.95, 0.05, 0.15, 1.2, 1) }; const AR = [[-0.4, '1'], [0.27, '2'], [0.85, '3'], [1.9, '4, 6']].map(([x, n], i) => { const e = K(g, BC.skin, sh([[x - 0.24, -1.62], [x, -1.75], [x + 0.24, -1.62], [x + 0.2, -1.38], [x, -1.3], [x - 0.2, -1.38]], 50), -0.3, -0.05); S.lab('Arch ' + n, V(x, -1.62, 0), 0.43 + 0.04 * i, 0.6, [0, 32]); return e; });
    const mk = Object.fromEntries(Object.entries(CG).map(([k, c]) => [k, matte(c)])), W = CN.map(([n, a, b, k, t0], i) => { const m = [(a[0] + b[0]) / 2 + (n === 'IV' ? 0.42 : 0.08), lerp(a[1], b[1], 0.5)], P = n === 'IV' ? [[a[0], a[1], 0.05], [-0.16, 0.3, 0.22], [-0.35, -0.3, 0.25], [b[0], b[1], 0.1]] : [a, m, b]; const w = wire(g, mk[k], pv(P, 0.16), 0.05, 60), d = ball(g, mk[k], a[0], a[1], 0.16, 0.085); const side = { I: [-40, -60], II: [-90, 20], III: [-20, 50], IV: [-60, -190], VI: [-20, 45], XII: [90, 95], V: [-25, -160], VII: [0, -160], IX: [20, -170], X: [60, -190], VIII: [40, -210], XI: [70, -70] }[n], pt = n === 'IV' ? V(-0.08, 0.52, 0.25) : ['V', 'VII', 'IX', 'X', 'VIII'].includes(n) ? V(a[0], a[1], 0.25) : V(lerp(a[0], b[0], 0.9), lerp(a[1], b[1], 0.9), 0.2); S.lab(n, pt, t0 + 0.02, 1, side); return { w, d, t0 }; });
    S.lab('Forebrain', V(-2.2, 1.1, 0.12), 0.02, 0.2, [-90, -40]); S.lab('Midbrain', V(-0.8, 0.75, 0.14), 0.02, 0.2, [-10, -90]); S.lab('Hindbrain', V(1.6, 0.35, 0.12), 0.02, 0.2, [120, -100]); S.lab('Eye', V(-3.1, -1.3, 0.1), 0.05, 0.4, [-30, 40]); S.lab('Otic vesicle', V(1.1, -1.0, 0.2), 0.63, 0.8, [170, 30]);
    S.lab('Special sense', V(-3.17, 0.0, 0.2), 0.83, 1, [-20, -130]); S.lab('Eyes and tongue', V(-1.6, -1.05, 0.2), 0.85, 1, [-150, 60]); S.lab('Arches', V(1.9, -1.4, 0.2), 0.87, 1, [130, 30]);
    return (t) => { W.forEach(({ w, d, t0 }) => { pop(d, ss(t, t0, t0 + 0.02)); grow(w, ss(t, t0 + 0.01, t0 + 0.07)); }); AR.forEach((e) => { e.mesh.visible = t > 0.4; }); T.ot.visible = t > 0.6; };
  },
};
