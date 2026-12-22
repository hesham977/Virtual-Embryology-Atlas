/* ---------- 216. Congenital pulmonary airway malformation */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';
import { R, dots } from './_kit.js?v=e20';

export default {
  id: 'ccam', look: 'real', title: 'Congenital pulmonary airway malformation', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.55,
  cam: [0.4, 0.6, 6.8, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 6.8, 0, 0, 0], [0.24, 1.6, 0.2, 4.6, 0.9, -0.3, 0], [0.5, 0.2, 0.8, 6.4, 0, 0, 0], [0.74, -1.2, 0.4, 5.6, 0.2, -0.2, 0], [1, 0.4, 0.6, 6.8, 0, 0, 0]]),
  steps: [
    [0, 'Branching of the airways', 'The lung buds branch repeatedly into bronchi and bronchioles during the pseudoglandular period, from the fifth to the sixteenth week. Branching is controlled by signals between the endoderm of the bud and the surrounding mesenchyme.'],
    [0.24, 'Overgrowth of bronchioles', 'In a congenital pulmonary airway malformation a part of a lobe is replaced by an overgrowth of terminal bronchiole-like tissue. It forms cysts of varying size, which connect to the airway, while normal alveoli are missing in that area. It usually affects one lobe.'],
    [0.5, 'Effects before birth', 'Most are found on the routine mid-pregnancy scan. Many shrink later in pregnancy, but a large lesion pushes the heart and mediastinum to the other side, compresses the oesophagus causing polyhydramnios, and can cause fetal hydrops. Its volume relative to head size predicts this risk.'],
    [0.74, 'After birth', 'Large lesions cause breathing difficulty at birth; others are silent but can become infected and carry a small risk of malignancy. Most are removed by lobectomy in infancy. A feeding artery from the aorta suggests a sequestration instead.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const trM = M(0xe8d0c0, { bump: 0.3 }), tr = tube([V(0, 2.4, 0), V(0, 1.2, 0)], 0.14, trM, 10); g.add(tr);
    const brL = tube([V(0, 1.2, 0), V(-0.6, 0.6, 0), V(-1.1, -0.2, 0)], 0.09, trM, 14), brR = tube([V(0, 1.2, 0), V(0.6, 0.6, 0), V(1.1, -0.2, 0)], 0.09, trM, 14); g.add(brL, brR);
    const lgM = M(0xd8909a, { bump: 0.6, op: 0.6, fade: true }), lL = ellip(lgM, V(-1.3, -0.1, 0), [0.85, 1.6, 0.8]), lR = ellip(lgM, V(1.3, -0.1, 0), [0.85, 1.6, 0.8]); g.add(lL, lR);
    const htM = M(0x8e2830, { bump: 0.6 }), ht = ellip(htM, V(0.2, -0.8, 0.5), [0.6, 0.65, 0.5]); g.add(ht);
    const cyM = M(0xf0d0c8, { op: 0.75, fade: true, bump: 0.3 });
    const cy = dots(g, 22, cyM, (i, t) => { const k = ss(t, 0.26 + 0.005 * i, 0.4 + 0.005 * i), gr = 1 + 0.7 * ss(t, 0.5, 0.6) * (1 - 0.3 * ss(t, 0.8, 0.95)); return [V(-1.35 + 0.9 * (R(i) - 0.5) * gr, -0.7 + 1.1 * (R(i + 30) - 0.5) * gr, 0.5 * (R(i + 60) - 0.5)), (0.1 + 0.2 * R(i + 90)) * k * gr]; });
    const br2 = [...Array(8)].map((_, i) => { const a = -0.8 + 0.2 * i, m = tube([V(i < 4 ? -1.1 : 1.1, -0.2, 0), V((i < 4 ? -1 : 1) * (1.2 + 0.3 * Math.cos(a)), -0.2 - 0.9 * Math.abs(Math.sin(a + 0.6)), 0.3 * Math.sin(a * 3))], 0.04, trM, 8); g.add(m); return m; });
    S.lab('Branching bronchial tree', V(1.2, -0.6, 0), 0.02, 0.24, [44, 10]);
    S.lab('Cysts of bronchiolar tissue', V(-1.35, -0.7, 0.4), 0.26, 0.74, [-44, 10]);
    S.lab('Heart pushed across', () => ht.position, 0.5, 0.74, [44, 10]);
    S.lab('Treated by lobectomy', V(-1.35, -0.7, 0.4), 0.78, 1, [-44, -10]);
    return (t) => {
      const sh = ss(t, 0.5, 0.62) * (1 - ss(t, 0.8, 0.95)); ht.position.set(0.2 + 0.6 * sh, -0.8, 0.5); lR.scale.set(0.85 - 0.25 * sh, 1.6 - 0.2 * sh, 0.8); lR.position.x = 1.3 + 0.2 * sh;
      setOp(lgM, 0.6); setOp(cyM, 0.75 * ss(t, 0.24, 0.3) * (1 - ss(t, 0.86, 0.96))); cy.set(t);
    };
  },
};
