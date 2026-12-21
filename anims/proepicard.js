/* ---------- 212. The proepicardium and epicardium */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';
import { R, dots } from './_kit.js?v=e16';

export default {
  id: 'proepicard', look: 'real', title: 'The proepicardium and the epicardium', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.42,
  cam: [3.38, 0.78, 7.8, 0.0, -0.2, 0.0], view: keyCam([[0.0, 3.38, 0.78, 7.8, 0.0, -0.2, 0.0], [0.24, 2.6, -1.56, 5.46, 0.2, -1.0, 0.0], [0.5, -2.08, 0.52, 7.02, 0.0, 0.0, 0.0], [0.74, 1.56, 0.52, 4.42, 0.3, 0.2, 0.3], [1.0, 3.38, 0.78, 7.8, 0.0, -0.2, 0.0]]),
  steps: [
    [0, 'A naked heart tube', 'At first the looping heart tube has only endocardium and myocardium, with cardiac jelly between them. It has no outer covering and no blood vessels of its own.'],
    [0.24, 'The proepicardium', 'In the fourth week a cauliflower-like cluster of cells, the proepicardium, buds from the coelomic mesothelium over the septum transversum near the sinus venosus. Its villi touch the looping ventricle, and clumps of cells cross the pericardial cavity to the heart.'],
    [0.5, 'The epicardium spreads', 'These cells attach to the myocardium and spread as a single sheet until the whole heart is covered. This layer, the epicardium, becomes the visceral pericardium.'],
    [0.74, 'Cells move into the heart wall', 'Some epicardial cells undergo epithelial-to-mesenchymal transition and migrate into the space beneath the epicardium and into the myocardium. They become cardiac fibroblasts, the smooth muscle and pericytes of the coronary vessels, and contribute to the atrioventricular valves. Epicardial signals also drive the growth of the compact myocardium.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const myM = M(0xa83c46, { bump: 0.6 }), vent = ellip(myM, V(0.2, 0, 0), [1.0, 0.85, 0.8]); g.add(vent);
    const atr = ellip(M(0x9a3a4c, { bump: 0.6 }), V(-0.6, 0.9, -0.4), [0.65, 0.45, 0.5]); g.add(atr);
    const ot = tube([V(0.6, 0.6, 0.2), V(0.6, 1.3, 0.3), V(0.3, 1.9, 0.1)], 0.22, M(0xb24a52, { bump: 0.5 }), 20); g.add(ot);
    const sv = tube([V(-0.7, 0.8, -0.6), V(-0.5, -0.4, -0.9), V(-0.4, -1.4, -0.9)], 0.24, M(0x7a4060, { bump: 0.4 }), 20); g.add(sv);
    const stM = M(0xd8b8a0, { bump: 0.5 }), st = ellip(stM, V(0, -2.1, -0.6), [1.8, 0.35, 1.0]); g.add(st);
    const peM = M(0xe8d0b0, { bump: 0.4 }), pe = dots(g, 26, peM, (i) => [V(-0.2 + 0.5 * (R(i) - 0.5), -1.6 + 0.35 * R(i + 50), -0.75 + 0.5 * (R(i + 90) - 0.5)), 0.13 + 0.06 * R(i + 7)]);
    const cM = M(0xf0e0c8, { bump: 0.3 }), N = 40;
    const cells = dots(g, N, cM, (i, t) => { const k = ss(t, 0.28 + 0.004 * i, 0.44 + 0.004 * i), a = R(i + 3) * 6.28, b = (R(i + 5) - 0.5) * 2.4; const dst = V(0.2 + 1.02 * Math.cos(a) * Math.cos(b * 0.6), 0.86 * Math.sin(b * 0.6), 0.82 * Math.sin(a) * Math.cos(b * 0.6)); const src = V(-0.2, -1.5, -0.7); return [src.lerp(dst, k), 0.06 * ss(t, 0.24, 0.3) * (1 - ss(t, 0.5, 0.56))]; });
    const epM = M(0xf4c8c0, { op: 0.32, fade: true, bump: 0.3 }), ep = ellip(epM, V(0.2, 0, 0), [1.04, 0.89, 0.84]); g.add(ep);
    const emM = M(0xffd060, { em: 0xc08020, emI: 0.5 }), em = dots(g, 30, emM, (i, t) => { const a = R(i + 11) * 6.28, b = (R(i + 13) - 0.5) * 1.4, k = ss(t, 0.76 + 0.003 * i, 0.9 + 0.003 * i), r = lerp(1.02, 0.7, k); return [V(0.2 + r * Math.cos(a) * Math.cos(b), 0.85 * (r / 1.02) * Math.sin(b), 0.8 * (r / 1.02) * Math.sin(a) * Math.cos(b)), 0.045 * ss(t, 0.74, 0.78)]; });
    S.lab('Ventricle: myocardium, no covering', V(0.6, 0.4, 0.7), 0.02, 0.24, [44, -20]);
    S.lab('Septum transversum', V(0.8, -2.1, -0.2), 0.02, 0.5, [44, 10]);
    S.lab('Proepicardium', V(-0.2, -1.6, -0.6), 0.24, 0.6, [-44, 10]);
    S.lab('Epicardium covers the heart', V(0.8, 0.5, 0.6), 0.52, 0.74, [44, -20]);
    S.lab('Cells migrate into the wall: fibroblasts, coronary smooth muscle', V(0.6, 0.2, 0.6), 0.76, 1, [44, -20]);
    return (t) => {
      pe.mesh.visible = t > 0.2; pe.set(0); pe.mesh.scale.setScalar(ss(t, 0.2, 0.3) * (1 - 0.4 * ss(t, 0.55, 0.7)) + 0.001);
      pe.mesh.position.set(-0.2 * (1 - pe.mesh.scale.x), -1.6 * (1 - pe.mesh.scale.x), -0.7 * (1 - pe.mesh.scale.x));
      cells.set(t); setOp(epM, ss(t, 0.44, 0.6)); ep.scale.set(1.04, 0.89, 0.84).multiplyScalar(0.98 + 0.02 * ss(t, 0.44, 0.6));
      em.set(t); em.mesh.visible = t > 0.74;
    };
  },
};
