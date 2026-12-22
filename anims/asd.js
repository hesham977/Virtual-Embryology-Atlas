/* ---------- 31. Atrial septal defects */
import * as THREE from 'three';
import { Flow, M, V, keyCam, lerp, ss, win } from '../anim.js?v=e18';
import { heart4, stdFlows, rbcOpts, REAL, RED, BLUE, MIX } from './_heart4.js?v=e18';

export default {
  id: 'asd', look: 'real', title: 'Atrial septal defects (ASD)', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.42,
  cam: [0.2, 0.6, 7.8, 0.0, 0.45, 0], view: keyCam([[0, 0.2, 0.6, 7.8, 0.0, 0.45, 0], [0.16, -1.2, 1.0, 5.2, -0.15, 0.55, 0.1], [0.36, -0.6, 0.9, 3.6, -0.1, 0.6, 0.2], [0.54, 0.4, 0.4, 4.0, -0.15, 0.45, 0.2], [0.7, -0.9, 1.3, 4.4, -0.2, 0.75, 0.1], [0.86, 0.9, 0.7, 5.6, 0.0, 0.45, 0], [1, 0.2, 0.6, 7.6, 0.0, 0.45, 0]]),
  steps: [
    [0, 'The normal heart after birth', 'In this opened four-chamber view, blue venous blood enters the right atrium, passes to the right ventricle and the pulmonary trunk; red blood from the lungs fills the left atrium, left ventricle and aorta. The atrial septum is complete.'],
    [0.16, 'Secundum ASD', 'The commonest type lies at the fossa ovalis. It results from too much resorption of the septum primum, or a septum secundum too short to cover the ostium secundum. It is not the same as a probe-patent foramen ovale, which stays closed by pressure.'],
    [0.36, 'Left-to-right shunt', 'Left atrial pressure is higher, so oxygenated blood crosses into the right atrium. The right atrium, right ventricle and pulmonary arteries are overloaded with extra flow, and a wide fixed split of the second heart sound results.'],
    [0.54, 'Primum and sinus venosus types', 'An ostium primum defect lies low, next to the AV valves, because the septum primum failed to fuse with the endocardial cushions; it is part of the AVSD spectrum. A sinus venosus defect lies high near the entry of the superior vena cava, often with anomalous right pulmonary veins.'],
    [0.72, 'Long-term course', 'Many secundum defects cause no symptoms in childhood. Years of extra pulmonary flow can lead to atrial arrhythmias, right heart failure and, rarely, pulmonary hypertension with shunt reversal, Eisenmenger syndrome. A clot crossing the defect can cause a paradoxical embolism.'],
    [0.88, 'Treatment', 'Small defects may close on their own. Larger ones are closed with a device delivered through a catheter, or surgically for primum and sinus venosus types.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true }), fv = [F.sv, F.iv], fa = F.ar;
    const fs = new Flow(g, [P.la, V(0.2, 0.66, 0.25), P.asd, V(-0.4, 0.56, 0.25), P.ra, P.tric, P.rv], 34, 0, 0.06, 0.45, rbcOpts(REAL.art));
    const st = { y: P.asd.y };
    S.lab('Right atrium', P.ra.clone().add(V(-0.1, 0.1, 0.2)), 0, 1, [-36, -20]);
    S.lab('Left atrium', P.la.clone().add(V(0.1, 0.05, 0.2)), 0, 1, [36, -20]);
    S.lab('Right ventricle', P.rv.clone().add(V(-0.1, -0.1, 0.2)), 0, 0.5, [-36, 20]);
    S.lab('Left ventricle', P.lv.clone().add(V(0.1, -0.1, 0.2)), 0, 0.5, [36, 20]);
    S.lab('Aorta', V(0.3, 1.78, 0.1), 0, 0.3, [30, -20]);
    S.lab('Pulmonary trunk', V(-0.28, 1.12, 0.55), 0, 0.3, [-36, -10]);
    S.lab('Interatrial septum', V(-0.05, 0.62, 0.35), 0.02, 0.16, [10, -40]);
    S.lab('Secundum ASD (at the fossa ovalis)', V(-0.05, 0.62, 0.35), 0.18, 0.54, [10, -46]);
    S.lab('Left-to-right shunt', V(-0.3, 0.58, 0.4), 0.38, 0.54, [-40, 30]);
    S.lab('Dilated pulmonary arteries', V(-0.6, 1.4, 0.2), 0.4, 0.54, [-40, -20]);
    S.lab('Ostium primum defect', V(-0.05, 0.3, 0.35), 0.56, 0.64, [10, 40]);
    S.lab('Sinus venosus defect', V(-0.3, 0.95, 0.3), 0.64, 0.72, [-30, -40]);
    let last = -1;
    return (t) => {
      const s = t * D, a = ss(t, 0.16, 0.3);
      const y = t < 0.56 ? P.asd.y : t < 0.64 ? lerp(P.asd.y, 0.3, ss(t, 0.56, 0.6)) : t < 0.74 ? lerp(0.3, 0.92, ss(t, 0.64, 0.68)) : lerp(0.92, P.asd.y, ss(t, 0.74, 0.78));
      const size = a * (t > 0.86 ? 1 - ss(t, 0.9, 0.96) : 1);
      const key = Math.round(t * 400); if (key !== last) { last = key; H.update({ asd: size, asdY: y, ps: 0, rvh: 0.5 * ss(t, 0.38, 0.5) * (t > 0.86 ? 1 - ss(t, 0.9, 0.96) : 1) }); }
      fv.forEach(f => f.update(s, 1)); fa.update(s, 1); fs.update(s, win(t, 0.34, 0.9) * (y > 0.8 || y < 0.35 ? 0.7 : 1));
    };
  },
};
