/* ---------- 74. Optic fissure and coloboma */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e29';
import { irisSkin } from './_kit.js?v=e29';

export default {
  id: 'coloboma', look: 'real', title: 'The optic fissure and coloboma', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.5,
  cam: [2.4, -2.0, 4.6, 0, 0, 0], view: keyCam([[0, 2.6, -2.4, 4.2, 0, 0, 0], [0.22, 1.2, -3.2, 3.8, 0, 0, 0], [0.42, 0.4, 0.2, 5.4, 0, 0, 0], [0.62, 0.0, 0.0, 4.2, 0, 0, 0], [0.82, 0.6, 0.4, 4.8, 0, 0, 0], [1, 0.4, 0.2, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'The optic cup and fissure', 'The optic vesicle invaginates to form a double-walled optic cup. A groove on its lower surface, the optic or choroid fissure, runs along the optic stalk and lets the hyaloid artery enter the eye.'],
    [0.22, 'Closure in week 7', 'During week 7 the lips of the fissure fuse, beginning in the middle and spreading forward and backward, so the cup becomes a complete ring around the lens and the hyaloid vessels are enclosed in the optic nerve.'],
    [0.42, 'Coloboma', 'If the fissure fails to close, a gap remains in the lower part of the eye. In the iris it gives a keyhole-shaped pupil pointing downward. The defect can extend into the ciliary body, choroid, retina and optic nerve.'],
    [0.62, 'Effects on vision', 'A coloboma limited to the iris affects mainly appearance and light sensitivity. When the retina or optic nerve is involved, there is a field defect in the upper visual field, and vision may be reduced.'],
    [0.82, 'Associations', 'Coloboma may be inherited or part of syndromes, notably CHARGE: coloboma, heart defects, atresia of the choanae, restricted growth and development, genital and ear anomalies. Other eye anomalies, such as congenital cataract after rubella infection, arise from different developmental insults.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const cupM = M(0x3a2a2a, { bump: 0.4, side: THREE.DoubleSide }), cup = new THREE.Mesh(new THREE.SphereGeometry(1.2, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.62), cupM); cup.rotation.x = -Math.PI / 2; g.add(cup);
    const gapM = M(0x0a0608, { flat: true, fade: true }), gap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.9), gapM); gap.position.set(0, -0.75, -0.25); g.add(gap);
    const stalk = tube([V(0, 0, -1.2), V(0, -0.1, -2.6)], 0.35, M(0xe8cdb8, { bump: 0.4 }), 16); g.add(stalk);
    const hyM = M(0xbf3544, { bump: 0.3, fade: true }), hy = tube([V(0, -0.6, -2.6), V(0, -0.55, -1.2), V(0, -0.2, -0.2), V(0, 0, 0.6)], 0.05, hyM, 30); g.add(hy);
    const lens = ellip(M(0xeef4ff, { op: 0.55, rough: 0.05, coat: 1 }), V(0, 0, 0.75), [0.55, 0.55, 0.32]); g.add(lens);
    const irisM = M(0x5a7a9a, { bump: 0.6, fade: true }), iris = new THREE.Mesh(new THREE.RingGeometry(0.32, 1.05, 64), irisM); iris.position.set(0, 0, 1.05); g.add(iris); irisSkin(iris);
    const pupM = M(0x050505, { flat: true, fade: true }), pup = new THREE.Mesh(new THREE.CircleGeometry(0.32, 40), pupM); pup.position.set(0, 0, 1.06); pup.renderOrder = 2; g.add(pup);
    const keyM = M(0x050505, { flat: true, fade: true }), key = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.18, -0.1), new THREE.Vector2(0.18, -0.1), new THREE.Vector2(0.28, -1.0), new THREE.Vector2(-0.28, -1.0)])), keyM); key.position.set(0, 0, 1.07); key.renderOrder = 3; g.add(key);
    S.lab('Optic cup', V(0.9, 0.6, 0.0), 0.0, 0.42, [44, -10]);
    S.lab('Optic fissure', V(0, -1.1, 0.0), 0.02, 0.22, [44, 10]);
    S.lab('Hyaloid artery', V(0, -0.6, -1.8), 0.02, 0.4, [-44, 10]);
    S.lab('Fissure fuses', V(0, -1.1, 0.0), 0.24, 0.4, [44, 10]);
    S.lab('Keyhole pupil (iris coloboma)', V(0, -0.6, 1.1), 0.44, 0.8, [44, 10]);
    S.lab('Lens', V(0.4, 0.3, 0.9), 0.0, 0.42, [44, -20]);
    return (t) => {
      const close = ss(t, 0.24, 0.36) * (t < 0.42 ? 1 : 0);
      gap.scale.set(1 - close + 0.001, 1, 1); setOp(gapM, t < 0.42 ? 1 - close : 0);
      const front = ss(t, 0.4, 0.46); setOp(irisM, front); setOp(pupM, front); setOp(keyM, front * (1 - ss(t, 0.9, 0.97)) * (t > 0.42 ? 1 : 0));
      setOp(hyM, 1 - front);
    };
  },
};
