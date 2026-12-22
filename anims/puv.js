/* ---------- 166. Posterior urethral valves */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, reTube } from '../anim.js?v=e21';
import { kidneyE } from './_kit.js?v=e21';

export default {
  id: 'puv', look: 'real', title: 'Posterior urethral valves: lower urinary tract obstruction', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.62,
  cam: [0.6, 0.4, 6.6, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.4, 6.6, 0, 0.2, 0], [0.24, 1.4, -0.6, 3.6, 0, -1.4, 0.2], [0.5, 0.6, 0.4, 6.4, 0, 0.2, 0], [0.74, 0.6, 0.6, 6.8, 0, 0.4, 0], [1, 0.6, 0.4, 6.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The male urethra', 'The prostatic and membranous urethra develop from the pelvic part of the urogenital sinus, and the ejaculatory ducts open into it from the incorporated mesonephric ducts.'],
    [0.24, 'Valve leaflets', 'In posterior urethral valves, folds of tissue in the prostatic urethra, probably from abnormal insertion of the mesonephric ducts into the urogenital sinus, form leaflets that act like a valve, blocking urine flow. They occur only in boys.'],
    [0.5, 'Back pressure', 'The obstruction thickens and enlarges the bladder, and pressure transmits back to dilate the ureters and kidneys, hydroureteronephrosis. Prenatal ultrasound may show a large bladder with a dilated posterior urethra, the keyhole sign.'],
    [0.74, 'Consequences', 'Severe obstruction reduces amniotic fluid, causing pulmonary hypoplasia, and damages the kidneys, often leading to chronic kidney disease. After birth the valves are cut through a cystoscope, but bladder and kidney function need lifelong follow-up.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.75, fade: true }), bl = ellip(blM, V(0, -0.6, 0), [0.6, 0.5, 0.5]); g.add(bl);
    const ur = tube([V(0, -1.1, 0), V(0, -1.7, 0.05), V(0, -2.6, 0.3)], 0.08, M(0xd8a090, { bump: 0.3 }), 16); g.add(ur);
    const vM = M(0xf0d0c0, { fade: true, side: THREE.DoubleSide }), valve = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), vM); valve.rotation.x = -Math.PI / 2; valve.position.set(0, -1.45, 0.03); g.add(valve);
    const uM = M(0xe0bf9c, { bump: 0.3 }), uts = [-1, 1].map(sd => { const p = []; for (let i = 0; i <= 20; i++) { const u = i / 20; p.push(V(sd * (0.4 + 0.6 * u), -0.6 + u * 2.0, -0.3)); } const m = tube(p, 0.05, uM, 30); m.userData.p = p; g.add(m); return m; });
    let lastB = -1;
    const kid = [-1, 1].map(sd => { const m = kidneyE(M(0x8e3236, { bump: 0.5 }), V(sd * 1.05, 1.6, -0.4), [0.35, 0.55, 0.3]); g.add(m); return m; });
    const pel = [-1, 1].map(sd => { const m = ellip(M(0xe0d0a0, { op: 0.8, fade: true }), V(sd * 0.95, 1.55, -0.25), [0.1, 0.1, 0.1]); g.add(m); return m; });
    S.lab('Prostatic urethra', V(0, -1.6, 0.2), 0.02, 0.24, [44, 0]);
    S.lab('Valve leaflets', V(0, -1.45, 0.2), 0.26, 1, [44, 10]);
    S.lab('Thick, large bladder', V(0.6, -0.5, 0.4), 0.5, 1, [44, -10]);
    S.lab('Dilated ureters and kidneys', V(1.0, 1.5, 0), 0.52, 1, [44, -10]);
    return (t) => {
      const ob = ss(t, 0.24, 0.34), bp = ss(t, 0.48, 0.66);
      setOp(vM, ob); bl.scale.set(0.6 * (1 + 0.6 * bp), 0.5 * (1 + 0.7 * bp), 0.5 * (1 + 0.5 * bp)); setOp(blM, 0.75);
      const kb = Math.round(bp * 20); if (kb !== lastB) { lastB = kb; uts.forEach(m => reTube(m, m.userData.p, 0.05 + 0.1 * bp, 30)); } pel.forEach(m => m.scale.setScalar(0.1 + 0.2 * bp));
    };
  },
};
