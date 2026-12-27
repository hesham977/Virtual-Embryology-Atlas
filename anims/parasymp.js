/* ---------- 424. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e51';
import { grow, dots, R } from './_kit.js?v=e51';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e51';
import { finger, closed } from './_hsec.js?v=e51';
import { NC, sym, cordSec, star, spark, wire } from './_cord.js?v=e51';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow, RX, RC } from './_brain.js?v=e51';

const PR = [['III', 1.5, 0.55, 'Ciliary ganglion', 'Pupil and lens', 0.03], ['VII', 0.98, 0.55, 'Pterygopalatine ganglion', 'Tears and nose', 0.21], ['VII', 0.5, 0.55, 'Submandibular ganglion', 'Two salivary glands', 0.27], ['IX', 0.02, 0.55, 'Otic ganglion', 'Parotid gland', 0.33], ['X', -0.62, 2.35, 'Ganglia in the wall', 'Heart, lungs and gut', 0.42], ['S2 to S4', -1.45, 2.35, 'Ganglia in the wall', 'Hindgut, bladder, genital organs', 0.62]];
export default {
  id: 'parasymp', look: 'real', title: 'The parasympathetic map: four cranial nerves and three sacral segments', ch: 'Systemic embryology', sys: 'Nervous system', dur: 84, poster: 0.95,
  cam: [0, 0, 6, 0, 0, 0], view: still(7.8),
  steps: [
    [0, 'III: the eye', 'On the left are the brain stem and, below, the sacral cord. The oculomotor nerve, III, carries fibres to the ciliary ganglion behind the eye. The second neuron makes the pupil small and focuses the lens on near things.'],
    [0.2, 'VII and IX: the glands', 'The facial nerve goes to two ganglia. The pterygopalatine ganglion is for tears and the nose. The submandibular ganglion is for two salivary glands. The glossopharyngeal nerve goes to the otic ganglion, for the parotid gland.'],
    [0.4, 'X: the long road', 'The vagus is the longest. It runs to the heart, the lungs and the gut. It ends about two thirds along the transverse colon. Its ganglia lie in the walls of the organs, so the second fibre is very short.'],
    [0.6, 'S2 to S4: the pelvis', 'The rest of the gut is hindgut. It receives fibres from the sacral segments S2 to S4, the pelvic splanchnic nerves. They also go to the bladder and the genital organs.'],
    [0.8, 'Where the ganglia come from', 'All second neurons, in green, come from the neural crest. For the gut they come from the crest of the neck, and a few from the sacral crest. They must walk through the whole gut. If they do not reach the end, that part cannot relax. This is Hirschsprung disease.'],
  ],
  build(S) {
    const g = S.root; K(g, 0xc0ccf0, sh([[-3.5, -0.95], [-2.75, -0.95], [-2.7, 0.5], [-2.65, 1.75], [-3.55, 1.75], [-3.5, 0.5]], 90), -0.3, 0.05); K(g, 0xf0e4c8, box(-3.45, -1.8, -2.8, -1.08), -0.3, 0.05); const pm = matte(0xf0a030), cr = matte(BC.crest), om = [0xf4f0e8, 0x80c0f0, 0xf0c0a0, 0xf0b090, 0xd05058, 0xd89080]; const Q = PR.map(([n, y, gx, gn, on, a], i) => { const c = star(g, pm, V(-3.1, y, 0.15), 0.1, 5, 0.1, { w: 0.03, br: false }), ox = 2.55, w1p = pv([[-3.0, y], [(gx - 3) / 2, y + (i < 4 ? 0.06 : 0.1)], [gx - 0.05, y]], 0.15), w2p = pv([[gx + 0.05, y], [(gx + ox) / 2, y + 0.03], [i < 4 ? ox - 0.25 : gx + 0.35, y]], 0.17), o = i === 0 ? ball(g, om[0], ox, y, 0, 0.27) : i < 4 ? K(g, om[i], sh([[ox - 0.3, y - 0.1], [ox, y - 0.2], [ox + 0.36, y - 0.08], [ox + 0.3, y + 0.14], [ox, y + 0.19], [ox - 0.26, y + 0.12]], 60), -0.15, 0.12).mesh : K(g, om[i], sh([[ox - 0.38, y - 0.24], [ox + 0.2, y - 0.32], [ox + 0.62, y - 0.12], [ox + 0.62, y + 0.18], [ox + 0.1, y + 0.31], [ox - 0.38, y + 0.2]], 70), -0.25, 0.08).mesh; if (i === 0) { const p = ball(g, 0x3870a0, 0, 0, 0, 0.13); o.add(p); p.position.set(0.16, 0, 0.17); o.userData.p = p; } return { c, o, a, gx, y, w1: wire(g, pm, w1p, 0.04, 60), s1: spark(g, w1p, 0xffe860, 3, 0.055), w2: wire(g, cr, w2p, 0.04, 30), s2: spark(g, w2p, 0xffe860, 2, 0.05), G: Array.from({ length: i < 4 ? 1 : 3 }, (_, j) => ball(g, cr, gx + (i < 4 ? 0 : 0.22 * j - 0.06), y + (i < 4 ? 0 : 0.14 * (j - 1)), 0.2, i < 4 ? 0.13 : 0.07)) }; });
    PR.forEach(([n, y, gx, gn, on, a], i) => { S.lab(n, V(-3.1, y, 0.25), a + 0.01, 1, [-55, 0]); if (i < 4) S.lab(gn, V(gx, y, 0.35), a + 0.05, 0.8, [-70, -24]); else S.lab(gn, V(gx + 0.05, y, 0.3), a + 0.08, 0.8, [-130, i === 4 ? -36 : 30]); S.lab(on, V(2.75, y, 0.15), a + 0.08, 1, [72, i === 5 ? 20 : 0]); }); S.lab('Brain stem', V(-3.0, 1.72, 0.1), 0.02, 0.2, [70, -20]); S.lab('Sacral cord', V(-2.95, -1.7, 0.1), 0.02, 0.6, [80, 20]); S.lab('Second neurons: neural crest', V(0.55, 0.5, 0.35), 0.83, 1, [-130, 30]);
    return (t) => { Q.forEach((q, i) => { const a = q.a; pop(q.c, ss(t, a, a + 0.02)); const k = ss(t, a + 0.01, a + (i < 4 ? 0.055 : 0.09)), k2 = ss(t, a + 0.06, a + 0.09); grow(q.w1, k); grow(q.w2, k2); q.s1.set(t * 10, k > 0.99 ? 1 : 0); q.s2.set(t * 10, k2 > 0.99 ? 1 : 0); q.G.forEach(e => { const gl = t > 0.8 ? 1 + 0.18 * Math.sin((t - 0.8) * 160) : 1; pop(e, ss(t, a + 0.04, a + 0.06) * gl); }); }); const p = Q[0].o.userData.p; p.scale.setScalar(lerp(1, 0.55, ss(t, 0.12, 0.15))); Q[4].o.scale.setScalar(1); };
  },
};
