/* ---------- 257. Pulmonary agenesis, aplasia and hypoplasia */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e29';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e29';

export default {
  id: 'pulmagenesis', look: 'real', title: 'Pulmonary agenesis, aplasia and hypoplasia', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0, 0], [0.24, -1.6, 1.0, 4.6, -0.6, 0.3, 0], [0.5, 0.4, 0.6, 6.4, 0, 0, 0], [0.74, 1.6, 0.4, 5.6, 0.3, -0.3, 0], [1, 0.4, 0.6, 7.0, 0, 0, 0]]),
  steps: [
    [0, 'Two lung buds', 'At the end of the fourth week the respiratory diverticulum divides into right and left bronchial buds. Each bud then branches into the bronchial tree of its lung under the influence of the surrounding mesenchyme, with FGF10 as a key signal.'],
    [0.24, 'Three degrees of failure', 'If one bud never forms there is pulmonary agenesis: no bronchus, lung or pulmonary artery on that side. In aplasia a short, blind-ending bronchus forms with no lung beyond it. In hypoplasia the lung is present but has too few airways and alveoli.'],
    [0.5, 'The other lung compensates', 'The remaining lung grows large and herniates across the midline, and the heart and mediastinum shift toward the empty side. The chest wall on the affected side is flat and small.'],
    [0.74, 'Presentation', 'Some are found incidentally; others present with breathing difficulty, recurrent infections or as an absent lung on the X-ray mistaken for collapse. Right-sided agenesis has a worse outlook because the heart rotates and can kink the trachea and great vessels. Associated heart, skeletal and VACTERL anomalies are common.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const trM = M(0xe8d0c0, { bump: 0.3 }), tr = tube([V(0, 2.4, 0), V(0, 1.2, 0)], 0.14, trM, 10); g.add(tr);
    const brL = tube([V(0, 1.2, 0), V(0.6, 0.6, 0), V(1.1, -0.2, 0)], 0.09, trM, 14); g.add(brL);
    const stM = M(0xe8d0c0, { bump: 0.3, fade: true }), stump = tube([V(0, 1.2, 0), V(-0.35, 0.85, 0)], 0.09, stM, 8); g.add(stump); const rbM = M(0xe8d0c0, { bump: 0.3, fade: true }), brR = tube([V(-0.3, 0.9, 0), V(-0.6, 0.6, 0), V(-1.1, -0.2, 0)], 0.085, rbM, 14); g.add(brR);
    const lgM = M(0xd8909a, { bump: 0.7 }), lL = ellip(lgM, V(1.3, -0.1, 0), [0.85, 1.6, 0.8]); g.add(lL);
    const rgM = M(0xd8909a, { bump: 0.7, fade: true }), lR = ellip(rgM, V(-1.3, -0.1, 0), [0.85, 1.6, 0.8]); g.add(lR);
    const ht = ellip(M(0x8e2830, { bump: 0.6 }), V(0.2, -0.8, 0.5), [0.6, 0.65, 0.5]); g.add(ht);
    const cw = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 3.6, 48, 1, true), M(0xf0d0c0, { op: 0.07, fade: true })); cw.scale.z = 0.55; cw.position.y = 0.2; g.add(cw);
    S.lab('Right and left bronchial buds', V(0, 1.2, 0), 0.02, 0.24, [44, -10]);
    S.lab('Aplasia: blind bronchial stump', V(-0.35, 0.85, 0), 0.26, 0.5, [-44, -10]);
    S.lab('Remaining lung enlarges and crosses the midline', () => lL.position, 0.5, 0.74, [44, -10]);
    S.lab('Heart shifts to the empty side', () => ht.position, 0.52, 1, [44, 10]);
    return (t) => {
      const a = ss(t, 0.26, 0.4), c = ss(t, 0.46, 0.62);
      setOp(rgM, 1 - a); lR.scale.set(0.85 * (1 - 0.6 * a) + 0.01, 1.6 * (1 - 0.5 * a), 0.8); setOp(stM, 1); setOp(rbM, 1 - a);
      lL.scale.set(0.85 + 0.45 * c, 1.6 + 0.15 * c, 0.8 + 0.1 * c); lL.position.x = 1.3 - 0.55 * c; ht.position.x = 0.2 - 1.0 * c; cw.scale.x = 1 - 0.08 * c;
    };
  },
};
