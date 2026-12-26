/* ---------- 52. Pancreas: annular pancreas and pancreas divisum */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e29';

export default {
  id: 'annpanc', look: 'real', title: 'Pancreas development: annular pancreas and pancreas divisum', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 7.6, 0, -0.2, 0], view: keyCam([[0, 0.4, 0.8, 7.8, 0, -0.2, 0], [0.2, -2.6, 1.0, 6.6, 0, -0.3, 0], [0.36, 0.6, 0.4, 7.2, 0, -0.3, 0], [0.56, 2.4, -0.4, 6.0, -0.3, -0.8, 0], [0.76, 0.2, 1.2, 6.4, 0, -0.3, 0], [1, 0.4, 0.8, 7.8, 0, -0.2, 0]]),
  steps: [
    [0, 'Two pancreatic buds', 'In week 5 two buds grow from the endoderm of the duodenum: a larger dorsal bud into the dorsal mesentery, and a smaller ventral bud beside the bile duct.'],
    [0.2, 'The ventral bud rotates', 'When the duodenum rotates and becomes C-shaped, the ventral bud and the bile duct are carried behind it. The ventral bud comes to lie below and behind the dorsal bud, and the two fuse.'],
    [0.36, 'Head, body and ducts', 'The ventral bud forms the uncinate process and part of the head; the dorsal bud forms the rest. The main pancreatic duct forms from the ventral duct joined to the distal dorsal duct, and opens with the bile duct at the major papilla. The proximal dorsal duct may persist as an accessory duct.'],
    [0.54, 'Annular pancreas', 'If a bifid ventral bud migrates around both sides of the duodenum, a ring of pancreatic tissue encircles the second part of the duodenum. It can obstruct the duodenum in the newborn, or cause symptoms later in life, and is associated with Down syndrome.'],
    [0.76, 'Pancreas divisum', 'If the ventral and dorsal duct systems fail to join, most of the gland drains through the accessory duct and the small minor papilla. It is the commonest congenital anomaly of the pancreas, usually silent, but it may be linked to recurrent pancreatitis.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const duo = tube([V(-0.2, 1.6, 0), V(-1.2, 1.4, 0), V(-1.7, 0.4, 0), V(-1.6, -0.8, 0), V(-0.8, -1.5, 0), V(0.6, -1.4, 0)], 0.34, M(0xd48474, { bump: 0.5 }), 60); g.add(duo);
    const bd = new THREE.Mesh(new THREE.BufferGeometry(), M(0x7f9a3c, { bump: 0.3 })); g.add(bd);
    const pM = M(0xe2bc8c, { bump: 0.7 });
    const dors = ellip(pM, V(0.4, 0.1, -0.35), [1.4, 0.42, 0.35]); dors.rotation.z = 0.25; g.add(dors);
    const ven = ellip(pM, V(), [0.42, 0.34, 0.3]); g.add(ven);
    const ringM = M(0xe2bc8c, { bump: 0.7, fade: true }), ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.16, 16, 40), ringM); ring.position.set(-1.68, -0.1, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
    const dM = M(0xf4e2b0, { bump: 0.2, fade: true }), mainD = new THREE.Mesh(new THREE.BufferGeometry(), dM), accD = new THREE.Mesh(new THREE.BufferGeometry(), dM); g.add(mainD, accD);
    const glow = M(0xffd24a, { em: 0xffb000, emI: 0.5, fade: true }), pMaj = ellip(glow, V(-1.36, -0.4, -0.05), [0.09, 0.09, 0.09]), pMin = ellip(glow, V(-1.42, 0.3, -0.05), [0.07, 0.07, 0.07]); g.add(pMaj, pMin);
    S.lab('Duodenum', V(-0.8, 1.6, 0.3), 0, 1, [-40, -20]);
    S.lab('Dorsal pancreatic bud', V(1.2, 0.3, -0.1), 0.02, 0.36, [40, -10]);
    S.lab('Ventral bud with bile duct', () => ven.position, 0.02, 0.2, [-44, 20]);
    S.lab('Ventral bud carried behind the duodenum', () => ven.position, 0.22, 0.36, [-44, 20]);
    S.lab('Main pancreatic duct to the major papilla', V(-0.6, -0.3, -0.1), 0.38, 0.54, [-44, 30]);
    S.lab('Accessory duct to the minor papilla', V(-1.4, 0.3, -0.2), 0.4, 0.54, [-44, -20]);
    S.lab('Ring of pancreas around the duodenum', V(-1.68, 0.4, 0.3), 0.56, 0.76, [-44, -20]);
    S.lab('Dorsal duct drains through the minor papilla', V(-1.4, 0.3, -0.2), 0.78, 1, [-44, -20]);
    S.lab('Ventral duct stays separate', () => ven.position, 0.8, 1, [-44, 30]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), rot = ss(t, 0.2, 0.34), ann = win(t, 0.54, 0.76), div = ss(t, 0.78, 0.84);
      const a = Math.PI * lerp(0.75, 1.92, rot), vp = V(-1.7 + 0.55 * Math.cos(a) * 0.9, lerp(0.0, -0.55, rot), 0.55 * Math.sin(a) + lerp(0.1, -0.15, rot));
      if (key !== last) {
        last = key;
        ven.position.copy(vp);
        reTube(bd, [V(-1.4, 2.4, 0.3 - 0.6 * rot), V(-1.5, 1.0, 0.45 - 0.9 * rot), vp.clone().add(V(0.0, 0.25, 0.0)), V(lerp(-1.95, -1.38, rot), lerp(-0.25, -0.4, rot), lerp(0.2, -0.1, rot))], 0.07, 30);
        const mD = div > 0.5 ? [V(1.5, 0.35, -0.2), V(0.4, 0.15, -0.2), V(-0.6, 0.3, -0.2), V(-1.42, 0.3, -0.1)] : [V(1.5, 0.35, -0.2), V(0.4, 0.15, -0.2), V(-0.7, -0.25, -0.05), V(-1.05, -0.4, 0.02), V(-1.38, -0.4, -0.05)];
        reTube(mainD, mD, 0.05, 40); reTube(accD, div > 0.5 ? [vp.clone().add(V(0.3, -0.05, 0.28)), V(-1.15, -0.45, 0.06), V(-1.38, -0.4, -0.05)] : [V(-0.6, 0.0, -0.2), V(-1.0, 0.22, -0.15), V(-1.42, 0.3, -0.1)], 0.04, 24);
      }
      setOp(dM, ss(t, 0.36, 0.42)); setOp(ringM, ann); ven.visible = ann < 0.5;
      setOp(glow, ss(t, 0.38, 0.44)); pMin.scale.setScalar(0.07 * (1 + 0.6 * div));
    };
  },
};
