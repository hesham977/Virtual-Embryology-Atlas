/* ---------- 258. Fetal lung fluid, fetal breathing and the first breath */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e26';

export default {
  id: 'fetalbreathing', look: 'real', title: 'Fetal lung fluid, fetal breathing and the first breath', ch: 'Systemic embryology', sys: 'Respiratory system', dur: 46, poster: 0.4,
  cam: [0.4, 0.6, 7.0, 0, 0.3, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0.3, 0], [0.24, 1.6, 1.4, 4.6, 0, 1.4, 0], [0.5, 0.4, 0.6, 6.4, 0, 0.0, 0], [0.74, 1.2, 0.6, 5.6, 0, 0.3, 0], [1, 0.4, 0.6, 7.0, 0, 0.3, 0]]),
  steps: [
    [0, 'Lungs full of fluid', 'Before birth the airways are not empty but filled with fluid secreted by the lung epithelium, which pumps chloride into the airways with water following. The fluid holds the lungs slightly expanded, and this stretch is a major stimulus for lung growth.'],
    [0.24, 'The larynx keeps the fluid in', 'The larynx and the closed glottis resist outflow, keeping pressure in the airways slightly above that in the amniotic fluid. Some fluid escapes and is swallowed or mixes with the amniotic fluid. Anything that drains the lungs, such as severe oligohydramnios, leads to pulmonary hypoplasia.'],
    [0.5, 'Fetal breathing movements', 'From about ten weeks the diaphragm makes rhythmic breathing movements, at first irregular and later in episodes during active sleep. Only tiny volumes of fluid move, but the movements also stretch and train the lungs and respiratory muscles. Their absence is a sign of fetal compromise.'],
    [0.74, 'Clearing the fluid at birth', 'During labour, adrenaline and cortisol switch the epithelium from secreting to absorbing fluid through sodium channels. The first breaths generate high negative pressures that draw air in, and the fluid moves into the lung tissue and is carried away by lymphatics and veins. Without labour, after caesarean section, clearance is slower, causing transient tachypnoea of the newborn.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const trM = M(0xe8d0c0, { bump: 0.3, op: 0.5, fade: true }), tr = tube([V(0, 2.6, 0), V(0, 1.2, 0)], 0.14, trM, 10); g.add(tr);
    const lx = ellip(M(0xf0e6d6, { bump: 0.4 }), V(0, 2.4, 0), [0.24, 0.2, 0.22]); g.add(lx);
    const brs = [-1, 1].map(s => { const m = tube([V(0, 1.2, 0), V(s * 0.6, 0.6, 0), V(s * 1.1, -0.2, 0)], 0.09, trM, 14); g.add(m); return m; });
    const lgM = M(0xd8909a, { bump: 0.6, op: 0.6, fade: true }), lungs = [-1, 1].map(s => { const m = ellip(lgM, V(s * 1.3, -0.1, 0), [0.85, 1.5, 0.8]); g.add(m); return m; });
    const flM = M(0x6aa8e8, { op: 0.45, fade: true }), fluid = [-1, 1].map(s => { const m = ellip(flM, V(s * 1.3, -0.1, 0), [0.75, 1.38, 0.7]); g.add(m); return m; });
    const dM = M(0xb85050, { bump: 0.6, side: THREE.DoubleSide }), di = new THREE.Mesh(new THREE.SphereGeometry(2.4, 48, 16, 0, Math.PI * 2, 0, 0.75), dM); di.scale.set(1, 0.35, 0.5); di.position.y = -2.4; g.add(di);
    const out = new Flow(g, [V(-1.1, -0.2, 0), V(-0.6, 0.6, 0), V(0, 1.2, 0), V(0, 1.8, 0), V(0, 2.4, 0), V(0, 3.4, 0)], 16, 0x6aa8e8, 0.05, 0.35);
    const air = new Flow(g, [V(0, 3.4, 0), V(0, 1.2, 0), V(0.6, 0.6, 0), V(1.1, -0.2, 0), V(1.4, -0.6, 0)], 18, 0xe8f6ff, 0.05, 0.9);
    const ly = dots(g, 30, M(0xa0d0ff, { em: 0x4080c0, emI: 0.4 }), (i, t) => { const k = ((i / 30) + t * 4) % 1, s = i % 2 ? 1 : -1; return [V(s * (1.3 + 0.9 * k), -0.1 + 0.6 * Math.sin(i), 0.3), 0.035 * win(t, 0.76, 1)]; });
    S.lab('Airways filled with secreted lung fluid', () => lungs[0].position, 0.02, 0.24, [-44, -10]);
    S.lab('Larynx resists outflow', () => lx.position, 0.24, 0.5, [44, -10]);
    S.lab('Diaphragm: fetal breathing movements', V(0.8, -1.7, 0.6), 0.5, 0.74, [44, 10]);
    S.lab('First breath: air in, fluid absorbed', () => lungs[1].position, 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, br = win(t, 0.5, 0.76) * (0.5 + 0.5 * Math.sin(s * 2.4)), clr = ss(t, 0.76, 0.92);
      di.position.y = -2.4 - 0.15 * br; lungs.forEach(m => m.scale.set(0.85, 1.5 + 0.06 * br + 0.08 * clr, 0.8)); setOp(lgM, 1);
      setOp(flM, 1 * (1 - clr)); out.update(s, win(t, 0.04, 0.5) * 0.7); air.update(s, clr); ly.set(t);
    };
  },
};
