/* ---------- 300. Bilirubin before and after birth: neonatal jaundice */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e18';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'bilirubin', look: 'real', title: 'Bilirubin before and after birth: neonatal jaundice', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 6.4, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 6.4, 0, 0.2, 0], [0.24, 1.6, 0.6, 4.6, 0.4, 0.4, 0], [0.5, 0.4, 0.6, 5.4, 0, 0.2, 0], [0.74, 0.4, 1.0, 4.4, 0, 0.6, 0], [1, 0.4, 0.6, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Fetal red cells break down', 'The fetus has many red cells containing fetal haemoglobin, with a short life span. Their breakdown produces unconjugated bilirubin, which is fat-soluble and cannot be excreted in urine.'],
    [0.24, 'The placenta clears it', 'Before birth, unconjugated bilirubin crosses the placenta and is cleared by the mother\'s liver. The fetal liver does little conjugation, because its enzyme UGT1A1 is still at low levels and the fetus has no need of it.'],
    [0.5, 'Physiological jaundice', 'After birth the baby must clear its own bilirubin, while red cells break down faster and some bilirubin is reabsorbed from the gut. The immature liver cannot keep up, so unconjugated bilirubin rises and most newborns become visibly yellow from day two or three, settling within two weeks.'],
    [0.74, 'When jaundice is not physiological', 'Jaundice in the first 24 hours suggests haemolysis, such as rhesus or ABO incompatibility. Very high unconjugated bilirubin can cross the blood-brain barrier and cause kernicterus, so it is treated with phototherapy, which converts bilirubin to water-soluble forms, or exchange transfusion. Jaundice lasting beyond two weeks with pale stools and dark urine suggests biliary atresia.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const pl = ellip(M(0x8a2a3a, { bump: 0.9 }), V(-1.6, 1.4, 0), [0.8, 0.25, 0.6]); g.add(pl);
    const ml = ellip(M(0x7a2a20, { bump: 0.9 }), V(-1.6, 2.4, 0), [0.6, 0.3, 0.4]); g.add(ml);
    const bb = new THREE.Group(); g.add(bb); const B = face(bb, { mat: skinMat({ c: 0xf0c8b0 }) }); bb.scale.setScalar(0.7); bb.position.set(0.7, 0.4, 0);
    const lv = ellip(M(0x7a2a20, { bump: 0.8, op: 0.8, fade: true }), V(0.85, -0.65, 0.2), [0.35, 0.18, 0.2]); g.add(lv);
    const bl = dots(g, 50, M(0xf0c020, { em: 0xc09010, emI: 0.6 }), (i, t) => { const pre = 1 - ss(t, 0.44, 0.5); const u = ((i / 50) + t * 3) % 1; const pA = V(0.4, -0.3, 0.3), pB = V(-1.6, 1.4, 0), pC = V(-1.6, 2.4, 0); const p = pre > 0.5 ? (u < 0.5 ? pA.clone().lerp(pB, u * 2) : pB.clone().lerp(pC, (u - 0.5) * 2)) : V(0.7 + 0.6 * (R(i) - 0.5), 0.2 + 0.9 * (R(i + 3) - 0.5), 0.35 + 0.1 * R(i + 6)); return [p, 0.035 * (pre > 0.5 ? win(t, 0.2, 0.46) : ss(t, 0.5, 0.6) * (1 - 0.7 * ss(t, 0.84, 0.94)))]; });
    const ptM = M(0x6080ff, { em: 0x4060ff, emI: 1.2, fade: true }), pt = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.6), ptM); pt.position.set(0.7, 1.6, 0.4); g.add(pt);
    const yel = new THREE.Color(0xf2d070), norm = new THREE.Color(0xf0c8b0);
    S.lab('Red cell breakdown: unconjugated bilirubin', V(0.5, -0.2, 0.4), 0.02, 0.24, [44, 10]);
    S.lab('Placenta passes it to the mother\'s liver', () => ml.position, 0.24, 0.5, [-44, -10]);
    S.lab('Immature liver after birth (UGT1A1)', () => lv.position, 0.5, 0.74, [44, 10]);
    S.lab('Physiological jaundice from day 2 to 3', V(0.7, 0.8, 0.6), 0.54, 0.74, [44, -10]);
    S.lab('Phototherapy', () => pt.position, 0.76, 1, [44, -10]);
    return (t) => { bl.set(t); const j = ss(t, 0.5, 0.62) * (1 - 0.8 * ss(t, 0.84, 0.96)); B.sk.color.copy(norm).lerp(yel, j); setOp(ptM, win(t, 0.76, 1)); };
  },
};
