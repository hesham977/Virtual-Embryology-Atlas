/* ---------- 240. Umbilical hernia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';
import { skinMat } from './_kit.js?v=e20';

export default {
  id: 'umbhernia', look: 'real', title: 'Umbilical hernia in infants', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.55,
  cam: [2.86, 1.3, 4.94, 0.0, 0.0, -0.3], view: keyCam([[0.0, 2.86, 1.3, 4.94, 0.0, 0.0, -0.3], [0.24, 1.3, 1.04, 3.38, 0.0, 0.0, -0.2], [0.5, 3.38, 0.52, 2.6, 0.0, 0.0, 0.0], [0.74, 2.86, 1.3, 4.68, 0.0, 0.0, -0.3], [1.0, 2.86, 1.3, 4.94, 0.0, 0.0, -0.3]]),
  steps: [
    [0, 'The umbilical ring', 'After the midgut returns from the physiological hernia in the tenth week, the umbilical cord passes through a ring in the linea alba. At birth the umbilical vessels and the remnants of the allantois and vitelline duct pass through it.'],
    [0.24, 'Closure after birth', 'After the cord separates, the umbilical arteries contract, fibrous tissue forms and the ring closes, reinforced by the umbilical fascia. If closure is incomplete, a gap in the linea alba remains.'],
    [0.5, 'A hernia covered by skin', 'Bowel or omentum pushes through the defect, forming a soft swelling that bulges when the baby cries and reduces easily. Unlike an omphalocele, the sac is covered by normal skin and the gut developed normally. It is common, especially in preterm babies, in children of African descent, and in Down syndrome and congenital hypothyroidism.'],
    [0.74, 'Natural closure', 'Most close on their own by four or five years, and complications are rare. Surgical repair is offered if the defect persists beyond that age, is very large, or if the hernia becomes incarcerated. Strapping coins over the umbilicus does not help.'],
  ],
  build(S) {
    const g = S.root, D = 44, RR = 2.6;
    const shell = (r, t0, t1, mat, h = 3.2) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true, t0, t1 - t0), mat); m.position.z = -RR; g.add(m); return m; };
    const skM = skinMat({ op: 0.45, fade: true, side: THREE.DoubleSide }), skin = shell(RR, -0.55, 0.55, skM);
    const muM = M(0xa83a40, { bump: 0.9, side: THREE.DoubleSide }); shell(RR - 0.12, -0.42, -0.07, muM, 3.0); shell(RR - 0.12, 0.07, 0.42, muM, 3.0);
    const laM = M(0xf2ece0, { bump: 0.4, side: THREE.DoubleSide }); shell(RR - 0.1, -0.07, 0.07, laM, 3.0);
    const fsM = M(0xe8dcc8, { op: 0.5, fade: true, side: THREE.DoubleSide }); shell(RR - 0.22, -0.5, 0.5, fsM, 3.1);
    const rgM = M(0x2a0c10, {}), ring = new THREE.Mesh(new THREE.CircleGeometry(1, 40), rgM); ring.position.set(0, 0, -0.095); g.add(ring);
    const rimM = M(0xfaf4ea, { bump: 0.3 }), rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 40), rimM); rim.position.set(0, 0, -0.1); g.add(rim);
    const cdM = M(0xe8e0f0, { bump: 0.3, fade: true }), cd = tube([V(0, 0, -0.4), V(0, 0, 0.5), V(0.2, 0.5, 1.6)], 0.28, cdM, 20); g.add(cd);
    const dmM = skinMat({ op: 0.75, fade: true }), dome = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), dmM); dome.rotation.x = Math.PI / 2; g.add(dome);
    const bwM = M(0xd8908a, { bump: 0.5 }), bw = tube([V(-0.7, -0.3, -0.8), V(-0.2, -0.1, -0.3), V(0, 0, 0.2), V(0.2, 0.1, -0.3), V(0.7, 0.3, -0.8)], 0.15, bwM, 40); g.add(bw);
    S.lab('Umbilical ring in the linea alba', V(0.3, 0.0, 0.0), 0.02, 0.24, [44, 10]);
    S.lab('Rectus abdominis', V(-0.7, 0.9, -0.1), 0.02, 0.5, [-44, -10]);
    S.lab('Ring fails to close', V(0.3, 0.0, 0.0), 0.26, 0.5, [44, 10]);
    S.lab('Bowel under normal skin', V(0, 0.2, 0.45), 0.52, 0.74, [44, -10]);
    S.lab('Most close by 4 to 5 years', V(0, 0, 0.05), 0.78, 1, [44, -10]);
    return (t) => {
      setOp(cdM, 1 - ss(t, 0.18, 0.26)); const r = 0.35 * (1 - 0.35 * ss(t, 0.18, 0.28) * (1 - ss(t, 0.3, 0.4))) * (1 - 0.9 * ss(t, 0.84, 0.94)) + 0.02;
      ring.scale.setScalar(r); rim.scale.setScalar(r); rim.geometry.parameters; const bul = ss(t, 0.48, 0.58) * (1 - ss(t, 0.8, 0.92));
      setOp(dmM, 0.75 * bul); dome.scale.set(0.42, 0.42, 0.5 * bul + 0.01); dome.visible = bul > 0.02; bw.position.z = -0.45 + 0.45 * bul; bw.visible = bul > 0.02;
      setOp(skM, 0.45); setOp(fsM, 0.5);
    };
  },
};
