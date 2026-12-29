/* ---------- 85. Resegmentation of sclerotomes, hemivertebra and Klippel-Feil */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e65';

export default {
  id: 'vertebrae', look: 'real', title: 'Development of the vertebrae: resegmentation, hemivertebra and congenital scoliosis', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.62,
  cam: [5.0, 0.4, 3.0, 0, 0, 0], view: keyCam([[0, 5.4, 0.6, 3.0, 0, 0, 0], [0.2, 4.6, 0.2, 2.6, 0, 0, 0], [0.4, 5.2, 0.6, 3.4, 0, 0, 0], [0.6, 0.4, 0.4, 6.6, 0, 0, 0], [0.8, 0.6, 2.0, 6.4, 0, 1.0, 0], [1, 5.4, 0.6, 3.0, 0, 0, 0]]),
  steps: [
    [0, 'Sclerotomes around the notochord', 'Each somite releases a sclerotome that migrates around the notochord and neural tube. Every sclerotome has a loosely packed cranial half and a densely packed caudal half, and spinal nerves grow out beside each one.'],
    [0.2, 'Resegmentation', 'The caudal half of each sclerotome fuses with the cranial half of the next, forming the body of a vertebra. Each vertebra therefore lies between two somites, so the segmental muscles bridge the joints between vertebrae and can move the spine, and the intersegmental arteries come to run beside the vertebral bodies.'],
    [0.4, 'The intervertebral disc', 'Cells between the cranial and caudal halves form the annulus fibrosus of the intervertebral disc. The notochord disappears within the vertebral bodies but persists between them as the nucleus pulposus.'],
    [0.6, 'Hemivertebra', 'If one of the two chondrification centres of a vertebral body fails to form, only half the body develops: a wedge-shaped hemivertebra. It tilts the spine and causes congenital scoliosis, which may progress with growth.'],
    [0.8, 'Fused vertebrae', 'Failure of segmentation joins two or more vertebrae. In the Klippel–Feil sequence cervical vertebrae are fused, giving a short neck with limited movement and a low hairline. Vertebral anomalies are part of the VACTERL association.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const nt = tube([V(0, 3.2, -0.9), V(0, -3.2, -0.9)], 0.3, M(0xf0e0c8, { bump: 0.3 }), 20); g.add(nt);
    const noM = M(0xa0c8e0, { bump: 0.3, op: 0.8, fade: true }), noto = tube([V(0, 3.2, 0), V(0, -3.2, 0)], 0.1, noM, 20); g.add(noto);
    const loose = M(0xf0d0b0, { bump: 0.8, op: 0.85 }), dense = M(0xc88a6a, { bump: 0.5 });
    const H = 0.6, halves = [];
    for (let i = 0; i < 5; i++) { const y0 = 2.4 - i * 1.2; const c = ellip(loose, V(), [0.55, H * 0.45, 0.55]), d = ellip(dense, V(), [0.55, H * 0.45, 0.55]); c.userData = { y: y0 + 0.3 }; d.userData = { y: y0 - 0.3 }; g.add(c, d); halves.push([c, d]); }
    const npM = M(0xd8e8f0, { rough: 0.2, coat: 1, fade: true }), nps = [0, 1, 2, 3].map(i => { const m = ellip(npM, V(0, 1.2 - i * 1.2, 0), [0.18, 0.1, 0.18]); g.add(m); return m; });
    const afM = M(0xe8dcc8, { bump: 0.5, fade: true }), afs = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 10, 30), afM); m.position.set(0, 1.2 - i * 1.2, 0); m.rotation.x = Math.PI / 2; g.add(m); return m; });
    const nerves = [0, 1, 2, 3, 4].map(i => { const n = tube([V(0, 2.4 - i * 1.2, -0.9), V(0.6, 2.4 - i * 1.2, -0.6), V(1.3, 2.3 - i * 1.2, -0.2)], 0.05, M(0xf4e8a0, { bump: 0.2 }), 12); g.add(n); return n; });
    const muM = M(0xb04a4e, { bump: 0.5, fade: true }), mus = [0, 1, 2, 3, 4].map(i => { const m = ellip(muM, V(-0.95, 2.4 - i * 1.2, 0.0), [0.2, 0.55, 0.3]); g.add(m); return m; });
    S.lab('Notochord', V(0, 3.0, 0.15), 0.0, 0.2, [44, -10]);
    S.lab('Neural tube', V(0, 3.0, -0.9), 0.0, 0.2, [-44, -10]);
    S.lab('Cranial half (loose)', V(0.55, 2.7, 0.3), 0.02, 0.2, [44, -10]);
    S.lab('Caudal half (dense)', V(0.55, 2.1, 0.3), 0.02, 0.2, [44, 10]);
    S.lab('Spinal nerve', V(1.3, 1.1, -0.2), 0.02, 0.4, [44, 0]);
    S.lab('New vertebral body', V(0.45, 0.6, 0.25), 0.24, 0.4, [44, 10]);
    S.lab('Myotome bridges the disc', V(-0.95, 1.2, 0.3), 0.26, 0.4, [-44, 0]);
    S.lab('Nucleus pulposus', V(0, 0.0, 0.2), 0.42, 0.6, [44, -10]);
    S.lab('Annulus fibrosus', V(0.45, 0.0, 0.1), 0.44, 0.6, [44, 10]);
    S.lab('Hemivertebra tilts the spine', V(0.5, 0.6, 0.25), 0.62, 0.8, [44, 0]);
    S.lab('Fused vertebrae', V(0.5, 1.2, 0.25), 0.82, 1, [44, -10]);
    return (t) => {
      const rs = ss(t, 0.2, 0.34), disc = ss(t, 0.4, 0.48), hemi = win(t, 0.6, 0.8), fuse = ss(t, 0.8, 0.86);
      halves.forEach(([c, d], i) => {
        c.position.y = c.userData.y + 0.14 * rs; d.position.y = d.userData.y - 0.14 * rs;
        const hv = [i === 2, i === 1];   // the hemivertebra is one body: caudal half of segment 1 with cranial half of segment 2
        [c, d].forEach((m, k) => { m.rotation.z = (hv[k] ? 0.3 : (i === 1 || i === 0) && !hv[k] ? 0.12 : i > 1 ? -0.06 : 0) * hemi; m.position.x = (hv[k] ? 0.24 : 0) * hemi; });
        c.material = rs > 0.5 ? dense : loose;
        const sh = (k) => (hv[k] && hemi > 0.5 ? 0.55 : 1); c.scale.set(0.55 * sh(0), H * 0.45 + 0.1 * rs, 0.55); d.scale.set(0.55 * sh(1), H * 0.45 + 0.1 * rs, 0.55);
        if (fuse > 0.5 && i === 1) { c.scale.y = d.scale.y = H * 0.85; }
      });
      setOp(noM, 1 - disc); setOp(npM, disc); setOp(afM, disc * (1 - 0.0 * fuse)); afs[0].visible = nps[0].visible = fuse < 0.5;
      mus.forEach((m, i) => { m.position.y = 2.4 - i * 1.2; }); setOp(muM, ss(t, 0.22, 0.3) * (1 - ss(t, 0.56, 0.6)));
    };
  },
};
