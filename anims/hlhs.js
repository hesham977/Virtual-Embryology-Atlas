/* ---------- 37. Hypoplastic left heart syndrome */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e17';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e17';

export default {
  id: 'hlhs', look: 'real', title: 'Hypoplastic left heart syndrome', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [0.368, 0.392, 7.544, 0, 0.3, 0], view: keyCam([[0, 0.368, 0.392, 7.544, 0, 0.3, 0], [0.2, 0.936, 0.376, 6.072, 0.2, 0.1, 0], [0.4, -0.368, 0.776, 6.256, 0, 0.5, 0], [0.62, 1.68, 1.176, 5.888, 0.3, 0.9, 0], [0.82, 0.184, 0.392, 6.808, 0, 0.3, 0], [1, 0.368, 0.392, 7.544, 0, 0.3, 0]]),
  steps: [
    [0, 'A heart with one working ventricle', 'In hypoplastic left heart syndrome the whole left side fails to grow: the mitral and aortic valves are tiny or closed, the left ventricle is a small slit, and the ascending aorta is thread-like.'],
    [0.2, 'Why it happens', 'Too little blood flows through the left heart before birth, for example because the foramen ovale is restrictive or the valves are stenotic. Without flow, the chambers and vessels do not grow.'],
    [0.4, 'Circulation before birth', 'Blood returning from the lungs to the left atrium crosses the atrial septum to the right side. The right ventricle pumps everything into the pulmonary trunk, and the body is supplied backwards through the ductus arteriosus.'],
    [0.62, 'Collapse at birth', 'When the ductus closes after birth, the body loses its blood supply: shock and acidosis follow within days. Prostaglandin E1 keeps the duct open until surgery.'],
    [0.82, 'Treatment', 'Staged surgery, the Norwood, Glenn and Fontan operations, rebuilds the circulation around the single right ventricle; heart transplantation is an alternative. It causes a large share of cardiac deaths in the first week of life.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const crossF = new Flow(g, [P.pv, V(0.8, 0.85, 0.0), P.la, V(0.2, 0.66, 0.25), P.asd, V(-0.4, 0.56, 0.25), P.ra, P.tric, P.rv], 34, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    const outF = new Flow(g, [P.rv, P.rvOut, P.ptRoot, P.ptUp, P.ptBif, V(0.6, 1.45, 0.1), H.aoCurve.getPointAt(0.86), V(0.98, 0.3, -0.62)], 47, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    const retroF = new Flow(g, [V(0.6, 1.5, 0.08), V(0.4, 1.76, 0.0), V(0.2, 1.4, 0.28), P.aoRoot], 16, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Tiny left ventricle', P.lv.clone().add(V(0.05, 0, 0.25)), 0.04, 1, [40, 20]);
    S.lab('Hypoplastic ascending aorta', () => P.aoUp, 0.06, 1, [40, -20]);
    S.lab('Atretic mitral valve', P.mit.clone().add(V(0, 0, 0.1)), 0.08, 0.4, [40, -10]);
    S.lab('Large right ventricle', P.rv.clone().add(V(-0.2, -0.1, 0.2)), 0.1, 1, [-40, 20]);
    S.lab('Atrial communication', V(-0.05, 0.62, 0.35), 0.4, 0.62, [10, -46]);
    S.lab('Ductus arteriosus: lifeline to the body', V(0.6, 1.48, 0.1), 0.42, 0.82, [36, -30]);
    S.lab('Coronary and brain flow are retrograde', V(0.3, 1.6, 0.15), 0.48, 0.62, [-40, -30]);
    let last = -1;
    return (t) => {
      const s = t * D, hy = ss(t, 0.04, 0.18), pda = t < 0.62 ? 1 : t < 0.72 ? 1 - ss(t, 0.62, 0.7) : ss(t, 0.72, 0.8);
      const key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ hypoLV: hy, asd: 0.7 * ss(t, 0.36, 0.44), pda: pda * ss(t, 0.36, 0.44), aoCol: hy > 0.5 ? MIX : RED }); }
      const n = 1 - ss(t, 0.3, 0.4);
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, n);
      crossF.update(s, ss(t, 0.38, 0.44)); outF.update(s, ss(t, 0.4, 0.46) * (t > 0.62 && t < 0.74 ? 0.2 : 1)); retroF.update(s, win(t, 0.46, 0.64) + win(t, 0.76, 1));
    };
  },
};
