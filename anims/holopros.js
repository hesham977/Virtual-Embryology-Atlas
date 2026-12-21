/* ---------- 75. Holoprosencephaly */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e16';

export default {
  id: 'holopros', look: 'real', title: 'Holoprosencephaly: when the forebrain fails to divide', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.5,
  cam: [0.6, 1.4, 6.6, 0, 0.4, 0], view: keyCam([[0, 0.4, 3.6, 5.0, 0, 0.6, 0], [0.2, 0.6, 2.6, 5.8, 0, 0.6, 0], [0.4, 0.2, 1.2, 6.8, 0, 0.2, 0], [0.62, 0.4, 0.2, 6.4, 0, -0.2, 0], [0.82, 1.4, 1.4, 6.6, 0, 0.2, 0], [1, 0.6, 1.4, 6.6, 0, 0.4, 0]]),
  steps: [
    [0, 'Dividing the prosencephalon', 'In week 5 the forebrain, the prosencephalon, divides into the telencephalon and diencephalon, and the telencephalon splits into two cerebral hemispheres, each with its own lateral ventricle. Signals from the prechordal plate, especially Sonic hedgehog, drive this midline division.'],
    [0.2, 'Holoprosencephaly', 'If midline signalling fails, the hemispheres do not separate. In the severe, alobar form there is a single forebrain with one ventricle and no interhemispheric fissure; in semilobar and lobar forms the separation is partial.'],
    [0.4, 'The face predicts the brain', 'Because the same midline tissue shapes the face, the facial defect usually reflects the brain defect. The eyes are too close together, hypotelorism, and in the most severe cases there is a single median eye, cyclopia, with a tubular nose, a proboscis, above it.'],
    [0.62, 'Milder forms', 'Less severe cases show a single central upper incisor, a midline cleft lip or close-set eyes, with variable effects on the brain and pituitary.'],
    [0.82, 'Causes', 'Holoprosencephaly is the commonest malformation of the forebrain. It is associated with mutations in Sonic hedgehog, trisomy 13, maternal diabetes and alcohol exposure early in pregnancy.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bM = M(0xe6c4b8, { bump: 0.7, coat: 0.7 }), hL = ellip(bM, V(), [0.85, 0.75, 1.2]), hR = ellip(bM, V(), [0.85, 0.75, 1.2]); g.add(hL, hR);
    const vM = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25, fade: true }), vL = ellip(vM, V(), [0.2, 0.25, 0.7]), vR = ellip(vM, V(), [0.2, 0.25, 0.7]), mono = ellip(vM, V(0, 1.0, 0.2), [0.6, 0.35, 0.75]); g.add(vL, vR, mono);
    const face = ellip(M(0xe3a88e, { bump: 0.4, fade: true }), V(0, -0.4, 0.9), [1.2, 1.1, 0.6]); g.add(face);
    const eM = M(0xf6f4f0, { rough: 0.1, coat: 1, fade: true }), irM = M(0x3a2a20, { flat: true, fade: true });
    const eL = ellip(eM, V(), [0.22, 0.17, 0.1]), eR = ellip(eM, V(), [0.22, 0.17, 0.1]), iL = ellip(irM, V(), [0.09, 0.09, 0.05]), iR = ellip(irM, V(), [0.09, 0.09, 0.05]); g.add(eL, eR, iL, iR);
    const noseM = M(0xe3a88e, { bump: 0.4, fade: true }), nose = ellip(noseM, V(0, -0.55, 1.45), [0.22, 0.3, 0.2]); g.add(nose);
    const prM = M(0xe3a88e, { bump: 0.4, fade: true }), prob = tube([V(0, 0.55, 1.4), V(0, 0.75, 1.55)], 0.12, prM, 10); g.add(prob);
    const tM = M(0xf8f4ec, { rough: 0.2, fade: true }), tooth = ellip(tM, V(0, -1.12, 1.38), [0.12, 0.14, 0.05]); g.add(tooth);
    S.lab('Right and left hemispheres', V(0.9, 1.4, 0.4), 0.02, 0.2, [44, -20]);
    S.lab('Interhemispheric fissure', V(0, 1.75, 0.3), 0.04, 0.2, [-44, -20]);
    S.lab('Single forebrain, one ventricle', V(0, 1.6, 0.4), 0.22, 0.4, [44, -20]);
    S.lab('Hypotelorism, then cyclopia', V(0, -0.05, 1.45), 0.42, 0.62, [44, 0]);
    S.lab('Proboscis', V(0, 0.75, 1.6), 0.5, 0.62, [-44, -10]);
    S.lab('Single central incisor', V(0, -1.12, 1.4), 0.64, 0.82, [44, 10]);
    return (t) => {
      const fus = ss(t, 0.2, 0.32) * (1 - ss(t, 0.62, 0.7) * 0.7), face1 = ss(t, 0.38, 0.44), cyc = ss(t, 0.46, 0.56) * (1 - ss(t, 0.62, 0.68));
      const sep = lerp(0.55, 0.0, fus); hL.position.set(-sep - 0.25 * (1 - fus), 1.1, 0); hR.position.set(sep + 0.25 * (1 - fus), 1.1, 0);
      vL.position.set(-sep * 0.8 - 0.1, 1.05, 0.2); vR.position.set(sep * 0.8 + 0.1, 1.05, 0.2);
      setOp(vM, 1); vL.visible = vR.visible = fus < 0.6; mono.visible = fus >= 0.6;
      [face.material, eM, irM].forEach(m => setOp(m, face1));
      const ex = lerp(0.42, 0.18, ss(t, 0.42, 0.48) + 0 * cyc) * (1 - cyc) + 0.0 * cyc; const exm = t > 0.62 ? 0.3 : ex;
      eL.position.set(-exm, -0.05, 1.42); eR.position.set(exm, -0.05, 1.42); iL.position.set(-exm, -0.05, 1.5); iR.position.set(exm, -0.05, 1.5);
      eL.scale.set(0.22 * (1 + 0.3 * cyc), 0.17, 0.1); eR.visible = iR.visible = cyc < 0.9;
      setOp(noseM, face1 * (1 - cyc)); setOp(prM, cyc); setOp(tM, win(t, 0.62, 0.84));
    };
  },
};
