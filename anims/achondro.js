/* ---------- 87. Endochondral ossification and achondroplasia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e26';

export default {
  id: 'achondro', look: 'real', title: 'The growth plate and achondroplasia', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.5,
  cam: [3.0, 0.4, 5.6, 0, 0, 0], view: keyCam([[0, 3.0, 0.6, 6.2, 0, 0, 0], [0.22, 1.8, 1.4, 3.6, 0, 1.6, 0], [0.42, 3.2, 0.4, 6.0, 0, 0, 0], [0.62, 1.2, 1.6, 3.4, 0, 1.6, 0], [0.82, 3.0, 0.4, 6.4, 0, 0, 0], [1, 3.0, 0.6, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Endochondral ossification', 'Long bones form first as hyaline cartilage models. A primary ossification centre appears in the shaft, and secondary centres later appear in the ends. Between them a plate of cartilage, the growth plate, allows the bone to lengthen until it closes after puberty.'],
    [0.22, 'Inside the growth plate', 'Chondrocytes in the growth plate divide and line up in columns, then enlarge, hypertrophy, and die as the matrix calcifies. Blood vessels and osteoblasts invade from the shaft and lay down bone on the calcified cartilage, so the shaft grows longer.'],
    [0.42, 'Achondroplasia', 'Achondroplasia is the commonest skeletal dysplasia causing short stature. A gain-of-function mutation in fibroblast growth factor receptor 3 over-activates a brake on chondrocyte proliferation, so the columns are short and the bones grow little in length.'],
    [0.62, 'Short limbs, normal trunk', 'The proximal limb bones are most affected. The trunk is of nearly normal length, the head is large with a prominent forehead and flat nasal bridge, and the hands are short. Intelligence is usually normal.'],
    [0.82, 'Inheritance and complications', 'It is autosomal dominant, but about 80 percent of cases are new mutations, more often with older fathers. Narrowing of the foramen magnum and spinal canal can compress the brainstem and spinal cord. Drugs that counteract FGFR3 signalling are now used to increase growth.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const shM = M(0xeadfcf, { bump: 0.5, rough: 0.5 }), shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1, 32), shM); g.add(shaft);
    const epM = M(0xeadfcf, { bump: 0.6, rough: 0.5 }), epT = ellip(epM, V(), [0.75, 0.45, 0.75]), epB = ellip(epM, V(), [0.75, 0.45, 0.75]); g.add(epT, epB);
    const gpM = M(0xa8c8e0, { rough: 0.2, coat: 1, op: 0.85, fade: true }), gpT = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1, 32), gpM), gpB = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1, 32), gpM); g.add(gpT, gpB);
    const chM = M(0xd8e8f4, { coat: 1, rough: 0.2, fade: true }), N = 40, ch = new THREE.InstancedMesh(SPHs, chM, N); g.add(ch);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Growth plate', () => gpT.position.clone().add(V(0.5, 0, 0.36)), 0.0, 0.42, [44, -10]);
    S.lab('Secondary ossification centre', () => epT.position.clone().add(V(0.45, 0.2, 0.4)), 0.02, 0.22, [44, -20]);
    S.lab('Shaft (diaphysis)', V(0.5, 0.0, 0.3), 0.02, 0.42, [44, 0]);
    S.lab('Columns of chondrocytes', () => gpT.position.clone().add(V(-0.18, 0.05, 0.6)), 0.24, 0.42, [-44, -10]);
    S.lab('Short columns: little growth', () => gpT.position.clone().add(V(-0.18, 0, 0.6)), 0.44, 0.82, [-44, -10]);
    S.lab('FGFR3 gain of function', () => gpT.position.clone().add(V(0.5, 0, 0.36)), 0.46, 0.62, [44, -10]);
    return (t) => {
      const ach = ss(t, 0.42, 0.52), grow = ss(t, 0.02, 0.4);
      const L = lerp(1.2, 2.4, grow) * (1 - 0.35 * ach); shaft.scale.set(1, L, 1);
      const gh = 0.42 * (1 - 0.55 * ach);
      gpT.position.y = L / 2 + gh / 2; gpB.position.y = -L / 2 - gh / 2; gpT.scale.y = gpB.scale.y = gh;
      epT.position.y = L / 2 + gh + 0.3; epB.position.y = -L / 2 - gh - 0.3;
      setOp(gpM, 1); setOp(chM, ss(t, 0.22, 0.28) * (1 - ss(t, 0.82, 0.86)));
      for (let i = 0; i < N; i++) { const col = i % 5, row = Math.floor(i / 5), rows = ach > 0.5 ? 3 : 8; const on = row < rows; const y = gpT.position.y + gh / 2 - 0.03 - row * (gh / rows) * 0.98, r = 0.035 + 0.04 * (row / rows); sc.setScalar(on ? r : 0); ch.setMatrixAt(i, m4.compose(V(Math.sin((col - 2) * 0.32) * 0.62, y, Math.cos((col - 2) * 0.32) * 0.62), q, sc)); }
      ch.instanceMatrix.needsUpdate = true;
    };
  },
};
