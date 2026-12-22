/* ---------- 188. Partial anomalous pulmonary venous return and scimitar syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e22';
import { mirrored } from './_kit.js?v=e22';

export default {
  id: 'scimitar', look: 'real', title: 'Partial anomalous pulmonary venous return and scimitar syndrome', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [-0.4, 0.4, -6.4, 0, 0, 0], view: keyCam([[0, -0.4, 0.4, -6.4, 0, 0, 0], [0.24, 1.6, 0.4, -5.0, 0.6, 0, 0], [0.5, 2.2, -0.2, -4.6, 1.0, -0.6, 0], [0.74, -0.4, 0.4, -6.4, 0, 0, 0], [1, -0.4, 0.4, -6.4, 0, 0, 0]]),
  steps: [
    [0, 'Normal pulmonary veins', 'Normally all four pulmonary veins drain oxygenated blood into the left atrium, after the common pulmonary vein has been absorbed into its wall.'],
    [0.24, 'Partial anomalous return', 'In partial anomalous pulmonary venous return, one or more pulmonary veins drain instead into the right side of the circulation: the superior vena cava, right atrium or inferior vena cava. This happens when early connections between the lung venous plexus and the systemic veins persist. It is often associated with a sinus venosus atrial septal defect.'],
    [0.5, 'Scimitar syndrome', 'In scimitar syndrome, the right lower pulmonary vein curves down to join the inferior vena cava. On chest X-ray it forms a curved shadow like a Turkish sword, the scimitar. The right lung is often small, the heart shifted to the right, and part of the lung may receive arterial blood from the aorta.'],
    [0.74, 'Effects and treatment', 'Oxygenated blood recirculating to the right heart causes a left-to-right shunt that enlarges the right atrium and ventricle. Small shunts need no treatment; large ones are corrected by redirecting the anomalous vein into the left atrium.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 44;
    const la = ellip(M(0xa8424a, { bump: 0.5 }), V(0, 0.2, 0), [0.6, 0.45, 0.45]); g.add(la);
    const ra = ellip(M(0x8e3c52, { bump: 0.5 }), V(-0.9, 0.1, 0.3), [0.5, 0.5, 0.45]); g.add(ra);
    const ivc = tube([V(-0.9, -0.3, 0.3), V(-0.9, -2.2, 0.2)], 0.17, M(0x7a5a8c, { bump: 0.3 }), 10), svc = tube([V(-0.9, 0.5, 0.3), V(-0.9, 2.0, 0.3)], 0.15, M(0x7a5a8c, { bump: 0.3 }), 10); g.add(ivc, svc);
    const vM = M(0xb0525a, { bump: 0.3 }), lv = [[1, 1], [1, -1], [-1, 1]].map(([x, y]) => { const m = tube([V(x * 0.3, 0.2 + y * 0.15, -0.3), V(x * 0.9, 0.2 + y * 0.5, -0.6), V(x * 1.6, 0.2 + y * 0.8, -0.8)], 0.08, vM, 16); g.add(m); return m; });
    const nM = M(0xb0525a, { bump: 0.3, fade: true }), nrm = tube([V(-0.3, 0.05, -0.3), V(-0.9, -0.3, -0.6), V(-1.6, -0.6, -0.8)], 0.08, nM, 16); g.add(nrm);
    const scM = M(0xd06070, { bump: 0.3, em: 0x802030, emI: 0.3, fade: true }), sci = tube([V(-1.6, -0.6, -0.8), V(-1.5, -1.2, -0.5), V(-1.1, -1.7, 0.0), V(-0.9, -1.8, 0.2)], 0.08, scM, 24); g.add(sci);
    const lungM = M(0xd89aa0, { bump: 0.9, op: 0.5, fade: true }), rl = ellip(lungM, V(-1.8, 0, -0.9), [0.7, 1.3, 0.6]); g.add(rl);
    S.lab('Left atrium', V(0.3, 0.4, -0.4), 0.02, 0.24, [44, -10]);
    S.lab('Right lower pulmonary vein', V(-1.0, -0.3, -0.7), 0.02, 0.24, [-44, 10]);
    S.lab('Vein drains into the IVC', V(-1.3, -1.4, -0.3), 0.28, 1, [-44, 10]);
    S.lab('Small right lung', V(-1.8, 0.6, -1.1), 0.52, 0.74, [-44, -10]);
    return (t) => {
      const an = ss(t, 0.24, 0.36); setOp(nM, 1 - an); setOp(scM, an); setOp(lungM, 1); rl.scale.set(0.7 * (1 - 0.25 * ss(t, 0.5, 0.6)), 1.3 * (1 - 0.2 * ss(t, 0.5, 0.6)), 0.6);
      const k = 1 + 0.25 * ss(t, 0.74, 0.84); ra.scale.set(0.5 * k, 0.5 * k, 0.45 * k);
    };
  },
};
