/* ---------- 32. Ventricular septal defects */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e16';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e16';

export default {
  id: 'vsd', look: 'real', title: 'Ventricular septal defects (VSD) and Eisenmenger syndrome', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.4,
  cam: [0.372, 0.292, 7.544, 0.05, 0.2, 0], view: keyCam([[0, 0.372, 0.292, 7.544, 0.05, 0.2, 0], [0.18, 0.928, -0.192, 5.888, 0.1, -0.1, 0], [0.4, -0.548, 0.184, 5.704, 0.05, 0, 0], [0.6, 0.736, 0.576, 6.256, 0, 0.3, 0], [0.8, -0.364, 0.184, 6.072, 0.05, 0, 0], [1, 0.372, 0.292, 7.544, 0.05, 0.2, 0]]),
  steps: [
    [0, 'Normal ventricular septum', 'The interventricular septum has a thick muscular part, which rises from the floor of the ventricle, and a small membranous part, closed in week 7 by tissue from the endocardial cushions and the conal ridges.'],
    [0.16, 'Membranous VSD', 'The commonest congenital heart defect is a gap in the membranous septum, from failure of the cushion and conal tissue to close the interventricular foramen. Muscular defects can be single or many, like Swiss cheese.'],
    [0.34, 'Left-to-right shunt', 'Left ventricular pressure is much higher, so blood jets into the right ventricle during systole, causing a harsh holosystolic murmur at the left sternal border. The extra blood goes round the lungs and back to the left atrium and ventricle, which enlarge.'],
    [0.54, 'Pulmonary hypertension', 'With a large defect, the pulmonary arteries receive high flow at high pressure. Their walls thicken, and pulmonary vascular resistance slowly rises. The right ventricle hypertrophies.'],
    [0.7, 'Eisenmenger syndrome', 'Once right-sided pressure exceeds left, the shunt reverses. Deoxygenated blood crosses into the left ventricle and aorta, causing late cyanosis and clubbing. At this stage the defect can no longer be closed.'],
    [0.86, 'Course and treatment', 'Many small muscular defects close on their own in the first years of life. Large defects causing heart failure or rising pulmonary pressure are closed surgically or with a device in infancy.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const lr = new Flow(g, [P.lv, V(0.3, -0.1, 0.25), P.vsd, V(-0.15, -0.15, 0.25), P.rv, P.rvOut, P.ptRoot, P.ptUp, P.ptBif], 34, 0, 0.055, 0.45, rbcOpts(REAL.art));
    const rl = new Flow(g, [P.rv, V(-0.15, -0.15, 0.25), P.vsd, V(0.3, -0.1, 0.25), P.lv, P.lvOut, P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05)], 34, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    S.lab('Right ventricle', P.rv.clone().add(V(-0.1, -0.15, 0.2)), 0, 1, [-36, 20]);
    S.lab('Left ventricle', P.lv.clone().add(V(0.1, -0.15, 0.2)), 0, 1, [36, 20]);
    S.lab('Muscular septum', V(0.08, -0.6, 0.35), 0.02, 0.16, [10, 40]);
    S.lab('Membranous septum', V(0.08, -0.05, 0.35), 0.03, 0.16, [10, -40]);
    S.lab('Membranous VSD', V(0.08, -0.05, 0.35), 0.18, 0.5, [10, -40]);
    S.lab('Left-to-right jet', V(-0.1, -0.12, 0.4), 0.36, 0.54, [-40, 30]);
    S.lab('Enlarged left atrium', P.la.clone().add(V(0.1, 0.1, 0.2)), 0.42, 0.54, [36, -20]);
    S.lab('Thickened pulmonary arteries', V(-0.7, 1.6, 0.1), 0.56, 0.72, [-40, -20]);
    S.lab('Right ventricular hypertrophy', P.rv.clone().add(V(-0.5, 0.1, 0.2)), 0.58, 1, [-40, -10]);
    S.lab('Shunt reverses: cyanosis', V(0.1, -0.12, 0.4), 0.72, 0.88, [30, 30]);
    let last = -1;
    return (t) => {
      const s = t * D, v = ss(t, 0.16, 0.28), rvh = ss(t, 0.54, 0.7), rev = ss(t, 0.7, 0.76);
      const key = Math.round(t * 400); if (key !== last) { last = key; H.update({ vsd: v, rvh, ps: 0 }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1);
      lr.update(s, win(t, 0.32, 0.72)); rl.update(s, win(t, 0.72, 0.92));
    };
  },
};
