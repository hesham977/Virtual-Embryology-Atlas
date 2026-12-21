/* ---------- 205. Sprengel deformity */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'sprengel', look: 'real', title: 'Sprengel deformity: failure of descent of the scapula', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.62,
  cam: [0.4, 0.6, -6.0, 0, 0.6, 0], view: keyCam([[0, 0.4, 0.6, -6.0, 0, 0.6, 0], [0.26, 0.4, 0.6, -5.0, 0, 0.8, 0], [0.5, -1.4, 1.0, -4.0, -0.4, 1.0, 0], [0.74, 0.4, 0.6, -5.0, 0, 0.8, 0], [1, 0.4, 0.6, -6.0, 0, 0.6, 0]]),
  steps: [
    [0, 'The scapula descends', 'The scapula forms in the lower neck, opposite the fourth to sixth cervical segments, alongside the developing upper limb. Between weeks 5 and 8 it descends to its final position over the upper ribs, from the second to the seventh.'],
    [0.26, 'A high scapula', 'In Sprengel deformity the scapula fails to descend fully, so on one side it sits high, small and rotated, with its lower angle pointing toward the spine. The shoulder is raised and its movement, especially lifting the arm sideways, is limited.'],
    [0.5, 'The omovertebral bar', 'In about a third of cases a band of fibrous tissue, cartilage or bone, the omovertebral bar, tethers the upper border of the scapula to the cervical spine.'],
    [0.74, 'Associations and treatment', 'It is often associated with Klippel-Feil syndrome, fused cervical vertebrae, scoliosis and rib anomalies. Mild forms need only physiotherapy; marked deformity or restricted movement is treated surgically by removing the bar and moving the scapula down.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const tr = ellip(M(0xe3a88e, { bump: 0.4, op: 0.35, fade: true }), V(0, 0.3, 0), [1.2, 1.6, 0.55]); g.add(tr);
    const sp = [...Array(16)].map((_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), M(0xeadfcf, { rough: 0.5 })); m.position.set(0, 2.0 - i * 0.2, -0.3); g.add(m); return m; });
    const scM = () => M(0xeadfcf, { rough: 0.5, bump: 0.4, side: THREE.DoubleSide }), mkS = (sd) => { const s = new THREE.Mesh(new THREE.CircleGeometry(0.5, 3), scM()); s.rotation.z = Math.PI / 2 + Math.PI; s.scale.set(1, 1.2, 1); s.position.set(sd * 0.65, 0.8, -0.58); s.rotation.y = Math.PI; g.add(s); return s; };
    const L = mkS(-1), R = mkS(1);
    const barM = M(0xe8d8b8, { bump: 0.6, fade: true }), bar = tube([V(0.15, 1.7, -0.32), V(0.35, 1.65, -0.45), V(0.5, 1.55, -0.6)], 0.05, barM, 12); g.add(bar);
    S.lab('Scapulae', V(-0.65, 0.8, -0.65), 0.02, 0.26, [-44, -10]);
    S.lab('High, small, rotated scapula', V(0.65, 1.4, -0.65), 0.28, 1, [44, -10]);
    S.lab('Omovertebral bar', V(0.35, 1.65, -0.5), 0.52, 0.74, [44, -20]);
    S.lab('Cervical vertebral fusion', V(0, 1.9, -0.35), 0.76, 1, [-44, -10]);
    return (t) => {
      setOp(tr.material, 0.35); const d = ss(t, 0.02, 0.2), sp2 = ss(t, 0.28, 0.4);
      L.position.y = lerp(1.6, 0.8, d); R.position.y = lerp(1.6, 0.8, d) + 0.6 * sp2; R.scale.set(1 - 0.2 * sp2, 1.2 * (1 - 0.25 * sp2), 1); R.rotation.z = Math.PI * 1.5 + 0.4 * sp2;
      setOp(barM, ss(t, 0.5, 0.56)); sp.forEach((m, i) => m.material.color.set(i < 3 && t > 0.74 ? 0xc8b890 : 0xeadfcf));
    };
  },
};
