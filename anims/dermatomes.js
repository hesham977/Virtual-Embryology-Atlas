/* ---------- 127. Limb rotation and dermatomes */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e26';

export default {
  id: 'dermatomes', look: 'real', title: 'Rotation of the limbs and the pattern of dermatomes', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 7.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.6, 0, 0, 0], [0.24, 1.8, 0.6, 6.4, 0, 0.6, 0], [0.48, 1.4, -0.4, 7.4, 0, -0.9, 0], [0.72, 0.4, 0.2, 8.0, 0, -0.7, 0], [1, 0.4, 0.6, 8.6, 0, -0.4, 0]]),
  steps: [
    [0, 'Limb buds and segmental nerves', 'The limb buds grow out opposite specific segments: the upper limb opposite C5 to T1, the lower limb opposite L2 to S2. The spinal nerves of these segments grow into the limbs, so each strip of skin, a dermatome, is supplied by one spinal nerve.'],
    [0.24, 'Upper limbs rotate laterally', 'In week 7 the limbs rotate in opposite directions. The upper limbs rotate laterally through 90 degrees, so the extensor muscles end up on the lateral and posterior surface and the thumb lies laterally.'],
    [0.48, 'Lower limbs rotate medially', 'The lower limbs rotate medially through almost 90 degrees, so the extensors come to lie on the anterior surface and the big toe lies medially. This is why the knee faces forward while the elbow faces backward.'],
    [0.72, 'A spiral dermatome pattern', 'Because of the rotation, the dermatomes of the lower limb spiral around it: L4 over the medial leg and big toe, L5 over the dorsum of the foot, S1 over the lateral foot and sole. These maps are used to localise spinal nerve lesions.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const sk = M(0xe3a88e, { bump: 0.4 }); const trunk = ellip(sk, V(0, 0.4, 0), [0.9, 1.7, 0.55]); g.add(trunk);
    const cols = [0x6a8ae0, 0x60c0a0, 0xe0c050, 0xe08050, 0xd05080];
    const limb = (sd, y, len, upper) => { const out = new THREE.Group(), grp = new THREE.Group(); out.position.set(sd * 0.8, y, 0); g.add(out); out.add(grp); grp.userData.out = out; /* out hangs beside the trunk; grp spins about the long axis: +y preaxial, +z flexor side */ for (let i = 0; i < 5; i++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, len, 24, 1, true, i * Math.PI * 2 / 5 + Math.PI * 0.3, Math.PI * 2 / 5), M(cols[i], { bump: 0.3, side: THREE.DoubleSide })); st.rotation.z = sd * Math.PI / 2; st.scale.x = sd; st.position.x = sd * len / 2; grp.add(st); } const tip = ellip(sk, V(sd * (len + 0.15), 0, 0), [0.18, 0.08, 0.22]); grp.add(tip); const dig = ellip(M(0xffffff, { em: 0xffffff, emI: 0.2 }), V(sd * (len + 0.2), 0, upper ? 0.2 : -0.2), [0.06, 0.06, 0.06]); dig.position.set(sd * (len + 0.12), 0.2, 0); grp.add(dig); const jt = ellip(M(0xf4efe6, { bump: 0.3 }), V(sd * len * 0.5, 0, -0.19), [0.1, 0.08, 0.06]); grp.add(jt); Object.assign(grp.userData, { dig, jt, sd, len }); return grp; };
    const uL = limb(-1, 1.2, 1.4, true), uR = limb(1, 1.2, 1.4, true), lL = limb(-1, -0.9, 1.7, false), lR = limb(1, -0.9, 1.7, false);
    const at = (G, f = 0.5) => () => G.localToWorld(V(G.userData.sd * G.userData.len * f, 0, 0)).add(V(0, 0, 0.22)), wp = (o) => () => o.getWorldPosition(V());
    S.lab('Upper limb bud (C5 to T1)', at(uR), 0.02, 0.24, [44, -10]);
    S.lab('Lower limb bud (L2 to S2)', at(lR), 0.02, 0.24, [44, 10]);
    S.lab('Thumb side', wp(uL.userData.dig), 0.04, 0.48, [-44, 10]);
    S.lab('Upper limb rotates laterally', at(uR, 0.3), 0.26, 0.48, [44, -14]);
    S.lab('Elbow', wp(uR.userData.jt), 0.26, 0.48, [44, 14]);
    S.lab('Lower limb rotates medially', at(lR, 0.3), 0.5, 0.72, [44, -10]);
    S.lab('Great toe side', wp(lL.userData.dig), 0.5, 0.72, [-44, 10]);
    S.lab('Knee', wp(lR.userData.jt), 0.5, 0.72, [44, 14]);
    S.lab('Dermatomes spiral around the limb', at(lR, 0.6), 0.74, 1, [44, 10]);
    return (t) => {
      const ad = ss(t, 0.06, 0.24), ru = ss(t, 0.26, 0.42), rl = ss(t, 0.5, 0.66), q = Math.PI / 2;
      // before rotation the limbs hang with the thumb and great toe forward and the elbow and knee pointing out
      uL.rotation.x = uR.rotation.x = q * ad * (1 - ru); lL.rotation.x = lR.rotation.x = q * (ad + rl);
      [uL, uR].forEach(G => { G.userData.out.rotation.z = -G.userData.sd * 1.15 * ad; }); [lL, lR].forEach(G => { G.userData.out.rotation.z = -G.userData.sd * 1.35 * ad; });
    };
  },
};
