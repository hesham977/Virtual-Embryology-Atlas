/* ---------- 293. Congenital infections: the TORCH group */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'torch', look: 'real', title: 'Congenital infections: the TORCH group', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 1.6, 0.6, 4.4, 0, 0.2, 0], [0.5, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, 0.4, 0.8, 5.6, 0, 0.2, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Crossing the placenta', 'Some infections in a pregnant woman cross the placenta and infect the fetus. Their effects depend on the organism and especially on timing: infection during organogenesis tends to cause malformations, later infection causes destruction of formed tissues and growth restriction.'],
    [0.24, 'Toxoplasma and rubella', 'Toxoplasma gondii, from undercooked meat or cat faeces, causes chorioretinitis, hydrocephalus and intracranial calcifications; transmission is more likely late in pregnancy but damage is worse early. Rubella in the first trimester causes cataracts, deafness and heart defects such as patent ductus arteriosus, now rare where vaccination is routine.'],
    [0.5, 'Cytomegalovirus and herpes', 'Cytomegalovirus is the commonest congenital infection, causing microcephaly, periventricular calcification and sensorineural hearing loss, sometimes appearing only after birth. Herpes simplex is usually acquired during delivery and causes skin, eye, brain or disseminated disease. Syphilis, varicella, parvovirus B19 and Zika complete the list of key infections.'],
    [0.74, 'Prevention', 'Prevention includes rubella and varicella vaccination before pregnancy, screening for syphilis and HIV, hand hygiene around young children to reduce cytomegalovirus, avoiding undercooked meat and cat litter, and caesarean birth or antivirals for active genital herpes. Babies with suspected infection have targeted tests, and some, such as those with symptomatic cytomegalovirus, receive antivirals.'],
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

    const cols = [0x60d060, 0xff9040, 0x60a0ff, 0xff60c0];
    const pa = dots(g, 80, M(0xffffff, { em: 0x808080, emI: 0.5 }), (i, t) => { const u = ((i / 80) + t * 2.5) % 1, k = i % 4, on = [win(t, 0.02, 0.74), win(t, 0.24, 0.5), win(t, 0.5, 0.74), win(t, 0.5, 0.74)][k]; return [V(-0.6 + 1.2 * R(i), 2.8 - 2.6 * u, 0.2 * (R(i + 3) - 0.5)), 0.04 * on]; });
    pa.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(80 * 3), 3); const c = new THREE.Color(); for (let i = 0; i < 80; i++) { c.set(cols[i % 4]); pa.mesh.setColorAt(i, c); }
    const ca = dots(g, 14, M(0xf8f8f0, { em: 0x808080, emI: 0.3 }), (i, t) => { const a = R(i) * 6.28; return [fh.position.clone().add(fe.position).add(V(0.3 * Math.cos(a), 0.3 * Math.sin(a), 0.2)), 0.03 * ss(t, 0.3, 0.4)]; });
    S.lab('Organisms cross the placenta', () => pl.position.clone().add(V(0.6, 1.3, 0.6)), 0.02, 0.24, [44, -10]);
    S.lab('Toxoplasma: calcifications, hydrocephalus', () => fe.position.clone().add(V(0, 0.75, 0.3)), 0.26, 0.5, [44, -10]);
    S.lab('Rubella: cataract, deafness, PDA', () => fe.position.clone().add(V(0.2, 0.6, 0.4)), 0.3, 0.5, [-44, 10]);
    S.lab('CMV: microcephaly, hearing loss', () => fe.position.clone().add(V(0, 0.75, 0.3)), 0.52, 0.74, [44, -10]);
    S.lab('Vaccination and hygiene prevent many', V(0, 2.0, 0.6), 0.76, 1, [44, -10]);
    return (t) => { pa.set(t); ca.set(t); setOp(utM, 0.32); setOp(afM, 0.22); fh.scale.set(0.42, 0.45, 0.42).multiplyScalar(1 - 0.15 * ss(t, 0.52, 0.62)); };
  },
};
