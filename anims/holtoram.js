/* ---------- 285. Holt-Oram syndrome: the heart-hand connection */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e34';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e34';
import { heart4 } from './_heart4.js?v=e34';
export default {
  id: 'holtoram', look: 'real', title: 'Holt-Oram syndrome: the heart-hand connection', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 7.4, 0.4, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 7.4, 0.4, 0.2, 0], [0.24, 2.6, 0.4, 4.4, 1.6, -0.4, 0], [0.5, 0.4, 0.6, 4.6, -0.6, 0.6, 0], [0.74, 0.4, 0.6, 7.0, 0.4, 0.2, 0], [1, 0.4, 0.6, 7.4, 0.4, 0.2, 0]]),
  steps: [
    [0, 'One gene, two places', 'TBX5 is a transcription factor expressed in the forelimb field, where it triggers outgrowth of the upper limb bud through FGF10, and in the developing heart, where it patterns the atria, the atrial septum and the conduction system.'],
    [0.24, 'The upper limb', 'In Holt-Oram syndrome, an autosomal dominant condition from TBX5 mutations, the upper limbs are always affected, often asymmetrically and more on the left. The preaxial, radial side is hit: a thumb with three phalanges, a small or absent thumb, a short or absent radius and small shoulders and clavicles. The lower limbs are normal.'],
    [0.5, 'The heart', 'About three quarters have a heart defect, most often a secundum atrial septal defect or a ventricular septal defect, and many have conduction problems such as first-degree heart block or atrial fibrillation, which may progress.'],
    [0.74, 'Distinguishing radial ray defects', 'Radial ray defects also occur in TAR syndrome with low platelets, Fanconi anaemia with bone marrow failure, VACTERL association and with thalidomide. A child with a radial ray defect needs an echocardiogram, an ECG, a blood count and kidney imaging. Holt-Oram is passed to half of a parent\'s children.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const HG = new THREE.Group(); HG.scale.setScalar(0.55); HG.position.set(-0.7, 0.6, 0); g.add(HG); const H = heart4(HG, { real: true }); H.update({ asd: 0 });
    const sk = skinMat(), bM = M(0xf0e6d6, { bump: 0.5 });
    const arm = tube([V(0.9, 1.2, 0), V(1.5, 0.2, 0.1), V(1.8, -0.8, 0.2)], 0.17, M(0xe6b096, { op: 0.35, fade: true }), 24); g.add(arm);
    const ul = tube([V(1.62, -0.25, 0.12), V(1.86, -1.15, 0.22)], 0.04, bM, 8); g.add(ul);
    const raM = M(0xf0e6d6, { bump: 0.5, fade: true }), ra = tube([V(1.5, -0.25, 0.12), V(1.68, -1.15, 0.22)], 0.04, raM, 8); g.add(ra);
    const hand = new THREE.Group(); hand.position.set(1.8, -1.35, 0.22); g.add(hand); hand.add(ellip(sk, V(), [0.2, 0.22, 0.08]));
    const fing = [...Array(4)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 8), sk); m.position.set(-0.05 + i * 0.065, -0.32, 0); hand.add(m); return m; });
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.12, 4, 8), sk); th.position.set(-0.2, -0.12, 0.05); th.rotation.z = -0.7; hand.add(th);
    const asdM = M(0x3060c0, { em: 0x2040a0, emI: 0.5, fade: true }), asd = ellip(asdM, V(-0.7 - 0.05 * 0.55, 0.6 + 0.62 * 0.55, 0.25 * 0.55 + 0.05), [0.07, 0.07, 0.02]); g.add(asd);
    S.lab('TBX5 in the forelimb field and the heart', V(0.9, 1.2, 0.2), 0.02, 0.24, [44, -10]);
    S.lab('Radius short or absent (radial ray)', V(1.6, -0.7, 0.2), 0.26, 0.5, [44, -10]);
    S.lab('Three-phalanged or absent thumb', () => hand.position.clone().add(V(-0.2, -0.12, 0.05)), 0.3, 0.5, [-44, 10]);
    S.lab('Atrial septal defect', () => asd.position, 0.5, 0.74, [-44, -10]);
    S.lab('Conduction disease', V(-0.7, 0.75, 0.25), 0.56, 0.74, [-44, 10]);
    return (t) => {
      const r = ss(t, 0.26, 0.4); setOp(raM, 1 - 0.85 * r); ra.scale.set(1, 1, 1); th.scale.set(1, 1 + 0.6 * r * (1 - ss(t, 0.4, 0.46)) - 0.8 * ss(t, 0.4, 0.46) * 0, 1); hand.rotation.z = -0.5 * r;
      setOp(asdM, ss(t, 0.5, 0.56)); setOp(arm.material, 0.35);
    };
  },
};
