/* ---------- 284. Rotation of the limbs and the twisted dermatomes */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'limbrot', look: 'real', title: 'Rotation of the limbs and the twisted dermatomes', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 7.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.6, 0, 0, 0], [0.24, 2.4, 1.0, 5.6, 0.8, 0.6, 0], [0.5, 2.4, -0.6, 5.6, 0.6, -0.8, 0], [0.74, 0.4, 0.6, 7.2, 0, 0, 0], [1, 0.4, 0.6, 7.6, 0, 0, 0]]),
  steps: [
    [0, 'Limb buds point sideways', 'The limb buds appear in the fifth week projecting laterally, with flexor surfaces facing forward and thumbs and big toes on the cranial, or preaxial, border. Spinal nerves enter each bud in segmental order, giving a dermatome pattern that runs around the limb.'],
    [0.24, 'The upper limb rotates laterally', 'In the seventh week the upper limb rotates 90 degrees laterally. The elbow comes to point backward, the extensor muscles lie on the back and the thumb ends up lateral.'],
    [0.5, 'The lower limb rotates medially', 'The lower limb rotates almost 90 degrees medially. The knee points forward, the extensors lie on the front, and the big toe ends up medial. This explains why the extensor compartment of the leg faces forward while that of the arm faces back.'],
    [0.74, 'A twisted dermatome map', 'The rotation drags the dermatomes with it: in the lower limb they spiral around the limb, with L4 over the medial leg and S1 over the lateral foot, while the upper limb shows C5 to C7 laterally and C8 and T1 medially. Abnormal torsion contributes to in-toeing and out-toeing in children.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const T = torso(g, { mat: skinMat({ c: 0xf0d0c0 }), arms: false });
    const cols = [0xe05050, 0xf0a040, 0xe0e050, 0x60c060, 0x50a0f0, 0x9070e0];
    const limb = (base, dir, len, r, flip) => { const G = new THREE.Group(); G.position.copy(base); g.add(G); const inner = new THREE.Group(); G.add(inner);
      cols.forEach((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.85, len, 24, 1, true, (i / 6) * Math.PI * 2, Math.PI * 2 / 6), M(c, { bump: 0.4, side: THREE.DoubleSide })); m.position.y = -len / 2; inner.add(m); });
      const dig = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.08), M(0xffffff, { em: 0x606060, emI: 0.4 })); dig.position.set(0, -len - 0.05, r * 0.9); inner.add(dig);
      G.quaternion.setFromUnitVectors(V(0, -1, 0), dir.clone().normalize()); return { G, inner, dig }; };
    const A = [-1, 1].map(s => limb(V(s * 0.98, 1.35, 0), V(s, 0, 0), 1.6, 0.2)), Lg = [-1, 1].map(s => limb(V(s * 0.55, -1.45, 0), V(s, -0.15, 0), 2.0, 0.26));
    S.lab('Limb buds project laterally; preaxial border cranial', () => A[1].G.position.clone().add(V(0.8, 0, 0)), 0.02, 0.24, [44, -10]);
    S.lab('Upper limb rotates laterally', () => A[1].G.position.clone().add(V(0.6, -0.6, 0)), 0.26, 0.5, [44, -10]);
    S.lab('Lower limb rotates medially', () => Lg[1].G.position.clone().add(V(0.3, -1.0, 0)), 0.5, 0.74, [44, 10]);
    S.lab('Dermatomes spiral around the leg', () => Lg[0].G.position.clone().add(V(-0.3, -1.0, 0)), 0.76, 1, [-44, 10]);
    return (t) => {
      const ua = ss(t, 0.06, 0.24), ur = ss(t, 0.26, 0.42), la = ss(t, 0.06, 0.24), lr = ss(t, 0.5, 0.66);
      A.forEach((a, i) => { const s = i ? 1 : -1; a.G.quaternion.setFromUnitVectors(V(0, -1, 0), V(s * (1 - 0.85 * ua), -0.3 - 0.7 * ua, 0.1).normalize()); a.inner.rotation.y = -s * 1.57 * ur; });
      Lg.forEach((a, i) => { const s = i ? 1 : -1; a.G.quaternion.setFromUnitVectors(V(0, -1, 0), V(s * (1 - 0.9 * la), -0.15 - 0.85 * la, 0).normalize()); a.inner.rotation.y = s * 1.5 * lr; });
    };
  },
};
