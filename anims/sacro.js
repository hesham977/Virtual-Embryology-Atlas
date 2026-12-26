/* ---------- 71. Sacrococcygeal teratoma */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube, SPHs } from '../anim.js?v=e29';
import { skinMat } from './_kit.js?v=e29';

export default {
  id: 'sacro', look: 'real', title: 'Sacrococcygeal teratoma: a remnant of the primitive streak', ch: 'Clinical embryology', sys: 'Early development', dur: 42, poster: 0.62,
  cam: [0, 4.4, 4.0, -2.4, 0, 0], view: keyCam([[0, -2.4, 4.4, 3.4, -2.4, 0, 0], [0.22, -1.6, 3.6, 3.8, -2.4, 0, 0.3], [0.36, -1.6, 3.6, 3.8, -2.4, 0, 0.2], [0.43, 4.6, 0.4, -4.6, 2.2, -0.2, 0], [0.62, 5.8, 0.0, -2.4, 2.2, -0.4, -0.4], [0.82, 3.8, 1.0, -5.0, 2.2, 0, 0], [1, 3.6, 0.8, -5.4, 2.2, 0, 0]]),
  steps: [
    [0, 'The primitive streak', 'During gastrulation in week 3, epiblast cells move through the primitive streak to form mesoderm and endoderm. The streak is then pushed towards the caudal end of the embryo and normally disappears completely by the end of week 4.'],
    [0.22, 'A pluripotent remnant', 'If remnants of the streak persist in the sacrococcygeal region, these pluripotent cells can proliferate and form a teratoma, a tumour containing tissues from all three germ layers.'],
    [0.4, 'Sacrococcygeal teratoma', 'It is the commonest tumour in newborns, about 1 in 35,000 births, and is about four times more common in girls. It forms a mass at the base of the spine that may be mostly external, mostly in the pelvis, or both.'],
    [0.62, 'Inside the tumour', 'The mass may contain skin, hair, cartilage, bone, neural tissue and gut epithelium. Large, highly vascular tumours can draw so much blood that the fetus develops high-output heart failure and hydrops.'],
    [0.82, 'Treatment', 'Most are benign at birth, but the risk of malignant change rises if removal is delayed. The tumour is excised early together with the coccyx, to prevent recurrence, and the child is followed with alpha-fetoprotein levels.'],
  ],
  build(S) {
    const g = S.root, D = 42, A = V(-2.4, 0, 0), B = V(2.2, 0, 0);
    const disc = ellip(M(0xe8c8a8, { bump: 0.4, fade: true }), A, [1.4, 0.06, 0.9]); disc.renderOrder = -1; g.add(disc);
    const psM = M(0xc06a7a, { bump: 0.3, fade: true }), ps = new THREE.Mesh(new THREE.BufferGeometry(), psM); g.add(ps);
    const nodeM = M(0xffd24a, { em: 0xffaa00, emI: 0.5, fade: true }), node = ellip(nodeM, V(), [0.08, 0.06, 0.08]); g.add(node);
    const remM = M(0xff7a5a, { em: 0xff4a2a, emI: 0.5, fade: true }), rem = ellip(remM, A.clone().add(V(-1.28, 0.05, 0)), [0.1, 0.07, 0.1]); g.add(rem);
    const sk = skinMat({ c: 0xdc9e86, fade: true });
    const back = ellip(sk, B.clone().add(V(0, 0.9, -0.2)), [1.0, 1.3, 0.65]), bL = ellip(sk, B.clone().add(V(-0.45, -0.35, -0.1)), [0.55, 0.55, 0.55]), bR = ellip(sk, B.clone().add(V(0.45, -0.35, -0.1)), [0.55, 0.55, 0.55]); g.add(back, bL, bR);
    const legs = [tube([B.clone().add(V(-0.45, -0.6, 0.1)), B.clone().add(V(-0.5, -1.2, 0.6)), B.clone().add(V(-0.5, -1.5, 1.2))], 0.22, sk, 16), tube([B.clone().add(V(0.45, -0.6, 0.1)), B.clone().add(V(0.5, -1.2, 0.6)), B.clone().add(V(0.5, -1.5, 1.2))], 0.22, sk, 16)]; legs.forEach(l => g.add(l));
    const tuM = M(0xd88a8a, { bump: 0.8, coat: 0.9, fade: true }), N = 40, tu = new THREE.InstancedMesh(SPHs, tuM, N); g.add(tu);
    const cols = [0xd88a8a, 0xe8d4b6, 0xf0e6dc, 0xc46a6a, 0xe0c0a0]; for (let i = 0; i < N; i++) tu.setColorAt(i, new THREE.Color(cols[i % 5]));
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const tp = Array.from({ length: N }, (_, i) => ({ d: V(rnd(i, 1) - 0.5, rnd(i, 2) - 0.7, rnd(i, 3) * 0.6 - 0.75), r: 0.25 + 0.3 * rnd(i, 4) }));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), base = B.clone().add(V(0, -0.2, -0.75));
    S.lab('Primitive streak', () => node.position.clone().lerp(A.clone().add(V(-1.3, 0.1, 0)), 0.5), 0.0, 0.2, [-44, -20]);
    S.lab('Primitive node', () => node.position, 0.02, 0.2, [44, -20]);
    S.lab('Persistent remnant at the caudal end', A.clone().add(V(-1.28, 0.1, 0)), 0.24, 0.4, [-44, -20]);
    S.lab('Mass at the base of the spine', base.clone().add(V(0.5, -0.4, -0.4)), 0.42, 0.62, [44, 10]);
    S.lab('Tissues of all three germ layers', base.clone().add(V(-0.3, -0.5, -0.6)), 0.64, 0.82, [-44, 10]);
    S.lab('Excised with the coccyx', base.clone().add(V(0, 0.1, -0.3)), 0.86, 1, [44, -10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), sh = ss(t, 0.04, 0.2), s2 = ss(t, 0.38, 0.44);
      const front = lerp(0.4, -1.1, sh), backEnd = -1.3;
      if (key !== last) { last = key; reTube(ps, [A.clone().add(V(backEnd, 0.1, 0)), A.clone().add(V((front + backEnd) / 2, 0.1, 0)), A.clone().add(V(front, 0.1, 0))], 0.07 * (1 - 0.35 * sh), 12); }
      node.position.copy(A.clone().add(V(front, 0.12, 0)));
      [disc.material, psM, nodeM].forEach(m => setOp(m, 1 - s2)); setOp(remM, win(t, 0.22, 0.42));
      setOp(sk, s2);
      const grow = ss(t, 0.42, 0.56) * (1 - ss(t, 0.86, 0.94)); setOp(tuM, grow > 0.01 ? 1 : 0);
      tp.forEach((p, i) => { sc.setScalar(p.r * grow); tu.setMatrixAt(i, m4.compose(base.clone().addScaledVector(p.d, 1.4 * grow), q, sc)); });
      tu.instanceMatrix.needsUpdate = true;
    };
  },
};
