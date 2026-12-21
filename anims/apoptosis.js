/* ---------- 174. Programmed cell death in development */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, SPHs } from '../anim.js?v=e16';

export default {
  id: 'apoptosis', look: 'real', title: 'Programmed cell death: sculpting the digits and other structures', ch: 'General embryology', sys: 'Early development', dur: 42, poster: 0.62,
  cam: [0.2, 3.2, 3.0, 0, 0, 0], view: keyCam([[0, 0.2, 3.2, 3.0, 0, 0, 0], [0.26, 0.2, 2.2, 1.6, 0.4, 0.4, 0], [0.5, 0.2, 3.2, 3.0, 0, 0, 0], [0.74, 0.4, 3.6, 3.4, 0, 0, 0], [1, 0.2, 3.2, 3.0, 0, 0, 0]]),
  steps: [
    [0, 'Cells that are meant to die', 'Apoptosis, or programmed cell death, is a normal part of development. Cells are removed in an orderly way: they shrink, their DNA fragments, and they are engulfed by neighbouring cells or macrophages without inflammation.'],
    [0.26, 'Freeing the fingers and toes', 'The hand and foot plates are at first paddle-shaped. In weeks 6 to 8, cells in the webs between the digital rays die, separating the fingers and toes. BMP signals in the interdigital mesenchyme drive this death.'],
    [0.5, 'Syndactyly', 'If interdigital cell death fails, the digits stay joined by skin and sometimes bone, syndactyly. It is one of the commonest limb anomalies, most often between the third and fourth fingers.'],
    [0.74, 'Elsewhere in the embryo', 'Apoptosis also hollows out tubes and cavities, separates the tissues of the eyelids and the ear canal, removes the tail and the mesonephros, and eliminates about half of the neurons first formed in the nervous system, keeping those that make proper connections.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const palm = ellip(M(0xe3a88e, { bump: 0.4 }), V(0, 0, -0.6), [0.8, 0.12, 0.6]); g.add(palm);
    const dg = [-0.6, -0.3, 0, 0.3, 0.6].map((x, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.8 - Math.abs(i - 2) * 0.1, 6, 12), M(0xe3a88e, { bump: 0.4 })); m.rotation.x = Math.PI / 2; m.position.set(x, 0, 0.3); g.add(m); return m; });
    const webs = [-0.45, -0.15, 0.15, 0.45].map(x => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.9), M(0xe0a088, { bump: 0.3, fade: true })); m.position.set(x, 0, 0.3); g.add(m); return m; });
    const N = 60, dc = new THREE.InstancedMesh(SPHs, M(0x806060, { fade: true }), N); g.add(dc); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Digital rays', V(0.3, 0.15, 0.6), 0.02, 0.26, [44, -10]);
    S.lab('Dying cells in the webs', V(0.15, 0.15, 0.5), 0.28, 0.5, [44, 10]);
    S.lab('Fused fingers: syndactyly', V(0.15, 0.15, 0.5), 0.52, 0.74, [44, 10]);
    S.lab('Separated digits', V(0.3, 0.15, 0.6), 0.76, 1, [44, -10]);
    return (t) => {
      const die = ss(t, 0.3, 0.46) * (1 - win(t, 0.5, 0.74)), dots = win(t, 0.26, 0.5);
      webs.forEach((m, i) => { const keep = win(t, 0.5, 0.74) > 0.5 && i === 2; const sc2 = keep ? 1 : 1 - die; m.scale.set(1, 1, Math.max(0.02, sc2)); m.position.z = 0.3 - 0.45 * (1 - sc2); setOp(m.material, keep ? 1 : 1 - die * 0.9); });
      setOp(dc.material, dots); for (let i = 0; i < N; i++) { const w = [-0.45, -0.15, 0.15, 0.45][i % 4]; sc.setScalar(0.025 * (1 - 0.5 * ss(t, 0.4, 0.5))); dc.setMatrixAt(i, m4.compose(V(w + 0.05 * Math.sin(i * 3), 0.08, 0.6 - (i / N) * 0.9), q, sc)); } dc.instanceMatrix.needsUpdate = true;
    };
  },
};
