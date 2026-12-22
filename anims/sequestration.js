/* ---------- 115. Lung malformations: CPAM and pulmonary sequestration */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e17';

export default {
  id: 'sequestration', look: 'real', title: 'Congenital lung malformations: CPAM and bronchopulmonary sequestration', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 7.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0.2, 0], [0.24, 1.6, 0.4, 5.4, 0.8, -0.2, 0], [0.48, -1.6, 0.4, 5.8, -0.8, 0.0, 0], [0.72, -2.6, -0.6, 4.6, -0.8, -0.6, -0.4], [1, 0.4, 0.6, 7.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Normal branching', 'The lung bud branches repeatedly into the surrounding mesenchyme, and each part of the lung is connected to the bronchial tree and supplied by the pulmonary arteries.'],
    [0.24, 'Congenital pulmonary airway malformation', 'In CPAM, formerly CCAM, a segment of lung develops as a mass of abnormal, cystic airways that communicate with the bronchial tree. It is usually confined to one lobe and is often found on prenatal ultrasound.'],
    [0.48, 'Bronchopulmonary sequestration', 'A sequestration is a mass of non-functioning lung tissue that has no normal connection to the bronchial tree. It probably arises from an accessory lung bud below the normal one. Its blood supply comes from a systemic artery, usually from the descending aorta.'],
    [0.72, 'Intralobar and extralobar', 'An intralobar sequestration lies within the visceral pleura of a lobe, usually the left lower lobe, and presents with recurrent infection. An extralobar one has its own pleural covering, may lie below the diaphragm, and drains to systemic veins. Large lesions can cause hydrops before birth or respiratory distress after it.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const tr = tube([V(0, 2.4, 0), V(0, 1.2, 0), V(-0.8, 0.6, 0), V(-1.0, -0.2, 0)], 0.12, M(0xe4c8b4, { bump: 0.4 }), 30), tr2 = tube([V(0, 1.2, 0), V(0.8, 0.6, 0), V(1.0, -0.2, 0)], 0.12, M(0xe4c8b4, { bump: 0.4 }), 20); g.add(tr, tr2);
    const luM = M(0xd89494, { bump: 0.6, op: 0.55, fade: true }), lR = ellip(luM, V(-1.1, 0.2, 0), [0.9, 1.5, 0.8]), lL = ellip(luM, V(1.1, 0.2, 0), [0.85, 1.45, 0.75]); g.add(lR, lL);
    const N = 14, cy = new THREE.InstancedMesh(SPHs, M(0xf0dcd0, { op: 0.8, fade: true, rough: 0.1, coat: 1 }), N); g.add(cy);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const sqM = M(0xb05060, { bump: 0.8, fade: true }), sq = ellip(sqM, V(-1.2, -1.15, -0.3), [0.45, 0.32, 0.35]); g.add(sq);
    const ao = tube([V(0.3, 2.0, -0.9), V(0.2, 0, -0.9), V(0.1, -2.4, -0.85)], 0.2, M(0xc0394a, { bump: 0.3 }), 20); g.add(ao);
    const saM = M(0xc0394a, { bump: 0.3, fade: true }), sa = tube([V(0.15, -1.3, -0.85), V(-0.6, -1.3, -0.6), V(-1.1, -1.2, -0.4)], 0.07, saM, 16); g.add(sa);
    const dia = new THREE.Mesh(new THREE.SphereGeometry(2.4, 40, 16, 0, Math.PI * 2, 0, Math.PI / 3.2), M(0xb04a4e, { bump: 0.5, op: 0.6, fade: true, side: THREE.DoubleSide })); dia.position.y = -3.6; dia.scale.set(1, 0.6, 0.8); g.add(dia);
    S.lab('Bronchial tree', V(0.3, 1.6, 0.3), 0.0, 0.24, [44, -10]);
    S.lab('Cystic airways (CPAM)', V(1.4, -0.1, 0.6), 0.26, 0.48, [44, 10]);
    S.lab('Sequestered lung tissue, no bronchus', V(-1.2, -1.1, 0.0), 0.5, 1, [-44, 10]);
    S.lab('Systemic artery from the aorta', V(-0.5, -1.3, -0.5), 0.52, 1, [44, 10]);
    return (t) => {
      const cp = win(t, 0.24, 0.48), sq1 = ss(t, 0.48, 0.56);
      setOp(cy.material, cp); for (let i = 0; i < N; i++) { const a = i * 2.1; sc.setScalar((0.12 + 0.08 * Math.sin(i * 1.7)) * cp); cy.setMatrixAt(i, m4.compose(V(1.2 + 0.35 * Math.cos(a), -0.3 + 0.4 * Math.sin(i * 1.3), 0.3 * Math.sin(a)), q, sc)); } cy.instanceMatrix.needsUpdate = true;
      setOp(sqM, sq1); setOp(saM, sq1);
    };
  },
};
