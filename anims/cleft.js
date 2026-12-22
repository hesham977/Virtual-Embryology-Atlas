/* ---------- 64. Cleft lip and cleft palate */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e22';

export default {
  id: 'cleft', look: 'real', title: 'Cleft lip and cleft palate', ch: 'Clinical embryology', sys: 'Head and neck', dur: 46, poster: 0.36,
  cam: [0.8, 0.2, 6.0, 0, 0, 0], view: keyCam([[0, 0.8, 0.4, 6.0, 0, 0.2, 0], [0.18, 1.4, 0.0, 4.6, 0, -0.3, 0], [0.34, -1.2, 0.0, 4.6, 0, -0.3, 0], [0.48, 0.4, -1.2, 5.0, 0, -0.6, 0], [0.56, 0.2, -10.0, 1.2, 0, -5.2, 0.6], [0.76, 0.6, -9.6, 1.6, 0, -5.2, 0.6], [1, 0.2, -10.0, 1.4, 0, -5.2, 0.6]]),
  steps: [
    [0, 'Forming the upper lip', 'The medial nasal prominences merge with each other to form the intermaxillary segment, which gives the philtrum of the upper lip and the primary palate. The maxillary prominences grow medially and merge with them to complete the lip by week 7.'],
    [0.18, 'Unilateral cleft lip', 'If a maxillary prominence fails to merge with the medial nasal prominence on one side, a cleft remains in the upper lip lateral to the philtrum. It may extend into the nostril and the alveolar ridge. Cleft lip, with or without cleft palate, affects about 1 in 1,000 births, more often boys.'],
    [0.34, 'Bilateral cleft lip', 'When both sides fail to merge, the intermaxillary segment hangs free in the midline, with the philtrum and the front of the alveolar ridge attached to the nasal septum.'],
    [0.52, 'The secondary palate', 'The palatine shelves grow from the maxillary prominences, first downward beside the tongue, then they rise above it and fuse with each other and with the primary palate around week 10. The incisive foramen marks the junction of the primary and secondary palates.'],
    [0.7, 'Cleft palate', 'If the shelves fail to meet, often because the tongue does not drop or the shelves are small, a cleft runs behind the incisive foramen through the hard and soft palate. Isolated cleft palate is a different condition from cleft lip, about 1 in 2,500 births and more often in girls. Clefts in front of the foramen involve the primary palate and go with cleft lip.'],
    [0.86, 'Consequences and care', 'Babies may have difficulty feeding and later problems with speech, middle ear infections and teeth. Clefts are linked to folate deficiency, smoking and antiepileptic drugs, and occur in many syndromes. The lip is usually repaired at about 3 months and the palate before about 1 year, within a cleft team.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const sk = M(0xe3a88e, { bump: 0.45 }), lipM = M(0xd47a78, { bump: 0.4, coat: 1 });
    const face = ellip(sk, V(0, 1.0, -0.6), [1.7, 1.9, 1.3]); g.add(face);
    const nose = ellip(sk, V(0, 0.55, 0.55), [0.42, 0.45, 0.38]); g.add(nose);
    const nos = [ellip(M(0x3a1418, { flat: true }), V(-0.18, 0.28, 0.72), [0.09, 0.05, 0.06]), ellip(M(0x3a1418, { flat: true }), V(0.18, 0.28, 0.72), [0.09, 0.05, 0.06])]; nos.forEach(n => g.add(n));
    const phil = ellip(sk, V(0, -0.05, 0.62), [0.28, 0.32, 0.18]); g.add(phil);
    const mxL = ellip(sk, V(), [0.55, 0.35, 0.28]), mxR = ellip(sk, V(), [0.55, 0.35, 0.28]); g.add(mxL, mxR);
    const lipC = ellip(lipM, V(0, -0.38, 0.66), [0.26, 0.09, 0.12]), lipL = ellip(lipM, V(), [0.42, 0.09, 0.12]), lipR = ellip(lipM, V(), [0.42, 0.09, 0.12]); g.add(lipC, lipL, lipR);
    const low = ellip(lipM, V(0, -0.62, 0.6), [0.62, 0.11, 0.14]); g.add(low);
    const chin = ellip(sk, V(0, -1.0, 0.2), [1.0, 0.45, 0.55]); g.add(chin);
    // palate scene seen from below
    const O = V(0, -5.2, 0);
    const pal = M(0xd88f8a, { bump: 0.6 }), prim = ellip(pal, O.clone().add(V(0, 0, 1.0)), [0.55, 0.08, 0.38]); g.add(prim);
    const shL = ellip(pal, V(), [0.5, 0.08, 1.2]), shR = ellip(pal, V(), [0.5, 0.08, 1.2]); g.add(shL, shR);
    const alv = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.14, 12, 40, Math.PI), M(0xe8c8b8, { bump: 0.5 })); alv.position.copy(O.clone().add(V(0, 0.05, 0.1))); alv.rotation.set(-Math.PI / 2, 0, 0); g.add(alv);
    const tongue = ellip(M(0xc8606a, { bump: 0.6 }), O.clone().add(V(0, 0.4, -0.2)), [0.5, 0.3, 1.0]); g.add(tongue);
    const incM = M(0xffd24a, { em: 0xffaa00, emI: 0.5 }), inc = ellip(incM, O.clone().add(V(0, -0.1, 0.62)), [0.06, 0.06, 0.06]); g.add(inc);
    S.lab('Philtrum (intermaxillary segment)', V(0, -0.05, 0.8), 0.02, 0.18, [44, -10]);
    S.lab('Maxillary prominence', V(-0.75, -0.1, 0.5), 0.02, 0.18, [-44, 10]);
    S.lab('Unilateral cleft lip', V(-0.3, -0.25, 0.75), 0.2, 0.34, [-44, 10]);
    S.lab('Free intermaxillary segment', V(0, -0.1, 0.8), 0.36, 0.5, [44, -10]);
    S.lab('Primary palate', O.clone().add(V(0.3, -0.1, 1.0)), 0.54, 1, [44, -10]);
    S.lab('Palatine shelves', O.clone().add(V(0.6, -0.1, -0.2)), 0.54, 0.7, [44, 10]);
    S.lab('Incisive foramen', O.clone().add(V(0, -0.15, 0.62)), 0.56, 1, [-44, -10]);
    S.lab('Cleft of the secondary palate', O.clone().add(V(0, -0.15, -0.4)), 0.72, 1, [-44, 10]);
    S.lab('Tongue', () => tongue.position.clone().add(V(0.1, -0.25, -0.5)), 0.52, 0.6, [44, 20]);
    return (t) => {
      const uni = win(t, 0.18, 0.5), bi = win(t, 0.34, 0.5);
      const gapL = 0.18 * uni, gapR = 0.18 * bi;
      mxL.position.set(-0.6 - gapL, 0.0, 0.5); mxR.position.set(0.6 + gapR, 0.0, 0.5);
      lipL.position.set(-0.5 - gapL, -0.38, 0.62); lipR.position.set(0.5 + gapR, -0.38, 0.62);
      phil.position.set(0, -0.05 + 0.05 * bi, 0.62 + 0.12 * bi); lipC.position.set(0, -0.38 + 0.05 * bi, 0.66 + 0.12 * bi);
      const fuse = ss(t, 0.54, 0.66) * (1 - ss(t, 0.7, 0.76));
      const drop = 1 - ss(t, 0.54, 0.62);
      const xs = lerp(0.9, 0.27, fuse);
      shL.position.copy(O.clone().add(V(-xs, -0.0 + 0.4 * drop, -0.2))); shR.position.copy(O.clone().add(V(xs, 0.4 * drop, -0.2)));
      shL.rotation.z = -1.2 * drop; shR.rotation.z = 1.2 * drop;
      tongue.position.copy(O.clone().add(V(0, lerp(-0.25, 0.4, ss(t, 0.54, 0.6)), -0.2)));
    };
  },
};
