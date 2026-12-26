/* ---------- 170. Poland syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e34';
import { skinMat, torso } from './_kit.js?v=e34';

export default {
  id: 'poland', look: 'real', title: 'Poland syndrome: absent pectoralis major and hand anomalies', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.55,
  cam: [0.4, 0.4, 6.0, 0, 0.2, 0], view: keyCam([[0.0, 0.54, 0.54, 8.1, 0.0, 0.2, 0.0], [0.26, -2.16, 0.81, 6.21, -0.6, 0.4, 0.0], [0.5, -2.43, 0.27, 5.67, -0.8, 0.2, 0.0], [0.74, -3.51, -0.81, 4.59, -1.6, -0.6, 0.0], [1, 0.4, 0.4, 6.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Muscles of the chest wall', 'The pectoral muscles develop from hypaxial myotome cells that migrate into the limb bud and then spread back over the front of the chest wall. Their blood supply comes from branches of the subclavian artery.'],
    [0.26, 'Absent pectoralis major', 'In Poland syndrome the sternal head of pectoralis major is missing on one side, more often the right, so the front fold of the armpit is absent and the chest looks flat. The nipple and breast may also be small or absent, and ribs can be deformed.'],
    [0.5, 'A vascular cause', 'The leading explanation is reduced blood flow through the subclavian artery or its branches around week 6, when the chest muscles and the hand are forming, a subclavian artery supply disruption sequence. Most cases are sporadic.'],
    [0.74, 'The hand', 'On the same side, the hand may be small with short, webbed fingers, symphalangism or brachysyndactyly. Treatment ranges from nothing in mild cases to chest wall reconstruction with a muscle flap or implant and surgery to separate the fingers.'],
  ],
  build(S) {
    const g = S.root, D = 42, sk = skinMat({ c: 0xdc9e86, op: 0.55, fade: true });
    const TB = new THREE.Group(); TB.scale.setScalar(0.92); TB.position.y = -0.3; g.add(TB); const tr = torso(TB, { mat: sk, arms: false }).mesh;
    const pM = [M(0xb04a4e, { bump: 0.8 }), M(0xb04a4e, { bump: 0.8, fade: true })], pec = [1, -1].map((sd, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2), pM[i]); m.rotation.x = Math.PI / 2; m.scale.set(1, 0.25, 0.7); m.position.set(sd * 0.5, 0.5, 0.42); g.add(m); return m; });
    const nip = [1, -1].map(sd => { const m = ellip(M(0xb07060, {}), V(sd * 0.5, 0.35, 0.6), [0.05, 0.05, 0.03]); g.add(m); return m; });
    const scl = tube([V(-0.2, 1.6, 0.2), V(-0.8, 1.35, 0.3), V(-1.4, 1.15, 0.2)], 0.06, M(0xc0302e, { bump: 0.3, fade: true }), 16); g.add(scl);
    const arm = tube([V(-0.95, 1.0, 0), V(-1.3, -0.2, 0.1), V(-1.5, -1.3, 0.2)], 0.2, skinMat({ c: 0xdc9e86 }), 16); g.add(arm);
    const hand = ellip(skinMat({ c: 0xdc9e86 }), V(-1.52, -1.6, 0.25), [0.18, 0.22, 0.1]); g.add(hand);
    const fM = skinMat({ c: 0xdc9e86 }), fing = [...Array(4)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.22, 4, 8), fM); m.position.set(-1.65 + i * 0.08, -1.95, 0.25); g.add(m); return m; });
    S.lab('Pectoralis major', V(0.5, 0.6, 0.6), 0.02, 0.26, [44, -10]);
    S.lab('Missing on one side', V(-0.5, 0.6, 0.6), 0.28, 0.5, [-44, -10]);
    S.lab('Subclavian artery', V(-0.8, 1.3, 0.1), 0.5, 0.74, [-44, -10]);
    S.lab('Short, webbed fingers', V(-1.57, -1.95, 0.3), 0.76, 1, [-44, 10]);
    return (t) => {
      setOp(sk, 0.55); const ab = ss(t, 0.26, 0.36), hd = ss(t, 0.74, 0.84);
      setOp(pM[1], 1 - ab); nip[1].scale.set(0.05, 0.05, 0.03).multiplyScalar(1 - 0.5 * ab); setOp(scl.material, win(t, 0.48, 0.76)); scl.material.color.set(t > 0.56 ? 0x8a3040 : 0xc0302e);
      fing.forEach((m, i) => { m.scale.y = 1 - 0.5 * hd; m.position.y = -1.95 + 0.06 * hd; m.position.x = -1.65 + i * lerp(0.08, 0.06, hd); });
    };
  },
};
