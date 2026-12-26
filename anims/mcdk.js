/* ---------- 227. Multicystic dysplastic kidney */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e34';
import { R, dots , kidneyE } from './_kit.js?v=e34';

export default {
  id: 'mcdk', look: 'real', title: 'Multicystic dysplastic kidney', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.55,
  cam: [0.4, 0.6, 6.8, 0, 0.6, 0], view: keyCam([[0, 0.4, 0.6, 6.8, 0, 0.6, 0], [0.24, -1.4, 1.2, 4.6, -0.8, 1.2, 0], [0.5, -1.6, 1.4, 4.2, -0.9, 1.4, 0], [0.74, 0.6, 0.6, 6.4, 0, 0.6, 0], [1, 0.4, 0.6, 6.8, 0, 0.6, 0]]),
  steps: [
    [0, 'Reciprocal induction', 'The kidney forms through a conversation between the ureteric bud and the metanephric mesenchyme. The bud branches to make the collecting system, and each branch tip induces mesenchyme to form nephrons, which in turn signal back to keep the bud branching.'],
    [0.24, 'Failure of the conversation', 'In a multicystic dysplastic kidney this interaction fails early, often with an atretic or blocked ureter. Nephrons do not form properly; instead the kidney becomes a cluster of non-communicating cysts of different sizes, held together by dysplastic tissue, like a bunch of grapes.'],
    [0.5, 'A kidney that does not work', 'The affected kidney produces no useful urine. It is usually one-sided and found on antenatal ultrasound, where it is distinguished from hydronephrosis because the cysts do not connect with a central pelvis. If both kidneys are affected, there is no amniotic fluid and the outcome is fatal.'],
    [0.74, 'Natural history', 'Most shrink and disappear over the first years of life, leaving a solitary kidney that enlarges to compensate. The other kidney needs to be checked, since it often has reflux or pelviureteric junction obstruction. Children are followed for blood pressure and kidney function; removal is rarely needed.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kM = M(0x8e3236, { bump: 0.6, fade: true }), kL = ellip(kM, V(-1.0, 1.2, 0), [0.45, 0.75, 0.38]); g.add(kL);
    const kR = kidneyE(M(0x8e3236, { bump: 0.6 }), V(1.0, 1.2, 0), [0.45, 0.75, 0.38]); g.add(kR);
    const uM = M(0xe0bf9c, { bump: 0.3 }), uL = tube([V(-0.8, 0.6, 0.1), V(-0.6, -0.4, 0.1), V(-0.35, -1.6, 0.1)], 0.07, uM, 20), uR = tube([V(0.8, 0.6, 0.1), V(0.6, -0.4, 0.1), V(0.35, -1.6, 0.1)], 0.07, uM, 20); g.add(uL, uR);
    const bl = ellip(M(0xd69a8c, { bump: 0.5 }), V(0, -2.0, 0), [0.7, 0.5, 0.5]); g.add(bl);
    const cyM = M(0xf0e0d0, { op: 0.82, fade: true, bump: 0.3 });
    const cy = dots(g, 18, cyM, (i, t) => { const k = ss(t, 0.26 + 0.01 * i, 0.4 + 0.01 * i), sh = 1 - 0.75 * ss(t, 0.78, 0.94); return [V(-1.0 + 0.6 * (R(i) - 0.5) * sh, 1.2 + 1.1 * (R(i + 20) - 0.5) * sh, 0.4 * (R(i + 40) - 0.5)), (0.12 + 0.16 * R(i + 60)) * k * sh]; });
    S.lab('Ureteric bud induces metanephric mesenchyme', () => kL.position, 0.02, 0.24, [-44, -10]);
    S.lab('Non-communicating cysts', () => kL.position, 0.26, 0.74, [-44, -10]);
    S.lab('Atretic ureter', V(-0.6, -0.4, 0.15), 0.3, 0.74, [-44, 10]);
    S.lab('Other kidney enlarges to compensate', () => kR.position, 0.76, 1, [44, -10]);
    return (t) => {
      const dy = ss(t, 0.26, 0.42); setOp(kM, 1 - 0.9 * dy); uL.scale.set(1 - 0.6 * dy, 1, 1 - 0.6 * dy); uL.position.x = -0.8 * 0.6 * dy * 0.5;
      setOp(cyM, 0.82); cy.set(t); kR.scale.set(0.45, 0.75, 0.38).multiplyScalar(1 + 0.25 * ss(t, 0.76, 0.9));
    };
  },
};
