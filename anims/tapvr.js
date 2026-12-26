/* ---------- 43. Total anomalous pulmonary venous return */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e34';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e34';

export default {
  id: 'tapvr', look: 'real', title: 'Total anomalous pulmonary venous return', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 42, poster: 0.6,
  cam: [1.84, 1.152, 7.344, 0, 0.6, -0.2], view: keyCam([[0, 1.84, 1.152, 7.344, 0, 0.6, -0.2], [0.2, -2.928, 1.544, -5.184, 0.2, 0.9, -0.4], [0.44, -4.6, 1.736, -2.24, 0, 1, -0.4], [0.66, 0.736, 0.776, 6.992, 0, 0.5, 0], [1, 1.84, 1.152, 7.344, 0, 0.6, -0.2]]),
  steps: [
    [0, 'Normal pulmonary veins', 'Normally a single common pulmonary vein grows out of the back wall of the left atrium and joins the veins of the lung buds. It is then absorbed into the atrium, so four pulmonary veins open into the left atrium.'],
    [0.2, 'When the connection fails', 'If the common pulmonary vein fails to join the lung veins, they stay connected to the systemic veins of the foregut plexus. In the commonest, supracardiac type, they drain through a vertical vein and the left brachiocephalic vein into the superior vena cava.'],
    [0.44, 'Everything returns to the right atrium', 'All oxygenated blood now reaches the right atrium. The only way to the left heart and body is through an atrial septal defect or patent foramen ovale, so the systemic blood is mixed and the child is cyanosed. Other types drain into the coronary sinus, or below the diaphragm into the portal vein, where obstruction is common.'],
    [0.66, 'Treatment', 'Obstructed TAPVR is a surgical emergency in the newborn: the pulmonary venous confluence is joined directly to the back of the left atrium and the abnormal vein tied off.'],
  ],
  build(S) {
    const g = S.root, D = 42, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const anom = new Flow(g, [V(1.75, 1.0, -0.5), V(0.85, 1.1, -0.7), V(0.1, 1.2, -0.8), V(-0.1, 2.0, -0.7), V(-0.55, 2.15, -0.45), V(-0.8, 1.9, -0.35), V(-0.76, 1.0, -0.1), P.ra], 39, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    const sh = new Flow(g, [P.ra, V(-0.4, 0.6, 0.25), P.asd, V(0.25, 0.66, 0.25), P.la, P.mit, P.lv, P.lvOut, P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05)], 39, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Pulmonary veins into the left atrium', V(1.0, 0.95, -0.3), 0.02, 0.2, [36, -20]);
    S.lab('Vertical vein', V(-0.1, 2.0, -0.7), 0.22, 1, [-30, -30]);
    S.lab('Superior vena cava', V(-0.8, 1.6, -0.3), 0.24, 1, [-40, 10]);
    S.lab('Pulmonary venous confluence', V(0.1, 1.2, -0.8), 0.24, 1, [36, 20]);
    S.lab('ASD: the only route to the left heart', V(-0.05, 0.62, 0.35), 0.46, 1, [10, -46]);
    let last = -1;
    return (t) => {
      const s = t * D, tp = t > 0.2 && t < 0.92 ? 1 : 0, key = Math.round(t * 300);
      if (key !== last) { last = key; H.update({ tapvr: tp, asd: tp ? 0.8 * ss(t, 0.4, 0.48) : 0, aoCol: tp ? 0xb4508a : RED }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1 - tp); anom.update(s, tp); sh.update(s, tp * ss(t, 0.44, 0.5));
    };
  },
};
