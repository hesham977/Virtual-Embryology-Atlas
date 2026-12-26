/* ---------- 211. Development of the coronary arteries */
import * as THREE from 'three';
import { V, M, tube, keyCam, ss, win, setOp } from '../anim.js?v=e33';
import { heart4, stdFlows } from './_heart4.js?v=e33';
import { R, grow, dots } from './_kit.js?v=e33';

export default {
  id: 'coronary', look: 'real', title: 'Development of the coronary arteries', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 6.6, 0.1, 0.1, 0], view: keyCam([[0, 0.4, 0.6, 6.6, 0.1, 0.1, 0], [0.24, 0.8, 1.2, 5.0, 0.2, 0.6, 0], [0.5, 0.6, 0.6, 5.4, 0.1, 0.0, 0], [0.74, -0.6, 0.8, 5.8, 0.0, 0.2, 0], [1, 0.4, 0.6, 6.6, 0.1, 0.1, 0]]),
  steps: [
    [0, 'A plexus beneath the epicardium', 'The coronary arteries do not sprout from the aorta. Cells from the proepicardium spread over the heart as the epicardium, and in the fifth and sixth weeks a plexus of small vessels forms beneath it, fed by cells from the epicardium, the sinus venosus and the endocardium.'],
    [0.24, 'Connecting to the aorta', 'Around the seventh week vessels of the plexus around the outflow tract grow into the wall of the aorta and open into two of its three sinuses. These openings become the right and left coronary ostia.'],
    [0.5, 'Remodelling into arteries', 'Once aortic blood flows in, the plexus remodels: the right coronary artery runs in the right atrioventricular groove, and the left main artery divides into the anterior interventricular and circumflex branches. Epicardial cells form the smooth muscle and fibroblasts of their walls.'],
    [0.74, 'Coronary anomalies', 'Errors give an artery from the wrong sinus, sometimes passing between the aorta and pulmonary trunk where it can be squeezed during exercise; a coronary from the pulmonary trunk; a single coronary artery; or a fistula into a cardiac chamber. Some are a cause of sudden death in young athletes.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({});
    const F = stdFlows(g, P, { real: true });
    const plM = M(0xc83848, { em: 0x701020, emI: 0.4, fade: true });
    const pl = dots(g, 110, plM, (i) => [V(-1.0 + 2.1 * R(i), -1.2 + 1.9 * R(i + 300), 0.72 + 0.06 * R(i + 600)), 0.028 + 0.02 * R(i + 900)]);
    const cM = M(0xd8303c, { bump: 0.3, em: 0x601018, emI: 0.25 });
    const rca = tube([V(0.15, 0.85, 0.55), V(-0.15, 0.72, 0.74), V(-0.7, 0.3, 0.76), V(-0.95, -0.35, 0.7), V(-0.55, -1.1, 0.7)], 0.045, cM, 40);
    const lm = tube([V(0.25, 0.85, 0.55), V(0.42, 0.78, 0.74)], 0.05, cM, 8);
    const lad = tube([V(0.42, 0.78, 0.74), V(0.15, 0.25, 0.8), V(0.05, -0.5, 0.8), V(-0.05, -1.25, 0.68)], 0.04, cM, 40);
    const lcx = tube([V(0.42, 0.78, 0.74), V(0.85, 0.45, 0.7), V(1.1, -0.15, 0.55)], 0.038, cM, 30);
    const art = [rca, lm, lad, lcx]; art.forEach(m => g.add(m));
    const ostM = M(0xffe080, { em: 0xd0a020, emI: 0.6, fade: true }), ost = [V(0.15, 0.85, 0.55), V(0.25, 0.85, 0.55)].map(p => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 20), ostM); m.position.copy(p); g.add(m); return m; });
    const anM = M(0x60a0ff, { em: 0x3060c0, emI: 0.5, fade: true }), an = tube([V(0.25, 0.85, 0.55), V(-0.05, 0.95, 0.75), V(-0.35, 0.7, 0.78)], 0.042, anM, 20); g.add(an);
    S.lab('Subepicardial vascular plexus', V(0.4, -0.6, 0.78), 0.02, 0.3, [44, 10]);
    S.lab('Plexus vessels enter the aortic sinuses', () => P.aoRoot, 0.25, 0.5, [44, -20]);
    S.lab('Right coronary artery', V(-0.8, 0.0, 0.75), 0.52, 0.74, [-44, 0]);
    S.lab('Anterior interventricular artery', V(0.08, -0.4, 0.8), 0.52, 0.74, [44, 10]);
    S.lab('Circumflex artery', V(0.95, 0.3, 0.65), 0.55, 0.74, [44, -10]);
    S.lab('Anomalous course between the great arteries', V(-0.05, 0.95, 0.75), 0.76, 1, [-44, -24]);
    return (t) => {
      const s = t * D, gr = ss(t, 0.34, 0.6);
      setOp(plM, ss(t, 0.0, 0.1) * (1 - 0.8 * ss(t, 0.45, 0.6)));
      setOp(ostM, win(t, 0.24, 0.52));
      grow(lm, ss(t, 0.3, 0.36)); grow(rca, gr); grow(lad, ss(t, 0.36, 0.6)); grow(lcx, ss(t, 0.38, 0.6));
      setOp(anM, ss(t, 0.76, 0.84)); rca.material.opacity = 1;
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1);
    };
  },
};
