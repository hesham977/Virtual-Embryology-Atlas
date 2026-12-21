/* ---------- 82. Fetal alcohol spectrum disorder */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e15';

export default {
  id: 'fas', look: 'real', title: 'Fetal alcohol syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.5,
  cam: [0.6, 0.2, 5.6, 0, 0.1, 0], view: keyCam([[0, 0.8, 0.4, 5.8, 0, 0.2, 0], [0.22, 0.2, 0.4, 4.0, 0, 0.3, 0], [0.42, 0.3, -0.2, 3.6, 0, -0.2, 0], [0.62, 2.4, 0.2, 4.8, 0, 0.1, 0], [0.82, 0.6, 1.4, 5.6, 0, 0.4, 0], [1, 0.8, 0.4, 5.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Alcohol is a teratogen', 'Alcohol crosses the placenta freely. It damages neural crest cells and the developing brain, and interferes with the midline signalling that shapes the face. There is no known safe amount or safe time to drink in pregnancy.'],
    [0.22, 'The eyes', 'A characteristic sign is short palpebral fissures, the eye openings, often with epicanthic folds and a low nasal bridge.'],
    [0.42, 'Philtrum and lip', 'The philtrum, the groove above the upper lip, is smooth and long, and the upper lip is thin. These three facial features are used in diagnosis.'],
    [0.62, 'Growth and the brain', 'Children have growth restriction before and after birth and a small head, microcephaly. Damage to the brain causes intellectual disability, attention and behavioural problems, which may occur even when the face looks normal.'],
    [0.82, 'A preventable cause', 'Fetal alcohol spectrum disorder is one of the commonest preventable causes of intellectual disability. Heart defects, joint anomalies and hearing problems can also occur. The effects are lifelong, so prevention depends on avoiding alcohol throughout pregnancy.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const sk = M(0xe3a88e, { bump: 0.4 });
    const head = ellip(sk, V(0, 0.5, -0.4), [1.35, 1.6, 1.25]); g.add(head);
    const cheekL = ellip(sk, V(-0.55, -0.1, 0.45), [0.45, 0.4, 0.35]), cheekR = ellip(sk, V(0.55, -0.1, 0.45), [0.45, 0.4, 0.35]); g.add(cheekL, cheekR);
    const nose = ellip(sk, V(0, 0.15, 0.85), [0.22, 0.32, 0.22]); g.add(nose);
    const eM = M(0xf6f4f0, { rough: 0.1, coat: 1 }), irM = M(0x4a3020, { flat: true });
    const eL = ellip(eM, V(-0.42, 0.55, 0.72), [0.22, 0.11, 0.06]), eR = ellip(eM, V(0.42, 0.55, 0.72), [0.22, 0.11, 0.06]), iL = ellip(irM, V(-0.42, 0.55, 0.77), [0.08, 0.08, 0.03]), iR = ellip(irM, V(0.42, 0.55, 0.77), [0.08, 0.08, 0.03]); g.add(eL, eR, iL, iR);
    const lidM = M(0xd89a84, { bump: 0.3 }), lidL = ellip(lidM, V(-0.42, 0.62, 0.74), [0.24, 0.05, 0.05]), lidR = ellip(lidM, V(0.42, 0.62, 0.74), [0.24, 0.05, 0.05]); g.add(lidL, lidR);
    const phM = M(0xd89a84, { bump: 0.3, fade: true }), phL = tube([V(-0.07, -0.08, 0.8), V(-0.08, -0.38, 0.78)], 0.025, phM, 8), phR = tube([V(0.07, -0.08, 0.8), V(0.08, -0.38, 0.78)], 0.025, phM, 8); g.add(phL, phR);
    const lipM = M(0xd47a78, { bump: 0.3, coat: 1 }), lipU = ellip(lipM, V(0, -0.45, 0.76), [0.36, 0.08, 0.1]), lipD = ellip(lipM, V(0, -0.62, 0.72), [0.32, 0.09, 0.1]); g.add(lipU, lipD);
    const chin = ellip(sk, V(0, -0.95, 0.4), [0.55, 0.35, 0.4]); g.add(chin);
    const earM = M(0xd8957c, { bump: 0.4 }), earL = ellip(earM, V(-1.3, 0.4, -0.3), [0.1, 0.3, 0.2]), earR = ellip(earM, V(1.3, 0.4, -0.3), [0.1, 0.3, 0.2]); g.add(earL, earR);
    S.lab('Short palpebral fissures', V(0.42, 0.55, 0.8), 0.24, 0.42, [44, -10]);
    S.lab('Low nasal bridge', V(0, 0.45, 0.95), 0.26, 0.42, [-44, -20]);
    S.lab('Smooth, long philtrum', V(0, -0.23, 0.85), 0.44, 0.62, [44, 0]);
    S.lab('Thin upper lip', V(0.2, -0.45, 0.85), 0.46, 0.62, [44, 20]);
    S.lab('Microcephaly', V(0.9, 1.6, 0.0), 0.64, 0.82, [44, -10]);
    return (t) => {
      const fa = ss(t, 0.2, 0.62);
      const pf = lerp(0.22, 0.15, ss(t, 0.22, 0.32)); eL.scale.set(pf, 0.11, 0.06); eR.scale.set(pf, 0.11, 0.06); lidL.scale.x = lidR.scale.x = pf + 0.02;
      nose.position.set(0, 0.15, lerp(0.85, 0.75, ss(t, 0.24, 0.34)));
      setOp(phM, 1 - ss(t, 0.44, 0.52)); lipU.scale.set(0.36, lerp(0.08, 0.035, ss(t, 0.46, 0.54)), 0.1);
      const mc = 1 - 0.1 * ss(t, 0.62, 0.7); head.scale.set(1.35 * mc, 1.6 * mc, 1.25 * mc);
    };
  },
};
