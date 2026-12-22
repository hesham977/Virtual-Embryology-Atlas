/* ---------- 42. Ebstein anomaly */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e22';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e22';

export default {
  id: 'ebstein', look: 'real', title: 'Ebstein anomaly of the tricuspid valve', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 40, poster: 0.5,
  cam: [0.368, 0.392, 7.544, 0, 0.3, 0], view: keyCam([[0, 0.368, 0.392, 7.544, 0, 0.3, 0], [0.22, -1.32, 0.368, 5.52, -0.4, 0, 0], [0.5, -0.392, 0.176, 5.52, -0.3, -0.1, 0], [0.76, 0.552, 0.576, 6.44, 0, 0.3, 0], [1, 0.368, 0.392, 7.544, 0, 0.3, 0]]),
  steps: [
    [0, 'Forming the tricuspid leaflets', 'The leaflets of the tricuspid valve are normally undermined from the wall of the right ventricle, so that they hang free from the AV ring on chordae and papillary muscles.'],
    [0.22, 'Displaced leaflets', 'In Ebstein anomaly the septal and posterior leaflets fail to separate from the ventricular wall. The functional valve opening is displaced down into the right ventricle, and the part above it is \u201catrialized\u201d: thin-walled and part of the right atrium.'],
    [0.5, 'Consequences', 'The functional right ventricle is small and the valve leaks badly, so the right atrium becomes huge. An atrial communication is usual, allowing a right-to-left shunt and cyanosis; accessory conduction pathways cause Wolff–Parkinson–White arrhythmias.'],
    [0.76, 'Associations and treatment', 'Ebstein anomaly has been linked to lithium taken in early pregnancy. Severity ranges from mild to fatal in the newborn; surgical valve reconstruction, such as the cone repair, is used in symptomatic patients.'],
  ],
  build(S) {
    const g = S.root, D = 40, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const leak = new Flow(g, [V(-0.5, -0.5, 0.3), V(-0.6, -0.1, 0.3), V(-0.75, 0.3, 0.3), V(-0.72, 0.6, 0.25)], 18, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    const sh = new Flow(g, [P.ra, V(-0.4, 0.6, 0.25), P.asd, V(0.25, 0.66, 0.25), P.la], 18, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    S.lab('Tricuspid valve at the AV ring', V(-0.6, 0.08, 0.35), 0, 0.22, [-40, 20]);
    S.lab('Valve displaced into the right ventricle', V(-0.5, -0.55, 0.35), 0.24, 1, [-40, 20]);
    S.lab('Atrialized right ventricle', V(-0.7, -0.15, 0.35), 0.28, 1, [-40, -10]);
    S.lab('Huge right atrium', V(-0.85, 0.5, 0.35), 0.5, 1, [-40, -20]);
    S.lab('Tricuspid regurgitation', V(-0.6, -0.1, 0.4), 0.52, 0.76, [30, 30]);
    S.lab('Atrial shunt (cyanosis)', V(-0.05, 0.62, 0.35), 0.56, 1, [10, -46]);
    let last = -1;
    return (t) => {
      const s = t * D, eb = ss(t, 0.22, 0.36), key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ ebstein: eb, asd: 0.6 * ss(t, 0.5, 0.58) }); }
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1); leak.update(s, win(t, 0.5, 0.78)); sh.update(s, ss(t, 0.54, 0.6));
    };
  },
};
