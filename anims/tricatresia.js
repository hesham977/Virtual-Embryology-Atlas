/* ---------- 41. Tricuspid atresia */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e12';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e12';

export default {
  id: 'tricatresia', look: 'real', title: 'Tricuspid atresia', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 42, poster: 0.62,
  cam: [0.368, 0.392, 7.544, 0, 0.3, 0], view: keyCam([[0, 0.368, 0.392, 7.544, 0, 0.3, 0], [0.2, -0.944, 0.568, 5.888, -0.3, 0.2, 0], [0.42, 0.552, 0.768, 5.888, 0, 0.4, 0], [0.64, -0.552, 0.376, 6.256, 0, 0.1, 0], [1, 0.368, 0.392, 7.544, 0, 0.3, 0]]),
  steps: [
    [0, 'No way from right atrium to right ventricle', 'In tricuspid atresia the tricuspid valve never forms: the floor of the right atrium is solid, probably from unequal division of the AV canal by the endocardial cushions. The right ventricle stays small.'],
    [0.2, 'An obligatory atrial shunt', 'All systemic venous blood must cross the foramen ovale or an atrial septal defect into the left atrium, where it mixes with blood from the lungs. The child is cyanosed from birth.'],
    [0.42, 'Reaching the lungs', 'The mixed blood reaches the lungs only through a VSD into the small right ventricle, or through a patent ductus arteriosus. Lung blood flow is usually reduced, and the left ventricle is enlarged because it does all the work.'],
    [0.64, 'Treatment', 'Babies may need prostaglandin to keep the ductus open, and then a staged single-ventricle repair: a shunt, the Glenn operation and finally the Fontan, which routes the venous blood directly to the lungs.'],
  ],
  build(S) {
    const g = S.root, D = 42, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const sh = new Flow(g, [P.svc, V(-0.76, 1.0, -0.1), P.ra, V(-0.4, 0.6, 0.25), P.asd, V(0.25, 0.66, 0.25), P.la, P.mit, P.lv], 44, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    const toLung = new Flow(g, [P.lv, V(0.3, -0.1, 0.25), P.vsd, V(-0.2, -0.3, 0.25), P.rv, P.rvOut, P.ptRoot, P.ptUp, P.ptBif], 23, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    const toBody = new Flow(g, [P.lv, P.lvOut, P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05), V(0.75, 1.72, -0.3), V(0.98, 1.2, -0.5)], 34, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Atretic tricuspid valve', V(-0.6, 0.08, 0.35), 0.04, 1, [-40, 20]);
    S.lab('Small right ventricle', P.rv.clone().add(V(-0.1, -0.1, 0.25)), 0.06, 1, [-40, 20]);
    S.lab('Atrial septal defect', V(-0.05, 0.62, 0.35), 0.2, 1, [10, -46]);
    S.lab('VSD to the right ventricle', V(0.08, -0.05, 0.35), 0.42, 1, [30, 40]);
    S.lab('Enlarged left ventricle', P.lv.clone().add(V(0.15, -0.1, 0.25)), 0.46, 1, [36, 20]);
    let last = -1;
    return (t) => {
      const s = t * D, ta = ss(t, 0.04, 0.16), key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ triAtresia: ta, asd: 0.8 * ss(t, 0.18, 0.26), vsd: 0.6 * ss(t, 0.4, 0.48), aoCol: t > 0.3 ? 0xb4508a : RED }); }
      const n = 1 - ss(t, 0.14, 0.2); F.sv.update(s, n); F.iv.update(s, n); F.ar.update(s, 1);
      sh.update(s, ss(t, 0.2, 0.26)); toLung.update(s, ss(t, 0.44, 0.5)); toBody.update(s, ss(t, 0.3, 0.36));
    };
  },
};
