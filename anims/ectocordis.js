/* ---------- 133. Ectopia cordis and pentalogy of Cantrell */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e25';

export default {
  id: 'ectocordis', look: 'real', title: 'Ectopia cordis and failure of the ventral body wall', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 42, poster: 0.62,
  cam: [0.6, 0.6, 7.0, 0, 0.4, 0], view: keyCam([[0, 0.6, 0.6, 7.0, 0, 0.4, 0], [0.26, 3.6, 0.6, 5.4, 0, 0.4, 0], [0.5, 1.0, 1.4, 5.2, 0, 0.8, 0.4], [0.74, 0.4, -0.2, 6.0, 0, -0.2, 0.4], [1, 0.6, 0.6, 7.0, 0, 0.4, 0]]),
  steps: [
    [0, 'Closing the ventral body wall', 'During the fourth week, lateral body wall folds swing round and meet in the midline, enclosing the heart in the thorax and the gut in the abdomen. The sternum forms from paired sternal bars that fuse in the midline.'],
    [0.26, 'Ectopia cordis', 'If the lateral folds fail to meet in the thoracic region, the sternum is split and the heart lies partly or completely outside the chest wall, uncovered by skin. It is very rare and often accompanied by other heart defects.'],
    [0.5, 'Pentalogy of Cantrell', 'When the defect extends lower, it forms the pentalogy of Cantrell: a split lower sternum, a defect of the anterior diaphragm and pericardium, an omphalocele, and an intracardiac defect.'],
    [0.74, 'Outcome', 'Babies with the heart fully outside the chest rarely survive despite surgery. Partial forms, where the heart is covered by skin, can sometimes be repaired by staged reconstruction of the chest wall.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const wallM = M(0xe3a88e, { bump: 0.4, side: THREE.DoubleSide }), L = [], R = [];
    for (const sd of [-1, 1]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.6, 40, 1, true, 0, Math.PI * 0.5), wallM); m.position.y = 0; g.add(m); (sd < 0 ? L : R).push(m); }
    const back = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.6, 40, 1, true, Math.PI * 0.5, Math.PI), wallM); g.add(back);
    const st = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.6, 0.1), M(0xeadfcf, { rough: 0.5 })); g.add(m); return m; });
    const heart = ellip(M(0x8e2430, { bump: 0.5, coat: 1 }), V(0, 0.9, 0.4), [0.55, 0.65, 0.5]); g.add(heart);
    const omM = M(0xf0e6dc, { op: 0.6, fade: true }), om = ellip(omM, V(0, -0.8, 1.2), [0.5, 0.5, 0.5]); g.add(om);
    const gut = tube([V(0, -0.5, 0.6), V(0.2, -0.8, 1.2), V(-0.2, -1.0, 1.3), V(0, -1.1, 0.8)], 0.12, M(0xd8a088, { bump: 0.3 }), 30); g.add(gut);
    S.lab('Lateral body wall folds', V(1.0, 0.2, 0.7), 0.02, 0.26, [44, -10]);
    S.lab('Sternal bars', V(0.2, 1.0, 1.1), 0.04, 0.26, [44, -20]);
    S.lab('Heart outside the chest', V(0, 1.0, 1.3), 0.28, 1, [44, -10]);
    S.lab('Omphalocele', V(0.4, -0.8, 1.6), 0.52, 0.74, [44, 10]);
    return (t) => {
      const gap = ss(t, 0.26, 0.36) + 0.4 * ss(t, 0.5, 0.6);
      R[0].rotation.y = 0.5 * gap; L[0].rotation.y = -Math.PI / 2 - 0.5 * gap;
      st[0].position.set(-0.12 - 0.5 * gap, 0.9, 1.15); st[1].position.set(0.12 + 0.5 * gap, 0.9, 1.15);
      heart.position.z = lerp(0.2, 1.25, ss(t, 0.28, 0.4)); setOp(omM, ss(t, 0.5, 0.58) * 0.6); gut.visible = t > 0.52;
    };
  },
};
