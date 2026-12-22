/* ---------- 132. Pulmonary valve stenosis */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, ss, win, setOp } from '../anim.js?v=e18';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e18';

export default {
  id: 'pulmsten', look: 'real', title: 'Pulmonary valve stenosis and pulmonary atresia', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.5,
  cam: [-1.6, 1.2, 6.8, -0.2, 0.6, 0], view: keyCam([[0, -1.6, 1.2, 6.8, -0.2, 0.6, 0], [0.24, -1.4, 2.2, 3.8, -0.25, 0.9, 0.3], [0.48, -2.6, 0.8, 5.0, -0.4, -0.2, 0], [0.72, -0.6, 2.4, 5.4, 0, 0.9, 0], [1, -1.6, 1.2, 6.8, -0.2, 0.6, 0]]),
  steps: [
    [0, 'The pulmonary valve', 'The pulmonary valve forms from cushion tissue at the root of the pulmonary trunk, like the aortic valve. Its three thin cusps open fully as the right ventricle ejects blood into the lungs.'],
    [0.24, 'Valve stenosis', 'In pulmonary valve stenosis the cusps are fused into a dome with a small central opening. It is one of the commoner congenital heart defects, often isolated, and frequent in Noonan syndrome.'],
    [0.48, 'Right ventricular hypertrophy', 'The right ventricle thickens to force blood through the valve, and the jet dilates the pulmonary trunk beyond it. Mild stenosis causes only a murmur; severe stenosis causes right heart failure, and in the newborn cyanosis through a patent foramen ovale.'],
    [0.72, 'Pulmonary atresia', 'If the valve does not open at all, pulmonary atresia, the lungs depend entirely on the ductus arteriosus, and prostaglandin is needed to keep it open until surgery.'],
    [0.86, 'Treatment', 'Most stenotic pulmonary valves are opened with a balloon passed through a vein, with excellent results.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P;
    const F = stdFlows(g, P, { real: true });
    const domeM = M(0xf2e6d8, { coat: 1, rough: 0.3, fade: true }), dome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.4), domeM); g.add(dome);
    const jet = new Flow(g, [P.rv, P.rvOut, V().copy(P.ptRoot), V(-0.24, 1.1, 0.5), V(0.1, 1.52, 0.38)], 26, 0, 0.045, 1.2, rbcOpts(REAL.ven));
    S.lab('Pulmonary valve', () => P.ptRoot, 0.02, 0.24, [-40, -20]);
    S.lab('Domed, fused cusps', () => P.ptRoot, 0.26, 0.48, [-40, -20]);
    S.lab('Thick right ventricle', () => P.rv, 0.5, 0.72, [-40, 20]);
    S.lab('Atretic valve: no outflow', () => P.ptRoot, 0.74, 0.86, [-40, -20]);
    let last = -1;
    return (t) => {
      const s = t * D, st = ss(t, 0.24, 0.34), at = win(t, 0.72, 0.86), rvh = ss(t, 0.48, 0.58) * (1 - ss(t, 0.9, 1));
      const key = Math.round(t * 300); if (key !== last) { last = key; H.update({ ps: Math.max(st * 0.5, at) * (1 - ss(t, 0.88, 0.96)), rvh }); }
      dome.position.copy(P.ptRoot).add(V(0, 0.02, 0)); setOp(domeM, st * (1 - ss(t, 0.88, 0.96)));
      F.sv.update(s, 1 - 0.7 * at); F.iv.update(s, 1); F.ar.update(s, 1); jet.update(s, st * (1 - at) * (1 - ss(t, 0.88, 0.96)));
    };
  },
};
