/* ---------- 469. */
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
  id: 'birthterms', look: 'real', title: 'Words around birth: from miscarriage to adulthood', ch: 'General embryology', sys: 'Early development', dur: 86, poster: 0.55,
  cam: [0, 0, 6, 0, 0, 0], view: still(7),
  steps: [
    [0, 'Loss before 20 weeks', 'This bar shows the forty weeks of a pregnancy, counted from the last menstrual period. If a pregnancy ends by itself before twenty weeks, or with a weight below five hundred grams, doctors call it a miscarriage, or spontaneous abortion. Most of these losses come in the first twelve weeks.'],
    [0.2, 'Viability', 'Viability means that the fetus is able to survive outside the uterus. With intensive care this begins at about twenty-two to twenty-four weeks. The limit is set mostly by the lungs, because there are still too few air sacs and too little surfactant. A baby born dead after this age is called stillborn.'],
    [0.4, 'Preterm, term, post-term', 'A birth before thirty-seven completed weeks is preterm. A birth from thirty-seven to forty-two weeks is at term, and after forty-two weeks it is post-term. The earlier the birth, the greater the problems with breathing, temperature and feeding.'],
    [0.6, 'Neonate and infant', 'After birth the names change. In the first four weeks the child is a neonate, or newborn. In the first year it is an infant. The head is still very large, about one quarter of the length of the body, and the legs are short.'],
    [0.8, 'Child, adolescent, adult', 'Childhood lasts until puberty. In adolescence the body grows fast and becomes able to reproduce. The legs grow more than the head, so in the adult the head is only about one eighth of the height. Development does not stop at birth.'],
  ],
  build(S) {
    const A = new THREE.Group(), B = new THREE.Group(); S.root.add(A, B); const X = (w) => -2.6 + w * 5.2 / 44, Y = -1.45, hb = 0.14;
    K(A, 0x687488, box(X(0), Y - hb, X(44), Y + hb), -0.1, 0.02); const zn = [[0, 20, 0x8890a8, 0], [22, 24, 0xf0c040, 0.2], [24, 37, 0xf08848, 0.4], [37, 42, 0x58c078, 0.4], [42, 44, 0xc070c0, 0.4]].map(([a, b, c, s]) => ({ d: dyn(A, c), a, b, s })); for (let w = 0; w <= 44; w += 4) K(A, 0xe8ecf4, box(X(w) - 0.008, Y - hb - 0.09, X(w) + 0.008, Y - hb), -0.05, 0.03);
    const wm = womb(A, { x: 0, y: 0.45, rx: 1.6, ry: 1.35 }), f = prof(A, { x: 0, y: 0.35, z: 0.1, s: 0.6 }), lung = [K(f.G, 0xf0a0b0, oval(0.16, -0.04, 0.14, 0.27, 0.15, 40), -0.1, 0.09)], mk = ball(A, 0xffe860, 0, Y, 0.1, 0.13);
    const fig = (x, H, hf, g = B) => { const G = new THREE.Group(); G.position.set(x, -1.6, 0); g.add(G); const m = matte(PC.skin), c = matte(0x7898c8), h = H * hf, L = H - h, leg = L * lerp(0.6, 0.42, Math.min(1, (hf - 0.125) / 0.125)), tr = L - leg, w = Math.max(0.09, H * lerp(0.105, 0.15, (hf - 0.125) / 0.125)); ball(G, m, 0, H - h / 2, 0, h / 2, 0.86, 1); const cp = (P, r, q) => K(G, q, rodP(P, r, r * 0.8), -0.1, 0.1); cp([[-w * 0.5, leg + 0.05], [-w * 0.55, leg * 0.5], [-w * 0.55, 0.03]], w * 0.42, m); cp([[w * 0.5, leg + 0.05], [w * 0.55, leg * 0.5], [w * 0.55, 0.03]], w * 0.42, m); [-1, 1].forEach(s => cp([[s * w * 0.95, leg + tr * 0.86], [s * w * 1.45, leg + tr * 0.4], [s * w * 1.6, leg - tr * 0.08]], w * 0.27, m)); K(G, c, sh([[-w * 1.05, leg + tr * 0.96], [0, leg + tr], [w * 1.05, leg + tr * 0.96], [w * 0.95, leg + tr * 0.4], [w * 0.98, leg - 0.02], [0, leg - 0.08], [-w * 0.98, leg - 0.02], [-w * 0.95, leg + tr * 0.4]], 80), -0.12, 0.12); return { G, H, x, h }; };
    K(B, 0x586070, box(-2.8, -1.68, 2.8, -1.61), -0.3, 0.2);
    const nb = fig(-1.3, 1.5, 0.25), inf = fig(1.3, 2.25, 0.23), ps = [[-2.25, 1.0, 0.25], [-1.25, 1.65, 0.195], [0.05, 2.4, 0.15], [1.6, 3.1, 0.125]].map(p => fig(...p));
    const seg = [ps[0], ps[3]].flatMap((p, k) => Array.from({ length: k ? 8 : 4 }, (_, i) => { const x = p.x + (k ? 0.72 : 0.42); return K(B, i % 2 ? 0x90a8c8 : 0xffe060, box(x, -1.6 + p.H * i / (k ? 8 : 4), x + 0.1, -1.6 + p.H * (i + 1) / (k ? 8 : 4)), -0.05, 0.08); })), s4 = Array.from({ length: 4 }, (_, i) => K(B, i % 2 ? 0x90a8c8 : 0xffe060, box(-0.72, -1.6 + 1.5 * i / 4, -0.62, -1.6 + 1.5 * (i + 1) / 4), -0.05, 0.08));
    S.lab('20 weeks', V(X(20), Y, 0.1), 0.03, 0.2, [20, 50]); S.lab('Miscarriage: before 20 weeks', V(X(11), Y, 0.1), 0.06, 0.2, [-10, 55]); S.lab('Fetus', () => f.at(-0.3, 1.2), 0.04, 0.2, [170, -60]); S.lab('Viable from 22 to 24 weeks', V(X(23), Y, 0.1), 0.23, 0.4, [0, 55]); S.lab('Lungs: few air sacs, little surfactant', () => f.at(0.15, -0.05), 0.27, 0.4, [170, -110]);
    S.lab('Preterm: before 37 weeks', V(X(30.5), Y, 0.1), 0.42, 0.6, [-90, 55]); S.lab('Term: 37 to 42 weeks', V(X(39.5), Y, 0.1), 0.45, 0.6, [-10, -60]); S.lab('Post-term', V(X(43), Y, 0.1), 0.48, 0.6, [0, 55]);
    S.lab('Neonate: first 4 weeks', V(-1.3, -0.9, 0.15), 0.62, 0.8, [-60, -150]); S.lab('Infant: first year', V(1.3, -0.4, 0.15), 0.67, 0.8, [120, -80]); S.lab('Head: one quarter', V(-0.67, -0.28, 0.1), 0.7, 0.8, [50, -90]);
    ['Newborn', 'Child', 'Adolescent', 'Adult'].forEach((n, k) => S.lab(n, V(ps[k].x, -1.6 + ps[k].H * 0.45, 0.15), 0.81 + 0.02 * k, 1, [[-10, 110], [0, 140], [0, 190], [-30, 230]][k])); S.lab('1 of 4', V(-1.78, -0.72, 0.1), 0.91, 1, [-50, -90]); S.lab('1 of 8', V(2.37, 1.3, 0.1), 0.92, 1, [20, -50]);
    return (t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)); A.visible = i < 3; B.visible = i > 2; if (i < 3) { const w = i === 0 ? lerp(6, 19, ss(t, 0.02, 0.13)) : i === 1 ? lerp(19, 24, ss(t, 0.21, 0.28)) : lerp(24, 42.6, ss(t, 0.41, 0.52)), s = lerp(0.13, 0.56, Math.pow(Math.min(1, Math.max(0, (w - 5) / 35)), 0.9)); mk.position.x = X(w); f.G.scale.setScalar(s); f.G.position.set(0.1 * s, 0.4 - 0.1 * s, 0.1); f.hl(['lung'], 0); const ws = lerp(0.5, 0.86, Math.min(1, (w - 5) / 33)); if (wm.G) { wm.G.scale.set(ws, ws, 1); wm.G.position.y = 0.4; } zn.forEach((z) => { z.d.m.visible = t >= z.s && w > z.a; if (z.d.m.visible) z.d.set(box(X(z.a), Y - hb, X(Math.min(z.b, Math.max(w, z.a + 0.05))), Y + hb), -0.05, 0.05); }); }
      nb.G.visible = inf.G.visible = i === 3; s4.forEach(k => { k.mesh.visible = i === 3 && t > 0.69; }); if (i === 3) { pop(nb, ss(t, 0.6, 0.63)); pop(inf, ss(t, 0.65, 0.68)); } ps.forEach((p, k) => { p.G.visible = i === 4; if (i === 4) pop(p, ss(t, 0.8 + 0.02 * k, 0.82 + 0.02 * k)); }); seg.forEach(k => { k.mesh.visible = i === 4 && t > 0.9; }); };
  },
};
