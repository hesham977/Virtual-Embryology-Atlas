/* ---------- 435. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e50';
import { grow, dots, R } from './_kit.js?v=e50';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e50';
import { finger, closed } from './_hsec.js?v=e50';
import { NC, star, spark, wire } from './_cord.js?v=e50';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e50';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e50';

export default {
  id: 'whitepupil', look: 'real', title: 'A white pupil in a child: four eyes to compare', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 84, poster: 0.92,
  cam: [0, 0, 6, 0, 0, 0], view: still(8.2),
  steps: [
    [0, 'Normal: a red pupil', 'Each column shows an eye from in front, and below it the same eye in section. When light falls into a normal eye, it comes back from the vessels at the back. So in a photo with flash the pupil looks red. A white pupil means that something lies in the way.'],
    [0.2, 'Retinoblastoma', 'The most important cause is retinoblastoma, a tumour of the retina. It grows from young cells of the inner layer of the cup. The white mass sends the light back. The child is usually younger than three years. Found early, it can almost always be cured.'],
    [0.4, 'Cataract', 'Here the lens itself is white. In a baby one thinks of genes, of rubella, and of galactosaemia. The lens must be treated in the first weeks. Otherwise the brain does not learn to see with this eye.'],
    [0.6, 'Persistent fetal vessels', 'Here the hyaloid artery did not disappear. A stalk with scar tissue runs from the disc to the back of the lens. Usually only one eye is affected, and it is a little smaller than the other one.'],
    [0.8, 'What to do', 'From the outside these eyes can look the same. So a white pupil, also in a family photo, always needs a quick visit to an eye doctor. Another cause is retinopathy in a very preterm baby. The rule is simple: think of the tumour first, until it is excluded.'],
  ],
  build(S) {
    const g = S.root, X = [-3.0, -1.0, 1.0, 3.0], Q = X.map((x, i) => { const G = new THREE.Group(); g.add(G); K(G, 0xf8f4f0, sh([[x - 0.78, 1.25], [x, 0.85], [x + 0.78, 1.25], [x, 1.68]], 80), -0.2, 0); K(G, [0x5a4030, 0x5a4030, 0x5a4030, 0x5a4030][i], oval(x, 1.27, 0.36, 0.36, 0, 60), -0.15, 0.03); const pm = tissue(i ? 0xf4f0e0 : 0xd84030, { em: i ? 0xb0b0a0 : 0xa02010, emI: 0.45 }), pu = K(G, pm, oval(x, 1.27, 0.19, 0.19, 0, 50), -0.1, 0.05), E = eyeSec(G, { s: i === 3 ? 0.38 : 0.43, x: x + 0.05, y: -0.75 }); return { G, E, x }; });
    const tm = matte(0xf4ecd8), tm2 = matte(0xe0c8a8), T = Array.from({ length: 60 }, (_, i) => { const a = R(i) * 6.28, r = Math.sqrt(R(i + 70)); return ball(Q[1].E.G, i % 4 ? tm : tm2, -0.65 + 0.5 * r * Math.cos(a), 0.45 + 0.42 * r * Math.sin(a), 0.25 + 0.15 * (1 - r), 0.12); }); Q[2].E.m.lens.color.set(0xf8f8f4); const st = new THREE.Mesh(vtube(pv([[-1.25, 0], [-0.4, 0.05], [0.3, -0.02], [0.72, 0]], 0.28), (u) => 0.05 + 0.12 * u * u, { seg: 40, rad: 14 }), matte(0xe8b0a0)); Q[3].E.G.add(st); const pq = ball(Q[3].E.G, 0xf4e8dc, 0.72, 0, 0.27, 0.2, 0.5, 1.7); wire(Q[3].E.G, matte(0xc02838), pv([[-2.4, 0], [-1.2, 0], [-0.3, 0.04], [0.6, 0]], 0.36), 0.03, 40); const lm = tissue(0xfff0a0, { em: 0xffe060, emI: 0.8 }), li = X.map((x, i) => stream(g, lm, [[x + 0.95, -0.75], [x + 0.5, -0.75], [[x - 0.45, x - 0.1, x + 0.5, x + 0.4][i], -0.72]], 7, 0.04, 0)), rd = stream(g, tissue(0xff6040, { em: 0xe03020, emI: 0.8 }), [[X[0] - 0.45, -0.7], [X[0] + 0.5, -0.68], [X[0] + 0.95, -0.66]], 7, 0.04, 0);
    S.lab('Red pupil: normal', V(X[0], 1.35, 0.1), 0.03, 1, [-10, -75]); S.lab('Light comes back from the vessels', V(X[0] - 0.3, -1.3, 0.1), 0.06, 0.2, [-20, 75]); S.lab('Retinoblastoma', V(X[1], 1.35, 0.1), 0.23, 1, [-10, -75]); S.lab('Tumour of the retina', V(X[1] - 0.25, -0.5, 0.3), 0.27, 0.8, [40, 150]); S.lab('Cataract', V(X[2], 1.35, 0.1), 0.43, 1, [0, -75]); S.lab('White lens', V(X[2] + 0.5, -0.8, 0.2), 0.46, 0.8, [40, 130]); S.lab('Persistent fetal vessels', V(X[3], 1.35, 0.1), 0.63, 1, [0, -75]); S.lab('Stalk behind the lens', V(X[3], -0.75, 0.25), 0.66, 1, [10, 130]);
    return (t) => { Q.forEach(({ G }, i) => { const k = ss(t, i * 0.2 + 0.001, i * 0.2 + 0.03); G.visible = i === 0 || k > 0.02; }); T.forEach((b, i) => pop(b, ss(t, 0.23 + 0.001 * i, 0.26 + 0.001 * i))); li.forEach((f, i) => f(t * 8, t > i * 0.2 + 0.03 ? 1 : 0)); rd(t * 8, 1); };
  },
};
