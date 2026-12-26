/* ---------- 82. Fetal alcohol spectrum disorder */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e34';
import { face } from './_kit.js?v=e34';

export default {
  id: 'fas', look: 'real', title: 'Fetal alcohol syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.5,
  cam: [0.6, 0.4, 6.0, 0, 0.2, 0], view: keyCam([[0, 0.8, 0.4, 6.4, 0, 0.2, 0], [0.22, 0.2, 0.6, 4.6, 0, 0.4, 0], [0.42, 0.3, -0.3, 3.4, 0, -0.35, 0], [0.62, 2.4, 0.6, 5.4, 0, 0.3, 0], [0.82, 0.6, 1.4, 6.0, 0, 0.4, 0], [1, 0.8, 0.4, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Alcohol is a teratogen', 'Alcohol crosses the placenta freely. It damages neural crest cells and the developing brain, and interferes with the midline signalling that shapes the face. There is no known safe amount or safe time to drink in pregnancy.'],
    [0.22, 'The eyes', 'A characteristic sign is short palpebral fissures, the eye openings, often with epicanthic folds and a low nasal bridge.'],
    [0.42, 'Philtrum and lip', 'The philtrum, the groove above the upper lip, is smooth and long, and the upper lip is thin. These three facial features are used in diagnosis.'],
    [0.62, 'Growth and the brain', 'Children have growth restriction before and after birth and a small head, microcephaly. Damage to the brain causes intellectual disability, attention and behavioural problems, which may occur even when the face looks normal.'],
    [0.82, 'A preventable cause', 'Fetal alcohol spectrum disorder is one of the commonest preventable causes of intellectual disability. Heart defects, joint anomalies and hearing problems can also occur. The effects are lifelong, so prevention depends on avoiding alcohol throughout pregnancy.'],
  ],
  build(S) {
    const g = S.root;
    const F = face(g, { eyeGap: 0.31 }); F.G.scale.setScalar(1.45); F.G.position.set(0, 0.0, 0);
    const W = (o) => o.getWorldPosition(V());
    S.lab('Short palpebral fissures', () => W(F.eyes[1]).add(V(0.1, 0, 0.05)), 0.24, 0.42, [44, -10]);
    S.lab('Low nasal bridge', () => F.G.localToWorld(F.surf(V(0, 0.2, 1)).add(V(0, 0, 0.02))), 0.26, 0.42, [-44, -20]);
    S.lab('Smooth, long philtrum', () => F.G.localToWorld(F.surf(V(0, -0.27, 1))), 0.44, 0.62, [44, 0]);
    S.lab('Thin upper lip', () => W(F.lips[0]).add(V(0.12, 0, 0.02)), 0.46, 0.62, [44, 20]);
    S.lab('Microcephaly', () => F.G.localToWorld(F.surf(V(0.4, 0.8, 0.5)).multiplyScalar(F.head.scale.x)), 0.64, 0.82, [44, -10]);
    let lastK = '';
    return (t) => {
      const pf = lerp(1, 0.72, ss(t, 0.22, 0.32)), br = lerp(1, 0.25, ss(t, 0.24, 0.34)), ph = 1 - ss(t, 0.44, 0.52), lp = lerp(1, 0.5, ss(t, 0.46, 0.54));
      F.eyes.forEach(e => e.scale.set(pf, 1, 1));
      const k = br.toFixed(2) + ph.toFixed(2); if (k !== lastK) { lastK = k; F.set({ bridge: br, philtrum: ph }); }
      F.lips[0].scale.y = 0.026 * lp;
      F.head.scale.setScalar(1 - 0.1 * ss(t, 0.62, 0.7));
      F.G.rotation.y = 0.12 * Math.sin(t * 9);
    };
  },
};
