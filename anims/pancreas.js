/* ---------- 142. The pancreas, islets and the infant of a diabetic mother */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e17';

export default {
  id: 'pancreas', look: 'real', title: 'Development of the pancreas, the islets and the infant of a diabetic mother', ch: 'Systemic embryology', sys: 'Digestive system', dur: 46, poster: 0.4,
  cam: [0.6, 0.4, 5.6, 0.3, 0, 0], view: keyCam([[0, 0.6, 0.4, 5.6, 0.3, 0, 0], [0.22, 0.6, 2.4, 4.6, 0.3, 0, 0], [0.42, 0.8, 0.6, 4.4, 0.6, 0, 0], [0.62, 2.0, 0.6, 3.0, 1.0, 0, 0], [0.82, 0.6, 0.4, 5.6, 0.3, 0, 0], [1, 0.6, 0.4, 5.6, 0.3, 0, 0]]),
  steps: [
    [0, 'Two pancreatic buds', 'The pancreas develops from two endodermal buds of the duodenum: a larger dorsal bud growing into the dorsal mesentery, and a smaller ventral bud next to the bile duct.'],
    [0.22, 'Rotation and fusion', 'When the duodenum rotates, the ventral bud swings round behind it with the bile duct and fuses with the dorsal bud. The ventral bud forms the uncinate process and part of the head; the dorsal bud forms the rest of the head, the body and the tail.'],
    [0.42, 'The duct system', 'The main pancreatic duct is formed by the whole duct of the ventral bud and the distal part of the dorsal duct, and opens with the bile duct at the major papilla. The proximal dorsal duct may persist as an accessory duct opening at the minor papilla.'],
    [0.62, 'The islets', 'Endocrine cells bud off from the ducts and gather into the islets of Langerhans. Insulin secretion begins at about week 10. Failure of the ducts to fuse, pancreas divisum, is common and usually harmless.'],
    [0.82, 'The infant of a diabetic mother', 'If the mother is hyperglycaemic, glucose crosses the placenta but insulin does not. Fetal beta cells enlarge and secrete more insulin, which acts as a growth hormone: the baby is large, macrosomic, and after birth may become hypoglycaemic when the maternal glucose supply stops. Poor control in early pregnancy also raises the risk of heart, neural tube and caudal regression defects.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const du = tube([V(-0.6, 1.4, 0), V(-0.9, 0.6, 0.1), V(-0.8, -0.4, 0.1), V(0.2, -0.9, 0), V(1.2, -0.7, -0.1)], 0.2, M(0xd8a088, { bump: 0.4 }), 40); g.add(du);
    const pM = M(0xe8c8a0, { bump: 1.0 }), dors = ellip(pM, V(0.6, 0.2, -0.2), [0.9, 0.3, 0.3]), ven = ellip(pM, V(), [0.25, 0.22, 0.22]); g.add(dors, ven);
    const bile = tube([V(-0.5, 1.6, 0.4), V(-0.6, 0.6, 0.4), V(-0.7, 0.1, 0.3)], 0.06, M(0x6a8a3a, { bump: 0.2 }), 20); g.add(bile);
    const dM = M(0xf4f0e0, { fade: true }), duct = tube([V(1.4, 0.2, -0.1), V(0.4, 0.2, 0.05), V(-0.3, 0.0, 0.1), V(-0.65, 0.0, 0.2)], 0.035, dM, 20); g.add(duct);
    const N = 14, isl = new THREE.InstancedMesh(SPHs, M(0xf0c040, { em: 0xf0c040, emI: 0.5, fade: true }), N); g.add(isl); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Duodenum', V(-0.9, 0.5, 0.3), 0.02, 0.42, [-44, -10]);
    S.lab('Dorsal pancreatic bud', V(0.9, 0.3, 0.1), 0.02, 0.22, [44, -10]);
    S.lab('Ventral bud with the bile duct', () => ven.position, 0.02, 0.42, [-44, 20]);
    S.lab('Main pancreatic duct', V(0.4, 0.2, 0.2), 0.44, 0.62, [44, -10]);
    S.lab('Islets of Langerhans', V(1.0, 0.25, 0.3), 0.64, 1, [44, 10]);
    return (t) => {
      const r = ss(t, 0.22, 0.38), a = lerp(Math.PI * 0.6, -Math.PI * 0.3, r);
      ven.position.set(-0.75 + 0.55 * Math.cos(a) * 0.6, lerp(0.4, 0.05, r), 0.5 * Math.sin(a));
      setOp(dM, ss(t, 0.42, 0.48)); setOp(isl.material, ss(t, 0.62, 0.68));
      const big = ss(t, 0.82, 0.9);
      for (let i = 0; i < N; i++) { sc.setScalar(0.05 * (1 + 0.8 * big)); isl.setMatrixAt(i, m4.compose(V(0.0 + i * 0.1, 0.2 + 0.12 * Math.sin(i * 2.1), 0.05 + 0.15 * Math.cos(i * 1.3)), q, sc)); } isl.instanceMatrix.needsUpdate = true;
    };
  },
};
