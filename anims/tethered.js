/* ---------- 105. Ascent of the conus medullaris and tethered cord */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e25';

export default {
  id: 'tethered', look: 'real', title: 'Positional changes of the spinal cord and tethered cord syndrome', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.62,
  cam: [4.2, 0.0, 2.6, 0, -0.4, 0], view: keyCam([[0, 4.4, 0.2, 2.6, 0, -0.2, 0], [0.24, 4.6, -0.4, 2.2, 0, -0.8, 0], [0.48, 4.8, 0.0, 2.6, 0, -0.6, 0], [0.72, 4.0, -1.0, 2.2, 0, -1.4, 0], [1, 4.4, 0.0, 2.8, 0, -0.4, 0]]),
  steps: [
    [0, 'The cord fills the canal at first', 'In week 8 the spinal cord extends the whole length of the vertebral canal, and spinal nerves pass straight out through the intervertebral foramina at their own level.'],
    [0.24, 'The vertebral column grows faster', 'Because the vertebral column and dura grow faster than the cord, the end of the cord, the conus medullaris, comes to lie progressively higher: at about S1 at 24 weeks, L2 to L3 at birth, and L1 to L2 in the adult.'],
    [0.48, 'Cauda equina and filum terminale', 'The lumbar and sacral nerve roots run obliquely down inside the canal to their foramina, forming the cauda equina. The pia mater forms a thread, the filum terminale, that anchors the cord to the coccyx. Lumbar puncture below L2 to L3 avoids the cord.'],
    [0.72, 'Tethered cord syndrome', 'If the cord is held down by a thick or fatty filum terminale, a lipoma or scarring, often with spina bifida occulta, it cannot ascend and is stretched as the child grows. This causes back pain, weakness and sensory loss in the legs, foot deformities, and bladder dysfunction, and is treated by surgical release.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const bone = M(0xeadfcf, { bump: 0.6, rough: 0.55 }), vs = []; for (let i = 0; i < 12; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.32, 24), bone); v.position.set(0, 2.4 - i * 0.48, -0.7); g.add(v); vs.push(v); }
    const duM = M(0xd8c8e0, { op: 0.3, fade: true }), du = tube([V(0, 2.6, 0), V(0, -2.4, 0)], 0.32, duM, 20); g.add(du);
    const cdM = M(0xf0e0c8, { bump: 0.3 }), cord = new THREE.Mesh(new THREE.BufferGeometry(), cdM); g.add(cord);
    const fiM = M(0xe8e0d0, { bump: 0.2 }), fil = new THREE.Mesh(new THREE.BufferGeometry(), fiM); g.add(fil);
    const rM = M(0xf4e8a0, { bump: 0.2 }), roots = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), rM); g.add(m); return m; });
    const lipM = M(0xf0d878, { bump: 0.6, fade: true }), lip = ellip(lipM, V(0, -2.2, 0.1), [0.22, 0.32, 0.22]); g.add(lip);
    const st = { end: -2.3 };
    S.lab('Conus medullaris', () => V(0.08, st.end + 0.12, 0.14), 0.04, 0.72, [44, 0]);
    S.lab('Cauda equina', () => V(0.12, (st.end - 2.4) / 2, 0.1), 0.5, 0.72, [44, 10]);
    S.lab('Filum terminale', V(0.02, -2.0, 0.02), 0.5, 0.72, [-44, 10]);
    S.lab('Thick, fatty filum holds the cord low', V(0, -2.2, 0.3), 0.74, 1, [44, 10]);
    let last = -1; 
    return (t) => {
      const key = Math.round(t * 300), asc = ss(t, 0.24, 0.42) * (1 - ss(t, 0.72, 0.8)), teth = ss(t, 0.72, 0.8);
      const end = lerp(-2.3, -0.3, asc) + (teth > 0 ? lerp(0, -1.7, teth) : 0);
      st.end = end;
      if (key !== last) {
        last = key;
        reTube(cord, [V(0, 2.6, 0), V(0, 0.8, 0), V(0, end, 0)], 0.16 * (1 - 0.3 * teth), 30);
        reTube(fil, [V(0, end, 0), V(0, -2.5, 0)], teth > 0.5 ? 0.09 : 0.025, 10);
        roots.forEach((r, i) => { const fy = 2.2 - i * 0.85, from = V(0, Math.min(fy, end + 0.3 + i * 0.04), 0.08); reTube(r, [from, V(0.15, (from.y + fy) / 2, 0.12), V(0.42, fy, -0.3)], 0.03, 12); });
      }
      setOp(lipM, teth);
    };
  },
};
