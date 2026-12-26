/* ---------- 117. Rotation of the stomach and the lesser sac */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, reTube, setOp, ss, win, tube } from '../anim.js?v=e29';
import { stomachGeo, spleenGeo } from './_kit.js?v=e29';

export default {
  id: 'stomach', look: 'real', title: 'Rotation of the stomach and formation of the lesser sac', ch: 'Systemic embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.4, 1.6, 6.4, 0, 0, 0], view: keyCam([[0, 3.6, 0.6, 5.0, 0, 0, 0], [0.22, 0.6, 1.0, 6.2, 0, 0, 0], [0.42, 0.4, 4.6, 3.4, 0, 0, 0], [0.62, 0.6, 1.4, 6.2, 0, 0, 0], [0.82, 2.4, 2.0, 5.0, 0, 0, 0], [1, 0.4, 1.6, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'A fusiform dilation', 'In week 4 the stomach appears as a spindle-shaped dilation of the foregut in the midline, attached to the posterior wall by the dorsal mesogastrium and to the septum transversum by the ventral mesogastrium.'],
    [0.22, 'Rotation around a longitudinal axis', 'The stomach rotates 90 degrees clockwise, viewed from above, around its long axis. Its left side becomes anterior, so the left vagus nerve supplies the anterior wall and the right vagus the posterior wall. The original dorsal border grows faster and forms the greater curvature.'],
    [0.42, 'Rotation around an anteroposterior axis', 'The stomach also turns so that its caudal, pyloric end moves to the right and up, and the cranial, cardiac end moves to the left and down. Its long axis comes to run from upper left to lower right.'],
    [0.62, 'The lesser sac', 'As the stomach rotates, the dorsal mesogastrium is pulled to the left, creating a space behind the stomach, the omental bursa or lesser sac. It communicates with the greater sac through the omental, epiploic, foramen.'],
    [0.82, 'The greater omentum', 'The dorsal mesogastrium bulges down as a double fold over the transverse colon and small intestine: the greater omentum. The spleen develops within the dorsal mesogastrium, and the ventral mesogastrium forms the lesser omentum and the falciform ligament.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const st = new THREE.Mesh(stomachGeo(1.05), M(0xd48474, { bump: 0.6, coat: 0.6 })); st.position.set(0.05, 0.1, 0); g.add(st);
    const gc = tube([V(-0.72, 1.15, 0), V(-1.15, 0.45, 0), V(-0.88, -0.5, 0), V(-0.05, -1.22, 0)], 0.06, M(0xf0c040, { em: 0xd09020, emI: 0.4 }), 20); g.add(gc);
    const lvn = tube([V(-0.2, 1.5, -0.6), V(-0.4, 0.4, -0.74), V(-0.25, -0.6, -0.56)], 0.035, M(0xf4e8a0, {}), 10), rvn = tube([V(-0.2, 1.5, 0.6), V(-0.4, 0.4, 0.74), V(-0.25, -0.6, 0.56)], 0.035, M(0xb0d0f0, {}), 10); g.add(lvn, rvn);
    const piv = new THREE.Group(); g.add(piv); [st, gc, lvn, rvn].forEach(m => { g.remove(m); piv.add(m); }); const at = (x, y, z) => () => piv.localToWorld(V(x, y, z));
    const es = tube([V(0, 2.8, 0), V(0, 2.0, 0), V(0, 1.3, 0)], 0.15, M(0xd58a7c, { bump: 0.4 }), 10), du = tube([V(0.86, -0.62, 0), V(1.2, -0.95, 0), V(1.05, -1.75, 0.05), V(0.35, -2.0, 0.1)], 0.16, M(0xd48474, { bump: 0.4 }), 30); g.add(es); piv.add(du);
    const lsM = M(0xcfe0ec, { op: 0.35, fade: true }), ls = ellip(lsM, V(0.3, 0.1, -0.75), [0.8, 0.95, 0.35]); g.add(ls);
    const omM = M(0xf2d68a, { bump: 1.2, op: 0.8, fade: true, side: THREE.DoubleSide }), omG = new THREE.PlaneGeometry(2.2, 2.0, 24, 24), op_ = omG.attributes.position; for (let i = 0; i < op_.count; i++) { const x = op_.getX(i), y = op_.getY(i); op_.setZ(i, 0.07 * Math.sin(x * 7 + y * 3) + 0.05 * Math.sin(y * 9)); } omG.computeVertexNormals(); const om = new THREE.Mesh(omG, omM); om.position.set(0.3, -1.85, 0.35); g.add(om);
    const spM = M(0x6a2040, { bump: 0.6, fade: true }), sp = new THREE.Mesh(spleenGeo(0.55), spM); sp.position.set(1.65, 0.7, -0.5); g.add(sp);
    S.lab('Dorsal border becomes greater curvature', at(-1.17, 0.2, 0), 0.02, 0.62, [44, 0]);
    S.lab('Left vagus becomes anterior', at(-0.4, 0.5, -0.76), 0.26, 0.42, [-44, -10]);
    S.lab('Pylorus moves right and up', at(0.88, -0.62, 0.1), 0.44, 0.62, [-44, 10]);
    S.lab('Lesser sac behind the stomach', V(0.3, 0.75, -0.7), 0.64, 0.82, [44, -30]);
    S.lab('Greater omentum', V(0.9, -2.0, 0.4), 0.84, 1, [44, 10]);
    S.lab('Spleen in the dorsal mesogastrium', V(1.7, 0.8, -0.35), 0.84, 1, [44, -10]);
    return (t) => {
      const r1 = ss(t, 0.22, 0.38), r2 = ss(t, 0.42, 0.58);
      piv.rotation.set(0, -Math.PI / 2 * (1 + r1), 0.35 * r2); piv.position.set(0.1 * r2, 0, 0);
      { const c = piv.localToWorld(V(-0.02, 1.32, 0)); reTube(es, [V(0, 2.8, 0), V(c.x * 0.25, 2.1, c.z * 0.25), c], 0.15, 20); }
      setOp(lsM, ss(t, 0.62, 0.7) * 0.35 / 0.35); setOp(omM, ss(t, 0.82, 0.88)); setOp(spM, ss(t, 0.82, 0.88));
    };
  },
};
