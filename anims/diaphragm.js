/* ---------- 22. Diaphragm */
import * as THREE from 'three';
import { Blobs, M, V, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e33';

export default {
  id: 'diaphragm', look: 'real', title: 'Development of the diaphragm', ch: 'Systemic embryology', dur: 48, poster: 0.5,
  cam: [0.4, -5.6, 2.2, 0, 0.3, 0], view: keyCam([[0, 0.4, -5.6, 2.2, 0, 0.3, 0], [0.2, 1.6, -5.2, 2.6, 0, 0.3, 0], [0.42, -1.2, -5.4, 2.0, 0, 0.3, 0], [0.62, 0.8, -5.2, 3.0, 0, 0.3, 0], [0.74, 8.4, 1.6, 3.6, 0, 1.2, 0], [0.88, 8.4, 1.0, 3.8, 0, 0.6, 0], [1, 0.6, -5.4, 2.6, 0, 0.1, 0]]),
  steps: [
    [0, 'Four components', 'Seen from below, the diaphragm is built from four parts: the septum transversum, the two pleuroperitoneal membranes, the dorsal mesentery of the oesophagus and muscle from the body wall.'],
    [0.14, 'Septum transversum (week 4)', 'A thick plate of mesoderm between the heart and the yolk stalk, the septum transversum, forms the anterior part. It becomes the central tendon. Behind it, two pericardioperitoneal canals still connect the thoracic and abdominal cavities.'],
    [0.3, 'Pleuroperitoneal membranes (weeks 5–7)', 'Folds of the posterolateral body wall grow medially and fuse with the septum transversum and the dorsal mesentery of the oesophagus. They close the pericardioperitoneal canals, the right one before the left.'],
    [0.46, 'Mesentery of the oesophagus and body wall', 'The dorsal mesentery of the oesophagus forms the median part and the crura. Muscle cells invade the membranes, and a rim of muscle from the body wall adds the peripheral part.'],
    [0.62, 'Descent and the phrenic nerve', 'The septum transversum first lies opposite the cervical segments, where it receives the phrenic nerve from C3, C4 and C5. As the back grows, the diaphragm descends to the lower thorax and drags the long phrenic nerves with it. That is why diaphragmatic irritation is felt as shoulder-tip pain.'],
    [0.86, 'Congenital diaphragmatic hernia', 'If a pleuroperitoneal canal stays open, usually on the left and posterolaterally, as a Bochdalek hernia, abdominal organs move into the thorax. They compress the developing lung, and pulmonary hypoplasia is the main cause of death. A Morgagni hernia passes through a small anterior gap beside the sternum.'],
  ],
  build(S) {
    const g = S.root, ST = 0xe3a86c, PPM = 0x5aa6e0, MES = 0x9b7fe0, WALL = 0xd06a6a;
    const D = new THREE.Group(); g.add(D);
    const mat = M(0xffffff, { vc: true, sheen: 0.2, rough: 0.5, bump: 0.3, side: THREE.DoubleSide }), B = new Blobs(76, mat, 2.0); D.add(B.mc);
    const oes = tube([V(0, 1.6, -0.5), V(0, 0, -0.5), V(-0.05, -0.9, -0.42)], 0.16, M(0xf2be45), 16); D.add(oes);
    const aorta = tube([V(0.15, 1.6, -0.95), V(0.1, 0, -0.95), V(0.08, -1.2, -0.92)], 0.14, M(0xd8434f), 16); D.add(aorta);
    const ivc = tube([V(-0.5, 1.4, 0.1), V(-0.5, 0, 0.05), V(-0.5, -1.1, 0.05)], 0.14, M(0x5b7fd8), 16); D.add(ivc);
    const nMat = M(0xf2d64a, { fade: true }), phr = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), nMat); g.add(m); return m; });
    const cord = new THREE.Group(); g.add(cord);
    const segs = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 20), M(0xe8e3d6, { fade: true })); m.position.set(0, 3.1 - i * 0.42, -1.55); cord.add(m); segs.push(m); }
    const sc = tube([V(0, 3.4, -1.55), V(0, -2.6, -1.55)], 0.09, M(0xf2d64a, { fade: true }), 8); cord.add(sc);
    const lungMat = M(0xf0a7a0, { fade: true, op: 0.75 }), lungs = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), lungMat); g.add(m); m.userData.s = s; return m; });
    const gutMat = M(0xf2be45, { fade: true }), herni = new THREE.Mesh(new THREE.BufferGeometry(), gutMat); g.add(herni);
    const st = { y: 0 };
    const W = (x, y, z) => V(x, y + st.y, z);
    S.lab('Septum transversum (central tendon)', () => W(0, 0, 0.55), 0.04, 0.62, [30, 30]);
    S.lab('Pericardioperitoneal canal', () => W(0.75, 0, -0.55), 0.14, 0.4, [36, -20]);
    S.lab('Pleuroperitoneal membrane', () => W(-0.8, 0, -0.5), 0.3, 0.62, [-40, 20]);
    S.lab('Dorsal mesentery of the oesophagus (crura)', () => W(0, 0, -0.6), 0.46, 0.62, [30, -30]);
    S.lab('Muscular body wall', () => W(-1.45, 0, 0.3), 0.5, 0.62, [-40, -20]);
    S.lab('Oesophagus', () => W(0, -0.7, -0.45), 0.04, 0.3, [-30, 26]);
    S.lab('Aorta', () => W(0.1, -0.9, -0.94), 0.06, 0.3, [30, 26]);
    S.lab('Inferior vena cava', () => W(-0.5, -0.8, 0.05), 0.08, 0.3, [-30, 20]);
    S.lab('C3, C4, C5', V(0, 2.25, -1.4), 0.64, 0.86, [30, -10]);
    S.lab('Phrenic nerve', () => V(0.9, lerp(1.2, 0.6, ss(S.t, 0.66, 0.84)), -0.6), 0.64, 0.86, [30, 0]);
    S.lab('Diaphragm descends', () => W(1.3, 0, 0.3), 0.66, 0.84, [30, 20]);
    S.lab('Bochdalek hernia (left)', () => W(0.75, 0, -0.55), 0.88, 1, [36, -20]);
    S.lab('Hypoplastic left lung', () => lungs[1].position, 0.9, 1, [36, -20]);
    let last = -1;
    return (t) => {
      const k1 = ss(t, 0.1, 0.22), pR = ss(t, 0.3, 0.42), pL = ss(t, 0.34, 0.5) * (t > 0.86 ? 1 - ss(t, 0.86, 0.9) : 1), mes = ss(t, 0.44, 0.54), wall = ss(t, 0.48, 0.6);
      st.y = lerp(2.2, 0, ss(t, 0.66, 0.84)) * win(t, 0.62, 1.2, 0.04);
      D.position.y = st.y;
      const key = Math.round(t * 600);
      if (key !== last) {
        last = key; B.begin();
        // rim of body wall (thin early, thicker muscle later)
        for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, rx = 1.55, rz = 1.15; B.add(V(Math.cos(a) * rx, 0, Math.sin(a) * rz), [0.16 + 0.12 * wall, 0.1, 0.16 + 0.12 * wall], WALL); }
        // septum transversum: anterior crescent
        if (k1 > 0.04) for (let i = 0; i <= 8; i++) { const x = -1.15 + 2.3 * i / 8; B.add(V(x, 0, lerp(0.55, 0.35, Math.abs(x) / 1.2) * 1.0 + 0.05), [0.45 * k1 + 0.05, 0.1, 0.42 * k1 + 0.05], ST); }
        if (k1 > 0.04) B.add(V(0, 0, 0.15), [0.9 * k1 + 0.05, 0.1, 0.45 * k1 + 0.05], ST);
        // dorsal mesentery around the oesophagus
        B.add(V(0, 0, -0.6), [0.22 + 0.12 * mes, 0.1, 0.4 + 0.1 * mes], MES);
        // pleuroperitoneal membranes grow medially from the posterolateral wall
        for (const [s, k] of [[-1, pR], [1, pL]]) for (let i = 0; i <= 4; i++) { const u = i / 4; if (k < 0.03 || u > k) continue; B.add(V(s * lerp(1.35, 0.42, u), 0, lerp(-0.7, -0.4, u)), [0.3, 0.1, 0.36], PPM); }
        B.end();
      }
      // vertebral column and phrenic nerves shown when the diaphragm descends
      const show = win(t, 0.62, 0.86); segs.forEach(m => setOp(m.material, show)); setOp(sc.material, show); setOp(nMat, show);
      if (show > 0.01) for (const [i, s] of [[0, -1], [1, 1]]) reTube(phr[i], [V(s * 0.25, 2.25, -1.4), V(s * 0.9, lerp(2.0, 1.2, ss(t, 0.66, 0.84)), -0.7), V(s * 0.95, st.y + 0.12, -0.1)], 0.025, 24);
      phr.forEach(m => { m.visible = show > 0.01; });
      // hernia: gut loop rising through the left canal, lung squeezed
      const h = ss(t, 0.88, 0.96); setOp(gutMat, h); herni.visible = h > 0.01;
      if (herni.visible) reTube(herni, [V(0.9, -0.8, -0.3), V(0.78, -0.1, -0.55), V(0.75, 0.5 * h + 0.1, -0.5), V(0.55, 0.9 * h, -0.35), V(0.35, 0.3, -0.2)], 0.14, 40);
      setOp(lungMat, ss(t, 0.86, 0.9) * 0.75);
      lungs.forEach(m => { const s = m.userData.s; m.position.set(s * 0.8, 1.0, -0.2); m.scale.set(s > 0 ? lerp(0.55, 0.3, h) : 0.55, s > 0 ? lerp(0.75, 0.45, h) : 0.75, 0.45); });
    };
  },
};
