/* ---------- 292. Dating a pregnancy: gestational age and fetal size */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'dating', look: 'real', title: 'Dating a pregnancy: gestational age and fetal size', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 6.4, 0, 0, 0], [0.24, 0.4, 0.4, 4.6, -0.8, 0, 0], [0.5, 0.4, 0.4, 4.6, 0.8, 0, 0], [0.74, 0.4, 0.6, 6.0, 0, 0, 0], [1, 0.4, 0.6, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'Two ways of counting', 'Clinicians count gestational age from the first day of the last menstrual period, about two weeks before conception. Embryologists count fertilisation age from conception. A pregnancy described as 12 weeks gestation is therefore an embryo or fetus about 10 weeks after fertilisation.'],
    [0.24, 'Crown-rump length', 'In the first trimester the most accurate measure is the crown-rump length on ultrasound, from the top of the head to the bottom of the rump. Between about 7 and 14 weeks, size varies very little between fetuses, so it dates a pregnancy to within about five days.'],
    [0.5, 'Later measurements', 'After 14 weeks the fetus curls and stretches, so the head circumference, biparietal diameter, abdominal circumference and femur length are used. Variation between fetuses grows with age, so later scans are less accurate for dating and are used instead to assess growth.'],
    [0.74, 'Why dating matters', 'An accurate due date, 40 weeks of gestational age, guides screening tests that depend on gestation, the recognition of preterm and post-term birth, the timing of induction, and the detection of growth problems. The date from an early scan replaces the menstrual date when they differ by more than a few days.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const emb = (x, s, curl) => { const G = new THREE.Group(); G.position.x = x; G.scale.setScalar(s); g.add(G); const sk = skinMat({ c: 0xf0c4ac }); const h = ellip(sk, V(0, 0.45, 0.1), [0.38, 0.4, 0.36]), b = tube([V(0, 0.2, 0), V(0.05, -0.3, -0.15 * curl), V(-0.05, -0.75, 0.1 * curl)], 0.24, sk, 20); G.add(h, b); [-1, 1].forEach(sd => { G.add(tube([V(sd * 0.22, -0.55, 0.1), V(sd * 0.3, -0.8, 0.35), V(sd * 0.15, -0.65, 0.5)], 0.07, sk, 10)); }); return G; };
    const E1 = emb(-1.6, 0.55, 1), E2 = emb(0, 0.85, 1), E3 = emb(1.8, 1.2, 1.4);
    const crM = M(0xffe060, { em: 0xc0a020, emI: 0.7, fade: true }), cr = tube([V(-1.6, 0.55 * 0.85, 0.35), V(-1.6, -0.55 * 0.95, 0.35)], 0.015, crM, 4); g.add(cr);
    const bp = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.012, 6, 40), M(0x60c0ff, { em: 0x3080c0, emI: 0.7, fade: true })); bp.position.set(1.8, 0.54, 0.12); g.add(bp);
    const fm = tube([V(1.75, -0.65, 0.55), V(2.15, -0.95, 0.8)], 0.012, M(0x60ff90, { em: 0x30c060, emI: 0.7, fade: true }), 4); g.add(fm);
    S.lab('Crown-rump length (7 to 14 weeks)', V(-1.6, 0.0, 0.4), 0.24, 0.5, [-44, 10]);
    S.lab('Head circumference', () => bp.position.clone().add(V(0.47, 0, 0)), 0.5, 0.74, [44, -10]);
    S.lab('Femur length', V(2.0, -0.85, 0.7), 0.52, 0.74, [44, 10]);
    S.lab('Gestational age = fertilisation age + 2 weeks', V(0, 1.2, 0), 0.02, 0.24, [44, -10]);
    S.lab('Due date: 40 weeks gestation', V(0, 1.2, 0), 0.76, 1, [44, -10]);
    return (t) => { setOp(crM, win(t, 0.24, 0.5)); setOp(bp.material, win(t, 0.5, 0.74)); setOp(fm.material, win(t, 0.52, 0.74)); };
  },
};
