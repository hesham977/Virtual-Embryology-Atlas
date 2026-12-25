/* ---------- 169. Congenital muscular torticollis */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, reTube } from '../anim.js?v=e26';
import { skinMat, torso, face } from './_kit.js?v=e26';

export default {
  id: 'torticollis', look: 'real', title: 'Congenital muscular torticollis', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.55,
  cam: [0.4, 0.6, 5.0, 0, 0.6, 0], view: keyCam([[0, 0.4, 0.6, 5.0, 0, 0.6, 0], [0.26, 2.4, 0.6, 3.4, 0.2, 0.6, 0.2], [0.5, 0.4, 0.6, 4.6, 0, 0.6, 0], [0.74, 0.4, 0.8, 5.0, 0, 0.6, 0], [1, 0.4, 0.6, 5.0, 0, 0.6, 0]]),
  steps: [
    [0, 'The sternocleidomastoid', 'The sternocleidomastoid muscle develops from mesenchyme in the region of the caudal pharyngeal arches and occipital somites, and is supplied by the accessory nerve. It runs from the mastoid process to the sternum and clavicle.'],
    [0.26, 'A fibrotic muscle', 'In congenital muscular torticollis the muscle on one side becomes fibrotic and shortened. A firm, painless lump, a sternomastoid tumour, may be felt in it in the first weeks. Intrauterine crowding, breech position and difficult delivery are associated.'],
    [0.5, 'Wry neck', 'The short muscle pulls the head toward the affected side and turns the chin to the opposite side. Untreated, it can cause flattening of the skull, plagiocephaly, and facial asymmetry.'],
    [0.74, 'Treatment', 'Most infants recover with gentle stretching exercises and positioning in the first year. Persistent cases need surgical release of the muscle. Torticollis can also come from cervical vertebral anomalies, such as Klippel-Feil syndrome, which must be excluded.'],
  ],
  build(S) {
    const g = S.root, D = 42, sk = skinMat({ c: 0xdc9e86 });
    const TB = new THREE.Group(); TB.scale.setScalar(0.55); TB.position.y = -1.35; g.add(TB); torso(TB, { mat: sk });
    const neck = tube([V(0, -0.2, 0), V(0, 0.6, 0)], 0.3, skinMat({ c: 0xdc9e86, op: 0.5, fade: true }), 8); g.add(neck);
    const head = new THREE.Group(); head.position.set(0, 0.7, 0); g.add(head);
    const F = face(head, { mat: sk, neck: false }); F.G.position.set(0, 0.35, 0.05); F.G.scale.setScalar(0.62); const hd = F.head, nose = F.nose;
    const scmM = M(0xb04a4e, { bump: 0.6 }), scm = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BufferGeometry(), scmM.clone()); g.add(m); return m; });
    const lump = ellip(M(0xd8b0a0, { bump: 0.5, fade: true }), V(0.2, 0.1, 0.32), [0.1, 0.12, 0.1]); g.add(lump);
    S.lab('Sternocleidomastoid', V(0.25, 0.1, 0.35), 0.02, 0.26, [44, 0]);
    S.lab('Fibrotic, shortened muscle', V(0.25, 0.1, 0.35), 0.28, 0.74, [44, 0]);
    S.lab('Head tilts to the affected side, chin turns away', V(0, 1.4, 0.4), 0.52, 0.74, [44, -10]);
    S.lab('Stretching restores the range', V(0, 1.4, 0.4), 0.76, 1, [44, -10]);
    let last = -1;
    return (t) => {
      const tc = ss(t, 0.36, 0.52) * (1 - ss(t, 0.78, 0.94));
      head.rotation.z = -0.35 * tc; head.rotation.y = -0.45 * tc; setOp(neck.material, 0.5); setOp(lump.material, win(t, 0.26, 0.5));
      const key = Math.round(t * 200); if (key !== last) { last = key; head.updateMatrixWorld(); scm.forEach((m, i) => { const sd = i ? 1 : -1; const mast = V(sd * 0.4, 0.45, -0.15).applyMatrix4(head.matrix); reTube(m, [mast, V(sd * 0.25, 0.1, 0.3), V(sd * 0.08, -0.25, 0.45)], 0.06, 16); m.material.color.set(i === 1 && t > 0.26 && t < 0.78 ? 0xc0a0a0 : 0xb04a4e); }); }
    };
  },
};
