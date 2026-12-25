/* ---------- 178. Down syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e25';
import { heart4 } from './_heart4.js?v=e25';

export default {
  id: 'trisomy21', look: 'real', title: 'Down syndrome (trisomy 21): features and associated malformations', ch: 'Clinical embryology', sys: 'Early development', dur: 46, poster: 0.62,
  cam: [0.52, 0.78, 9.1, 0.0, 0.4, 0.0], view: keyCam([[0.0, 0.52, 0.78, 9.1, 0.0, 0.4, 0.0], [0.22, 0.52, 0.78, 7.02, -1.6, 0.6, 0.0], [0.46, 0.52, 0.78, 7.02, 1.6, 0.4, 0.0], [0.7, 0.78, -0.52, 7.8, 0.0, -0.6, 0.0], [1.0, 0.52, 0.78, 9.1, 0.0, 0.4, 0.0]]),
  steps: [
    [0, 'An extra chromosome 21', 'Down syndrome is caused by three copies of chromosome 21, usually from non-disjunction in maternal meiosis, so its frequency rises with maternal age. About 4 percent result from a Robertsonian translocation, which can be inherited, and a few are mosaic.'],
    [0.22, 'Facial and physical features', 'Characteristic features include upslanting eyes with epicanthic folds, a flat facial profile and nasal bridge, small ears, a protruding tongue, a single palmar crease, a sandal gap between the first two toes and generalised hypotonia.'],
    [0.46, 'Heart defects', 'About half have a congenital heart defect, most often an atrioventricular septal defect from abnormal endocardial cushion development, followed by ventricular septal defect and tetralogy of Fallot.'],
    [0.7, 'Other malformations', 'Duodenal atresia, often with annular pancreas, Hirschsprung disease and anorectal anomalies are more common. Later there is a higher risk of hypothyroidism, leukaemia and early Alzheimer disease, because chromosome 21 carries the amyloid precursor protein gene.'],
    [0.86, 'Screening and diagnosis', 'Screening combines maternal age, nuchal translucency on ultrasound and maternal serum markers, or analyses cell-free fetal DNA in maternal blood. A positive screen is confirmed by chorionic villus sampling or amniocentesis.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ch = [...Array(3)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 6, 12), M(0x8a7ad0, { bump: 0.4, fade: true })); m.position.set(-2.6 + i * 0.25, 1.6, 0); g.add(m); return m; });
    const face = ellip(M(0xe3a88e, { bump: 0.4 }), V(-1.6, 0.6, 0), [0.6, 0.7, 0.55]); g.add(face);
    const eyes = [-1, 1].map(sd => { const m = ellip(M(0x302020, {}), V(-1.6 + sd * 0.22, 0.75, 0.52), [0.09, 0.035, 0.02]); m.rotation.z = sd * 0.3; g.add(m); return m; });
    const tg = ellip(M(0xd07878, { bump: 0.5 }), V(-1.6, 0.3, 0.55), [0.13, 0.05, 0.08]); g.add(tg);
    const hg = new THREE.Group(); hg.position.set(1.6, 0.4, 0); hg.scale.setScalar(0.55); g.add(hg); const H = heart4(hg, { real: true }); H.update({ avsd: 1 });
    const gut = tube([V(-0.4, -0.4, 0), V(-0.2, -1.0, 0.1), V(0.4, -1.3, 0.1), V(0.9, -1.1, 0)], 0.12, M(0xd8a088, { bump: 0.4, fade: true }), 30); g.add(gut);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 8, 20), M(0xe8c8a0, { bump: 0.6, fade: true })); band.position.set(-0.2, -1.0, 0.1); band.rotation.x = Math.PI / 2; g.add(band);
    S.lab('Three copies of chromosome 21', V(-2.35, 1.9, 0.1), 0.02, 0.22, [44, -10]);
    S.lab('Upslanting eyes, flat profile, protruding tongue', V(-1.6, 0.4, 0.6), 0.24, 0.46, [44, 10]);
    S.lab('Atrioventricular septal defect', V(1.6, 0.4, 0.4), 0.48, 0.7, [44, -10]);
    S.lab('Duodenal atresia and annular pancreas', V(-0.2, -1.0, 0.3), 0.72, 0.86, [44, 10]);
    return (t) => {
      ch.forEach((m, i) => setOp(m.material, i === 2 ? ss(t, 0.06, 0.12) : 1)); setOp(gut.material, ss(t, 0.7, 0.76)); setOp(band.material, ss(t, 0.72, 0.78));
    };
  },
};
