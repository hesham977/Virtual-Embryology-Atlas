/* ---------- 407. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e57';
import { grow, dots, R } from './_kit.js?v=e57';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e57';
import { finger, closed } from './_hsec.js?v=e57';
import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e57';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow, RX } from './_brain.js?v=e57';

const S0 = [[0, 1.75], [0, 1.4], [0, 1.0], [0, 0.65], [0, 0.3], [0, -0.1], [0, -0.55], [0, -1.15], [0, -1.8]], S1 = [[0.95, 0.65], [0.85, 1.1], [0.4, 1.4], [0.02, 1.15], [-0.03, 0.65], [0, 0.1], [0, -0.45], [0, -1.1], [0, -1.8]], S2 = [[1.55, -0.05], [1.6, 0.5], [1.25, 0.95], [0.78, 0.92], [0.38, 0.68], [-0.02, 0.35], [-0.24, -0.25], [-0.12, -1.05], [0, -1.8]], S3 = [[1.95, 0.0], [2.05, 0.6], [1.68, 1.12], [1.2, 1.0], [0.98, 0.42], [0.38, 0.42], [-0.2, 0.28], [-0.2, -0.85], [0, -1.8]];
export default {
  id: 'flexures', look: 'real', title: 'The three bends of the brain: midbrain, cervical and pontine flexures', ch: 'Systemic embryology', sys: 'Nervous system', dur: 82, poster: 0.7,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.2),
  steps: [
    [0, 'A straight tube', 'We look at the brain from the side. The face will be on the right and the back is on the left. In week four the neural tube is almost straight. The forebrain is orange, the midbrain is green, the hindbrain is blue, and the spinal cord is pale.'],
    [0.2, 'First bend: at the midbrain', 'The brain grows fast and has little room, so it bends. The first bend is at the midbrain. It is called the midbrain flexure, or cephalic flexure. The forebrain now turns forward, and the midbrain becomes the highest point.'],
    [0.4, 'Second bend: at the neck', 'The second bend is between the hindbrain and the spinal cord. This is the cervical flexure. It also bends the brain forward, toward the chest.'],
    [0.6, 'Third bend: the other way', 'The third bend is in the middle of the hindbrain, and it goes in the opposite direction. This is the pontine flexure. It divides the hindbrain into two parts: the metencephalon, for the pons and the cerebellum, and the myelencephalon, for the medulla.'],
    [0.8, 'What the pontine flexure does', 'Now we look at the hindbrain from behind. When a soft tube is bent like this, its walls move apart and its roof becomes thin and wide. So the canal opens into a diamond, the fourth ventricle. The midbrain flexure stays for life. The other two become almost straight.'],
  ],
  build(S) {
    const A = new THREE.Group(), B = new THREE.Group(); S.root.add(A, B); const C = [[0, 0.27, BC.fore], [0.27, 0.4, BC.mid], [0.4, 0.68, BC.hind], [0.68, 1, BC.cord]], ME = C.map(c => { const m = new THREE.Mesh(new THREE.BufferGeometry(), matte(c[2])); A.add(m); return m; }), E = { cv: null }; let k0 = '';
    const rad = (u, b) => { const w = 0.27 + b * (0.2 * Math.exp(-(((u - 0.1) / 0.09) ** 2)) + 0.07 * Math.exp(-(((u - 0.33) / 0.05) ** 2)) + 0.1 * Math.exp(-(((u - 0.52) / 0.09) ** 2))) - 0.07 * Math.min(1, Math.max(0, (u - 0.62) / 0.15)); return w * Math.sqrt(Math.max(0.002, 1 - Math.max(0, 1 - u / 0.07) ** 2)); };
    const eye = ball(A, 0x485878, 0, 0, 0.32, 0.15); const W = new THREE.Group(); B.add(W); const wl = [1, -1].map(s => dyn(W, BC.hind, s)), fl = dyn(W, BC.csf), rf = [dyn(W, 0xc8d8f0)]; K(W, BC.mid, both([[0, 1.2], [0.42, 1.2], [0.5, 1.5], [0.36, 1.85], [0, 1.9]].reverse(), 80), -0.3, 0.25); K(W, BC.cord, both([[0, -1.9], [0.3, -1.9], [0.3, -1.3], [0, -1.28]], 80), -0.3, 0.22);
    const at = (u) => () => { const p = E.cv.getPointAt(u); return V(p.x, p.y, 0.3); }; S.lab('Forebrain', at(0.1), 0.02, 0.8, [130, 20]); S.lab('Midbrain', at(0.33), 0.03, 0.8, [100, -30]); S.lab('Hindbrain', at(0.5), 0.04, 0.6, [-130, -20]); S.lab('Spinal cord', at(0.88), 0.05, 0.8, [-120, 20]); S.lab('Midbrain flexure', at(0.29), 0.27, 0.8, [-90, -50]); S.lab('Cervical flexure', at(0.7), 0.47, 0.8, [-120, 0]); S.lab('Pontine flexure', at(0.49), 0.67, 0.8, [80, 90]); S.lab('Metencephalon', at(0.43), 0.7, 0.8, [160, 40]); S.lab('Myelencephalon', at(0.6), 0.7, 0.8, [-190, -90]);
    S.lab('Midbrain', V(0.3, 1.6, 0.25), 0.82, 1, [130, -20]); S.lab('Thin roof, cut open', V(-0.95, 0.35, 0.12), 0.9, 1, [-140, -50]); S.lab('Fourth ventricle: a diamond', V(0.15, -0.1, 0.1), 0.89, 1, [230, 10]); S.lab('Side wall moves outward', V(1.35, 0.32, 0.25), 0.87, 1, [100, -60]); S.lab('Spinal cord', V(-0.2, -1.6, 0.2), 0.83, 1, [-130, 20]);
    return (t) => { const a = ss(t, 0.21, 0.29), b = ss(t, 0.41, 0.49), c = ss(t, 0.61, 0.69), k = [a, b, c].map(v => v.toFixed(3)).join(); A.visible = t < 0.8; B.visible = !A.visible; if (k !== k0) { k0 = k; const P = mixP(mixP(mixP(S0, S1, a), S2, b), S3, c), cv = new THREE.CatmullRomCurve3(P.map(p => V(p[0], p[1], 0)), false, 'centripetal'); cv.arcLengthDivisions = 400; E.cv = cv; const bl = 0.45 + 0.25 * a + 0.3 * c; ME.forEach((m, i) => { const [u0, u1] = C[i]; m.geometry.dispose(); m.geometry = vtube(Array.from({ length: 16 }, (_, j) => cv.getPointAt(lerp(u0, u1, j / 15))), (u) => rad(lerp(u0, u1, u), bl), { seg: 60, rad: 34 }); }); const e = cv.getPointAt(0.13); eye.position.set(e.x + 0.02, e.y, 0.36); }
      const o = ss(t, 0.82, 0.92), q = (y) => Math.max(0, 1 - Math.abs(y + 0.02) / 1.25); if (B.visible) { const Y = Array.from({ length: 30 }, (_, i) => lerp(-1.32, 1.24, i / 29)), inn = (y) => 0.05 + 1.15 * o * q(y) ** 0.9; fl.set([...Y.map(y => [inn(y) + 0.03, y]), ...[...Y].reverse().map(y => [-inn(y) - 0.03, y])], -0.3, 0.02); wl.forEach(w => w.set([...Y.map(y => [inn(y) + 0.3 + 0.08 * q(y), y]), ...[...Y].reverse().map(y => [inn(y), y])], -0.3, 0.2)); rf[0].m.visible = o > 0.05; if (o > 0.05) rf[0].set([...Y.map(y => [-inn(y) - 0.04, y]).reverse(), ...Y.map(y => [-inn(y) + 0.28 * o * Math.min(1, q(y) * 2), y])], 0.06, 0.1); } };
  },
};
