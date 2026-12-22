/* ---------- 36. Coarctation of the aorta and patent ductus arteriosus */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e20';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e20';

export default {
  id: 'coarct', look: 'real', title: 'Patent ductus arteriosus and coarctation of the aorta', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 48, poster: 0.62,
  cam: [2.232, 1.168, 6.992, 0.3, 0.8, 0], view: keyCam([[0, 2.232, 1.168, 6.992, 0.3, 0.8, 0], [0.16, 3.352, 1.944, 4.592, 0.5, 1.3, -0.1], [0.36, 3.728, 1.576, 4.216, 0.6, 1.3, -0.2], [0.52, 4.112, 1.568, 4.392, 0.8, 1.2, -0.3], [0.72, 4.296, 1.184, 4.208, 0.8, 1, -0.3], [1, 2.416, 1.168, 6.992, 0.3, 0.8, 0]]),
  steps: [
    [0, 'The ductus arteriosus', 'Before birth the ductus arteriosus, from the left sixth arch, carries blood from the pulmonary trunk into the aorta just beyond the left subclavian artery. After birth it normally constricts within days and becomes the ligamentum arteriosum.'],
    [0.16, 'Patent ductus arteriosus', 'If it stays open, the shunt reverses after birth: aortic pressure is higher, so blood flows from the aorta into the pulmonary artery throughout the cardiac cycle, giving a continuous machine-like murmur. It is common in premature infants and after maternal rubella.'],
    [0.36, 'Closing a PDA', 'In premature babies, indomethacin or ibuprofen, which block prostaglandin synthesis, can close the duct. Otherwise it is closed with a catheter device or a surgical ligature. Prostaglandin E1 does the opposite, keeping it open when a baby depends on it.'],
    [0.52, 'Coarctation of the aorta', 'Coarctation is a narrowing of the aorta, usually at the isthmus beside the ductus, probably because ductal tissue extends into the aortic wall and contracts with the ductus.'],
    [0.7, 'Effects and collaterals', 'Blood pressure is high in the arms and low in the legs, with weak, delayed femoral pulses. Over years, intercostal arteries enlarge as collaterals and notch the ribs. In preductal, infantile coarctation, the lower body is supplied through the ductus with blue blood. Coarctation is common in Turner syndrome and with a bicuspid aortic valve.'],
    [0.86, 'Treatment', 'The narrowed segment is removed surgically or stretched with a balloon and stent.'],
  ],
  build(S) {
    const g = S.root, D = 48, H = heart4(g, { real: true }), P = H.P;
    H.update({ pda: 1 });
    const F = stdFlows(g, P, { real: true });
    const pdaF = new Flow(g, [V(0.12, 1.52, 0.38), V(0.6, 1.45, 0.1), H.aoCurve.getPointAt(0.86)], 18, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    const pdaR = new Flow(g, [H.aoCurve.getPointAt(0.86), V(0.6, 1.45, 0.1), V(0.12, 1.52, 0.38), V(-0.4, 1.62, 0.15), V(-1.1, 1.45, -0.2)], 23, 0, 0.055, 0.45, rbcOpts(REAL.art));
    S.lab('Ductus arteriosus', V(0.6, 1.48, 0.1), 0, 0.5, [-30, -40]);
    S.lab('Aortic arch', V(0.3, 1.8, 0.05), 0, 1, [-30, -30]);
    S.lab('Pulmonary trunk', () => P.ptUp, 0, 0.5, [-40, 10]);
    S.lab('Descending aorta', V(0.98, 0.5, -0.6), 0, 1, [36, 10]);
    S.lab('Aorta → pulmonary artery after birth', V(0.5, 1.5, 0.15), 0.18, 0.36, [36, -30]);
    S.lab('Ligamentum arteriosum', V(0.6, 1.48, 0.1), 0.42, 0.52, [-30, -40]);
    S.lab('Coarctation (isthmus)', () => P.isth, 0.54, 1, [40, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, pda = 1 - ss(t, 0.38, 0.48), co = ss(t, 0.52, 0.62) * (1 - ss(t, 0.88, 0.96));
      const key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ pda: Math.max(pda, 0.0) + 0.3 * win(t, 0.74, 0.86), coarc: co }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1 - 0.5 * co);
      pdaF.update(s, win(t, 0, 0.16)); pdaR.update(s, win(t, 0.16, 0.4));
    };
  },
};
