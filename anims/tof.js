/* ---------- 33. Tetralogy of Fallot */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e22';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e22';

export default {
  id: 'tof', look: 'real', title: 'Tetralogy of Fallot', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 48, poster: 0.6,
  cam: [0.368, 0.396, 7.544, 0, 0.35, 0], view: keyCam([[0, 0.368, 0.396, 7.544, 0, 0.35, 0], [0.16, -0.552, 0.592, 5.888, 0, 0.5, 0], [0.32, 0.736, 0.392, 5.704, 0, 0.3, 0], [0.48, -0.936, 0.368, 5.888, -0.2, 0, 0], [0.62, 0.552, 0.776, 6.256, 0, 0.5, 0], [0.8, -0.368, 0.392, 6.808, 0, 0.3, 0], [1, 0.368, 0.396, 7.544, 0, 0.35, 0]]),
  steps: [
    [0, 'One error, four features', 'Tetralogy of Fallot results from a single developmental error: the conotruncal septum is displaced forward and to the right, so the outflow is divided unequally. Watch the normal heart change.'],
    [0.14, '1. Pulmonary stenosis', 'The right ventricular outflow, the infundibulum, is left narrow, and the pulmonary valve is often small. This is the feature that decides how blue the child is.'],
    [0.3, '2. Overriding aorta', 'The aorta is wide and sits astride the ventricular septum, receiving blood from both ventricles.'],
    [0.44, '3. Ventricular septal defect', 'Because the septum is misaligned, the conal septum cannot meet the muscular septum, leaving a large VSD below the aorta.'],
    [0.58, '4. Right ventricular hypertrophy', 'The right ventricle pumps against the stenosis and at systemic pressure through the VSD, so its wall thickens. On the chest X-ray the heart looks boot-shaped.'],
    [0.72, 'Right-to-left shunt and cyanosis', 'Deoxygenated blood from the right ventricle crosses the VSD into the overriding aorta. The child is cyanosed; children squat to raise systemic resistance and push more blood to the lungs, and \u201ctet spells\u201d can occur.'],
    [0.88, 'Treatment', 'Complete surgical repair in infancy closes the VSD with a patch and widens the right ventricular outflow. Tetralogy is the commonest cyanotic congenital heart disease after the newborn period, and is associated with 22q11 deletion.'],
  ],
  build(S) {
    const g = S.root, D = 48, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const rl = new Flow(g, [P.rv, V(-0.15, -0.15, 0.25), P.vsd, V(0.0, 0.4, 0.3), P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05), V(0.75, 1.72, -0.3), V(0.98, 1.2, -0.5)], 39, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Pulmonary stenosis', () => P.ptUp, 0.14, 1, [-40, -20]);
    S.lab('Overriding aorta', () => P.aoUp, 0.3, 1, [36, -20]);
    S.lab('Ventricular septal defect', V(0.08, -0.05, 0.35), 0.44, 1, [10, 40]);
    S.lab('Right ventricular hypertrophy', P.rv.clone().add(V(-0.5, -0.2, 0.2)), 0.58, 1, [-40, 20]);
    S.lab('Right ventricle', P.rv.clone().add(V(-0.05, -0.1, 0.2)), 0, 0.14, [-36, 20]);
    S.lab('Left ventricle', P.lv.clone().add(V(0.1, -0.15, 0.2)), 0, 1, [36, 20]);
    S.lab('Blue blood into the aorta', V(0.25, 1.75, 0.1), 0.74, 0.9, [36, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, ps = ss(t, 0.14, 0.26), ov = ss(t, 0.3, 0.42), v = ss(t, 0.44, 0.54), rvh = ss(t, 0.58, 0.7), fix = ss(t, 0.9, 0.97);
      const key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ ps: ps * (1 - fix * 0.8), override: ov * (1 - fix * 0.6), vsd: v * (1 - fix), rvh: rvh * (1 - 0.5 * fix), aoCol: t > 0.72 && t < 0.9 ? 0xb4508a : RED }); }
      F.sv.update(s, 1 - 0.5 * win(t, 0.6, 0.9)); F.iv.update(s, 1); F.ar.update(s, 1); rl.update(s, win(t, 0.6, 0.9));
    };
  },
};
