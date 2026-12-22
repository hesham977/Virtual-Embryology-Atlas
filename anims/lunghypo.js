/* ---------- 139. Pulmonary agenesis, hypoplasia and bronchogenic cyst */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e22';

export default {
  id: 'lunghypo', look: 'real', title: 'Pulmonary agenesis, pulmonary hypoplasia and bronchogenic cysts', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.5,
  cam: [0.6, 0.4, 6.4, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.4, 6.4, 0, 0.2, 0], [0.24, -0.4, 0.6, 5.6, -0.3, 0.2, 0], [0.5, 0.6, 0.4, 6.0, 0, 0, 0], [0.74, 2.0, 1.0, 4.6, 0.2, 0.8, 0], [1, 0.6, 0.4, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Branching of the bronchial tree', 'The lung bud divides into right and left bronchial buds, which branch repeatedly into the surrounding splanchnic mesoderm. Each branching step depends on signals from that mesoderm, and the lungs need space, fetal breathing movements and enough amniotic fluid to grow.'],
    [0.24, 'Pulmonary agenesis', 'If one bronchial bud fails to form, the lung on that side is absent. The heart and mediastinum shift toward the empty side, and the remaining lung enlarges. Bilateral agenesis is incompatible with life.'],
    [0.5, 'Pulmonary hypoplasia', 'Much more often the lungs are present but small, with fewer airway generations and alveoli. Causes include lack of space, as in diaphragmatic hernia or a small chest, and too little amniotic fluid, as in renal agenesis or early rupture of the membranes.'],
    [0.74, 'Bronchogenic cyst', 'A small group of cells may bud abnormally from the foregut or tracheobronchial tree and form a fluid-filled bronchogenic cyst, usually in the mediastinum near the carina. It may compress the airway or become infected and is removed surgically.'],
  ],
  build(S) {
    const g = S.root, D = 44, aw = M(0xeadfcf, { rough: 0.5 });
    const tr = tube([V(0, 2.2, 0), V(0, 1.0, 0)], 0.14, aw, 10); g.add(tr);
    const bL = tube([V(0, 1.0, 0), V(-0.5, 0.6, 0), V(-0.8, 0.2, 0)], 0.09, aw, 10), bR = tube([V(0, 1.0, 0), V(0.45, 0.65, 0), V(0.75, 0.25, 0)], 0.1, aw, 10); g.add(bL, bR);
    const lungM = (c) => M(c, { bump: 0.9, op: 0.9, fade: true }), lL = ellip(lungM(0xd89aa0), V(-1.0, 0.0, 0), [0.75, 1.3, 0.6]), lR = ellip(lungM(0xd89aa0), V(1.0, 0.0, 0), [0.8, 1.35, 0.62]); g.add(lL, lR);
    const heart = ellip(M(0x8e2430, { bump: 0.5, coat: 1 }), V(0.2, -0.5, 0.5), [0.55, 0.6, 0.45]); g.add(heart);
    const cyM = M(0xf0e2c8, { coat: 1, rough: 0.15, op: 0.9, fade: true }), cy = ellip(cyM, V(0.3, 1.05, -0.2), [0.25, 0.25, 0.25]); g.add(cy);
    S.lab('Right and left bronchi', V(0.45, 0.65, 0.2), 0.02, 0.24, [44, -10]);
    S.lab('Left lung absent', V(1.0, 0.5, 0.2), 0.26, 0.5, [44, 0]);
    S.lab('Heart shifted to the empty side', V(0.85, -0.5, 0.9), 0.3, 0.5, [44, 20]);
    S.lab('Small, hypoplastic lungs', V(1.0, 0.0, 0.5), 0.52, 0.74, [44, 0]);
    S.lab('Bronchogenic cyst', V(0.3, 1.05, 0.1), 0.76, 1, [44, -10]);
    return (t) => {
      const ag = win(t, 0.24, 0.5), hy = win(t, 0.5, 0.74);
      setOp(lR.material, 0.9 * (1 - ag)); setOp(lL.material, 0.9); bR.visible = ag < 0.5;
      const sR = 1 + 0.25 * ag - 0.4 * hy, sL = 1 - 0.4 * hy; lL.scale.set(0.8 * sR, 1.35 * sR, 0.62 * sR); lR.scale.set(0.75 * sL, 1.3 * sL, 0.6 * sL);
      heart.position.x = lerp(0.2, 0.75, ag); setOp(cyM, ss(t, 0.74, 0.8) * 0.9);
    };
  },
};
