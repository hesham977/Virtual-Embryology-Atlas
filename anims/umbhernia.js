/* ---------- 240. Umbilical hernia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';

export default {
  id: 'umbhernia', look: 'real', title: 'Umbilical hernia in infants', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.55,
  cam: [3.6, 1.0, 3.6, 0, 0, 0], view: keyCam([[0, 3.6, 1.0, 3.6, 0, 0, 0], [0.24, 3.0, 2.2, 2.6, 0, 0, 0], [0.5, 4.0, 0.4, 2.4, 0.4, 0, 0], [0.74, 3.6, 1.0, 3.6, 0, 0, 0], [1, 3.6, 1.0, 3.6, 0, 0, 0]]),
  steps: [
    [0, 'The umbilical ring', 'After the midgut returns from the physiological hernia in the tenth week, the umbilical cord passes through a ring in the linea alba. At birth the umbilical vessels and the remnants of the allantois and vitelline duct pass through it.'],
    [0.24, 'Closure after birth', 'After the cord separates, the umbilical arteries contract, fibrous tissue forms and the ring closes, reinforced by the umbilical fascia. If closure is incomplete, a gap in the linea alba remains.'],
    [0.5, 'A hernia covered by skin', 'Bowel or omentum pushes through the defect, forming a soft swelling that bulges when the baby cries and reduces easily. Unlike an omphalocele, the sac is covered by normal skin and the gut developed normally. It is common, especially in preterm babies, in children of African descent, and in Down syndrome and congenital hypothyroidism.'],
    [0.74, 'Natural closure', 'Most close on their own by four or five years, and complications are rare. Surgical repair is offered if the defect persists beyond that age, is very large, or if the hernia becomes incarcerated. Strapping coins over the umbilicus does not help.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ring = (r) => { const s = new THREE.Shape(); s.moveTo(-1.8, -1.8); s.lineTo(1.8, -1.8); s.lineTo(1.8, 1.8); s.lineTo(-1.8, 1.8); const h = new THREE.Path(); h.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false, curveSegments: 32 }); };
    const awM = M(0xc8807a, { bump: 0.6 }), aw = new THREE.Mesh(ring(0.5), awM); aw.position.z = -0.25; g.add(aw);
    const skM = M(0xe8c0a8, { bump: 0.4, op: 0.8, fade: true, side: THREE.DoubleSide }), sk = new THREE.Mesh(new THREE.SphereGeometry(0.55, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), skM); sk.rotation.x = Math.PI / 2; g.add(sk);
    const skin = new THREE.Mesh(ring(0.55), M(0xe8c0a8, { bump: 0.4, op: 0.35, fade: true })); skin.position.z = 0.02; skin.scale.z = 0.2; g.add(skin);
    const cdM = M(0xe8e0f0, { bump: 0.3, fade: true }), cd = tube([V(0, 0, -0.4), V(0, 0, 0.6), V(0.2, 0.4, 1.6)], 0.32, cdM, 20); g.add(cd);
    const bwM = M(0xd8908a, { bump: 0.5 }), bw = tube([V(-0.6, -0.3, -0.7), V(-0.2, -0.1, -0.3), V(0, 0, 0.25), V(0.2, 0.1, -0.3), V(0.6, 0.3, -0.7)], 0.17, bwM, 40); g.add(bw);
    S.lab('Umbilical ring in the linea alba', V(0.5, 0.0, 0.1), 0.02, 0.24, [44, 10]);
    S.lab('Ring fails to close', V(0.5, 0.0, 0.1), 0.26, 0.5, [44, 10]);
    S.lab('Bowel under normal skin', V(0, 0, 0.5), 0.52, 0.74, [44, -10]);
    S.lab('Most close by 4 to 5 years', V(0, 0, 0.1), 0.78, 1, [44, -10]);
    let lastR = -1;
    return (t) => {
      setOp(cdM, 1 - ss(t, 0.18, 0.26)); const bul = ss(t, 0.48, 0.58) * (1 - ss(t, 0.8, 0.92)); setOp(skM, 0.8 * bul); sk.scale.set(1, 1, 1).multiplyScalar(0.3 + 0.7 * bul); sk.scale.y = 0.3 + 0.9 * bul;
      bw.position.z = -0.4 + 0.4 * bul; bw.visible = bul > 0.02;
      const r = Math.round((0.5 - 0.2 * ss(t, 0.24, 0.32) * 0 - 0.45 * ss(t, 0.84, 0.94)) * 40) / 40; if (r !== lastR) { lastR = r; aw.geometry.dispose(); aw.geometry = ring(Math.max(0.05, r)); }
    };
  },
};
