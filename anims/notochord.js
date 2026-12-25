/* ---------- 164. The notochord and its remnants */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';

export default {
  id: 'notochord', look: 'real', title: 'The notochord: nucleus pulposus, disc herniation and chordoma', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [3.6, 0.6, 3.0, 0, 0, 0], view: keyCam([[0, 3.6, 0.6, 3.0, 0, 0, 0], [0.24, 2.6, 0.6, 2.0, 0, 0, 0], [0.5, 2.4, 1.2, 1.6, 0, 0, 0], [0.74, 2.6, 0.4, 2.4, 0, -0.5, 0], [1, 3.6, 0.6, 3.0, 0, 0, 0]]),
  steps: [
    [0, 'The notochord', 'The notochord forms from cells that migrate through the primitive node during gastrulation and lies along the midline beneath the neural tube. It is the primary axis of the embryo and signals, through sonic hedgehog, to the neural tube and the sclerotomes.'],
    [0.24, 'Vertebrae form around it', 'Sclerotome cells surround the notochord and form the vertebral bodies. Where the vertebral bodies develop, the notochord is squeezed out and disappears.'],
    [0.5, 'The nucleus pulposus', 'Between the vertebral bodies the notochord expands into a gelatinous core, the nucleus pulposus, surrounded by the fibrous rings of the annulus fibrosus, which come from sclerotome. Notochordal cells decline in childhood and the nucleus becomes more fibrous with age.'],
    [0.74, 'Herniation and chordoma', 'If the annulus tears, the nucleus pulposus can herniate and compress a spinal nerve root, a slipped disc. Rarely, notochordal remnants in the skull base or sacrum give rise to a slow-growing malignant tumour, a chordoma.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const noM = M(0xa0c8e0, { bump: 0.3, coat: 1 }), no = tube([V(0, -2.2, 0), V(0, 2.2, 0)], 0.1, noM, 10); g.add(no);
    const nt = tube([V(0, -2.2, -0.6), V(0, 2.2, -0.6)], 0.25, M(0xf0e0c8, { bump: 0.3 }), 10); g.add(nt);
    const vbM = M(0xeadfcf, { rough: 0.55, bump: 0.5, fade: true }), vb = [-1.5, -0.5, 0.5, 1.5].map(y => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.7, 30), vbM); m.position.y = y; g.add(m); return m; });
    const anM = M(0xd8c0a8, { bump: 0.6, fade: true }), an = [-1, 0, 1].map(y => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.1, 10, 30), anM); m.rotation.x = Math.PI / 2; m.position.y = y; g.add(m); return m; });
    const npM = M(0x9ac8f0, { coat: 1, rough: 0.2, fade: true }), np = [-1, 0, 1].map(y => { const m = ellip(npM, V(0, y, 0), [0.25, 0.1, 0.25]); g.add(m); return m; });
    const rootM = M(0xf4e8a0, { em: 0xa09040, emI: 0.3, fade: true }), root = tube([V(0, 0.0, -0.6), V(0.4, -0.1, -0.5), V(0.9, -0.3, -0.2)], 0.05, rootM, 12); g.add(root);
    const chM = M(0xd0c0d8, { bump: 1.0, fade: true }), ch = ellip(chM, V(0, -2.0, 0.3), [0.35, 0.3, 0.35]); g.add(ch);
    S.lab('Notochord', V(0, 0.5, 0.1), 0.02, 0.24, [44, -10]);
    S.lab('Neural tube', V(0, 0.2, -0.6), 0.02, 0.24, [-44, -10]);
    S.lab('Vertebral bodies', V(0.45, 0.5, 0), 0.26, 0.74, [44, -10]);
    S.lab('Nucleus pulposus', V(0.25, 1.0, 0.2), 0.5, 0.74, [44, -10]);
    S.lab('Annulus fibrosus', V(0.36, 0.0, 0.3), 0.52, 0.74, [44, 10]);
    S.lab('Herniated disc on a nerve root', V(0.4, 0.0, -0.4), 0.76, 1, [44, -10]);
    S.lab('Chordoma', V(0.3, -2.0, 0.4), 0.84, 1, [44, 10]);
    return (t) => {
      const vb1 = ss(t, 0.24, 0.36), np1 = ss(t, 0.46, 0.56), hr = ss(t, 0.74, 0.82);
      const cut = win(t, 0.46, 0.8); setOp(vbM, vb1 * (1 - 0.6 * cut)); setOp(anM, ss(t, 0.5, 0.56) * (1 - 0.4 * cut)); setOp(npM, np1); noM.opacity = 1; no.visible = np1 < 0.5;
      np[1].position.z = -0.35 * hr; np[1].scale.set(0.25, 0.1, 0.25 + 0.15 * hr); setOp(rootM, ss(t, 0.74, 0.78)); setOp(chM, ss(t, 0.84, 0.9));
    };
  },
};
