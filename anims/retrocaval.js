/* ---------- 230. Retrocaval ureter and the cardinal veins */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e18';
import { kidneyE } from './_kit.js?v=e18';

export default {
  id: 'retrocaval', look: 'real', title: 'Retrocaval ureter: an error in building the inferior vena cava', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.62,
  cam: [2.2, 0.4, 6.6, 0, 0.2, 0], view: keyCam([[0, 2.2, 0.4, 6.6, 0, 0.2, 0], [0.24, -0.4, 0.6, 6.8, 0, 0.2, 0], [0.5, 3.6, 0.2, 4.2, -0.4, -0.2, 0], [0.74, 2.2, 0.4, 6.0, -0.2, 0.2, 0], [1, 2.2, 0.4, 6.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Three pairs of veins', 'The inferior vena cava is assembled between the sixth and tenth weeks from three pairs of longitudinal veins: the posterior cardinal veins, the subcardinal veins and the supracardinal veins. Parts of each persist and the rest regress.'],
    [0.24, 'The normal infrarenal cava', 'Normally the segment of the inferior vena cava below the kidneys comes from the right supracardinal vein, which lies behind and medial to the developing ureter. The ureter therefore ends up lying lateral to the cava.'],
    [0.5, 'When the cardinal vein persists', 'If the right posterior cardinal vein, which lies in front of the ureter, persists and forms the infrarenal cava instead, the right ureter is trapped behind it. The ureter passes medially behind the cava and then forward around it, in a reverse-J or fish-hook course.'],
    [0.74, 'Clinical effects', 'This is a right-sided anomaly, as the cava is on the right. The ureter is compressed between the cava and the spine, so the kidney above becomes hydronephrotic, causing loin pain or infections, usually in adulthood. Imaging shows the characteristic course. Treatment is to divide the ureter and rejoin it in front of the cava.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kd = kidneyE(M(0x8e3236, { bump: 0.6 }), V(-1.3, 1.6, -0.2), [0.42, 0.7, 0.35]); g.add(kd);
    const pcM = M(0x4f6fd0, { bump: 0.3, fade: true }), pc = tube([V(-1.2, 2.8, 0.45), V(-0.9, 0.6, 0.45), V(-0.6, -1.4, 0.45), V(-0.5, -2.6, 0.3)], 0.1, pcM, 30); g.add(pc);
    const scM = M(0x5aa0e0, { bump: 0.3, fade: true }), sc = tube([V(-0.4, 2.8, 0.2), V(-0.35, 0.8, 0.15), V(-0.3, -1.2, 0.1)], 0.09, scM, 30); g.add(sc);
    const spM = M(0x2f4fa0, { bump: 0.3, fade: true }), sp = tube([V(-0.3, 2.8, -0.45), V(-0.35, 0.6, -0.45), V(-0.4, -1.4, -0.4), V(-0.5, -2.6, -0.3)], 0.1, spM, 30); g.add(sp);
    const ivcM = M(0x52304c, { bump: 0.4, fade: true }), ivc = tube([V(-0.3, 2.8, -0.1), V(-0.35, 0.6, -0.4), V(-0.4, -1.4, -0.4), V(-0.5, -2.6, -0.3)], 0.2, ivcM, 30); g.add(ivc);
    const ivc2M = M(0x52304c, { bump: 0.4, fade: true }), ivc2 = tube([V(-0.3, 2.8, -0.1), V(-0.6, 0.6, 0.35), V(-0.6, -1.4, 0.45), V(-0.5, -2.6, 0.3)], 0.2, ivc2M, 30); g.add(ivc2);
    const uM = M(0xe0bf9c, { bump: 0.3, fade: true }), uN = tube([V(-1.15, 1.1, 0.0), V(-1.0, 0.0, 0.0), V(-0.95, -1.4, 0.0), V(-0.8, -2.7, 0.1)], 0.07, uM, 40); g.add(uN);
    const u2M = M(0xe0bf9c, { bump: 0.3, fade: true }), uR = tube([V(-1.15, 1.1, 0.0), V(-0.9, 0.5, 0.0), V(-0.2, 0.0, 0.05), V(0.0, -0.5, 0.0), V(-0.35, -0.9, 0.8), V(-0.9, -1.4, 0.4), V(-0.8, -2.7, 0.1)], 0.07, u2M, 60); g.add(uR);
    const pvM = M(0xe0c8a8, { bump: 0.3 }), pvl = ellip(pvM, V(-1.0, 1.2, 0.05), [0.18, 0.22, 0.14]); g.add(pvl);
    const spine = tube([V(0.6, 2.8, -1.0), V(0.6, -2.8, -1.0)], 0.22, M(0xb0a898, { bump: 0.6 }), 10); g.add(spine);
    S.lab('Posterior cardinal vein (in front of the ureter)', V(-0.9, 0.6, 0.5), 0.02, 0.3, [-44, -10]);
    S.lab('Subcardinal vein', V(-0.35, 1.6, 0.2), 0.02, 0.24, [44, -20]);
    S.lab('Supracardinal vein (behind the ureter)', V(-0.4, -1.4, -0.45), 0.02, 0.3, [44, 10]);
    S.lab('Normal: ureter lateral to the cava', V(-0.95, -1.0, 0.05), 0.3, 0.5, [-44, 10]);
    S.lab('Ureter hooks behind the cava', V(-0.1, -0.3, 0.05), 0.52, 0.74, [44, -10]);
    S.lab('Hydronephrosis above', () => pvl.position, 0.76, 1, [-44, -10]);
    return (t) => {
      const vs = 1 - ss(t, 0.24, 0.32), A = win(t, 0.28, 0.5), B = ss(t, 0.5, 0.58);
      setOp(pcM, vs); setOp(scM, vs); setOp(spM, vs); setOp(ivcM, A); setOp(ivc2M, B); setOp(uM, 1 - B); setOp(u2M, B);
      pvl.scale.set(0.18, 0.22, 0.14).multiplyScalar(1 + 1.2 * ss(t, 0.76, 0.86));
    };
  },
};
