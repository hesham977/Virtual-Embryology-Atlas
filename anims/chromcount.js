/* ---------- 471. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e56';
import { grow, dots, R } from './_kit.js?v=e56';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e56';
import { finger, closed } from './_hsec.js?v=e56';
import { NC, star, spark, wire } from './_cord.js?v=e56';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e56';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e56';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e56';

export default {
  id: 'chromcount', look: 'real', title: 'Counting chromosomes and DNA in mitosis and meiosis', ch: 'General embryology', sys: 'Early development', dur: 88, poster: 0.35,
  cam: [0, 0, 6, 0, 0, 0], view: still(7),
  steps: [
    [0, 'Count the centromeres', 'A body cell has forty-six chromosomes: twenty-three from the father, blue, and twenty-three from the mother, red. Here four of them stand for all forty-six. The rule is simple. To count chromosomes, count the centromeres. Now each chromosome has one chromatid, so there are also forty-six pieces of DNA.'],
    [0.2, 'After copying: 46 and 92', 'Before a division the DNA is copied. Now every chromosome has two chromatids, but still one centromere. So the number of chromosomes stays forty-six, while the DNA has doubled to ninety-two pieces. This is the point that students most often get wrong.'],
    [0.4, 'Mitosis: 46 and 46', 'In mitosis the centromeres split, and each chromatid becomes a chromosome of its own. Each daughter cell receives forty-six chromosomes with one chromatid each. So the number is the same as at the beginning. Such a cell is called diploid.'],
    [0.6, 'Meiosis one: 23 and 46', 'In the first division of meiosis the centromeres do not split. The two partners of each pair separate. Each daughter cell has only twenty-three chromosomes, but each of them still has two chromatids. So it holds forty-six pieces of DNA. The number of chromosomes is halved here.'],
    [0.8, 'Meiosis two: 23 and 23', 'In the second division the centromeres split. Each gamete now has twenty-three chromosomes with one chromatid each. It is haploid. At fertilization twenty-three and twenty-three come together, and the zygote has forty-six again.'],
  ],
  build(S) {
    const g = S.root, FA = 0x4a90e0, MO = 0xe05878; const CR = (G, x, y, len, c, two, s = 1) => { const E = new THREE.Group(); E.position.set(x, y, 0.1); E.scale.setScalar(s); G.add(E); const m = matte(c), L = len, w = 0.085, mk = () => { const q = new THREE.Group(); E.add(q); return q; }, a = mk(), b = mk(); const arm = [a, b].map(q => [[[0, 0.0], [0, L * 0.45]], [[0, 0.0], [0, -L * 0.55]]].map(P => { const e = new THREE.Group(); q.add(e); K(e, m, rodP(P, w), -0.05, 0.08); return e; })); const n1 = ball(E, 0xffe860, 0, 0, 0.1, 0.075); const set = (k) => { a.position.x = -0.05 * k; b.position.x = 0.05 * k; arm.forEach((q, j) => { const s = j ? -1 : 1; q[0].rotation.z = 0.2 * s * k; q[1].rotation.z = -0.2 * s * k; }); b.visible = k > 0.02; }; set(two); return { E, set, n1 }; };
    const cell = (G, x, y, r, r2 = r) => { K(G, 0xe8d0c4, oval(x, y, r, r2, 0, 90), -0.35, -0.2); K(G, 0xc8a0cc, oval(x, y, r * 0.86, r2 * 0.86, 0, 90), -0.25, -0.12); };
    const G = Array.from({ length: 5 }, () => { const e = new THREE.Group(); g.add(e); return e; }), CX = -1.25; const L = 0.86, SH = 0.5, set4 = (q, x, y, two, s = 1) => [CR(q, x - 0.75 * s, y, L, FA, two, s), CR(q, x - 0.24 * s, y, L, MO, two, s), CR(q, x + 0.27 * s, y, SH, FA, two, s), CR(q, x + 0.7 * s, y, SH, MO, two, s)];
    cell(G[0], CX, 0, 1.3); set4(G[0], CX, 0, 0); cell(G[1], CX, 0, 1.3); const s1 = set4(G[1], CX, 0, 0);
    [-0.98, 0.98].forEach(y => { cell(G[2], CX, y, 1.12, 0.88); }); const m2 = [0.98, -0.98].map(y => set4(G[2], CX, y, 0, 0.9));
    [-0.98, 0.98].forEach(y => { cell(G[3], CX, y, 1.0, 0.88); }); CR(G[3], CX - 0.35, 0.98, L, FA, 1); CR(G[3], CX + 0.35, 0.98, SH, MO, 1); CR(G[3], CX - 0.35, -0.98, L, MO, 1); CR(G[3], CX + 0.35, -0.98, SH, FA, 1);
    [[-1.95, 1.0, FA, MO], [-0.5, 1.0, FA, MO], [-1.95, -1.0, MO, FA], [-0.5, -1.0, MO, FA]].forEach(([x, y, a, b]) => { cell(G[4], x, y, 0.66, 0.8); CR(G[4], x - 0.2, y, L * 0.92, a, 0); CR(G[4], x + 0.22, y, SH, b, 0); });
    const YB = -1.45, bx = [1.15, 2.1], un = 1.3 / 46, bars = [dyn(g, 0xffd850), dyn(g, 0x70c8a0)]; K(g, 0x586070, box(0.7, YB - 0.06, 2.6, YB), -0.1, 0.15); [23, 46, 92].forEach(n => K(g, 0x485060, box(0.7, YB + n * un - 0.006, 2.6, YB + n * un + 0.006), -0.2, -0.15));
    const N = [[46, 46], [46, 92], [46, 46], [23, 46], [23, 23]], W = [0, 0.2, 0.4, 0.6, 0.8, 1]; N.forEach(([a, b], i) => { S.lab(`Chromosomes: ${a}`, V(bx[0], YB + a * un, 0.1), W[i] + 0.05, W[i + 1], [-20, -55]); S.lab(`DNA pieces: ${b}`, V(bx[1], YB + b * un, 0.1), W[i] + (i === 1 ? 0.09 : 0.06), W[i + 1], [20, b > 80 ? -20 : -95]); });
    S.lab('From the father', V(CX - 0.75, 0.3, 0.2), 0.02, 0.2, [-60, -130]); S.lab('From the mother', V(CX - 0.24, -0.4, 0.2), 0.03, 0.2, [-60, 150]); S.lab('Centromere', V(CX + 0.27, 0, 0.2), 0.07, 0.2, [40, 160]); S.lab('Two chromatids', V(CX - 0.75, 0.3, 0.2), 0.3, 0.4, [-60, -130]); S.lab('Still one centromere', V(CX + 0.27, 0, 0.2), 0.32, 0.4, [40, 160]); S.lab('Two diploid cells', V(CX, 0.25, 0), 0.46, 0.6, [-190, 10]); S.lab('Partners are separated', V(CX - 0.35, 1.2, 0.2), 0.64, 0.8, [-120, -40]); S.lab('Still two chromatids', V(CX - 0.35, -1.2, 0.2), 0.66, 0.8, [-120, 50]); S.lab('Haploid gametes', V(-1.95, 0.3, 0), 0.84, 1, [-50, 40]);
    return (t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)); G.forEach((e, k) => { e.visible = k === i; }); s1.forEach(c => c.set(ss(t, 0.22, 0.3))); const p = N[Math.max(0, i - 1)], n = N[i], a = i ? ss(t, W[i] + 0.03, W[i] + 0.09) : ss(t, 0.02, 0.06); bars.forEach((b, k) => { const v = i ? lerp(p[k], n[k], a) : n[k] * a; b.m.visible = v > 0.5; if (v > 0.5) b.set(box(bx[k] - 0.24, YB, bx[k] + 0.24, YB + v * un), -0.1, 0.12); }); if (i === 2) { const d = ss(t, 0.4, 0.45); m2.flat().forEach(c => { c.E.position.y = c.E.position.y; }); G[2].scale.y = lerp(0.62, 1, d); } else G[2].scale.y = 1; };
  },
};
