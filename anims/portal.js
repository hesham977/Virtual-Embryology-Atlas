/* ---------- 261. Development of the portal vein from the vitelline veins */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e17';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e17';

export default {
  id: 'portal', look: 'real', title: 'Development of the portal vein from the vitelline veins', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 7.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0.2, 0], [0.24, 1.2, 0.4, 5.4, 0, 0.0, 0], [0.5, 0.4, 0.8, 5.6, 0, 0.0, 0], [0.74, 1.6, 0.4, 5.0, 0, 0.6, 0], [1, 0.4, 0.6, 7.0, 0, 0.2, 0]]),
  steps: [
    [0, 'The vitelline veins', 'The paired vitelline veins carry blood from the yolk sac up to the sinus venosus. On their way they pass around the developing duodenum and through the septum transversum, where the liver is growing.'],
    [0.24, 'Three anastomoses around the duodenum', 'Around the duodenum the two veins form three cross-connections: two ventral and one dorsal. Within the liver they break up into the hepatic sinusoids.'],
    [0.5, 'Selective regression', 'Parts of the plexus then disappear: the lower part of the right vein and the upper part of the left vein regress. What remains is a single portal vein that spirals around the duodenum, passing behind it. The superior mesenteric vein develops from the vitelline vein draining the midgut loop.'],
    [0.74, 'Clinical correlations', 'The spiral course explains why the portal vein lies behind the first part of the duodenum. Abnormal regression can leave a preduodenal portal vein, which crosses in front of the duodenum and can obstruct it, often with malrotation or biliary atresia. Congenital portosystemic shunts arise when vitelline channels connect to the systemic veins.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const du = tube([V(0.4, 0.6, 0.2), V(-0.3, 0.2, 0.3), V(-0.4, -0.6, 0.3), V(0.2, -1.0, 0.25), V(0.8, -0.8, 0.2)], 0.24, M(0xd88a7a, { bump: 0.6, op: 0.85, fade: true }), 40); g.add(du);
    const lv = ellip(M(0x7a2a20, { bump: 0.9, op: 0.6, fade: true }), V(0, 1.9, 0), [1.3, 0.6, 0.7]); g.add(lv);
    const vM = (c) => M(c, { bump: 0.3, fade: true });
    const L = tube([V(-0.5, -2.4, 0), V(-0.55, -1.0, 0), V(-0.5, 0.3, 0), V(-0.45, 1.6, 0)], 0.07, vM(0x5a3a8a), 30), Rv = tube([V(0.5, -2.4, 0), V(0.55, -1.0, 0), V(0.5, 0.3, 0), V(0.45, 1.6, 0)], 0.07, vM(0x5a3a8a), 30); g.add(L, Rv);
    const an = [[-1.2, 0.35], [-0.2, -0.25], [0.6, 0.35]].map(([y, z]) => { const m = tube([V(-0.55, y, z), V(0, y + 0.05, z * 1.3), V(0.55, y, z)], 0.06, vM(0x5a3a8a), 12); g.add(m); return m; });
    const pM = M(0x5a3a8a, { bump: 0.3, fade: true }), portal = tube([V(0.15, -2.4, 0.05), V(0.5, -1.5, 0), V(0.3, -0.25, -0.3), V(-0.45, 0.4, -0.05), V(-0.45, 1.6, 0)], 0.11, pM, 40); g.add(portal);
    const sin = dots(g, 40, M(0x7a4aa0, { em: 0x402060, emI: 0.3 }), (i, t) => [V(-1.0 + 2.0 * Math.random() * 0 + 2.0 * ((i * 0.618) % 1), 1.9 + 0.3 * Math.sin(i), 0.3 * Math.cos(i * 2)), 0.04 * win(t, 0.2, 0.6)]);
    const pd = tube([V(0.6, -2.0, 0.55), V(0.2, -0.9, 0.6), V(-0.1, 0.2, 0.6), V(-0.4, 1.4, 0.2)], 0.09, M(0x8a5ab0, { fade: true }), 30); g.add(pd);
    S.lab('Paired vitelline veins', V(0.55, -1.6, 0), 0.02, 0.24, [44, 10]);
    S.lab('Three anastomoses around the duodenum', V(0, -0.25, -0.3), 0.24, 0.5, [44, -10]);
    S.lab('Hepatic sinusoids', V(0.6, 2.1, 0.3), 0.26, 0.5, [44, -10]);
    S.lab('Portal vein spirals behind the duodenum', V(0.3, -0.25, -0.3), 0.5, 0.74, [44, 10]);
    S.lab('Preduodenal portal vein', V(-0.1, 0.2, 0.6), 0.76, 1, [-44, -10]);
    return (t) => {
      const a = ss(t, 0.2, 0.3), r = ss(t, 0.46, 0.6);
      [L, Rv].forEach(m => setOp(m.material, 1 - r)); an.forEach(m => setOp(m.material, a * (1 - r))); setOp(pM, r); sin.set(t);
      setOp(pd.material, ss(t, 0.76, 0.84)); setOp(du.material, 0.85); setOp(lv.material, 0.6);
    };
  },
};
