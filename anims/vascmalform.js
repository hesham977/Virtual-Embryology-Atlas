/* ---------- 189. Vascular malformations and Sturge-Weber syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e17';

export default {
  id: 'vascmalform', look: 'real', title: 'Vascular malformations: capillary, venous, lymphatic and arteriovenous', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.62,
  cam: [0.4, 2.4, 4.4, 0, 0, 0], view: keyCam([[0, 0.4, 2.4, 4.4, 0, 0, 0], [0.2, -1.0, 1.6, 2.8, -1.2, 0, 0], [0.42, -0.2, 1.6, 2.8, -0.4, 0, 0], [0.62, 0.6, 1.6, 2.8, 0.4, 0, 0], [0.82, 1.4, 1.6, 2.8, 1.2, 0, 0], [1, 0.4, 2.4, 4.4, 0, 0, 0]]),
  steps: [
    [0, 'Errors of vessel formation', 'Vascular malformations are errors in the formation of vessels during embryonic life. Unlike haemangiomas, they are present at birth, grow in proportion with the child and never involute. They are classified by the type of vessel involved.'],
    [0.2, 'Capillary malformation', 'A capillary malformation, or port-wine stain, is a flat pink-red patch of dilated dermal capillaries that darkens and thickens with age. On the forehead and upper eyelid it can be part of Sturge-Weber syndrome, with a vascular malformation of the overlying brain causing seizures, and glaucoma.'],
    [0.42, 'Venous malformation', 'Venous malformations are soft, compressible bluish swellings of abnormal thin-walled veins that enlarge when dependent or with straining and may contain small clots, phleboliths.'],
    [0.62, 'Lymphatic malformation', 'Lymphatic malformations are clusters of lymph-filled cysts from lymphatic channels that failed to connect with the venous system, the large-cyst form being the cystic hygroma of the neck.'],
    [0.82, 'Arteriovenous malformation', 'In an arteriovenous malformation, arteries connect directly to veins through a tangle, the nidus, without a capillary bed. These high-flow lesions are warm and pulsatile and may bleed or cause heart failure. Treatment depends on type: laser, sclerotherapy, embolisation or surgery.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const skin = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.3, 1.6), M(0xe3a88e, { bump: 0.5 })); skin.position.y = -0.15; g.add(skin);
    const pws = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32), M(0xb02a4a, { bump: 0.4, fade: true })); pws.rotation.x = -Math.PI / 2; pws.position.set(-1.2, 0.01, 0); g.add(pws);
    const vmM = M(0x5a4a9a, { bump: 0.6, coat: 0.5, fade: true }), vm = new THREE.Mesh(new THREE.SphereGeometry(0.35, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2), vmM); vm.position.set(-0.4, 0, 0); vm.scale.y = 0.5; g.add(vm);
    const lmM = M(0xf0e8c8, { coat: 1, rough: 0.15, op: 0.85, fade: true }), lm = [...Array(5)].map((_, i) => { const m = ellip(lmM, V(0.4 + 0.15 * Math.cos(i * 1.3), 0.12, 0.15 * Math.sin(i * 1.3)), [0.14, 0.12, 0.14]); g.add(m); return m; });
    const avM = M(0xc0302e, { em: 0x801010, emI: 0.3, fade: true }), av = [...Array(6)].map((_, i) => { const m = tube([V(1.0, 0.05, -0.3 + i * 0.12), V(1.2 + 0.1 * Math.sin(i), 0.15, 0.1 * Math.cos(i * 2)), V(1.4, 0.05, 0.3 - i * 0.12)], 0.03, avM, 12); g.add(m); return m; });
    S.lab('Port-wine stain', V(-1.2, 0.05, 0.4), 0.2, 0.42, [-44, 10]);
    S.lab('Venous malformation', V(-0.4, 0.2, 0.3), 0.42, 0.62, [44, -10]);
    S.lab('Lymphatic malformation', V(0.4, 0.25, 0.2), 0.62, 0.82, [44, -10]);
    S.lab('Arteriovenous malformation (nidus)', V(1.2, 0.2, 0.1), 0.82, 1, [44, -10]);
    return (t) => {
      const s = t * D; setOp(pws.material, ss(t, 0.18, 0.24)); setOp(vmM, ss(t, 0.4, 0.46)); setOp(lmM, ss(t, 0.6, 0.66) * 0.85); setOp(avM, ss(t, 0.8, 0.86));
      av.forEach(m => m.scale.setScalar(1 + 0.05 * Math.sin(s * 8)));
    };
  },
};
