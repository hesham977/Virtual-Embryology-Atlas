/* ---------- 75. Holoprosencephaly */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';
import { face, skinMat } from './_kit.js?v=e22';

export default {
  id: 'holopros', look: 'real', title: 'Holoprosencephaly: when the forebrain fails to divide', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.5,
  cam: [0.6, 1.0, 6.0, 0, 0.5, 0], view: keyCam([[0, 0.4, 3.2, 4.4, 0, 0.9, 0], [0.2, 0.6, 2.6, 4.8, 0, 0.9, 0], [0.4, 0.2, 0.8, 5.2, 0, 0.4, 0], [0.62, 0.4, 0.2, 4.2, 0, 0.0, 0], [0.82, 1.4, 1.0, 5.4, 0, 0.3, 0], [1, 0.6, 1.0, 6.0, 0, 0.5, 0]]),
  steps: [
    [0, 'Dividing the prosencephalon', 'In week 5 the forebrain, the prosencephalon, divides into the telencephalon and diencephalon, and the telencephalon splits into two cerebral hemispheres, each with its own lateral ventricle. Signals from the prechordal plate, especially Sonic hedgehog, drive this midline division.'],
    [0.2, 'Holoprosencephaly', 'If midline signalling fails, the hemispheres do not separate. In the severe, alobar form there is a single forebrain with one ventricle and no interhemispheric fissure; in semilobar and lobar forms the separation is partial.'],
    [0.4, 'The face predicts the brain', 'Because the same midline tissue shapes the face, the facial defect usually reflects the brain defect. The eyes are too close together, hypotelorism, and in the most severe cases there is a single median eye, cyclopia, with a tubular nose, a proboscis, above it.'],
    [0.62, 'Milder forms', 'Less severe cases show a single central upper incisor, a midline cleft lip or close-set eyes, with variable effects on the brain and pituitary.'],
    [0.82, 'Causes', 'Holoprosencephaly is the commonest malformation of the forebrain. It is associated with mutations in Sonic hedgehog, trisomy 13, maternal diabetes and alcohol exposure early in pregnancy.'],
  ],
  build(S) {
    const g = S.root;
    const bM = M(0xe6c4b8, { bump: 0.7, coat: 0.7 }), hL = ellip(bM, V(), [0.52, 0.48, 0.72]), hR = ellip(bM, V(), [0.52, 0.48, 0.72]); g.add(hL, hR);
    const vM = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25, fade: true }), vL = ellip(vM, V(), [0.14, 0.18, 0.5]), vR = ellip(vM, V(), [0.14, 0.18, 0.5]), mono = ellip(vM, V(0, 0.85, 0.05), [0.42, 0.25, 0.55]); g.add(vL, vR, mono);
    const skM = skinMat({ fade: true }), F = face(g, { mat: skM }); F.G.scale.setScalar(1.3); F.G.position.set(0, -0.05, 0.1);
    const W = (o) => o.getWorldPosition(V());
    const cy = F.eyes[0].clone(true); F.G.add(cy); cy.scale.setScalar(1.35);
    const prM = skinMat({ fade: true }), prob = tube([V(0, 0.5, 0.86), V(0, 0.64, 1.0), V(0, 0.68, 1.12)], 0.07, prM, 10); F.G.add(prob);
    const tM = M(0xf8f4ec, { rough: 0.2, fade: true }), tooth = ellip(tM, V(0, -0.36, 0.86), [0.028, 0.032, 0.015]); F.G.add(tooth);
    S.lab('Right and left hemispheres', () => hR.position.clone().add(V(0.3, 0.3, 0)), 0.02, 0.2, [44, -20]);
    S.lab('Interhemispheric fissure', V(0, 1.25, 0.1), 0.04, 0.2, [-44, -20]);
    S.lab('Single forebrain, one ventricle', V(0, 1.2, 0.2), 0.22, 0.4, [44, -20]);
    S.lab('Hypotelorism, then cyclopia', () => W(F.eyes[1]), 0.42, 0.62, [44, 0]);
    S.lab('Proboscis', () => F.G.localToWorld(V(0, 0.68, 1.12)), 0.5, 0.62, [-44, -10]);
    S.lab('Single central incisor', () => W(tooth), 0.64, 0.82, [44, 10]);
    let lk = '';
    return (t) => {
      const fus = ss(t, 0.2, 0.32) * (1 - ss(t, 0.62, 0.7) * 0.7), face1 = ss(t, 0.38, 0.44), cyc = ss(t, 0.46, 0.56) * (1 - ss(t, 0.62, 0.68));
      const sep = lerp(0.3, 0.0, fus); hL.position.set(-sep - 0.18 * (1 - fus), 0.78, -0.1); hR.position.set(sep + 0.18 * (1 - fus), 0.78, -0.1);
      vL.position.set(-sep * 0.8 - 0.08, 0.8, 0.0); vR.position.set(sep * 0.8 + 0.08, 0.8, 0.0);
      vL.visible = vR.visible = fus < 0.6; mono.visible = fus >= 0.6;
      setOp(skM, lerp(0.22, 1, face1));
      const gap = lerp(0.3, 0.17, ss(t, 0.42, 0.48)), br = 1 - 0.8 * ss(t, 0.42, 0.48), key = gap.toFixed(3) + br.toFixed(2) + (cyc > 0.5);
      if (key !== lk) { lk = key; F.set({ eye: gap, bridge: cyc > 0.5 ? 0 : br }); }
      F.eyes.forEach(e => e.visible = cyc < 0.5 && face1 > 0.3); [F.nose, F.mouth, ...F.ears].forEach(o => o.visible = face1 > 0.3);
      F.nose.visible = face1 > 0.3 && cyc < 0.5; cy.visible = cyc > 0.5; cy.position.set(0, F.eyes[1].position.y, F.eyes[1].position.z + 0.12);
      tooth.position.copy(F.mouth.position).add(V(0, -0.004, 0.03)); setOp(prM, cyc); setOp(tM, win(t, 0.62, 0.84));
    };
  },
};
