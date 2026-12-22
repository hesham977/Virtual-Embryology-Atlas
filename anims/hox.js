/* ---------- 175. Hox genes and the body plan */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e20';
import { vertebra } from './_kit.js?v=e20';

export default {
  id: 'hox', look: 'real', title: 'Hox genes and the head-to-tail body plan', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0.4, 1.2, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 1.2, 6.4, 0, 0, 0], [0.24, 0.4, 0.8, 5.6, 0, 1.4, 0], [0.5, 0.4, 1.2, 6.4, 0, 0, 0], [0.74, 2.4, 0.6, 5.0, 0, -0.6, 0], [1, 0.4, 1.2, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'Positional identity', 'Each segment of the body axis must know where it is: whether a somite becomes a cervical, thoracic or lumbar vertebra, or which part of the hindbrain a cell belongs to. This identity is given by the Hox genes.'],
    [0.24, 'Genes in a row', 'Humans have 39 Hox genes in four clusters. Within each cluster the genes lie on the chromosome in the same order as their regions of expression along the body: genes at one end act in the head and neck, those at the other end in the lower body. This is called colinearity.'],
    [0.5, 'A combinatorial code', 'Each region expresses a particular combination of Hox genes, and retinoic acid and other signals set the boundaries. The most posterior gene expressed in a region usually dominates its identity.'],
    [0.74, 'When the code changes', 'Altered Hox expression can transform one segment into another: a cervical rib on the seventh cervical vertebra, or a lumbar vertebra that looks sacral. Mutations of HOXA13 and HOXD13 cause abnormalities of the hands, feet and genitalia, such as synpolydactyly. Excess vitamin A, a retinoic acid source, is teratogenic partly through Hox genes.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const cols = [0x6a8ae0, 0x60c0a0, 0xe0c050, 0xe08050, 0xd05080];
    const vert = [...Array(20)].map((_, i) => { const mt = M(0xeadfcf, { rough: 0.5, bump: 0.6, coat: 0.3 }); const m = vertebra(mt, { s: 0.6 + 0.35 * (i / 19), spine: i < 7 ? 0.14 : i < 14 ? 0.3 : 0.2, tp: i < 14 ? 0.12 : 0.22 }); m.position.set(0, 2.0 - i * 0.2, 0); m.rotation.y = 0.5; g.add(m); m.material = mt; return m; });
    const genes = [...Array(13)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.14), M(cols[Math.min(4, Math.floor(i / 2.7))], { em: cols[Math.min(4, Math.floor(i / 2.7))], emI: 0.4, fade: true })); m.position.set(-1.6 + i * 0.16, 2.5, 0); g.add(m); return m; });
    const ribM = M(0xeadfcf, { rough: 0.5, fade: true }), rib = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 6, 20, Math.PI * 0.6), ribM); m.position.set(sd * 0.2, 2.0 - 6 * 0.2, 0); m.rotation.z = sd > 0 ? -0.3 : Math.PI + 0.3; g.add(m); return m; });
    S.lab('Hox cluster on the chromosome', V(-0.6, 2.55, 0.1), 0.22, 0.74, [44, -10]);
    S.lab('Cervical', V(0.25, 1.6, 0.1), 0.48, 1, [44, 0]);
    S.lab('Thoracic', V(0.25, 0.6, 0.1), 0.48, 1, [44, 0]);
    S.lab('Lumbar and sacral', V(0.25, -1.4, 0.1), 0.48, 1, [44, 0]);
    S.lab('Cervical rib on C7', V(0.6, 0.8, 0.1), 0.76, 1, [44, -10]);
    return (t) => {
      const ex = ss(t, 0.3, 0.6); genes.forEach(m => setOp(m.material, ss(t, 0.22, 0.28)));
      vert.forEach((m, i) => { const reg = i < 7 ? 0 : i < 14 ? 1 : i < 17 ? 3 : 4; m.material.color.set(ex > 0.5 ? cols[reg] : 0xeadfcf); });
      setOp(ribM, ss(t, 0.76, 0.82));
    };
  },
};
