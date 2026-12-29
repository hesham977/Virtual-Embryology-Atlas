/* ---------- 500. */
import * as THREE from 'three';
import { cast, cam } from './_real.js?v=e65';

export default {
  id: 'criticalreal', look: 'real', title: 'Critical days on real embryos: which organ is in danger, and when', ch: 'Clinical embryology', sys: 'Early development', dur: 80, poster: 0.32,
  ...cam,
  steps: [
    [0, 'Days 24 to 28: the neural tube closes', 'Here is a real embryo of day 24. The colored tube is still open at both ends. The head end closes on about day 25, and the tail end on about day 28. If the head end stays open, the result is anencephaly. If the tail end stays open, the result is spina bifida. Many women do not yet know that they are pregnant.'],
    [0.2, 'Weeks 3 to 6: the heart', 'The heart is in danger from about week 3 to week 6. In these weeks its walls and septa are formed. Rubella, badly controlled diabetes, alcohol and some medicines can disturb it now. Heart defects are among the most common birth defects.'],
    [0.4, 'Weeks 4 to 6: the limbs', 'At four and a half weeks all four limb buds are present. The arms develop a little before the legs. Thalidomide taken from about day 24 to day 36 stopped the growth of the long bones. The same tablet taken later left the limbs unharmed.'],
    [0.6, 'Weeks 4 to 8: eye, ear and face', 'The colored organs are the eye and the inner ear. The optic fissure closes in week 7. If it stays open, a gap remains in the iris, a coloboma. Rubella in these weeks can cloud the lens and damage the inner ear. The lip closes in weeks 5 to 6, and the palate follows in weeks 6 to 9.'],
    [0.8, 'After week 8: the danger changes', 'At day 56 the organs have been formed. A harmful influence now seldom causes a gross defect. But the brain, the eyes, the teeth and the external genitalia are still developing. Alcohol can harm the brain until birth.'],
  ],
  build(S) {
    const C = cast(S, [
      { src: 'hd', cs: 11, a: 0, b: 0.2, size: 1.2, show: ['ntube'], glow: 'ntube' },
      { src: 'hd', cs: 12, a: 0.2, b: 0.4, size: 1.2, show: ['heart'], glow: 'heart' },
      { src: 'hd', cs: 14, a: 0.4, b: 0.6, size: 1.24, show: [], body: 1 },
      { src: 'hd', cs: 17, a: 0.6, b: 0.8, size: 1.26, show: ['eyes', 'otic'], glow: 'eyes' },
      { src: 'hd', cs: 23, a: 0.8, b: 1, size: 1.34, show: ['ntube', 'eyes'], glow: 'ntube' },
    ], (q, o) => (o.cs === 11 ? Math.PI / 2 - 0.9 + 1.1 * q : Math.PI / 2 - 0.4 + 0.8 * q));
    const L = (i, n, t, a, b, d, off) => S.lab(t, C.at(i, n, off), a, b, d), P = (x, y, z) => new THREE.Vector3(x, y, z);
    L(0, 'ntube', 'Neural tube', 0.02, 0.197, [-80, 0]); S.lab('Opening at the head end', C.pt(0, P(0.0, 0.89, 0.2)), 0.04, 0.197, [84, -10]); S.lab('Opening at the tail end', C.pt(0, P(0.0, -0.28, 0.8)), 0.05, 0.197, [84, 20]);
    L(1, 'heart', 'Heart', 0.222, 0.397, [84, 0]);
    S.lab('Arm bud', C.pt(2, P(-0.42, -0.3, -0.37)), 0.422, 0.597, [-90, 30]); S.lab('Leg bud', C.pt(2, P(-0.36, -0.58, 0.58)), 0.43, 0.597, [70, 40]); S.lab('Heart bulge', C.pt(2, P(-0.26, -0.03, 0.02)), 0.44, 0.597, [90, 0]);
    L(3, 'eyes', 'Eye', 0.622, 0.797, [84, 20]); L(3, 'otic', 'Inner ear', 0.63, 0.797, [-30, -56]);
    L(4, 'ntube', 'Brain: sensitive until birth', 0.822, 1, [-96, -30]); L(4, 'eyes', 'Eye', 0.83, 1, [84, 10]);
    return (t) => C.set(t);
  },
};
