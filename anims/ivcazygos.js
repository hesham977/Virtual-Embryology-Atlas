/* ---------- 253. Interrupted inferior vena cava with azygos continuation */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat , kidneyE } from './_kit.js?v=e26';

export default {
  id: 'ivcazygos', look: 'real', title: 'Interrupted inferior vena cava with azygos continuation', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [2.88, 0.72, 8.4, 0.0, 0.2, 0.0], view: keyCam([[0.0, 2.88, 0.72, 8.4, 0.0, 0.2, 0.0], [0.24, 1.68, 0.48, 6.24, 0.0, -0.4, 0.0], [0.5, -3.6, 0.96, 6.0, -0.2, 0.4, 0.0], [0.74, 2.88, 0.72, 7.92, 0.0, 0.2, 0.0], [1.0, 2.88, 0.72, 8.4, 0.0, 0.2, 0.0]]),
  steps: [
    [0, 'Building the inferior vena cava', 'The inferior vena cava is assembled from four segments: hepatic from the vitelline vein, prerenal from the right subcardinal vein, renal from a subcardinal-supracardinal anastomosis, and postrenal from the right supracardinal vein.'],
    [0.24, 'A missing connection', 'If the right subcardinal vein fails to join the hepatic segment, the prerenal segment does not form. Blood from the lower body and kidneys cannot reach the heart along the usual route behind the liver.'],
    [0.5, 'The azygos takes over', 'Instead, blood travels up the supracardinal system as a greatly enlarged azygos vein, behind the right lung root, and arches forward into the superior vena cava. The hepatic veins still drain directly into the right atrium. On a chest X-ray the enlarged azygos may look like a mass beside the trachea.'],
    [0.74, 'Clinical importance', 'Azygos continuation is often found with left isomerism and polysplenia, and with congenital heart disease. It is usually symptomless, but it matters for cardiac catheterisation from the groin, for caval filters, and for heart surgery such as the cavopulmonary connection, where all lower-body blood arrives through the azygos.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ht = ellip(M(0x8e2830, { bump: 0.6, fade: true }), V(0.4, 1.9, 0.3), [0.75, 0.7, 0.6]); g.add(ht);
    const lv = ellip(M(0x7a2a20, { bump: 0.8, op: 0.55, fade: true }), V(0.1, 0.65, 0.3), [1.2, 0.45, 0.6]); g.add(lv);
    const vM = M(0x52304c, { bump: 0.4 });
    const svc = tube([V(-0.2, 3.2, 0.1), V(-0.25, 2.2, 0.15)], 0.14, vM, 10); g.add(svc);
    const low = tube([V(-0.3, -2.6, -0.2), V(-0.3, -1.0, -0.2), V(-0.3, -0.5, -0.2)], 0.15, vM, 10); g.add(low);
    const ren = [-1, 1].map(s => { const m = tube([V(s * 1.0, -0.6, -0.3), V(-0.3, -0.55, -0.2)], 0.08, vM, 8); g.add(m); return m; });
    const kd = [-1, 1].map(s => { const m = kidneyE(M(0x8e3236, { bump: 0.5 }), V(s * 1.25, -0.55, -0.35), [0.25, 0.42, 0.2]); g.add(m); return m; });
    const hepM = M(0x52304c, { bump: 0.4, fade: true }), hep = tube([V(-0.3, -0.5, -0.2), V(-0.25, 0.6, -0.05), V(-0.1, 1.5, 0.15)], 0.15, hepM, 20); g.add(hep);
    const hv = tube([V(-0.1, 0.7, 0.1), V(-0.1, 1.5, 0.2)], 0.1, vM, 8); g.add(hv);
    const azM = M(0x6a2a5a, { bump: 0.4, fade: true }), az = tube([V(-0.3, -0.5, -0.2), V(-0.1, 0.4, -0.8), V(0.0, 2.2, -0.9), V(-0.1, 2.9, -0.5), V(-0.2, 2.7, 0.05)], 0.05, azM, 40); g.add(az);
    const spine = tube([V(0.15, 3.0, -1.2), V(0.15, -2.6, -1.2)], 0.22, M(0xd8d0c0, { bump: 0.6 }), 10); g.add(spine);
    const F1 = new Flow(g, [V(-0.3, -2.4, -0.2), V(-0.3, -0.5, -0.2), V(-0.25, 0.6, -0.05), V(-0.1, 1.6, 0.15)], 18, 0x7a5ad0, 0.045, 0.7);
    const F2 = new Flow(g, [V(-0.3, -2.4, -0.2), V(-0.3, -0.5, -0.2), V(-0.1, 0.4, -0.8), V(0.0, 2.2, -0.9), V(-0.1, 2.9, -0.5), V(-0.2, 2.6, 0.1), V(-0.2, 2.2, 0.15)], 26, 0x7a5ad0, 0.045, 0.7);
    S.lab('Hepatic segment (vitelline vein)', V(-0.25, 0.6, 0.0), 0.02, 0.24, [-44, -10]);
    S.lab('Prerenal segment fails to form', V(-0.3, 0.0, -0.1), 0.26, 0.5, [-44, 10]);
    S.lab('Enlarged azygos vein arches into the SVC', V(0.0, 2.2, -0.9), 0.5, 0.74, [44, -10]);
    S.lab('Hepatic veins drain straight to the right atrium', V(-0.1, 1.2, 0.2), 0.55, 0.74, [-44, 10]);
    S.lab('Left isomerism and polysplenia', () => ht.position, 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, br = ss(t, 0.26, 0.36), az2 = ss(t, 0.42, 0.56);
      setOp(hepM, 1 - 0.92 * br); setOp(ht.material, 1 - 0.6 * win(t, 0.44, 0.78)); setOp(azM, 0.4 + 0.6 * az2); reTube; az.scale.set(1, 1, 1);
      F1.update(s, 1 - br); F2.update(s, az2);
      if (!az.userData.k || az.userData.k !== Math.round(az2 * 10)) { az.userData.k = Math.round(az2 * 10); reTube(az, [V(-0.3, -0.5, -0.2), V(-0.1, 0.4, -0.8), V(0.0, 2.2, -0.9), V(-0.1, 2.9, -0.5), V(-0.2, 2.7, 0.05)], 0.05 + 0.1 * az2, 40); }
    };
  },
};
