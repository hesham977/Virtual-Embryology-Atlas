/* ---------- 136. Double outlet right ventricle */
import * as THREE from 'three';
import { Flow, V, keyCam, ss, win, lerp } from '../anim.js?v=e16';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e16';

export default {
  id: 'dorv', look: 'real', title: 'Double outlet right ventricle', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [0.4, 1.2, 6.8, 0, 0.6, 0], view: keyCam([[0, 0.4, 1.2, 6.8, 0, 0.6, 0], [0.24, -0.4, 2.0, 5.0, -0.1, 0.8, 0.2], [0.5, 0.6, 1.2, 4.6, 0, 0.0, 0.3], [0.74, 1.6, 1.4, 5.6, 0, 0.6, 0], [1, 0.4, 1.2, 6.8, 0, 0.6, 0]]),
  steps: [
    [0, 'Aligning the outflow tract', 'Normally, as the outflow tract is divided and the heart loops, the aorta is shifted leftward so that it sits above the left ventricle, while the pulmonary trunk stays above the right ventricle.'],
    [0.24, 'Both arteries from the right ventricle', 'In double outlet right ventricle this shift fails: both the aorta and the pulmonary trunk arise wholly or mostly from the right ventricle. The only outlet for the left ventricle is a ventricular septal defect.'],
    [0.5, 'The position of the VSD decides the picture', 'If the defect lies beneath the aorta, the physiology resembles a large VSD or, with pulmonary stenosis, tetralogy of Fallot. If it lies beneath the pulmonary artery, the Taussig-Bing type, oxygenated blood goes to the lungs and the picture resembles transposition, with cyanosis.'],
    [0.74, 'Treatment', 'Surgery builds a tunnel inside the heart that carries left ventricular blood through the VSD to the aorta, sometimes combined with an arterial switch.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P;
    const F = stdFlows(g, P, { real: true });
    const sh = new Flow(g, [P.lv, V(0.3, -0.1, 0.25), P.vsd, V(-0.15, 0.1, 0.3), V(-0.05, 0.6, 0.35), P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05)], 30, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Aorta', () => P.aoUp, 0, 1, [40, -20]);
    S.lab('Pulmonary trunk', () => P.ptUp, 0, 1, [-40, -20]);
    S.lab('Both arise from the right ventricle', () => P.rv, 0.26, 0.74, [-44, 20]);
    S.lab('VSD: the only exit for the left ventricle', () => P.vsd, 0.3, 0.74, [44, 20]);
    S.lab('Intracardiac tunnel to the aorta', () => P.vsd, 0.76, 1, [44, 20]);
    let last = -1;
    return (t) => {
      const s = t * D, d = ss(t, 0.24, 0.36), fix = ss(t, 0.76, 0.86);
      const key = Math.round(t * 300); if (key !== last) { last = key; H.update({ override: d * (1 - fix) * 1.0 + 0.6 * fix, vsd: d, tga: 0.55 * d * win(t, 0.5, 0.74) }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1 - d * (1 - fix)); sh.update(s, d * (1 - fix) + fix);
    };
  },
};
