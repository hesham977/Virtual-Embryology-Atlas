/* ---------- 114. Lymphatic development and cystic hygroma */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e34';

export default {
  id: 'hygroma', look: 'real', title: 'The lymphatic system and cystic hygroma', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 42, poster: 0.62,
  cam: [3.4, 0.6, 5.2, 0, 0.6, 0], view: keyCam([[0, 3.0, 1.0, 5.2, 0, 0.6, 0], [0.24, 2.4, 1.6, 4.4, 0, 1.2, 0], [0.48, -3.0, 1.4, -4.0, 0, 1.4, 0], [0.72, 3.2, 1.0, 4.8, 0, 0.8, 0], [1, 3.0, 1.0, 5.2, 0, 0.6, 0]]),
  steps: [
    [0, 'Lymph sacs', 'Lymphatic vessels begin at the end of week 5 as endothelial sprouts from the cardinal veins. Six primary lymph sacs form: paired jugular sacs in the neck, paired iliac sacs, a retroperitoneal sac and the cisterna chyli.'],
    [0.24, 'Draining into the veins', 'Lymphatic vessels grow from the sacs along the main veins, and the jugular lymph sacs keep a connection with the internal jugular veins. The thoracic duct forms from the right and left thoracic ducts and drains into the left venous angle.'],
    [0.48, 'Cystic hygroma', 'If a jugular lymph sac fails to join the venous system, lymph accumulates and the sac swells into a large multilocular cyst at the back and side of the neck: a cystic hygroma, or lymphatic malformation.'],
    [0.72, 'Associations', 'Large posterior neck hygromas found on early ultrasound are strongly associated with Turner syndrome, trisomies and hydrops, and may leave a webbed neck. Isolated lymphatic malformations can be treated with sclerotherapy or surgery.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const sk = M(0xe3a88e, { bump: 0.4, op: 0.45, fade: true }); const head = ellip(sk, V(0, 1.8, 0.2), [0.9, 0.95, 0.9]), body = ellip(sk, V(0, -0.3, 0), [1.0, 1.4, 0.75]); g.add(head, body);
    const vM = M(0x5a4a8a, { bump: 0.4 }); const ijL = tube([V(-0.4, 1.4, 0.0), V(-0.35, 0.6, 0.0), V(-0.4, 0.1, 0.0)], 0.08, vM, 12), ijR = tube([V(0.4, 1.4, 0.0), V(0.35, 0.6, 0.0), V(0.4, 0.1, 0.0)], 0.08, vM, 12); g.add(ijL, ijR);
    const lsM = M(0xf0e0a0, { op: 0.75, fade: true, rough: 0.2, coat: 1 }); const sacs = [V(-0.5, 0.8, -0.1), V(0.5, 0.8, -0.1), V(-0.4, -1.3, -0.1), V(0.4, -1.3, -0.1), V(0, -0.6, -0.35), V(0, -0.2, -0.45)].map(p => { const m = ellip(lsM, p, [0.14, 0.14, 0.14]); g.add(m); return m; });
    const tdM = M(0xf0e0a0, { fade: true }), td = tube([V(0, -0.2, -0.45), V(0.1, 0.4, -0.35), V(0.35, 0.15, -0.05)], 0.04, tdM, 20); g.add(td);
    const N = 12, hy = new THREE.InstancedMesh(SPHs, M(0xf4ead0, { op: 0.7, fade: true, rough: 0.1, coat: 1 }), N); g.add(hy);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Jugular lymph sacs', V(0.58, 0.86, 0.0), 0.02, 0.48, [44, -10]);
    S.lab('Cisterna chyli', V(0, -0.2, -0.5), 0.04, 0.24, [-44, 10]);
    S.lab('Thoracic duct to the left venous angle', V(0.2, 0.3, -0.4), 0.26, 0.48, [44, 10]);
    S.lab('Multilocular cyst in the neck', V(0, 1.1, -1.2), 0.5, 1, [44, -10]);
    return (t) => {
      const h = ss(t, 0.5, 0.62);
      setOp(tdM, ss(t, 0.24, 0.3)); setOp(hy.material, h);
      for (let i = 0; i < N; i++) { const a = i * 0.9; sc.setScalar((0.22 + 0.12 * Math.sin(i * 2.3)) * h); hy.setMatrixAt(i, m4.compose(V(0.45 * Math.cos(a), 1.0 + 0.3 * Math.sin(i * 1.7), -0.7 - 0.3 * Math.abs(Math.sin(a))), q, sc)); }
      hy.instanceMatrix.needsUpdate = true;
    };
  },
};
