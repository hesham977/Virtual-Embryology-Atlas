/* ---------- 129. Congenital talipes equinovarus (clubfoot) */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e34';
import { skinMat, foot as footKit } from './_kit.js?v=e34';

export default {
  id: 'clubfoot', look: 'real', title: 'Clubfoot: congenital talipes equinovarus', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.42,
  cam: [2.4, 0.6, 4.4, 0, -0.6, 0], view: keyCam([[0, 2.6, 0.6, 4.4, 0, -0.6, 0], [0.24, 0.6, 0.4, 4.6, 0, -0.8, 0], [0.48, 3.6, -0.4, 2.4, 0, -1.0, 0], [0.72, 2.4, 0.8, 4.4, 0, -0.8, 0], [1, 2.6, 0.6, 4.4, 0, -0.6, 0]]),
  steps: [
    [0, 'The normal foot', 'The foot plate forms in week 6, and the foot gradually rotates so that the sole faces downward. In the fetus the feet are normally turned in, and they straighten during the fetal period.'],
    [0.24, 'Clubfoot', 'In talipes equinovarus the foot is fixed in plantar flexion, equinus, turned in at the heel, varus, and adducted and supinated at the forefoot, with a deep crease across the sole. It affects about 1 in 1,000 births, more often boys, and is bilateral in about half.'],
    [0.48, 'Causes', 'Most cases are idiopathic, with abnormal shape of the talus and tight medial and posterior soft tissues. Clubfoot also occurs with neuromuscular conditions such as spina bifida, with arthrogryposis and with oligohydramnios.'],
    [0.72, 'The Ponseti method', 'Treatment starts soon after birth with gentle manipulation and a series of weekly plaster casts that correct the deformity step by step, often followed by a small cut of the Achilles tendon and a brace worn for several years to prevent relapse.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const sk = skinMat({ c: 0xd8957c });
    const leg = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 1.9], [0.36, 1.85], [0.4, 1.3], [0.34, 0.6], [0.26, 0.0], [0.24, -0.55]].map(([r, y]) => new THREE.Vector2(r, y)), 40), sk); leg.scale.z = 0.9; g.add(leg);
    const foot = new THREE.Group(); foot.position.set(0, -0.7, 0); g.add(foot); const fm = footKit(foot, { ankle: 0.12 }); fm.position.y -= 0.0;
    const ank = ellip(sk, V(0, -0.62, -0.02), [0.255, 0.3, 0.25]); g.add(ank); const crM = M(0xb06a5a, { flat: true, fade: true }), cr = ellip(crM, V(0, -0.45, 0.35), [0.3, 0.01, 0.03]); foot.add(cr);
    const castM = M(0xf4f2ee, { rough: 0.9, op: 0.85, fade: true }), cast = tube([V(0, 0.8, 0), V(0, -0.5, 0.0), V(0, -0.9, 0.6), V(0, -0.9, 1.1)], 0.42, castM, 30); g.add(cast);
    S.lab('Plantar flexion (equinus)', () => foot.localToWorld(V(0.15, -0.05, 0.45)), 0.26, 0.72, [44, 10]);
    S.lab('Inverted heel (varus)', () => foot.localToWorld(V(-0.2, -0.1, -0.15)), 0.3, 0.72, [-44, 10]);
    S.lab('Adducted, supinated forefoot', () => foot.localToWorld(V(-0.15, -0.1, 0.95)), 0.34, 0.72, [-44, -10]);
    S.lab('Serial casts correct the deformity', V(0.5, -0.6, 0.5), 0.74, 1, [44, -10]);
    return (t) => {
      const cf = ss(t, 0.24, 0.36) * (1 - ss(t, 0.76, 0.96));
      foot.rotation.set(0.9 * cf, -0.7 * cf, 0.6 * cf); setOp(crM, cf); setOp(castM, win(t, 0.74, 0.96) * 0.85);
    };
  },
};
