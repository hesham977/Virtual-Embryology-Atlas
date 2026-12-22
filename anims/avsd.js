/* ---------- 35. Atrioventricular septal defect */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e22';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e22';

export default {
  id: 'avsd', look: 'real', title: 'Atrioventricular septal defect (endocardial cushion defect)', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.5,
  cam: [0.368, 0.292, 7.36, 0, 0.2, 0], view: keyCam([[0, 0.368, 0.292, 7.36, 0, 0.2, 0], [0.18, 0.736, 0.568, 5.52, 0, 0.2, 0], [0.38, -0.736, 0.38, 5.52, 0, 0.15, 0], [0.6, 0.552, 0.752, 5.704, 0, 0.2, 0], [0.8, -0.368, 0.384, 6.44, 0, 0.2, 0], [1, 0.368, 0.292, 7.36, 0, 0.2, 0]]),
  steps: [
    [0, 'The crux of the heart', 'The endocardial cushions fill the centre of the heart, the crux. They complete the lower atrial septum, close the top of the ventricular septum and divide the AV canal into tricuspid and mitral orifices.'],
    [0.16, 'Cushions fail to fuse', 'If the superior and inferior cushions do not fuse, the centre of the heart is missing: a low atrial defect of the ostium primum type, an inlet VSD below it, and a single common atrioventricular valve.'],
    [0.38, 'A common AV canal', 'Blood from all four chambers mixes across the defect, and the common valve often leaks. The large left-to-right shunt causes heart failure and pulmonary hypertension early in infancy.'],
    [0.6, 'Partial form', 'In the partial form, only the ostium primum defect is present, with a cleft in the anterior mitral leaflet; the valve rings are separate.'],
    [0.8, 'Down syndrome', 'Complete AVSD is strongly associated with trisomy 21: about 40 percent of children with Down syndrome have a heart defect, and AVSD is the most typical. Surgical repair is usually done at 3 to 6 months.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const mx = [new Flow(g, [P.la, V(0.3, 0.3, 0.25), V(0, 0.12, 0.25), V(-0.3, 0.0, 0.25), P.rv], 29, 0, 0.055, 0.45, rbcOpts(REAL.mix)), new Flow(g, [P.lv, V(0.25, -0.05, 0.25), V(0, 0.08, 0.25), V(-0.35, 0.25, 0.25), P.ra], 23, 0, 0.055, 0.45, rbcOpts(REAL.mix))];
    S.lab('Endocardial cushions (crux)', V(0.0, 0.15, 0.4), 0, 0.16, [10, -46]);
    S.lab('Ostium primum defect', V(-0.05, 0.3, 0.35), 0.18, 1, [-36, -40]);
    S.lab('Inlet VSD', V(0.05, -0.12, 0.35), 0.2, 0.6, [30, 40]);
    S.lab('Common AV valve', V(0.3, 0.12, 0.35), 0.22, 0.6, [40, -10]);
    S.lab('Cleft mitral leaflet', V(0.5, 0.2, 0.35), 0.62, 0.8, [40, -10]);
    S.lab('Right atrium', P.ra.clone().add(V(-0.1, 0.1, 0.2)), 0, 1, [-36, -20]);
    S.lab('Left atrium', P.la.clone().add(V(0.1, 0.05, 0.2)), 0, 1, [36, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, av = ss(t, 0.16, 0.3), part = ss(t, 0.6, 0.66) * (1 - ss(t, 0.78, 0.84));
      const key = Math.round(t * 400);
      if (key !== last) { last = key; const full = av * (1 - part); H.update({ avsd: full > 0.5 ? full : 0, asd: av, asdY: 0.3, vsd: full * 0.7, rvh: 0.4 * ss(t, 0.4, 0.55) }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1);
      mx[0].update(s, win(t, 0.36, 0.95)); mx[1].update(s, win(t, 0.38, 0.6) + win(t, 0.82, 0.95));
    };
  },
};
