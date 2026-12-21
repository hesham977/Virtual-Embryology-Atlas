/* ---------- 251. Patent ductus arteriosus */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e16';
export default {
  id: 'pda', look: 'real', title: 'Patent ductus arteriosus', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [0.4, 1.2, 7.0, 0, 0.5, 0], view: keyCam([[0, 0.4, 1.2, 7.0, 0, 0.5, 0], [0.24, 1.4, 1.6, 4.8, 0.3, 1.0, 0], [0.5, -0.6, 1.0, 5.4, 0, 0.6, 0.2], [0.74, 0.6, 1.4, 6.4, 0.1, 0.6, 0], [1, 0.4, 1.2, 7.0, 0, 0.5, 0]]),
  steps: [
    [0, 'The ductus arteriosus', 'The ductus arteriosus develops from the left sixth pharyngeal arch artery. In the fetus it carries most of the blood leaving the right ventricle from the pulmonary trunk into the descending aorta, bypassing the fluid-filled lungs.'],
    [0.24, 'Closure after birth', 'After birth the rise in oxygen and the fall in prostaglandin E2, which was made by the placenta, make the muscular wall of the duct contract. It closes functionally within one to three days, and over the following weeks becomes the fibrous ligamentum arteriosum.'],
    [0.5, 'When the duct stays open', 'The duct often stays open in preterm babies, whose duct is less sensitive to oxygen, and after congenital rubella or at high altitude. Because aortic pressure is now higher, blood flows from the aorta into the pulmonary artery, flooding the lungs and loading the left heart.'],
    [0.74, 'Signs and treatment', 'There is a continuous machinery murmur under the left clavicle, bounding pulses and a wide pulse pressure, and a large duct causes heart failure. In preterm babies ibuprofen, indomethacin or paracetamol can close it; otherwise it is closed with a catheter device or surgery. Conversely, in duct-dependent heart defects prostaglandin E1 is given to keep it open.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({ pda: 1 });
    const F = stdFlows(g, P, { real: true });
    const fet = new Flow(g, [P.ptBif, V(0.6, 1.45, 0.1), H.aoCurve.getPointAt(0.86)], 16, 0, 0.05, 0.5, rbcOpts(REAL.ven));
    const lr = new Flow(g, [H.aoCurve.getPointAt(0.86), V(0.6, 1.45, 0.1), P.ptBif], 18, 0, 0.05, 0.6, rbcOpts(REAL.art));
    S.lab('Ductus arteriosus (left sixth arch)', V(0.6, 1.45, 0.1), 0.02, 0.5, [44, -20]);
    S.lab('Fetal flow: pulmonary trunk to aorta', () => P.ptBif, 0.04, 0.24, [-44, -20]);
    S.lab('Constricts: ligamentum arteriosum', V(0.6, 1.45, 0.1), 0.26, 0.48, [44, 20]);
    S.lab('Left-to-right: aorta to pulmonary artery', V(0.6, 1.45, 0.1), 0.52, 0.74, [44, -20]);
    S.lab('Lungs and left heart overloaded', () => P.la, 0.56, 0.74, [44, 10]);
    S.lab('Closed by catheter device or drugs', V(0.6, 1.45, 0.1), 0.78, 1, [44, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, cl = ss(t, 0.26, 0.4) * (1 - ss(t, 0.48, 0.52)) + ss(t, 0.8, 0.9), open = 1 - Math.min(1, cl), key = Math.round(open * 30);
      if (key !== last) { last = key; H.update({ pda: Math.max(0.05, open), rvh: 0 }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1); fet.update(s, open * (1 - ss(t, 0.22, 0.28))); lr.update(s, open * win(t, 0.5, 0.8));
    };
  },
};
