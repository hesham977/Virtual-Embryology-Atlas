/* ---------- 113. Venae cavae anomalies: persistent left SVC and interrupted IVC */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';

export default {
  id: 'lsvc', look: 'real', title: 'Anomalies of the venae cavae: persistent left superior vena cava and interrupted IVC', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.5,
  cam: [0.6, 0.4, 9.0, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 9.0, 0, 0.4, 0], [0.22, 1.2, 0.8, 8.6, 0, 0.6, 0], [0.44, 3.4, 0.6, 7.8, 0, 0.4, -0.3], [0.64, 1.4, 0.0, 9.0, 0, -0.6, 0], [0.84, -4.0, 0.0, 7.4, 0, -0.4, -0.3], [1, 0.6, 0.6, 9.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Cardinal veins', 'In the embryo, paired anterior and posterior cardinal veins drain into the sinus venosus through the right and left common cardinal veins. As blood is shunted to the right, the left-sided veins regress.'],
    [0.22, 'The normal pattern', 'An anastomosis between the anterior cardinal veins becomes the left brachiocephalic vein. The right anterior and common cardinal veins form the superior vena cava, and the left common cardinal vein shrinks to the oblique vein of the left atrium and the coronary sinus.'],
    [0.44, 'Persistent left superior vena cava', 'If the left anterior and common cardinal veins persist, a left superior vena cava drains into a dilated coronary sinus. It is the commonest venous anomaly in the chest, often with a double SVC, and is important when placing central lines and pacemakers.'],
    [0.64, 'The inferior vena cava', 'The IVC is built from segments of several venous systems: the hepatic segment from the vitelline vein, the prerenal from the right subcardinal, the renal from subcardinal–supracardinal anastomoses and the postrenal from the right supracardinal vein.'],
    [0.84, 'Interrupted IVC with azygos continuation', 'If the hepatic and subcardinal segments fail to join, blood from the lower body reaches the heart through a large azygos vein into the superior vena cava. The hepatic veins drain directly into the right atrium. It is often seen with left isomerism and polysplenia.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ht = ellip(M(0x8a2a30, { bump: 0.6, coat: 0.9, fade: true }), V(0, 0, 0), [1.1, 1.0, 0.8]); g.add(ht);
    const vM = M(0x5a4a8a, { bump: 0.4 });
    const rsvc = tube([V(-1.0, 2.8, 0.1), V(-0.9, 1.6, 0.1), V(-0.6, 0.6, 0.0)], 0.2, vM, 20); g.add(rsvc);
    const bcM = M(0x5a4a8a, { bump: 0.4, fade: true }), bc = tube([V(1.0, 2.4, 0.2), V(0, 2.2, 0.3), V(-0.9, 2.0, 0.15)], 0.15, bcM, 20); g.add(bc);
    const lsM = M(0x5a4a8a, { bump: 0.4, fade: true }), ls = tube([V(1.0, 2.8, 0.1), V(1.1, 1.4, -0.3), V(0.6, 0.0, -0.75), V(-0.1, -0.5, -0.8)], 0.17, lsM, 30); g.add(ls);
    const csM = M(0x5a4a8a, { bump: 0.4 }), cs = tube([V(0.7, -0.4, -0.7), V(0, -0.55, -0.8), V(-0.6, -0.4, -0.6)], 0.1, csM, 20); g.add(cs);
    const ivcM = M(0x5a4a8a, { bump: 0.4, fade: true }), ivc = tube([V(-0.5, -0.7, -0.1), V(-0.5, -1.8, -0.2), V(-0.4, -3.2, -0.3)], 0.25, ivcM, 20); g.add(ivc);
    const azM = M(0x5a4a8a, { bump: 0.4, fade: true }), az = tube([V(-0.3, -3.2, -0.6), V(-0.25, -1.0, -1.0), V(-0.3, 1.2, -0.9), V(-0.8, 1.9, -0.3), V(-0.9, 1.7, 0.1)], 0.2, azM, 40); g.add(az);
    const lv = ellip(M(0x7a2a24, { bump: 0.6 }), V(-0.6, -2.3, 0.3), [1.2, 0.5, 0.7]); g.add(lv);
    const fl = new Flow(g, [V(1.0, 2.8, 0.1), V(1.1, 1.4, -0.3), V(0.6, 0.0, -0.75), V(0, -0.55, -0.8), V(-0.6, -0.4, -0.6)], 14, 0x52183c, 0.06, 0.45);
    const fa = new Flow(g, [V(-0.3, -3.2, -0.6), V(-0.25, -1.0, -1.0), V(-0.3, 1.2, -0.9), V(-0.8, 1.9, -0.3), V(-0.75, 1.0, 0.1)], 18, 0x52183c, 0.06, 0.45);
    S.lab('Superior vena cava', V(-1.0, 2.2, 0.3), 0.02, 1, [-44, -10]);
    S.lab('Left brachiocephalic vein', V(0.4, 2.3, 0.4), 0.22, 0.44, [44, -10]);
    S.lab('Coronary sinus', V(0.3, -0.52, -0.72), 0.24, 0.64, [44, 10]);
    S.lab('Persistent left SVC', V(1.1, 1.4, -0.3), 0.46, 0.64, [44, -10]);
    S.lab('Inferior vena cava', V(-0.5, -1.4, 0.1), 0.66, 0.84, [-44, 10]);
    S.lab('Azygos continuation', V(-0.25, -0.8, -1.0), 0.86, 1, [44, 10]);
    return (t) => {
      const s = t * D, lp = win(t, 0.44, 0.64), az1 = ss(t, 0.84, 0.88);
      setOp(ht.material, 1 - 0.62 * win(t, 0.22, 0.66) - 0.62 * ss(t, 0.84, 0.88)); setOp(bcM, ss(t, 0.22, 0.28) * (1 - 0.6 * lp)); setOp(lsM, (1 - ss(t, 0.16, 0.22)) + lp); cs.scale.set(1, 1 + 0.8 * lp, 1 + 0.8 * lp);
      setOp(ivcM, ss(t, 0.62, 0.68) * (1 - az1 * 0.85)); setOp(azM, az1); fl.update(s, lp); fa.update(s, az1);
    };
  },
};
