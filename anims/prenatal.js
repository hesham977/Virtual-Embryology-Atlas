/* ---------- 291. Prenatal diagnosis: screening, NIPT, CVS and amniocentesis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'prenatal', look: 'real', title: 'Prenatal diagnosis: screening, NIPT, CVS and amniocentesis', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 1.6, 0.6, 4.4, 0, 0.2, 0], [0.5, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, 0.4, 0.8, 5.6, 0, 0.2, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Screening first', 'In the first trimester, combined screening uses maternal age, nuchal translucency on ultrasound and blood markers to estimate the chance of trisomy. Cell-free DNA in maternal blood, mostly shed from the placenta, can be sequenced in non-invasive prenatal testing, which detects trisomies 21, 18 and 13 with high accuracy. These are screening tests: a positive result needs confirmation.'],
    [0.24, 'Chorionic villus sampling', 'From 11 weeks, a small sample of chorionic villi is taken from the placenta, through the abdomen or the cervix under ultrasound guidance. The cells are fetal in origin and give an early diagnosis, but in about one percent the result reflects mosaicism confined to the placenta.'],
    [0.5, 'Amniocentesis', 'From 15 weeks a needle is passed through the abdomen into the amniotic sac and amniotic fluid is withdrawn. It contains fetal cells shed from the skin, airways and urinary tract, which are analysed by microarray or karyotype, and the fluid can be tested for infection or alpha-fetoprotein.'],
    [0.74, 'Risks and choices', 'Both invasive procedures carry a small risk of miscarriage, now estimated at well under one percent in experienced hands. The detailed anomaly scan at around 20 weeks examines fetal structure. Counselling before and after testing helps parents decide what information they want and what to do with it.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xc06a66, { bump: 0.6, op: 0.32, fade: true, side: THREE.DoubleSide }), ut = new THREE.Mesh(new THREE.SphereGeometry(1.7, 48, 32), utM); ut.scale.set(1, 1.15, 0.9); g.add(ut);
    const afM = M(0x9ac8f0, { op: 0.22, fade: true }), af = new THREE.Mesh(new THREE.SphereGeometry(1.5, 40, 28), afM); af.scale.set(1, 1.12, 0.88); g.add(af);
    const plM = M(0x8a2a3a, { bump: 0.9 }), pl = new THREE.Mesh(new THREE.SphereGeometry(1.62, 40, 16, 0, Math.PI * 2, 0, 0.75), plM); pl.scale.set(1, 1.15, 0.9); g.add(pl);
    const fe = new THREE.Group(); fe.position.set(0, -0.2, 0); g.add(fe);
    const fsk = skinMat({ c: 0xf0c4ac }), fh = ellip(fsk, V(0, 0.55, 0.05), [0.42, 0.45, 0.42]), fb = ellip(fsk, V(0, -0.2, 0.1), [0.38, 0.55, 0.36]); fe.add(fh, fb);
    const fl = [[-0.3, -0.5, 0.35], [0.3, -0.5, 0.35]].map(p => { const m = tube([V(p[0], -0.5, 0.2), V(p[0] * 0.8, -0.65, 0.55), V(p[0] * 0.5, -0.35, 0.6)], 0.09, fsk, 12); fe.add(m); return m; });
    const fa = [-1, 1].map(s => { const m = tube([V(s * 0.3, 0.15, 0.2), V(s * 0.35, -0.1, 0.5), V(s * 0.1, 0.15, 0.55)], 0.07, fsk, 12); fe.add(m); return m; });
    const cd = tube([V(0, -0.15, 0.45), V(0.6, 0.2, 0.6), V(0.4, 1.0, 0.3), V(0.0, 1.55, 0.1)], 0.05, M(0xe8e0f0, { bump: 0.3 }), 30); g.add(cd);

    const ndM = M(0xd0d8e0, { rough: 0.2, coat: 1, fade: true }), nd = tube([V(0, 0, 2.6), V(0, 0, 0.9)], 0.02, ndM, 4); g.add(nd);
    const cf = dots(g, 40, M(0xb070e0, { em: 0x6030a0, emI: 0.5 }), (i, t) => { const u = ((i / 40) + t * 3) % 1; return [V(-0.8 + 1.6 * R(i), 1.5 - 3.3 * u, 1.6 + 0.3 * R(i + 4)), 0.03 * win(t, 0.02, 0.24)]; });
    const vs = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.1), M(0x8a2a3a, { op: 0.5, fade: true })); vs.position.set(0, 2.3, 1.7); g.add(vs);
    S.lab('Cell-free placental DNA in maternal blood', V(0.8, 0.4, 1.7), 0.02, 0.24, [44, -10]);
    S.lab('CVS: sample of chorionic villi from 11 weeks', () => pl.position.clone().add(V(0, 1.5, 0.6)), 0.26, 0.5, [44, -10]);
    S.lab('Amniocentesis: fluid with fetal cells from 15 weeks', V(0, -0.6, 1.3), 0.52, 0.74, [44, 10]);
    S.lab('Anomaly scan around 20 weeks', () => fe.position.clone().add(V(0, 0.55, 0.4)), 0.76, 1, [-44, -10]);
    return (t) => {
      cf.set(t); setOp(utM, 0.32); setOp(afM, 0.22); vs.visible = false;
      const cvs = win(t, 0.26, 0.5), am = win(t, 0.52, 0.74); setOp(ndM, Math.max(cvs, am));
      if (cvs > 0.01) { nd.position.set(0, 1.1, 0); nd.rotation.x = -0.5; } else { nd.position.set(0.5, -0.8, 0); nd.rotation.x = 0; }
      nd.scale.z = 1;
    };
  },
};
