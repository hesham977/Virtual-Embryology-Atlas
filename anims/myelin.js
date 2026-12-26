/* ---------- 153. Myelination */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e29';

export default {
  id: 'myelin', look: 'real', title: 'Myelination of the nervous system', ch: 'Systemic embryology', sys: 'Nervous system', dur: 44, poster: 0.5,
  cam: [0.6, 1.4, 4.6, 0, 0, 0], view: keyCam([[0, 0.6, 1.4, 4.6, 0, 0, 0], [0.24, 1.8, 0.8, 2.6, -0.6, 0, 0], [0.5, 0.4, 1.0, 3.2, 0.6, 0, 0], [0.74, 0.6, 1.4, 4.6, 0, 0, 0], [1, 0.6, 1.4, 4.6, 0, 0, 0]]),
  steps: [
    [0, 'Insulating the axons', 'Myelin is a spiral wrapping of cell membrane around an axon that speeds conduction. Gaps between segments, the nodes of Ranvier, let the impulse jump from node to node.'],
    [0.24, 'Schwann cells', 'In peripheral nerves, myelin is formed by Schwann cells, derived from the neural crest. Each Schwann cell wraps one segment of one axon by rotating around it many times.'],
    [0.5, 'Oligodendrocytes', 'In the brain and spinal cord, myelin is formed by oligodendrocytes from the neural tube. Each oligodendrocyte extends several processes and myelinates segments of many different axons.'],
    [0.74, 'A long timetable', 'Myelination begins in the spinal cord around month 4 and continues long after birth. Motor tracts and the frontal lobes myelinate last, into adolescence, which parallels motor and cognitive development. Disorders such as the leukodystrophies, and conditions like congenital hypothyroidism, disturb this process.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ax = (y) => tube([V(-2.4, y, 0), V(2.4, y, 0)], 0.06, M(0xf4e8a0, { em: 0xa09040, emI: 0.3 }), 10);
    const a1 = ax(0.5), a2 = ax(-0.5), a3 = ax(-1.0); g.add(a1, a2, a3);
    const swM = M(0xf2ece4, { coat: 1, rough: 0.3 }), sw = [-1.6, -0.6, 0.4, 1.4].map(x => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.85, 24), swM); m.rotation.z = Math.PI / 2; m.position.set(x, 0.5, 0); g.add(m); return m; });
    const oM = M(0xd8e0f2, { coat: 1, rough: 0.3, fade: true }), olig = ellip(M(0xa0b0e0, { bump: 0.4, fade: true }), V(0.6, -0.1, 0.6), [0.22, 0.2, 0.2]); g.add(olig);
    const om = [[-0.6, -0.5], [1.4, -0.5], [0.4, -1.0], [-1.6, -1.0]].map(([x, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.85, 24), oM); m.rotation.z = Math.PI / 2; m.position.set(x, y, 0); g.add(m); return m; });
    const pr = om.map(m => { const tb = tube([V(0.6, -0.1, 0.6), V((0.6 + m.position.x) / 2, (m.position.y - 0.1) / 2 + 0.1, 0.4), V(m.position.x, m.position.y, 0.15)], 0.025, M(0xa0b0e0, { fade: true }), 12); g.add(tb); return tb; });
    S.lab('Axon', V(-2.0, 0.5, 0.2), 0.02, 0.24, [-44, -10]);
    S.lab('Schwann cell wraps one segment', V(-0.6, 0.5, 0.25), 0.24, 0.5, [-44, -30]);
    S.lab('Node of Ranvier', V(-0.1, 0.5, 0.1), 0.26, 0.5, [44, -30]);
    S.lab('Oligodendrocyte myelinates many axons', V(0.6, -0.1, 0.8), 0.52, 1, [44, 10]);
    return (t) => {
      const w = ss(t, 0.24, 0.42); sw.forEach((m, i) => { m.scale.set(lerp(0.4, 1, w), lerp(0.05, 1, ss(t, 0.24 + i * 0.03, 0.36 + i * 0.03)), lerp(0.4, 1, w)); });
      const o = ss(t, 0.5, 0.66); setOp(olig.material, ss(t, 0.48, 0.52)); pr.forEach(p => setOp(p.material, ss(t, 0.5, 0.56))); setOp(oM, o); om.forEach(m => m.scale.set(lerp(0.4, 1, o), lerp(0.05, 1, o), lerp(0.4, 1, o)));
    };
  },
};
