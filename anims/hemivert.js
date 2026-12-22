/* ---------- 243. Hemivertebra and congenital scoliosis */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e22';

export default {
  id: 'hemivert', look: 'real', title: 'Hemivertebra and congenital scoliosis', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 7.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 7.4, 0, 0, 0], [0.24, 1.6, 0.4, 4.2, 0, 0.2, 0], [0.5, 0.4, 0.4, 7.0, 0, 0, 0], [0.74, 0.4, 0.4, 7.4, 0, 0, 0], [1, 0.4, 0.4, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'Paired chondrification centres', 'Each vertebral body develops from paired chondrification centres, one on each side, which fuse in the midline in the sixth week. Each half is later ossified from a single primary centre.'],
    [0.24, 'Failure of formation', 'If one centre fails to form, only half a vertebral body develops: a hemivertebra. It is a wedge, tall on one side and missing on the other. A butterfly vertebra results when the two halves fail to join in the midline.'],
    [0.5, 'Failure of segmentation', 'A bar of bone can also join adjacent vertebrae on one side only, from a failure of segmentation, and stops growth on that side. The worst combination is a unilateral bar with hemivertebrae on the opposite side, which progresses rapidly.'],
    [0.74, 'Congenital scoliosis', 'The asymmetric growth produces a curve that worsens with spinal growth. Children need screening for associated anomalies of the kidneys and heart, as in VACTERL association, and MRI of the spinal cord for tethering or a split cord. Progressive curves are treated surgically early, by removing the hemivertebra or fusing a short segment.'],
  ],
  build(S) {
    const g = S.root, D = 44, N = 9;
    const bM = M(0xf0e6d6, { bump: 0.6 }), dM = M(0x9ac0e8, { bump: 0.3 });
    const items = [];
    for (let i = 0; i < N; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.34, 32), bM); g.add(b); items.push({ m: b, h: 0.34, k: 'v' }); if (i === 4) { const sh = new THREE.Shape(); sh.moveTo(-0.4, -0.02); sh.lineTo(0.4, -0.17); sh.lineTo(0.4, 0.17); sh.lineTo(-0.4, 0.02); sh.closePath(); const wg = new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); wg.translate(0, 0, -0.35); const w = new THREE.Mesh(wg, bM); g.add(w); items.push({ m: w, h: 0.0, k: 'w' }); } if (i < N - 1) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.14, 32), dM); g.add(d); items.push({ m: d, h: 0.14, k: 'd' }); } }
    const barM = M(0xf8e0b0, { em: 0x806020, emI: 0.3, fade: true }), bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.5), barM); g.add(bar);
    const cc = [-1, 1].map(sd => { const m = ellip(M(0xd8dcf0, { bump: 0.4 }), V(sd * 2.0, 0.0, 0), [0.25, 0.18, 0.25]); g.add(m); return m; });
    S.lab('Paired chondrification centres', () => cc[1].position, 0.02, 0.22, [44, -10]);
    S.lab('Hemivertebra: a wedge', V(-0.35, 0.0, 0.4), 0.24, 0.74, [-44, 10]);
    S.lab('Unilateral bar', () => bar.position, 0.52, 0.74, [44, 10]);
    S.lab('Curve grows with the spine', V(0, 1.6, 0.4), 0.76, 1, [44, -10]);
    return (t) => {
      const w = ss(t, 0.24, 0.36), barK = ss(t, 0.5, 0.58), curve = 0.16 * w + 0.12 * barK + 0.08 * ss(t, 0.74, 0.9);
      cc.forEach((m, i) => { const k = ss(t, 0.06, 0.2); m.position.set((i ? 1 : -1) * lerp(2.0, 0.2, k), 0, 0); m.visible = t < 0.24; });
      const tot = items.reduce((a, it) => a + (it.k === 'w' ? 0.2 * w : it.h), 0); let y = tot / 2, ang = 0, x = 0;
      const pts = [];
      items.forEach((it, j) => { const h = it.k === 'w' ? 0.2 * w : it.h; if (it.k === 'w') { it.m.visible = w > 0.02; it.m.scale.set(1, w + 0.01, 1); } const c = j / items.length - 0.5; const da = curve * Math.exp(-((c / 0.18) ** 2)) * 0.22; ang += da; x += Math.sin(ang) * h * 0.5; y -= Math.cos(ang) * h * 0.5; it.m.position.set(x, y, 0); it.m.rotation.z = -ang; x += Math.sin(ang) * h * 0.5; y -= Math.cos(ang) * h * 0.5; pts.push(it.m.position); });
      const mid = items[Math.floor(items.length / 2) + 2].m.position; bar.position.set(mid.x + 0.42, mid.y, 0); bar.rotation.z = -ang * 0.5; setOp(barM, barK);
    };
  },
};
