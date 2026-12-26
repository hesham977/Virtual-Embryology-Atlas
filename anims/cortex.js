/* ---------- 101. Cerebral cortex: neuronal migration, lissencephaly and microcephaly */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e34';

export default {
  id: 'cortex', look: 'real', title: 'Building the cerebral cortex: neuronal migration, lissencephaly and microcephaly', ch: 'Clinical embryology', sys: 'Nervous system', dur: 46, poster: 0.36,
  cam: [0.6, 0.2, 6.4, 0, 0, 0], view: keyCam([[0, 0.6, 0.2, 6.4, 0, 0, 0], [0.22, 1.6, 0.4, 5.2, 0, 0, 0], [0.44, 0.4, 1.4, 7.4, 0, 0.4, 0], [0.66, -1.2, 1.0, 7.0, 0, 0.4, 0], [0.84, 0.6, 1.2, 7.6, 0, 0.4, 0], [1, 0.6, 0.6, 7.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Neurons are born at the ventricle', 'Cortical neurons are produced in the ventricular zone lining the lateral ventricles, by divisions of radial glial cells, mainly between weeks 6 and 20.'],
    [0.22, 'Migration along radial glia', 'New neurons climb along the long processes of radial glial cells to the surface. Each wave passes the earlier ones, so the six-layered cortex is built inside out: the deepest layers form first and the outermost last.'],
    [0.44, 'Folding of the cortex', 'As the cortex grows faster than the skull, it folds into gyri and sulci from about the middle of pregnancy. The lateral sulcus appears first; most of the major gyri are present by birth.'],
    [0.66, 'Lissencephaly', 'If neuronal migration fails, for example with mutations in the LIS1 or DCX genes, the cortex is thick, has only four disorganised layers and a smooth surface with few or no gyri. Children have severe intellectual disability and epilepsy.'],
    [0.84, 'Microcephaly', 'If too few neurons are produced, the brain and head are small. Causes include genetic disorders of cell division, alcohol, radiation, and infections such as cytomegalovirus and Zika virus, which kills neural progenitor cells.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.6, 1.2), M(0xe6c4b8, { op: 0.25, fade: true })); g.add(slab);
    const vz = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.15, 1.2), M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25, fade: true })); vz.position.y = -1.3; g.add(vz);
    const rgM = M(0xf0e8d8, { fade: true }), rgs = []; for (let i = 0; i < 7; i++) { const r = tube([V(-1.8 + i * 0.6, -1.25, 0), V(-1.8 + i * 0.6, 1.3, 0)], 0.02, rgM, 6); g.add(r); rgs.push(r); }
    const cols = [0x6a8ae0, 0x60c0a0, 0xe0c050, 0xe08050, 0xd05080, 0xa060d0], N = 42, ne = new THREE.InstancedMesh(SPHs, M(0xffffff, { coat: 0.6, fade: true }), N); for (let i = 0; i < N; i++) ne.setColorAt(i, new THREE.Color(cols[Math.floor(i / 7)])); g.add(ne);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const brM = M(0xe6c4b8, { bump: 1.0, coat: 0.7, fade: true }), brain = new THREE.Mesh(new THREE.SphereGeometry(1.5, 96, 64), brM); g.add(brain);
    const base = brain.geometry.attributes.position.array.slice();
    S.lab('Ventricular zone', V(1.8, -1.3, 0.6), 0.0, 0.42, [44, 10]);
    S.lab('Radial glial fibres', V(-1.2, 0.2, 0.2), 0.02, 0.42, [-44, -10]);
    S.lab('Deep layers form first', V(1.88, -0.4, 0.12), 0.22, 0.42, [44, -10]);
    S.lab('Gyri and sulci', V(1.0, 1.2, 0.8), 0.46, 0.66, [44, -10]);
    S.lab('Smooth brain: lissencephaly', V(1.0, 1.2, 0.8), 0.68, 0.84, [44, -10]);
    S.lab('Small brain: microcephaly', V(0.8, 0.9, 0.8), 0.86, 1, [44, -10]);
    let lastF = -1;
    return (t) => {
      const sl = 1 - ss(t, 0.4, 0.46), br = ss(t, 0.42, 0.48);
      [slab.material, vz.material, rgM, ne.material].forEach(m => setOp(m, sl * (m === slab.material ? 0.25 : 1)));
      for (let i = 0; i < N; i++) { const L = Math.floor(i / 7), col = i % 7, start = 0.04 + L * 0.055, k = ss(t, start, start + 0.08); const ty = lerp(-0.4, 0.95, L / 5); sc.setScalar(0.09); ne.setMatrixAt(i, m4.compose(V(-1.8 + col * 0.6 + 0.08, lerp(-1.25, ty + (L === 0 ? 0 : 0), k) , 0.1), q, k > 0.01 ? sc : V(0, 0, 0))); }
      ne.instanceMatrix.needsUpdate = true;
      setOp(brM, br);
      const fold = ss(t, 0.46, 0.6) * (1 - ss(t, 0.66, 0.74)) + 0.85 * ss(t, 0.84, 0.9), mic = ss(t, 0.84, 0.9);
      const f = Math.round(fold * 40);
      if (f !== lastF) { lastF = f; const p = brain.geometry.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]); const n = v.clone().normalize(); const w = Math.sin(n.x * 9 + Math.sin(n.y * 7)) * Math.sin(n.y * 8 + n.z * 5) * Math.sin(n.z * 9 + n.x * 3); v.addScaledVector(n, 0.09 * fold * w); p.setXYZ(i, v.x, v.y, v.z); } p.needsUpdate = true; brain.geometry.computeVertexNormals(); }
      brain.scale.set(1.1 * (1 - 0.35 * mic), 0.9 * (1 - 0.35 * mic), 1.3 * (1 - 0.35 * mic)); brain.position.y = 0.3;
    };
  },
};
