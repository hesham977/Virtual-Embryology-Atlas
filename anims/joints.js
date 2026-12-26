/* ---------- 241. Development of synovial joints */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e33';
import { longBoneGeo } from './_kit.js?v=e33';

export default {
  id: 'joints', look: 'real', title: 'Development of synovial joints', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [3.0, 0.6, 4.4, 0, 0, 0], view: keyCam([[0, 3.0, 0.6, 4.4, 0, 0, 0], [0.24, 2.2, 0.4, 3.0, 0, 0, 0], [0.5, 2.6, 0.6, 3.6, 0, 0, 0], [0.74, 3.2, 1.0, 4.4, 0, 0, 0], [1, 3.0, 0.6, 4.4, 0, 0, 0]]),
  steps: [
    [0, 'A continuous cartilage rod', 'In the limb bud, mesenchyme condenses into continuous rods that become cartilage. At the future joint sites the rod does not divide at first.'],
    [0.24, 'The interzone', 'At each joint site, from about the sixth week, cells stop forming cartilage and flatten into a dense band, the interzone, under the control of signals including GDF5 and WNT. The cartilage on either side becomes the ends of two separate bones.'],
    [0.5, 'Cavitation', 'From about the eighth week the centre of the interzone breaks down and a fluid-filled space appears, the joint cavity. The outer layers form articular cartilage on each bone end, and the surrounding mesenchyme forms the fibrous capsule, the synovial membrane, ligaments and, in the knee, the menisci.'],
    [0.74, 'Movement shapes the joint', 'Fetal movement is essential. Muscle contractions maintain the cavity and shape the articular surfaces; without movement the cavity fails or fuses again. This is why fetal akinesia, from nerve or muscle disease or lack of space, causes arthrogryposis with stiff, contracted joints.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const cM = M(0xb8cce8, { bump: 0.35, coat: 0.8, coatR: 0.2, rough: 0.3, fade: true }), top = new THREE.Mesh(longBoneGeo(2.3, { r: 0.24, e: 1.75 }), cM), bot = new THREE.Mesh(longBoneGeo(2.3, { r: 0.24, e: 1.75 }), cM); g.add(top, bot);
    const izM = M(0x8a90c0, { bump: 0.5, fade: true }), iz = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 32), izM); g.add(iz);
    const rodM = M(0xb8cce8, { bump: 0.35, coat: 0.8, coatR: 0.2, rough: 0.3, fade: true }), rod = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.7, 40), rodM); g.add(rod); const cavM = M(0x9ad0ff, { op: 0.6, fade: true }), cav = ellip(cavM, V(0, 0, 0), [0.38, 0.06, 0.38]); g.add(cav);
    const capM = M(0xf0e0c8, { op: 0.35, fade: true, side: THREE.DoubleSide }), cap = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 32, 1, true), capM); g.add(cap);
    const muM = M(0xa83c46, { bump: 0.8 }), mu = tube([V(0.55, 1.6, 0), V(0.75, 0.6, 0.1), V(0.6, -0.6, 0.1)], 0.13, muM, 24); g.add(mu);
    S.lab('Continuous cartilage rod', V(0.26, 0.8, 0.14), 0.02, 0.24, [44, -10]);
    S.lab('Interzone (GDF5)', () => iz.position, 0.24, 0.5, [-44, 10]);
    S.lab('Joint cavity', () => cav.position, 0.5, 0.74, [-44, 10]);
    S.lab('Capsule and synovial membrane', V(0.55, 0.3, 0), 0.55, 0.74, [44, -10]);
    S.lab('Muscle contraction moves the joint', V(0.75, 0.6, 0.1), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, izk = ss(t, 0.24, 0.32), cv = ss(t, 0.48, 0.6), mv = ss(t, 0.74, 0.8);
      const gap = 0.12 * cv, ang = 0.5 * mv * Math.sin(s * 1.4);
      top.position.set(0, 1.2 + gap, 0); bot.rotation.z = ang; bot.position.set(-Math.sin(ang) * 1.2, -(1.2 + gap) * Math.cos(ang) - 0, 0);
      setOp(rodM, 1 - izk); setOp(cM, izk); setOp(izM, izk * (1 - cv)); iz.scale.set(1, 1 - 0.5 * cv, 1); setOp(cavM, 1 * cv); cav.scale.set(0.38, 0.06 + gap * 0.4, 0.38); setOp(capM, 1 * ss(t, 0.55, 0.65));
      mu.visible = t > 0.72; mu.scale.setScalar(1 + 0.04 * Math.sin(s * 1.4) * mv);
    };
  },
};
