/* ---------- 232. Microcephaly */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';
import { R, dots } from './_kit.js?v=e20';

export default {
  id: 'microceph', look: 'real', title: 'Microcephaly: too few neurons', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 6.8, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 6.8, 0, 0.2, 0], [0.24, -1.4, 0.6, 4.6, -1.2, 0.2, 0], [0.5, 1.4, 0.6, 4.6, 1.2, 0.2, 0], [0.74, 0.4, 0.8, 6.6, 0, 0.3, 0], [1, 0.4, 0.6, 6.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Progenitors set brain size', 'The size of the brain depends on how many times neural progenitor cells in the ventricular zone divide. Early on they divide symmetrically, each making two progenitors, so the pool grows exponentially before they switch to making neurons.'],
    [0.24, 'Primary microcephaly', 'In autosomal recessive primary microcephaly, mutations in genes for the centrosome and mitotic spindle, such as ASPM and WDR62, make progenitors switch too early to producing neurons. A few lost cycles of division produce a much smaller cortex, although its structure may be normal.'],
    [0.5, 'Destructive causes', 'Secondary microcephaly results from loss of cells or arrested growth: congenital infection with Zika virus, cytomegalovirus, rubella or toxoplasma, fetal alcohol exposure, maternal phenylketonuria, hypoxic injury and chromosomal disorders. Zika virus infects the progenitors directly and kills them.'],
    [0.74, 'Definition and outcome', 'Microcephaly is a head circumference more than two standard deviations below the mean for age and sex, and severe when more than three below. The forehead slopes and the scalp may be wrinkled. Most children have intellectual disability, and many have epilepsy or cerebral palsy; the outcome depends on the cause.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const hdM = M(0xe8c8b0, { bump: 0.4, op: 0.35, fade: true }), hA = ellip(hdM, V(-1.3, 0.3, 0), [1.0, 1.1, 1.0]), hB = ellip(hdM, V(1.3, 0.3, 0), [1.0, 1.1, 1.0]); g.add(hA, hB);
    const pM = M(0x8a60c0, { em: 0x503080, emI: 0.3 }), nM = M(0xf0a060, {});
    const gen = (cx, early) => dots(g, 64, pM, (i, t) => { const k = ss(t, 0.06, 0.4), lim = early ? 16 : 64; const n = Math.max(1, Math.min(lim, Math.floor(Math.pow(2, k * 6)))); const a = R(i + cx * 10) * 6.28, b = (R(i + 7 + cx * 10) - 0.5) * 2.4, r = 0.7 * Math.cbrt(n / 64) * Math.cbrt(R(i + 3)); return [V(cx + r * Math.cos(a) * Math.cos(b), 0.3 + r * Math.sin(b), r * Math.sin(a) * Math.cos(b)), i < n ? 0.07 : 0.0001]; });
    const A = gen(-1.3, false), B = gen(1.3, true);
    const brM = M(0xe0b0a8, { bump: 1.2, fade: true }), bA = ellip(brM, V(-1.3, 0.3, 0), [0.85, 0.85, 0.85]), bB = ellip(brM, V(1.3, 0.3, 0), [0.85, 0.85, 0.85]); g.add(bA, bB);
    const zM = M(0xff6060, { em: 0xc03030, emI: 0.7 }), zk = dots(g, 14, zM, (i, t) => [V(1.3 + 1.5 * Math.cos(i + t * 20) * (1 - ss(t, 0.5, 0.62)) + 0.4 * (R(i) - 0.5), 0.3 + 1.5 * Math.sin(i * 1.7 + t * 18) * (1 - ss(t, 0.5, 0.62)) + 0.4 * (R(i + 4) - 0.5), 0.3), 0.04 * win(t, 0.5, 0.74)]);
    S.lab('Normal: many rounds of symmetric division', V(-1.3, 1.2, 0), 0.06, 0.5, [-44, -10]);
    S.lab('Primary microcephaly: switch to neurons too early', V(1.3, 1.2, 0), 0.24, 0.5, [44, -10]);
    S.lab('Zika virus kills progenitors', V(1.3, 0.3, 0.4), 0.52, 0.74, [44, 10]);
    S.lab('Head circumference below -2 SD', () => hB.position.clone().add(V(0, 1.1 * hB.scale.y / 1.1, 0)), 0.76, 1, [44, -10]);
    return (t) => {
      A.set(t); B.set(t); zk.set(t); const br = ss(t, 0.4, 0.5); setOp(brM, br); A.mesh.visible = B.mesh.visible = br < 0.99;
      bA.scale.setScalar(0.85 * br + 0.01); bB.scale.setScalar(0.85 * br * 0.6 + 0.01);
      const sh = ss(t, 0.4, 0.5); hB.scale.set(1.0 - 0.4 * sh, 1.1 - 0.45 * sh, 1.0 - 0.4 * sh); hB.position.y = 0.3 - 0.1 * sh; setOp(hdM, 0.35);
    };
  },
};
