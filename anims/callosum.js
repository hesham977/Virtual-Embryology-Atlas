/* ---------- 108. Commissures and agenesis of the corpus callosum */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e34';

export default {
  id: 'callosum', look: 'real', title: 'The commissures and agenesis of the corpus callosum', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.36,
  cam: [0.4, 2.0, 5.4, 0, 0.4, 0], view: keyCam([[0, 0.4, 2.4, 5.2, 0, 0.4, 0], [0.24, 0.6, 3.4, 4.0, 0, 0.4, 0], [0.48, 0.4, 1.4, 5.4, 0, 0.4, 0], [0.72, 0.6, 2.6, 4.4, 0, 0.4, 0], [1, 0.4, 2.4, 5.2, 0, 0.4, 0]]),
  steps: [
    [0, 'Connecting the hemispheres', 'Commissural fibres cross the midline through the lamina terminalis, the rostral wall of the forebrain. The anterior commissure and the hippocampal commissure form first; the corpus callosum appears around week 10 and grows backward to its full length by about week 20.'],
    [0.24, 'The corpus callosum', 'The corpus callosum becomes the largest commissure, linking matching areas of the two cerebral cortices and allowing them to share information.'],
    [0.48, 'Agenesis', 'In agenesis of the corpus callosum the fibres fail to cross. They form longitudinal bundles along the medial walls of the hemispheres, and the lateral ventricles are widely separated with enlarged posterior horns, which can be seen on prenatal ultrasound.'],
    [0.72, 'Variable effects', 'Isolated agenesis may cause few symptoms, but it is often part of syndromes and accompanied by other brain anomalies, epilepsy and learning difficulties. Partial agenesis usually affects the posterior part, the last to form.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const hM = M(0xe6c4b8, { bump: 0.9, coat: 0.6, op: 0.55, fade: true }), hL = ellip(hM, V(-0.75, 0.4, 0), [0.72, 0.85, 1.6]), hR = ellip(hM, V(0.75, 0.4, 0), [0.72, 0.85, 1.6]); g.add(hL, hR);
    const ccM = M(0xf8f4ec, { bump: 0.3, coat: 0.5 }), cc = []; for (let i = 0; i < 14; i++) { const z = 0.9 - i * 0.14; const f = tube([V(-0.6, 0.5, z), V(0, 0.32, z), V(0.6, 0.5, z)], 0.05, ccM, 12); g.add(f); cc.push(f); }
    const acM = M(0xf8f4ec, { coat: 0.5 }), ac = tube([V(-0.5, -0.05, 1.05), V(0, -0.12, 1.1), V(0.5, -0.05, 1.05)], 0.05, acM, 12); g.add(ac);
    const pbM = M(0xf8f4ec, { coat: 0.5, fade: true }), pb = [tube([V(-0.2, 0.45, 1.0), V(-0.22, 0.45, -0.9)], 0.07, pbM, 12), tube([V(0.2, 0.45, 1.0), V(0.22, 0.45, -0.9)], 0.07, pbM, 12)]; pb.forEach(p => g.add(p));
    const vM = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25 }), vL = ellip(vM, V(), [0.12, 0.18, 0.9]), vR = ellip(vM, V(), [0.12, 0.18, 0.9]); g.add(vL, vR);
    S.lab('Anterior commissure', V(0.5, -0.05, 1.15), 0.02, 0.24, [44, 10]);
    S.lab('Corpus callosum grows backward', V(0.6, 0.55, 0.0), 0.06, 0.48, [44, -10]);
    S.lab('Longitudinal (Probst) bundles', V(0.22, 0.6, 0.2), 0.5, 0.72, [44, -10]);
    S.lab('Widely separated ventricles', V(-0.55, 0.25, -0.6), 0.52, 0.72, [-44, 10]);
    return (t) => {
      const gr = ss(t, 0.04, 0.3), ag = ss(t, 0.48, 0.56) * (1 - ss(t, 0.94, 1));
      cc.forEach((f, i) => { f.visible = gr > i / cc.length && ag < 0.5; });
      setOp(pbM, ag); vL.position.set(lerp(-0.35, -0.6, ag), 0.25, -0.1); vR.position.set(lerp(0.35, 0.6, ag), 0.25, -0.1);
      vL.scale.set(0.12, 0.18, 0.9); vR.scale.set(0.12, 0.18, 0.9);
    };
  },
};
