/* ---------- 453. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e59';
import { grow, dots, R } from './_kit.js?v=e59';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e59';
import { finger, closed } from './_hsec.js?v=e59';
import { NC, star, spark, wire } from './_cord.js?v=e59';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e59';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e59';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e59';

export default {
  id: 'translocar', look: 'real', title: 'A healthy carrier: translocation of chromosomes 14 and 21', ch: 'Clinical embryology', sys: 'Early development', dur: 86, poster: 0.55,
  cam: [0, 0, 6, 0, 0, 0], view: still(7.2),
  steps: [
    [0, 'Two normal pairs', 'We look at two pairs of chromosomes, number 14 in blue and number 21 in orange. Both have a very short upper arm and a longer lower arm. The important genes lie on the long arms.'],
    [0.2, 'Two long arms join', 'One chromosome 14 and one chromosome 21 break near the centromere. The two long arms join to one chromosome. The tiny short arms are lost, and this does no harm. This is a Robertsonian translocation. It can happen between 13, 14, 15, 21 and 22.'],
    [0.4, 'The balanced carrier', 'This person has only 45 chromosomes. But count the long arms: two of number 14 and two of number 21. Nothing important is missing, and nothing is too much. So the person is healthy and usually does not know about it.'],
    [0.6, 'The children', 'The problem comes when the carrier has children. Three kinds of living children are possible: a normal child, a healthy carrier, and a child with Down syndrome, who has three long arms of number 21. Other combinations end early as a miscarriage.'],
    [0.8, 'Why the test matters', 'About three to four percent of children with Down syndrome have a translocation. This risk does not depend on the age of the mother. If the child has a translocation, both parents should be tested. One of them can be a carrier, and then it can happen again.'],
  ],
  build(S) {
    const g = S.root, A = new THREE.Group(), B = new THREE.Group(); g.add(A, B); const a14 = { p: 0.26, q: 1.35, c: PC.m14, w: 0.15, bands: [[-0.35, -0.5, 0xa8d0f8], [-0.8, -1.0, 0xa8d0f8]] }, a21 = { p: 0.26, q: 0.62, c: PC.m21, w: 0.15, bands: [[-0.28, -0.42, 0xf8d0a0]] }; const n14 = chrom(A, { ...a14, x: -2.1, y: 0.45 }), n21 = chrom(A, { ...a21, x: 2.1, y: 0.45 }), t14 = chrom(A, { ...a14, x: -1.2, y: 0.45 }), t21 = chrom(A, { ...a21, x: 1.2, y: 0.45 });
    const mini = (G, x, y, L) => { const H = new THREE.Group(); H.position.set(x, y, 0); G.add(H); const D = L.length; L.forEach((k, i) => { const X = (i - (D - 1) / 2) * 0.3, s = 0.42; if (k === 'T') { const c = chrom(H, { x: X, y: 0, p: 0, q: 1.35 * s, c: PC.m14, w: 0.07 }); K(c.G, PC.m21, rodP([[0, 0.05], [0, 0.62 * s]], 0.07), -0.07, 0.07); } else chrom(H, { x: X, y: 0, p: 0.12, q: (k === 14 ? 1.35 : 0.62) * s, c: k === 14 ? PC.m14 : PC.m21, w: 0.07 }); }); return H; };
    const par = [person(B, -1.3, 1.15, 0.8, 0xe8c878), person(B, 1.3, 1.15, 0.8, 0x98a8b8)], pc = [mini(B, -2.3, 1.3, [14, 'T', 21]), mini(B, 2.4, 1.3, [14, 14, 21, 21])]; const kd = [[-2.1, PC.good, [14, 14, 21, 21]], [0, 0xe8c878, [14, 'T', 21]], [2.1, 0xe07858, [14, 'T', 21, 21]]].map(([x, c, L]) => ({ p: person(B, x - 0.5, -0.7, 0.75, c), m: mini(B, x + 0.42, -0.55, L) })), ln = new THREE.Group(); B.add(ln); line(ln, [[-0.9, 1.15], [0, 1.15], [0.9, 1.15]]); line(ln, [[0, 1.15], [0, 0.35]]); line(ln, [[-2.1, 0.35], [2.1, 0.35]]); [-2.1, 0, 2.1].forEach(x => line(ln, [[x, 0.35], [x, 0.1]]));
    S.lab('Chromosome 14', V(-2.1, -0.6, 0.18), 0.02, 0.6, [-120, 60]); S.lab('Chromosome 21', V(2.1, 0.0, 0.18), 0.03, 0.6, [120, 60]); S.lab('Short arm', V(-1.2, 0.65, 0.18), 0.05, 0.2, [60, -100]); S.lab('Long arm', V(-1.2, -0.3, 0.18), 0.06, 0.2, [190, 60]); S.lab('Short arms are lost', () => V(t14.p.position.x - 1.2, 0.62 + t14.p.position.y, 0.2), 0.28, 0.36, [-60, -70]); S.lab('Joined: 14 and 21', V(0, 0.45, 0.2), 0.34, 0.6, [170, -120]); S.lab('45 chromosomes, but nothing missing', V(0, -0.85, 0.2), 0.46, 0.6, [30, 80]); S.lab('Healthy carrier', V(-1.3, 1.3, 0.1), 0.62, 1, [60, -80]); S.lab('Partner', V(1.3, 1.3, 0.1), 0.63, 0.8, [-40, -80]); S.lab('Normal child', V(-2.6, -1.0, 0.1), 0.68, 1, [-20, 90]); S.lab('Healthy carrier', V(-0.5, -1.0, 0.1), 0.7, 1, [10, 90]); S.lab('Down syndrome: three long arms of 21', V(1.6, -1.0, 0.1), 0.72, 1, [90, 90]); S.lab('Test both parents', V(1.3, 1.0, 0.1), 0.88, 1, [80, 70]);
    return (t) => { A.visible = t < 0.6; B.visible = !A.visible; if (A.visible) { const l = ss(t, 0.24, 0.29), j = ss(t, 0.29, 0.34); [t14, t21].forEach((c, i) => { c.p.visible = l < 0.97; c.p.position.set((i ? 0.5 : -0.5) * l, 0.8 * l, 0); c.p.rotation.z = l * (i ? -1 : 1); }); t14.G.position.x = lerp(-1.2, 0, j); t21.G.position.x = lerp(1.2, 0, j); t21.G.rotation.z = Math.PI * j; t21.G.position.y = lerp(0.45, 0.47, j) + 0.0; t14.G.position.y = 0.45; } else { const k = (a) => ss(t, a, a + 0.03); par.forEach((p, i) => { p.G.scale.setScalar(0.8 * k(0.605) + 0.001); }); pc.forEach(m => { m.visible = t > 0.62; }); ln.visible = t > 0.64; kd.forEach((q, i) => { const a = k(0.65 + 0.02 * i); q.p.G.visible = a > 0.02; q.p.G.scale.setScalar(0.75 * a + 0.001); q.m.visible = a > 0.9; }); if (t > 0.86) par.forEach(p => p.G.scale.setScalar(0.8 + 0.05 * Math.sin(t * 200))); } };
  },
};
