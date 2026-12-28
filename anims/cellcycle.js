/* ---------- 470. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e54';
import { grow, dots, R } from './_kit.js?v=e54';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e54';
import { finger, closed } from './_hsec.js?v=e54';
import { NC, star, spark, wire } from './_cord.js?v=e54';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e54';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e54';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e54';

export default {
  id: 'cellcycle', look: 'real', title: 'The cell cycle: G1, S, G2, M and the resting phase G0', ch: 'General embryology', sys: 'Early development', dur: 86, poster: 0.37,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9),
  steps: [
    [0, 'G1: the cell grows', 'The life of a dividing cell runs in a circle. In a typical human cell one turn takes about a day. After a division the cell is small. In the first phase, G1, it grows and makes proteins and organelles. Each chromosome is one long, loose thread of DNA.'],
    [0.2, 'S: the DNA is copied', 'S stands for synthesis. In this phase the cell copies all its DNA. Every thread is now double: two sister chromatids, held together at the centromere. The centrosome is copied as well. This takes about eight hours.'],
    [0.4, 'G2 and M', 'In the short phase G2 the cell checks its copies and makes the last proteins. G1, S and G2 together are the interphase. Then comes M, the mitosis. It takes only about one hour. The chromosomes become short and thick, the chromatids separate, and one cell becomes two.'],
    [0.6, 'Checkpoints', 'The cycle has gates, called checkpoints. One is at the end of G1, one at the end of G2 and one in the middle of mitosis. If the DNA is damaged, the gate stays closed until it is repaired. If repair is not possible, the cell dies. When the gates fail, cells divide without control, and this can lead to cancer.'],
    [0.8, 'G0: the resting phase', 'Many cells leave the circle in G1 and rest. This is G0. Most nerve cells and heart muscle cells stay there for life. Liver cells rest too, but they can come back and divide after an injury. In the early embryo the opposite is true: the cycles are very short, with almost no time for growth.'],
  ],
  build(S) {
    const g = S.root, C = [-1.15, 0.05], H = [11, 8, 4, 1.6], col = [0x5aa8e8, 0x58c078, 0xf0b040, 0xe05868], T = H.reduce((a, b) => a + b); let h = 0; const an = (u) => 90 - 360 * u, U = H.map(q => { const a = h / T; h += q; return [a, h / T]; });
    const dimc = new THREE.Color(0x505868), sec = U.map(([a, b], i) => { const m = matte(col[i]); K(g, m, band(1.12, 1.52, an(b) + 0.8, an(a) - 0.8, C[0], C[1]), -0.15, 0.1); return { m, c: new THREE.Color(col[i]) }; }), at = (u, r = 1.32) => [C[0] + r * Math.cos(an(u) * Math.PI / 180), C[1] + r * Math.sin(an(u) * Math.PI / 180)];
    const mk = ball(g, tissue(0xffffff, { em: 0xffffff, emI: 0.5 }), 0, 0, 0.2, 0.12), Q = new THREE.Group(); g.add(Q); const X0 = 1.75, cy = dyn(Q, 0xe8c8b8), nu = dyn(Q, 0xb088c0);
    const thr = [0, 1, 2, 3].map(k => { const c = k < 2 ? 0x4a90e0 : 0xe06888, P = Array.from({ length: 9 }, (_, j) => [-0.42 + 0.105 * j, 0.3 - 0.2 * k + 0.07 * Math.sin(j * 1.9 + k * 2)]); return [0, 1].map(s => wire(Q, matte(c), P.map(p => V(X0 + p[0], p[1] + s * 0.055, 0.12)), 0.022, 70)); }), cen = thr.map((_, k) => ball(Q, 0xffe860, X0, 0.33 - 0.2 * k + 0.07 * Math.sin(4 * 1.9 + k * 2), 0.15, 0.045)), cs = [0, 1].map(() => ball(Q, 0xf0a040, 0, 0, 0.12, 0.06));
    const cr = [0, 1, 2, 3].flatMap(k => [0, 1].map(s => ({ m: K(Q, k < 2 ? 0x4a90e0 : 0xe06888, rodP([[0, -0.055], [0, 0.055]], 0.05), 0.05, 0.16).mesh, k, s })));
    const gt = [[U[0][1], 0], [U[2][1], 1], [U[3][0] + (U[3][1] - U[3][0]) * 0.5, 2]].map(([u]) => { const a = an(u) * Math.PI / 180, G = new THREE.Group(); g.add(G); const m = matte(0xe04040); K(G, m, rodP([[C[0] + 1.02 * Math.cos(a), C[1] + 1.02 * Math.sin(a)], [C[0] + 1.68 * Math.cos(a), C[1] + 1.68 * Math.sin(a)]], 0.05), 0.1, 0.25); return { G, m }; });
    const L = new THREE.Group(); g.add(L); const nc = K(L, 0xd8b0d8, sh([[1.75, 1.25], [2.0, 1.02], [2.45, 1.2], [2.15, 0.8], [2.35, 0.45], [1.92, 0.6], [1.72, -0.05], [1.6, 0.6], [1.15, 0.45], [1.38, 0.82], [1.1, 1.18], [1.55, 1.02]], 140), -0.1, 0.05); ball(L, 0x8058a0, 1.74, 0.82, 0.05, 0.12); const lv = [[1.35, -1.0], [2.05, -1.0]].map(p => [K(L, 0xc87858, cellBox(p[0], p[1], 0.33, 0.33, 60), -0.1, 0.05), ball(L, 0x703848, p[0], p[1], 0.05, 0.12)]);
    const oa = arrow(g, 0xc8d0dc, [C[0] + 1.55, 0.55], [1.2, 0.75], 0.2, 0.035), ba = arrow(g, 0x58c078, [1.0, -0.95], [C[0] + 1.62, -0.45], 0.2, 0.035);
    const M = (i) => (U[i][0] + U[i][1]) / 2, lp = (i) => V(...at(M(i)), 0.12);
    [[0, 'G1: growth', [100, -110]], [1, 'S: DNA is copied', [-20, 110]], [2, 'G2: check', [-90, -60]], [3, 'M: mitosis', [-70, -60]]].forEach(([i, n, o]) => S.lab(n, lp(i), [0.02, 0.21, 0.41, 0.44][i], [0.2, 0.4, 0.6, 0.6][i], o));
    S.lab('One loose thread', V(X0 + 0.3, 0.28, 0.15), 0.06, 0.2, [70, -110]); S.lab('Two sister chromatids', V(X0 + 0.3, 0.3, 0.15), 0.3, 0.4, [60, -120]); S.lab('Centromere', () => cen[3].position.clone(), 0.32, 0.4, [10, 130]); S.lab('Two new cells', V(X0, 0.75, 0), 0.53, 0.6, [30, -60]);
    const gp = (u, r) => V(...at(u, r), 0.25); S.lab('End of G1', gp(U[0][1], 1.68), 0.62, 0.8, [80, 50]); S.lab('End of G2', gp(U[2][1], 1.68), 0.64, 0.8, [-80, -20]); S.lab('Middle of mitosis', gp(U[3][0] + (U[3][1] - U[3][0]) * 0.5, 1.68), 0.66, 0.8, [100, -20]); S.lab('Damaged DNA', V(X0 + 0.05, -0.05, 0.2), 0.68, 0.8, [30, 170]);
    S.lab('G0: resting', V(0.75, 0.67, 0.2), 0.83, 1, [20, -130]); S.lab('Nerve cell: rests for life', V(1.8, 0.82, 0.1), 0.85, 1, [40, -120]); S.lab('Liver cells: can come back', V(2.05, -1.0, 0.05), 0.89, 1, [-10, 80]);
    const brk = ball(Q, tissue(0xff4030, { em: 0xff3020, emI: 0.9 }), X0 + 0.05, -0.05, 0.2, 0.085);
    return (t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)); const u = i === 0 ? lerp(0.01, U[0][1] - 0.02, ss(t, 0.02, 0.17)) : i === 1 ? lerp(U[1][0], U[1][1] - 0.01, ss(t, 0.21, 0.33)) : i === 2 ? (t < 0.44 ? lerp(U[2][0], U[2][1], ss(t, 0.41, 0.44)) : lerp(U[3][0], U[3][1] - 0.005, ss(t, 0.44, 0.54))) : i === 3 ? U[0][1] - 0.025 : lerp(0.02, 0.21, ss(t, 0.8, 0.84)); const p = at(u); mk.position.set(p[0], p[1], 0.2); mk.visible = !(i === 4 && t > 0.85);
      sec.forEach((s, k) => { const on = i > 2 || (i === 2 ? (t < 0.44 ? k === 2 : k === 3) : k === i); s.m.color.copy(s.c); if (!on) s.m.color.lerp(dimc, 0.6); });
      const mt = i === 2 ? ss(t, 0.44, 0.47) : 0, dv = i === 2 ? ss(t, 0.49, 0.53) : 0; Q.visible = i < 4; const r = i === 0 ? lerp(0.7, 0.92, ss(t, 0.02, 0.15)) : 0.95;
      const q = dv; cy.set(q < 0.02 ? oval(X0, 0, r * 0.98, r, 0, 90) : sh(Array.from({ length: 40 }, (_, k) => { const a = k / 40 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = 1 - 0.93 * q * Math.exp(-s * s * 14); return [X0 + r * 0.9 * c * n * lerp(1, 0.85, q), s * r * lerp(1, 1.3, q)]; }), 160), -0.4, -0.2);
      nu.m.visible = mt < 0.5; if (nu.m.visible) nu.set(oval(X0, 0, 0.62, 0.58, 0, 80), -0.25, 0.02); const cp = i === 0 || i === 3 ? 0 : i === 1 ? ss(t, 0.23, 0.32) : 1; thr.forEach(([a, b]) => { a.visible = mt < 0.5; grow(b, cp); b.visible = cp > 0.02 && mt < 0.5; }); cen.forEach(c => { c.visible = mt < 0.5; });
      cr.forEach(({ m, k, s }) => { m.visible = mt >= 0.5; const y = (s ? 1 : -1) * lerp(0.05, 0.62, dv); m.position.set(X0 + (k - 1.5) * 0.27, y, 0.05); m.rotation.z = Math.PI / 2; }); cs[0].position.set(X0 + (mt ? 0 : -0.1), lerp(0.75, lerp(0.8, 1.02, dv), mt), 0.12); cs[1].position.set(X0 + 0.08 * (1 - mt), lerp(0.75, lerp(-0.8, -1.02, dv), mt), 0.12); cs[1].visible = cp > 0.5;
      brk.visible = i === 3 && t > 0.66; if (brk.visible) brk.scale.setScalar(1 + 0.2 * Math.sin(t * 300)); gt.forEach((d, k) => { d.G.visible = i === 3 && t > 0.62 + 0.02 * k; }); L.visible = i === 4; if (i === 4) { L.visible = t > 0.83; } oa.visible = i === 4 && t > 0.82; ba.visible = i === 4 && t > 0.89; };
  },
};
