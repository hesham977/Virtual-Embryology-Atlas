/* ---------- 149. Pierre Robin sequence */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e29';

export default {
  id: 'robin', look: 'real', title: 'Pierre Robin sequence: small jaw, displaced tongue and cleft palate', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.5,
  cam: [4.2, 0.2, 1.6, 0, -0.2, 0.3], view: keyCam([[0, 4.2, 0.2, 1.6, 0, -0.2, 0.3], [0.26, 4.0, 0.0, 1.2, 0, -0.4, 0.3], [0.5, 0.4, -3.6, 1.4, 0, 0, 0.4], [0.74, 4.0, 0.2, 1.6, 0, -0.3, 0.2], [1, 4.2, 0.2, 1.6, 0, -0.2, 0.3]]),
  steps: [
    [0, 'The mandible and the tongue', 'The mandible forms in the first pharyngeal arch around Meckel cartilage. As it grows forward in weeks 7 to 9, it makes room for the tongue to drop down from between the palatal shelves, which can then rise and fuse.'],
    [0.26, 'A small mandible', 'In Pierre Robin sequence the mandible is small and set back, micrognathia, either from a primary growth defect or from compression in the uterus.'],
    [0.5, 'A sequence of effects', 'Because the jaw is small, the tongue stays high and back between the palatal shelves and blocks their fusion, leaving a wide U-shaped cleft palate. One primary defect leads to the others, which is why it is called a sequence.'],
    [0.74, 'Airway obstruction', 'After birth the tongue falls back into the pharynx, glossoptosis, obstructing the airway, especially when the baby lies on the back, and causing feeding difficulty. Babies are nursed on the side or front, some need a nasopharyngeal airway or jaw distraction, and the mandible often catches up with growth. Stickler syndrome is a common association.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const head = ellip(M(0xe3a88e, { bump: 0.4, op: 0.3, fade: true }), V(0, 0.4, 0), [1.1, 1.3, 1.2]); g.add(head);
    const maxM = M(0xeadfcf, { rough: 0.5 }), max = ellip(maxM, V(0, -0.15, 0.6), [0.55, 0.15, 0.55]); g.add(max);
    const mM = M(0xeadfcf, { rough: 0.5 }), mand = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 10, 30, Math.PI), mM); mand.rotation.x = Math.PI / 2; g.add(mand);
    const tg = ellip(M(0xd07878, { bump: 0.7 }), V(), [0.3, 0.22, 0.48]); g.add(tg);
    const sh = [-1, 1].map(sd => { const m = ellip(M(0xd89a8a, { bump: 0.4 }), V(sd * 0.3, -0.3, 0.5), [0.2, 0.06, 0.45]); g.add(m); return m; });
    const aw = tube([V(0, -0.3, -0.5), V(0, -1.4, -0.45)], 0.12, M(0x80b0e0, { em: 0x4070a0, emI: 0.4, op: 0.8, fade: true }), 10); g.add(aw);
    S.lab('Mandible (first arch)', () => V(0.1, -0.85, mand.position.z + 0.55 * mand.scale.x), 0.02, 0.26, [44, 10]);
    S.lab('Small, retruded mandible', () => V(0.1, -0.85, mand.position.z + 0.55 * mand.scale.x), 0.28, 0.5, [44, 10]);
    S.lab('Tongue blocks the palatal shelves', V(0, -0.3, 0.3), 0.5, 0.74, [44, -10]);
    S.lab('U-shaped cleft palate', V(0.3, -0.3, 0.7), 0.52, 0.74, [-44, -10]);
    S.lab('Tongue falls back: airway blocked', V(0, -0.6, -0.4), 0.76, 1, [44, 0]);
    return (t) => {
      setOp(head.material, 0.25); const mi = ss(t, 0.26, 0.38), fall = ss(t, 0.76, 0.86);
      const sc = lerp(1, 0.68, mi); mand.scale.setScalar(sc); mand.position.set(0, -0.85, lerp(0.6, 0.35, mi));
      tg.position.set(0, lerp(-0.55, -0.32, mi) - 0.1 * fall, lerp(0.5, 0.25, mi) - 0.45 * fall);
      const fuse = (1 - mi) * ss(t, 0.1, 0.24); sh.forEach((m, i) => { m.position.x = (i ? 1 : -1) * lerp(0.3, 0.12, fuse); });
      aw.scale.set(lerp(1, 0.3, fall), 1, lerp(1, 0.3, fall)); aw.material.color.set(fall > 0.5 ? 0xe07060 : 0x80b0e0);
    };
  },
};
