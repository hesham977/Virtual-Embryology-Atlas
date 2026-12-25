/* ---------- 271. The decidua: basalis, capsularis and parietalis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e26';

export default {
  id: 'decidua', look: 'real', title: 'The decidua: basalis, capsularis and parietalis', ch: 'General embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 6.8, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 6.8, 0, 0, 0], [0.24, 1.2, 0.6, 4.2, 0, 0.8, 0], [0.5, 0.4, 0.6, 6.0, 0, 0, 0], [0.74, 1.6, 0.4, 5.6, 0, -0.2, 0], [1, 0.4, 0.6, 6.8, 0, 0, 0]]),
  steps: [
    [0, 'The decidual reaction', 'After implantation, progesterone transforms the endometrial stromal cells: they swell with glycogen and lipid into decidual cells. This decidual reaction nourishes the early embryo and controls how deeply the trophoblast can invade.'],
    [0.24, 'Three regions named by position', 'The decidua is named by its relation to the embryo. The decidua basalis lies beneath the conceptus and forms the maternal part of the placenta. The decidua capsularis covers the conceptus on the side facing the uterine cavity. The decidua parietalis lines the rest of the uterus.'],
    [0.5, 'The cavity closes', 'As the conceptus grows, the decidua capsularis bulges into the uterine cavity and thins. By about the fourth month it meets and fuses with the decidua parietalis on the opposite wall, obliterating the uterine cavity. The chorion under the capsularis loses its villi and becomes the smooth chorion.'],
    [0.74, 'Clinical relevance', 'Bleeding from the decidua early in pregnancy is common and may mimic a period. A deficient decidua basalis allows placenta accreta. After delivery the decidua is shed as the lochia, and in an ectopic pregnancy the endometrium may still undergo decidual change and be passed as a decidual cast.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const myM = M(0xb05a58, { bump: 0.8, op: 0.5, fade: true, side: THREE.DoubleSide }), my = new THREE.Mesh(new THREE.SphereGeometry(2.2, 48, 32, Math.PI, Math.PI), myM); my.scale.set(1, 1.2, 0.8); g.add(my);
    const dpM = M(0xe8b0a0, { bump: 0.7, op: 0.75, fade: true, side: THREE.DoubleSide }), dp = new THREE.Mesh(new THREE.SphereGeometry(1.9, 48, 32, Math.PI, Math.PI), dpM); dp.scale.set(1, 1.2, 0.8); g.add(dp);
    const dbM = M(0xd07060, { bump: 0.9 }), db = new THREE.Mesh(new THREE.SphereGeometry(1.88, 32, 16, 0, Math.PI * 2, 0, 0.6), dbM); db.scale.set(1, 1.2, 0.8); g.add(db);
    const ch = new THREE.Group(); g.add(ch);
    const csM = M(0xf0c0b0, { bump: 0.6, op: 0.5, fade: true }), cap = ellip(csM, V(), [1, 1, 1]); ch.add(cap);
    const cvM = M(0xc07080, { bump: 1.0 }), cv = ellip(cvM, V(), [1, 1, 1]); ch.add(cv);
    const em = ellip(skinMat({ c: 0xf0c8b0 }), V(), [0.2, 0.3, 0.2]); ch.add(em);
    S.lab('Decidua basalis: maternal placenta', V(0.3, 2.08, 0.55), 0.24, 0.74, [44, -10]);
    S.lab('Decidua capsularis', () => ch.position.clone().add(V(0.5 * ch.scale.y, -0.8 * ch.scale.y, 0.25 * ch.scale.y)), 0.26, 0.74, [44, 10]);
    S.lab('Decidua parietalis', V(-1.7, -0.6, 0.6), 0.28, 0.74, [-44, 10]);
    S.lab('Uterine cavity obliterated', V(0, -1.6, 0.3), 0.6, 1, [-44, 10]);
    return (t) => {
      const gr = lerp(0.35, 1.75, ss(t, 0.1, 0.66)); ch.position.set(0, 2.05 - gr * 1.0, 0); ch.scale.setScalar(gr); cap.scale.set(1, 1, 0.75); cv.scale.set(0.8, 0.8, 0.6); cv.position.z = -0.1; em.position.y = 0.2;
      setOp(myM, 1); setOp(dpM, 0.75); setOp(csM, 1 * (1 - 0.3 * ss(t, 0.5, 0.66)));
    };
  },
};
