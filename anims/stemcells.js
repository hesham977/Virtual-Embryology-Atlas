/* ---------- 180. Stem cells and potency */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, SPHs } from '../anim.js?v=e18';

export default {
  id: 'stemcells', look: 'real', title: 'Stem cells: totipotent, pluripotent and adult stem cells', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0.4, 0.6, 5.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 5.4, -1.6, 0, 0], [0.24, 0.4, 0.6, 5.0, -0.2, 0, 0], [0.5, 0.4, 0.6, 5.4, 1.2, 0, 0], [0.74, 0.4, 0.8, 6.4, 0, 0, 0], [1, 0.4, 0.6, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'Totipotent cells', 'The zygote and the blastomeres of the first few cleavage divisions are totipotent: each can form a whole embryo and its placenta and membranes. This is why separation of early blastomeres can give identical twins.'],
    [0.24, 'Pluripotent cells', 'By the blastocyst stage, the inner cell mass is pluripotent: its cells can form any tissue of the embryo but not the trophoblast. Embryonic stem cells are grown from the inner cell mass; induced pluripotent stem cells are adult cells reprogrammed to this state by a few transcription factors.'],
    [0.5, 'Multipotent and adult stem cells', 'As development proceeds, cells become committed to germ layers and then lineages. Adult tissues keep multipotent stem cells, such as haematopoietic stem cells in bone marrow, which can renew themselves and produce a limited set of cell types.'],
    [0.74, 'Clinical uses', 'Bone marrow and cord blood transplants use haematopoietic stem cells. Pluripotent cells are used to model disease and test drugs, and are being studied to replace cells such as retinal pigment epithelium, dopaminergic neurons and pancreatic beta cells. Their capacity to form teratomas is a key safety concern.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const zy = new THREE.Group(); zy.position.x = -1.6; g.add(zy);
    const zp = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 16), M(0xd8e8f4, { op: 0.35, fade: true, coat: 1 })); zy.add(zp);
    const bl = [...Array(4)].map((_, i) => { const m = ellip(M(0xf0d8c8, { bump: 0.4, coat: 0.6 }), V(((i & 1) - 0.5) * 0.35, ((i >> 1) - 0.5) * 0.35, 0), [0.22, 0.22, 0.22]); zy.add(m); return m; });
    const bc = new THREE.Group(); bc.position.x = 0; g.add(bc);
    const tro = new THREE.Mesh(new THREE.SphereGeometry(0.65, 32, 16), M(0xe8c8a0, { bump: 0.6, op: 0.5, fade: true, side: THREE.DoubleSide })); bc.add(tro);
    const icm = ellip(M(0xd06a8a, { bump: 0.6, em: 0x802040, emI: 0.3 }), V(0, 0.35, 0), [0.32, 0.22, 0.28]); bc.add(icm);
    const N = 18, cells = new THREE.InstancedMesh(SPHs, M(0xffffff, { fade: true }), N); g.add(cells); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), col = new THREE.Color();
    const cc = [0xd04050, 0x4080d0, 0xe0c050, 0x60c090, 0xb070d0, 0xf09050];
    for (let i = 0; i < N; i++) { cells.setColorAt(i, col.set(cc[i % 6])); }
    const hsc = ellip(M(0xd01a2a, { em: 0x800010, emI: 0.4, fade: true }), V(1.6, 0, 0), [0.2, 0.2, 0.2]); g.add(hsc);
    S.lab('Totipotent blastomeres', V(-1.6, 0.6, 0.3), 0.02, 0.24, [-44, -10]);
    S.lab('Pluripotent inner cell mass', V(0, 0.45, 0.3), 0.24, 0.5, [44, -10]);
    S.lab('Many cell types', V(0.8, -0.6, 0.3), 0.3, 0.5, [44, 10]);
    S.lab('Haematopoietic stem cell', V(1.6, 0, 0.3), 0.5, 1, [44, -10]);
    return (t) => {
      const d = ss(t, 0.3, 0.46); setOp(cells.material, ss(t, 0.28, 0.34)); setOp(hsc.material, ss(t, 0.48, 0.54));
      for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; sc.setScalar(0.08); cells.setMatrixAt(i, m4.compose(V(lerp(0, 0.4 + 0.7 * Math.cos(a), d), lerp(0.35, -0.6 + 0.5 * Math.sin(a), d), 0.2), q, sc)); } cells.instanceMatrix.needsUpdate = true;
      setOp(zp.material, 0.35); setOp(tro.material, 0.5);
    };
  },
};
