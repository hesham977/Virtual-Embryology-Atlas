/* ---------- 413. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e46';
import { grow, dots, R } from './_kit.js?v=e46';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e46';
import { finger, closed } from './_hsec.js?v=e46';
import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e46';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow, RX } from './_brain.js?v=e46';

export default {
  id: 'insula', look: 'real', title: 'How the insula is hidden, and how the first grooves appear', ch: 'Systemic embryology', sys: 'Nervous system', dur: 82, poster: 0.45,
  cam: [0, 0, 6, 0, 0, 0], view: still(5.9),
  steps: [
    [0, 'Month four: a smooth brain', 'This is the left hemisphere from the outside, with the front on the left. In the fourth month its surface is smooth. In the middle lies a flat area, the insula, in gold.'],
    [0.2, 'The insula stays behind', 'The insula lies over the corpus striatum and is fixed to it. So it grows slowly. The areas around it, the frontal, parietal and temporal lobes, grow much faster and form lips.'],
    [0.4, 'The lips close', 'The lips are called opercula. They come from above and from below and cover the insula. The slit between them is the lateral sulcus. It is fully closed only after birth.'],
    [0.6, 'The first grooves', 'The other grooves come in a fixed order. First the lateral sulcus, from about week 14. Then the grooves of the inner side, about week 16. Then the central sulcus, about week 20. Most smaller grooves appear in the last three months.'],
    [0.8, 'Used by the doctor', 'Because the order is fixed, ultrasound and MRI can compare the grooves with the age of the fetus. A brain that is too smooth for its age may be a sign of lissencephaly. A very preterm baby normally still has a smooth brain.'],
  ],
  build(S) {
    const g = S.root, back = dyn(g, 0xd8a090), ins = dyn(g, 0xe8b840), up = dyn(g, 0xe8b0a0), lo = dyn(g, 0xe0a090), cb = ball(g, 0xc88878, 1.75, -1.15, -0.1, 0.42, 1.25, 0.75), st = K(g, 0xd8b0a0, sh([[0.75, -1.0], [1.15, -1.0], [1.1, -1.9], [0.8, -1.9]], 50), -0.3, -0.05); const gm = matte(0x8a4a42), GR = [['c', [[0.2, 1.42], [0.05, 0.95], [-0.15, 0.6], [-0.12, 0.33]], 0.66], ['pc', [[-0.35, 1.38], [-0.5, 0.95], [-0.62, 0.55]], 0.71], ['poc', [[0.75, 1.3], [0.55, 0.9], [0.45, 0.45]], 0.715], ['sf', [[-1.9, 0.55], [-1.3, 0.85], [-0.75, 0.95]], 0.72], ['if', [[-1.75, 0.12], [-1.25, 0.32], [-0.78, 0.42]], 0.725], ['ip', [[0.85, 0.5], [1.35, 0.72], [1.85, 0.5]], 0.73], ['st', [[-0.75, -0.72], [0.1, -0.62], [0.95, -0.32], [1.4, 0.05]], 0.71], ['it', [[-0.6, -1.0], [0.2, -0.92], [1.1, -0.68]], 0.735], ['oc', [[2.0, 0.25], [2.05, -0.1], [1.8, -0.4]], 0.735]].map(([n, P, a]) => [wire(g, gm, pv(P, 0.33), 0.035, 50), a, n]);
    const W = [[-1.15, 0.12], [-0.6, -0.12], [0.1, -0.08], [0.75, 0.12], [1.05, 0.3]], lat = wire(g, gm, pv(W, 0.335), 0.045, 60);
    S.lab('Front', V(-2.0, 0.3, 0.2), 0.02, 0.2, [-50, -50]); S.lab('Insula', V(-0.1, 0.0, 0.05), 0.04, 0.42, [-30, 175]); S.lab('Frontal lobe', V(-1.2, 0.75, 0.3), 0.23, 0.6, [-130, -50]); S.lab('Parietal lobe', V(0.75, 0.95, 0.3), 0.24, 0.6, [150, -50]); S.lab('Temporal lobe', V(-0.4, -0.85, 0.3), 0.25, 0.6, [-150, 50]); S.lab('Occipital lobe', V(2.0, 0.1, 0.25), 0.26, 0.6, [70, 20]); S.lab('Lateral sulcus: from week 14', V(0.3, 0.02, 0.36), 0.52, 1, [210, 150]); S.lab('Central sulcus: week 20', V(0.05, 0.95, 0.36), 0.685, 1, [150, -110]); S.lab('Smaller grooves: last 3 months', V(-1.3, 0.85, 0.36), 0.735, 1, [-120, -60]); let k0 = '';
    return (t) => { const a = ss(t, 0.21, 0.32), c = ss(t, 0.41, 0.52), k = a.toFixed(3) + c.toFixed(3); if (k !== k0) { k0 = k; const G = lerp(0.86, 1, a * 0.5 + c * 0.5), O = [[-1.95, -0.1], [-1.55, -0.42], [-1.2, -0.35], [-1.05, -0.95], [-0.4, -1.3], [0.5, -1.2], [1.35, -0.88], [2.1, -0.55], [2.35, 0.1], [2.0, 0.85], [1.2, 1.35], [0.2, 1.55], [-0.9, 1.4], [-1.75, 0.9], [-2.1, 0.35]].map(p => [p[0] * G, p[1] * G]); back.set(sh(O, 180), -0.35, -0.02); ins.set(sh([[-1.0, 0.1], [-0.75, -0.35], [-0.1, -0.42], [0.6, -0.2], [0.95, 0.2], [0.6, 0.5], [-0.1, 0.55], [-0.75, 0.45]], 110), -0.3, 0.06); const w = (s) => W.map(([x, y], i) => { const e = Math.sin(Math.PI * Math.min(1, (i + 0.35) / 4.6)); return [x * lerp(1, 1, c), y + s * e * lerp(lerp(0.62, 0.42, a), 0.018, c)]; }); const U = smooth(w(1), 40), L = smooth(w(-1), 40), hi = lerp(0.04, 0.32, a); up.set([...U, ...smooth([[1.35, 0.4], [2.28 * G, 0.3], [2.0 * G, 0.85 * G], [1.2 * G, 1.34 * G], [0.2 * G, 1.54 * G], [-0.9 * G, 1.39 * G], [-1.75 * G, 0.9 * G], [-2.09 * G, 0.35 * G], [-1.94 * G, -0.1 * G], [-1.55 * G, -0.41 * G], [-1.24, -0.12]], 110)], -0.3, hi); lo.set([...L, ...smooth([[1.32, 0.36], [2.27 * G, 0.24], [2.1 * G, -0.54 * G], [1.35 * G, -0.87 * G], [0.5 * G, -1.19 * G], [-0.4 * G, -1.29 * G], [-1.04 * G, -0.94 * G], [-1.17, -0.3]], 90)], -0.3, hi - 0.01); } GR.forEach(([m, a]) => grow(m, ss(t, a - 0.045, a))); grow(lat, ss(t, 0.5, 0.53)); };
  },
};
