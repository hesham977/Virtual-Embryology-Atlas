/* ---------- 296. Hydrops fetalis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'hydrops', look: 'real', title: 'Hydrops fetalis', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 1.6, 0.6, 4.4, 0, 0.2, 0], [0.5, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, 0.4, 0.8, 5.6, 0, 0.2, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Fluid in two or more compartments', 'Hydrops fetalis is an abnormal accumulation of fluid in at least two fetal compartments: skin oedema, ascites, pleural effusions or pericardial effusion, often with a thick placenta and polyhydramnios.'],
    [0.24, 'Immune hydrops', 'Immune hydrops results from maternal antibodies against fetal red cells, classically anti-D in rhesus disease. Severe fetal anaemia leads to high-output heart failure, extramedullary blood formation enlarges the liver and reduces albumin production, and fluid leaks into the tissues. Anti-D prophylaxis has made it rare.'],
    [0.5, 'Non-immune hydrops', 'Most hydrops today is non-immune, from many causes: heart defects and arrhythmias, chromosomal anomalies such as Turner syndrome and trisomies, anaemia from parvovirus B19 or alpha-thalassaemia, lymphatic malformations, twin-to-twin transfusion, chest masses such as large lung malformations, and metabolic disorders.'],
    [0.74, 'Management', 'Doppler of the middle cerebral artery detects fetal anaemia, which can be treated by intrauterine transfusion into the umbilical vein. Tachyarrhythmias are treated with drugs given to the mother, and chest effusions can be drained by shunts. Otherwise the outlook depends on the cause, and newborns often need ventilation and drainage of effusions.'],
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

    const edM = M(0x9ac8f0, { op: 0.35, fade: true }), ed = ellip(edM, V(0, -0.2, 0.1), [0.48, 0.65, 0.46]); fe.add(ed);
    const asM = M(0x7ab8f0, { op: 0.6, fade: true }), asc = ellip(asM, V(0, -0.35, 0.25), [0.22, 0.25, 0.2]); fe.add(asc);
    const peM = M(0x7ab8f0, { op: 0.6, fade: true }), pe = [-1, 1].map(s => { const m = ellip(peM, V(s * 0.18, 0.05, 0.22), [0.1, 0.18, 0.12]); fe.add(m); return m; });
    const ht = ellip(M(0x8e2830, { bump: 0.6 }), V(0.02, 0.0, 0.3), [0.1, 0.1, 0.08]); fe.add(ht);
    const ab = dots(g, 30, M(0xffd040, { em: 0xa08020, emI: 0.6 }), (i, t) => { const u = ((i / 30) + t * 3) % 1; return [V(-0.5 + R(i), 2.6 - 2.2 * u, 0.3), [0.05, 0.05, 0.02].map(v => v * win(t, 0.24, 0.5))]; });
    S.lab('Skin oedema', () => fe.position.clone().add(V(0.45, -0.2, 0.3)), 0.02, 0.24, [44, 10]);
    S.lab('Ascites', () => fe.position.clone().add(V(0, -0.35, 0.45)), 0.04, 0.24, [-44, 10]);
    S.lab('Pleural effusions', () => fe.position.clone().add(V(0.2, 0.05, 0.4)), 0.06, 0.24, [44, -10]);
    S.lab('Immune: maternal antibodies destroy fetal red cells', V(0.4, 1.6, 0.3), 0.26, 0.5, [44, -10]);
    S.lab('Non-immune: heart, chromosomes, infection, anaemia', () => ht.position.clone().add(fe.position), 0.52, 0.74, [44, 10]);
    S.lab('Intrauterine transfusion', V(0.4, 1.0, 0.3), 0.76, 1, [44, -10]);
    return (t) => { const h = 0.3 + 0.7 * ss(t, 0.0, 0.16) * (1 - 0.6 * ss(t, 0.84, 0.96)); setOp(edM, 0.35 * h); asc.scale.set(0.22, 0.25, 0.2).multiplyScalar(0.5 + 0.7 * h); pe.forEach(m => setOp(peM, 0.6 * h)); ab.set(t); setOp(utM, 0.32); setOp(afM, 0.3); pl.scale.set(1, 1.15, 0.9 * (1 + 0.05 * h)); };
  },
};
