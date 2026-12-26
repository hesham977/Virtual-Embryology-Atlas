/* ---------- 312. Meiosis (two pairs of chromosomes drawn for clarity) */
import * as THREE from 'three';
import { V, M, ss, setOp, lerp, tissue, ball, win } from '../anim.js?v=e34';
import { holdCam, Rod, chromatid, cellSkin } from './_repro.js?v=e34';
const BL = 0x4a78d8, RE = 0xd84a58;

export default {
  id: 'meiosis', look: 'real', title: 'Meiosis: crossing over, reduction and four different gametes', ch: 'General embryology', sys: 'Early development', dur: 88, poster: 0.32,
  cam: [0, 0.4, 5, 0, 0, 0], view: holdCam([[0, 0.3, 0.4, 4.6, 0, 0, 0], [0.18, 0.1, 0.2, 3.4, 0, 0.1, 0], [0.36, 0.5, 0.4, 4.8, 0, 0, 0], [0.54, 0.2, 0.5, 5.6, 0, 0, 0], [0.7, 0, 0.6, 7.6, 0, 0, 0], [0.86, 0, 0.6, 8.6, 0, 0, 0], [1, 0.2, 0.6, 8.8, 0, 0, 0]]),
  steps: [
    [0, 'Meiosis I: homologues pair', 'Meiosis happens only in germ cells. It is made of two divisions after a single copying of DNA. In prophase of the first division the homologous chromosomes, one from the father, drawn in blue, and one from the mother, drawn in red, lie side by side. This pairing is called synapsis, and each pair is a tetrad of four chromatids.'],
    [0.18, 'Crossing over', 'Still in prophase one, chromatids that are not sisters break and exchange pieces at points called chiasmata. This is crossing over. Genes of the father and the mother are now mixed on the same chromosome, so no two gametes carry exactly the same set.'],
    [0.36, 'Independent assortment', 'In metaphase one the pairs, not single chromosomes, line up on the equator. Each pair turns to the poles by chance, independently of the others. With twenty-three pairs, this alone gives two to the power of twenty-three, about eight point four million, possible combinations.'],
    [0.54, 'Anaphase I: the reduction division', 'In anaphase one the homologous chromosomes separate, but the centromeres do not split. Each daughter cell receives twenty-three chromosomes, and each of these still has two chromatids. The number is halved here, and this is why the first division is called the reduction division.'],
    [0.7, 'Meiosis II', 'The second division follows without any new copying of DNA. It resembles a mitosis: the centromeres split, and the sister chromatids separate. Each of the four final cells has twenty-three single chromosomes.'],
    [0.86, 'Mitosis and meiosis compared', 'Mitosis is one division in body cells, and gives two identical cells with forty-six chromosomes. Meiosis is two divisions in germ cells, and gives cells with twenty-three chromosomes that all differ. In the male it gives four sperm. In the female it gives one large oocyte and small polar bodies.'],
  ],
  build(S) {
    const g = S.root, W = new THREE.Group(), Q = new THREE.Group(); g.add(W, Q);
    const mM = () => M(0xc4dcf4, { op: 0.13, fade: true, rough: 0.15 }), m1 = mM(), m2 = mM(), c1 = cellSkin(W, m1), c2 = [-1, 1].map(() => cellSkin(W, m2, 'y'));
    // pair 0: long; pair 1: short, turned the other way round at the equator (independent assortment)
    const P = [[0.95, 0.42], [0.6, -0.5]].map(([l, y], k) => ({ l, y, k, H: [-1, 1].map(s => { const pat = (k === 0) === (s < 0), G = new THREE.Group(); W.add(G); return { G, s, pat, c: [chromatid(G, pat ? BL : RE, l, -1), chromatid(G, pat ? BL : RE, l, 1)] }; }) }));
    const kf = tissue(0xa8e0c0, { fade: true, op: 0.85 }), cenM = tissue(0x50c890, { fade: true }), cen = [-1, 1].map(() => { const m = ball(0.08, cenM); W.add(m); return m; }), rods = Array.from({ length: 4 }, () => new Rod(W, kf, 0.014)), cen2 = Array.from({ length: 4 }, () => { const m = ball(0.07, cenM); W.add(m); return m; }), rod2 = Array.from({ length: 8 }, () => new Rod(W, kf, 0.012));
    // result of a mitosis, for the comparison
    const qm = mM(), qs = [-1, 1].map(s => { const c = cellSkin(Q, qm); c.userData.set(0.75, 0, 1); c.position.set(0, s * 0.95, 0); [[BL, 0.7, -0.3, 0.1], [RE, 0.7, -0.08, -0.1], [BL, 0.45, 0.15, 0.1], [RE, 0.45, 0.33, -0.05]].forEach(([h, l, x, z]) => { const G = new THREE.Group(); G.position.set(x, s * 0.95, z); Q.add(G); chromatid(G, h, l, -1); }); return c; }); Q.position.x = -3.1;
    const at = (k, h, y = 0) => () => W.localToWorld(P[k].H[h].G.position.clone().add(V(0, y, 0.05)));
    S.lab('From the father', at(0, 0, 0.3), 0.03, 0.18, [-60, -40]); S.lab('From the mother', at(0, 1, 0.3), 0.03, 0.18, [60, -40]); S.lab('Tetrad: four chromatids', at(1, 1, -0.1), 0.06, 0.18, [70, 30]);
    S.lab('Chiasma', V(0, 0.72, 0.08), 0.23, 0.36, [80, -20]); S.lab('Exchanged pieces', at(0, 0, 0.42), 0.29, 0.36, [-80, -20]);
    S.lab('Pairs on the equator', V(0, 0.95, 0), 0.41, 0.54, [40, -40]); S.lab('Each pair turns by chance', at(1, 1, 0), 0.42, 0.54, [70, 40]);
    S.lab('Whole chromosomes separate', at(0, 1, 0.2), 0.6, 0.7, [50, -70]); S.lab('Centromere does not split', at(0, 0, 0), 0.6, 0.7, [-60, -60]);
    S.lab('Sister chromatids separate', () => W.localToWorld(V(1.45, 0.75, 0)), 0.78, 0.86, [70, -20]); S.lab('Four cells, 23 single chromosomes each', () => W.localToWorld(V(-1.4, -1.0, 0)), 0.8, 0.86, [-40, 90]);
    S.lab('Mitosis: 2 identical cells, 46', V(-3.1, 1.7, 0), 0.89, 1, [-10, -20]); S.lab('Meiosis: 4 different cells, 23', () => W.localToWorld(V(0, 1.75, 0)), 0.89, 1, [10, -20]);
    return (t) => { const pa = ss(t, 0.02, 0.1), x = ss(t, 0.24, 0.29), nr = win(t, 0.19, 0.3, 0.04), al = ss(t, 0.36, 0.44), an = ss(t, 0.54, 0.64), cy = ss(t, 0.62, 0.69), pr = ss(t, 0.71, 0.75), a2 = ss(t, 0.75, 0.8), cy2 = ss(t, 0.78, 0.84), cmp = ss(t, 0.86, 0.9);
      const X = lerp(0, 1.05, an) + 0.4 * cy; c1.userData.set(lerp(1.35, 1.12, an), 0.72 * an + 0.45 * cy, lerp(1, 0.001, cy)); c1.visible = pr < 0.5; setOp(m1, 1); c2.forEach((c, i) => { c.visible = pr >= 0.5; c.position.x = (i ? 1 : -1) * 1.45; c.userData.set(lerp(1.12, 0.84, a2), 0.45 * a2 + 0.45 * cy2, lerp(1, 0.001, cy2)); }); setOp(m2, 1);
      P.forEach(({ y, k, H, l }) => H.forEach(({ G, s, pat, c }) => { const x0 = lerp(0.62, 0.17, pa); G.position.set(s * (lerp(x0, 0.2, al) + X), lerp(lerp(y * 1.1, y, pa), y * 0.95, al) * (1 - 0.35 * pr), 0); G.rotation.z = 0; G.rotation.y = 0;
          c.forEach((q, j) => { const inner = (j ? 1 : -1) === -s; q.tm.color.copy(q.bm.color); if (inner) q.tm.color.copy(q.bm.color).lerp((s < 0 ? H[1] : H[0]).c[0].bm.color, x); q.tip.position.set(inner ? -s * 0.12 * nr : 0, 0, inner ? s * 0.05 * nr : 0);
            q.G.position.set(0, 0, 0); if (pr > 0) { const up = j ? 1 : -1; q.G.rotation.z = lerp(0, Math.PI / 2, pr); q.G.position.set((k ? 0.25 : -0.2) * pr - s * 0.0, up * (0.02 * pr + a2 * 0.55 + 0.38 * cy2) - (G.position.y) * pr, 0); if (k === 0) q.G.position.z = 0.12 * pr; else q.G.position.z = -0.12 * pr; } else q.G.rotation.z = 0; }); }));
      const f1 = ss(t, 0.38, 0.43) * (1 - ss(t, 0.63, 0.67)), pX = 1.15 + 0.5 * an; cen.forEach((m, i) => { m.position.set((i ? 1 : -1) * pX, 0, 0); m.visible = f1 > 0.02; m.scale.setScalar(0.08 * f1 + 0.001); }); let n = 0; P.forEach(({ H }) => H.forEach(({ G, s }) => rods[n++].set(cen[s < 0 ? 0 : 1].position, G.position, 0.014 * f1)));
      const f2 = ss(t, 0.735, 0.755) * (1 - ss(t, 0.81, 0.83)); n = 0; cen2.forEach((m, i) => { const s = i % 2 ? 1 : -1, u = i < 2 ? 1 : -1; m.position.set(s * 1.45, u * (0.85 + 0.45 * a2), 0); m.visible = f2 > 0.02; m.scale.setScalar(0.07 * f2 + 0.001); [-0.2, 0.25].forEach((dx, k) => rod2[n++].set(m.position, V(s * 1.45 + dx, u * (0.02 + 0.55 * a2 + 0.38 * cy2), k ? -0.12 : 0.12), 0.012 * f2)); });
      setOp(cenM, 1); setOp(kf, 1); W.position.x = 1.3 * cmp; Q.visible = cmp > 0.05; Q.scale.setScalar(Math.max(0.001, cmp)); setOp(qm, cmp); };
  },
};
