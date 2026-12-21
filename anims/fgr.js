/* ---------- 295. Fetal growth restriction */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'fgr', look: 'real', title: 'Fetal growth restriction', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 1.6, 0.6, 4.4, 0, 0.2, 0], [0.5, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, 0.4, 0.8, 5.6, 0, 0.2, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Growth depends on supply', 'Fetal growth in the second half of pregnancy depends mainly on the supply of oxygen and nutrients across the placenta. A fetus that fails to reach its growth potential has fetal growth restriction, usually defined by a small size with abnormal Doppler or slowing growth.'],
    [0.24, 'Placental causes are commonest', 'Most cases result from placental insufficiency, often from poor spiral artery remodelling, the same process behind pre-eclampsia. Other causes are maternal smoking, alcohol, undernutrition and chronic disease, fetal chromosomal or genetic disorders, congenital infection and multiple pregnancy.'],
    [0.5, 'Brain sparing', 'A fetus short of oxygen redistributes blood to the brain, heart and adrenals at the expense of the gut, kidneys and limbs. The head stays relatively normal while the abdomen and liver are small: asymmetric growth restriction. Reduced kidney perfusion lowers urine output and the amniotic fluid volume falls.'],
    [0.74, 'Monitoring and consequences', 'Serial scans with umbilical artery Doppler track deterioration: absent or reversed end-diastolic flow signals severe compromise, and the ductus venosus waveform helps decide timing of delivery. Affected babies are at risk of stillbirth, hypoglycaemia and hypothermia, and in later life of hypertension, type 2 diabetes and heart disease, the developmental origins of adult disease.'],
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

    const ua = new Flow(g, [V(0, -0.15, 0.45), V(0.6, 0.2, 0.6), V(0.4, 1.0, 0.3), V(0.0, 1.55, 0.1)], 18, 0xd01a2a, 0.04, 0.6);
    const ox = dots(g, 40, M(0xff6060, { em: 0xc02020, emI: 0.5 }), (i, t) => { const u = ((i / 40) + t * 2) % 1, k = 1 - 0.65 * ss(t, 0.24, 0.36); return [V(-0.5 + R(i), 2.6 - 1.0 * u, 0.2), 0.035 * (R(i + 5) < k ? 1 : 0.0001)]; });
    const br = dots(g, 20, M(0xff4040, { em: 0xc02020, emI: 0.7 }), (i, t) => { const a = R(i) * 6.28; return [fe.position.clone().add(V(0.3 * Math.cos(a), 0.55 + 0.3 * Math.sin(a), 0.3)), 0.03 * win(t, 0.5, 0.76)]; });
    S.lab('Supply across the placenta', () => pl.position.clone().add(V(0.3, 1.5, 0.4)), 0.02, 0.24, [44, -10]);
    S.lab('Placental insufficiency', () => pl.position.clone().add(V(-0.5, 1.45, 0.4)), 0.26, 0.5, [-44, -10]);
    S.lab('Brain sparing: head preserved, abdomen small', () => fe.position.clone().add(V(0.4, 0.55, 0.3)), 0.52, 0.74, [44, -10]);
    S.lab('Less amniotic fluid', V(-1.2, -0.8, 0.5), 0.56, 0.74, [-44, 10]);
    S.lab('Umbilical artery Doppler', V(0.6, 0.2, 0.6), 0.76, 1, [44, 10]);
    return (t) => { const s = t * D, r = ss(t, 0.28, 0.5); ox.set(t); br.set(t); fb.scale.set(0.38 * (1 - 0.3 * r), 0.55 * (1 - 0.15 * r), 0.36 * (1 - 0.3 * r)); fl.forEach(m => m.scale.setScalar(1 - 0.2 * r)); setOp(afM, 0.22 * (1 - 0.6 * ss(t, 0.54, 0.66))); af.scale.set(1 - 0.2 * ss(t, 0.54, 0.66), 1.12 - 0.2 * ss(t, 0.54, 0.66), 0.88); ua.update(s * (t > 0.76 ? (0.5 + 0.5 * Math.sin(s * 3)) : 1), 1); setOp(utM, 0.32); plM.color.set(t > 0.26 ? 0x6a2a3a : 0x8a2a3a); };
  },
};
