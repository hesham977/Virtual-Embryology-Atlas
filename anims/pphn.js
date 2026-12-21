/* ---------- 186. Persistent pulmonary hypertension of the newborn */
import * as THREE from 'three';
import { Flow, V, M, keyCam, ss, win, setOp } from '../anim.js?v=e15';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e15';

export default {
  id: 'pphn', look: 'real', title: 'Persistent pulmonary hypertension of the newborn', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [0.6, 1.2, 7.0, 0.1, 0.6, 0], view: keyCam([[0, 0.6, 1.2, 7.0, 0.1, 0.6, 0], [0.24, 1.4, 1.6, 5.0, 0.3, 1.2, 0], [0.5, -0.4, 1.0, 5.4, -0.3, 0.5, 0.2], [0.74, 0.6, 1.2, 7.0, 0.1, 0.6, 0], [1, 0.6, 1.2, 7.0, 0.1, 0.6, 0]]),
  steps: [
    [0, 'The normal transition', 'At birth the lungs fill with air, oxygen rises and pulmonary arteries dilate, so pulmonary resistance falls sharply. Pressure in the left atrium then exceeds that in the right, the foramen ovale closes and the ductus arteriosus constricts.'],
    [0.24, 'When resistance stays high', 'In persistent pulmonary hypertension of the newborn the pulmonary vascular resistance stays high after birth. Blood continues to flow from the pulmonary artery to the aorta through the ductus, and from right to left atrium through the foramen ovale, as in fetal life.'],
    [0.5, 'Causes', 'It occurs with meconium aspiration, sepsis, birth asphyxia and pulmonary hypoplasia from diaphragmatic hernia, and sometimes without a clear cause. Maternal use of NSAIDs or SSRIs late in pregnancy has been associated with it.'],
    [0.74, 'Diagnosis and treatment', 'Babies are severely cyanosed, often with lower oxygen in the legs than in the right arm because of ductal shunting. Echocardiography confirms the right-to-left shunts. Treatment includes ventilation with oxygen, inhaled nitric oxide to dilate pulmonary vessels and, in severe cases, ECMO.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({ pda: 1, asd: 0.5 });
    const F = stdFlows(g, P, { real: true });
    const pda = new Flow(g, [V(0.12, 1.52, 0.38), V(0.6, 1.45, 0.1), H.aoCurve.getPointAt(0.86)], 18, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    const fo = new Flow(g, [P.ra, V(P.asd.x, P.asd.y, P.asd.z), P.la], 12, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    S.lab('Pulmonary arteries constricted', () => P.ptBif, 0.24, 1, [-40, -20]);
    S.lab('Right-to-left through the ductus', V(0.6, 1.45, 0.1), 0.26, 0.74, [40, -20]);
    S.lab('Right-to-left through the foramen ovale', () => P.asd, 0.3, 0.74, [-40, 20]);
    S.lab('Inhaled nitric oxide relaxes pulmonary vessels', () => P.ptBif, 0.76, 1, [40, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, sh = ss(t, 0.24, 0.32) * (1 - ss(t, 0.82, 0.92)), key = Math.round(t * 200);
      if (key !== last) { last = key; H.update({ pda: Math.max(0.2, sh), asd: 0.5 * sh + 0.01, ps: 0.25 * sh, rvh: 0.5 * sh }); }
      F.sv.update(s, 1 - 0.4 * sh); F.iv.update(s, 1); F.ar.update(s, 1); pda.update(s, sh); fo.update(s, sh);
    };
  },
};
