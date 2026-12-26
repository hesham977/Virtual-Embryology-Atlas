/* ---------- 217. Bronchogenic cyst */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e33';

export default {
  id: 'bronchocyst', look: 'real', title: 'Bronchogenic cyst', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.55,
  cam: [3.2, 0.4, 5.6, 0, 0.2, 0], view: keyCam([[0, 3.2, 0.4, 5.6, 0, 0.2, 0], [0.24, 2.6, 0.6, 3.8, 0.3, 0.6, 0], [0.5, 0.4, 0.6, 5.2, 0.3, 0.0, 0], [0.74, -2.6, 0.4, 4.6, 0.3, 0.1, 0], [1, 3.2, 0.4, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The respiratory diverticulum', 'The trachea and lung buds grow as an outpouching from the ventral wall of the foregut in the fourth week. As it branches, small extra buds can form along the trachea and main bronchi.'],
    [0.24, 'A bud pinches off', 'A bronchogenic cyst forms when such an abnormal bud separates from the airway and keeps growing on its own. Without a connection to the airway, the mucus it makes collects inside.'],
    [0.5, 'Where they are found', 'Most lie in the middle mediastinum near the carina, between the trachea and oesophagus; some are inside the lung, and rarely in the neck or below the diaphragm. The wall contains respiratory epithelium, cartilage, smooth muscle and glands, which tells it apart from a foregut duplication cyst.'],
    [0.74, 'Presentation and treatment', 'Many are found incidentally on chest imaging. Others press on the airway causing stridor, wheeze or recurrent infection, or become infected themselves. CT or MRI shows a smooth, fluid-filled mass. Surgical removal is usual, to relieve symptoms and prevent infection.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const trM = M(0xe8d0c0, { bump: 0.35 }), tr = tube([V(0, 2.4, 0.2), V(0, 0.4, 0.2)], 0.16, trM, 10); g.add(tr);
    const rg = [...Array(9)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 6, 20), M(0xf4eee4, {})); m.rotation.x = Math.PI / 2; m.position.set(0, 2.2 - 0.22 * i, 0.2); g.add(m); return m; });
    const bL = tube([V(0, 0.4, 0.2), V(-0.5, -0.2, 0.2), V(-0.9, -1.0, 0.2)], 0.11, trM, 14), bR = tube([V(0, 0.4, 0.2), V(0.5, -0.2, 0.2), V(0.9, -1.0, 0.2)], 0.11, trM, 14); g.add(bL, bR);
    const oeM = M(0xc87868, { bump: 0.5 }), oe = tube([V(0, 2.4, -0.45), V(0, -1.6, -0.45)], 0.18, oeM, 10); g.add(oe);
    const budM = M(0xecc8b4, { bump: 0.35 }), bud = tube([V(0.12, 0.6, 0.0), V(0.3, 0.45, -0.1), V(0.45, 0.3, -0.18)], 0.05, budM, 10); g.add(bud);
    const cM = M(0xf2d8c0, { bump: 0.3, op: 0.8, fade: true }), cyst = ellip(cM, V(0.4, 0.3, -0.15), [0.1, 0.1, 0.1]); g.add(cyst);
    S.lab('Trachea', V(0, 1.8, 0.4), 0.02, 0.24, [-44, -10]);
    S.lab('Oesophagus', V(0, 1.5, -0.6), 0.02, 0.24, [44, -10]);
    S.lab('Abnormal bud', () => bud.position.clone().add(V(0.3, 0.45, -0.1)), 0.1, 0.32, [44, -20]);
    S.lab('Cyst near the carina', () => cyst.position, 0.34, 0.74, [44, -10]);
    S.lab('Compresses the airway', V(0.1, 0.5, 0.2), 0.76, 1, [-44, 10]);
    return (t) => {
      const bd = ss(t, 0.06, 0.2), cut = ss(t, 0.26, 0.36), gr = ss(t, 0.34, 0.6) * (1 + 0.25 * ss(t, 0.76, 0.9));
      bud.visible = cut < 0.98; bud.scale.setScalar(bd * (1 - cut) + 0.001);
      const r = lerp(0.1, 0.45, gr); cyst.scale.set(r, r * 1.05, r * 0.9); cyst.position.set(0.25 + 0.3 * gr, 0.3, -0.15 - 0.05 * gr); setOp(cM, 0.8 * ss(t, 0.24, 0.32));
      tr.scale.x = 1 - 0.25 * ss(t, 0.76, 0.9);
    };
  },
};
