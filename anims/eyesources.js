/* ---------- 427. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e65';
import { grow, dots, R } from './_kit.js?v=e65';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e65';
import { finger, closed } from './_hsec.js?v=e65';
import { NC, star, spark, wire } from './_cord.js?v=e65';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e65';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e65';

export default {
  id: 'eyesources', look: 'real', title: 'Who builds the eye: a colour map of its sources', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 82, poster: 0.95,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9, -0.2, 0.08),
  steps: [
    [0, 'The finished eye', 'This is a cut through the finished eye. It looks to the right. We will now give each part the colour of the tissue it comes from. The eye is not made by one tissue. It is a work of several partners.'],
    [0.2, 'Violet: neuroectoderm', 'The first partner is the wall of the forebrain. It gives the retina with its pigment layer, and the optic nerve. It also covers the ciliary body and the back of the iris. Even the two small muscles inside the iris come from it.'],
    [0.4, 'Blue: surface ectoderm', 'The second partner is the skin of the embryo. It gives the lens and the outer epithelium of the cornea. The conjunctiva and the lacrimal gland, which makes the tears, also come from it.'],
    [0.6, 'Green: neural crest', 'The third partner is the mesenchyme around the cup. Most of it comes from the neural crest. It gives the sclera, the choroid, the stroma and the endothelium of the cornea, the stroma of the iris, and the ciliary muscle.'],
    [0.8, 'Red: mesoderm', 'The last partner is the mesoderm. It gives the muscles that move the eye, and the lining of the blood vessels. So a disease of one tissue can hurt several parts. For example, a disorder of the neural crest can harm the cornea and the angle of the anterior chamber together.'],
  ],
  build(S) {
    const g = S.root, E = eyeSec(g, { x: 0.1 }), P = { retina: ['neuro', 0], rpe: ['neuro', 1], nerve: ['neuro', 2], irise: ['neuro', 3], cile: ['neuro', 3], lens: ['ecto', 0], epi: ['ecto', 1], stroma: ['crest', 0], endoth: ['crest', 0], sclera: ['crest', 1], choroid: ['crest', 2], iriss: ['crest', 3], cilm: ['crest', 3] }, T0 = { neuro: 0.21, ecto: 0.41, crest: 0.61, meso: 0.81 }, gy = new THREE.Color(EC.grey), tint = { rpe: 0.72, irise: 0.78, choroid: 0.82, endoth: 0.85, iriss: 0.9, cilm: 0.75 }; const C = Object.fromEntries(Object.entries(P).map(([n, [k]]) => [n, new THREE.Color(EC[k]).multiplyScalar(tint[n] || 1)])); E.m.zon.color.set(0xd8d8d0);
    const mm = matte(EC.grey), mu = [1, -1].map(s => K(g, mm, sh([[-2.5, s * 1.35], [-1.2, s * 1.72], [0.1, s * 1.78], [0.75, s * 1.55], [0.55, s * 1.5], [-0.1, s * 1.64], [-1.2, s * 1.55], [-2.5, s * 1.12]], 90), -0.28, 0.12)), lg = matte(EC.grey), la = K(g, lg, sh([[1.0, 1.68], [1.45, 1.62], [1.6, 1.85], [1.2, 2.0], [0.95, 1.9]], 50), -0.2, 0.15), cj = K(g, lg, band(1.6, 1.64, 35, 58, 0.1, 0), -0.28, 0.24), cj2 = K(g, lg, band(1.6, 1.64, -58, -35, 0.1, 0), -0.28, 0.24);
    const L = (n, x, y, a, b, o) => S.lab(n, V(x + 0.1, y, 0.26), a, b, o); L('Cornea', 1.74, 0.1, 0.02, 0.2, [70, -20]); L('Lens', 0.94, -0.1, 0.03, 0.2, [180, 60]); L('Retina', -0.9, 0.9, 0.04, 0.2, [-150, -30]); L('Optic nerve', -2.2, 0, 0.05, 0.2, [-20, 80]);
    L('Retina', -0.9, 0.92, 0.25, 0.4, [-150, -40]); L('Pigment layer', -0.6, 1.26, 0.27, 0.4, [-190, -60]); L('Optic nerve', -2.2, 0, 0.3, 0.4, [-20, 80]); L('Back of the iris, with its muscles', 1.16, 0.45, 0.33, 0.4, [170, -100]); L('Ciliary epithelium', 0.95, -0.85, 0.34, 0.4, [190, 70]);
    L('Lens', 0.94, -0.1, 0.45, 0.6, [180, 60]); L('Epithelium of the cornea', 1.74, 0.1, 0.47, 0.6, [60, -30]); L('Lacrimal gland', 1.3, 1.85, 0.5, 0.6, [140, 0]); L('Conjunctiva', 1.15, -1.15, 0.52, 0.6, [150, 30]);
    L('Sclera', -1.1, -1.1, 0.65, 0.8, [-140, 50]); L('Choroid', -1.03, 1.03, 0.67, 0.8, [-150, -50]); L('Stroma of the cornea', 1.66, 0.25, 0.7, 0.8, [70, -50]); L('Stroma of the iris', 1.22, -0.5, 0.72, 0.8, [170, 50]); L('Ciliary muscle', 1.1, 0.87, 0.74, 0.8, [190, -70]); L('Muscles that move the eye', -0.8, 1.68, 0.84, 1, [-180, -20]); L('Lining of the vessels', -1.3, 0.05, 0.88, 1, [-150, -90]);
    const vm = matte(EC.grey), ve = [wire(g, vm, pv([[-2.5, 0.0], [-1.3, 0.02], [-1.1, 0.35], [-0.7, 0.9]], 0.3), 0.03, 40), wire(g, vm, pv([[-1.3, 0.0], [-1.1, -0.35], [-0.7, -0.9]], 0.3), 0.03, 40)];
    return (t) => { Object.entries(P).forEach(([n, [k, d]]) => { E.m[n].color.copy(gy).lerp(C[n], ss(t, T0[k] + 0.03 * d, T0[k] + 0.04 + 0.03 * d)); }); const e = ss(t, 0.45, 0.52); lg.color.copy(gy).lerp(new THREE.Color(EC.ecto), e); const m = ss(t, 0.81, 0.86); mm.color.copy(gy).lerp(new THREE.Color(EC.meso), m); vm.color.copy(gy).lerp(new THREE.Color(0xd02838), ss(t, 0.85, 0.9)); };
  },
};
