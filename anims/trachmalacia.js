/* ---------- 256. Tracheomalacia */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e34';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e34';

export default {
  id: 'trachmalacia', look: 'real', title: 'Tracheomalacia', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.6,
  cam: [2.6, 1.6, 4.4, 0, 0.3, 0], view: keyCam([[0, 2.6, 1.6, 4.4, 0, 0.3, 0], [0.24, 0.2, 3.8, 1.6, 0, 0.6, 0], [0.5, 0.2, 3.8, 1.6, 0, 0.6, 0], [0.74, 2.6, 1.0, 4.2, 0, 0.0, 0], [1, 2.6, 1.6, 4.4, 0, 0.3, 0]]),
  steps: [
    [0, 'Cartilage keeps the trachea open', 'Mesenchyme around the trachea, derived from splanchnic mesoderm, forms 16 to 20 C-shaped rings of cartilage. The open back of each ring is closed by the trachealis muscle and a membranous wall, which lies against the oesophagus.'],
    [0.24, 'A soft, floppy trachea', 'In tracheomalacia the cartilage rings are soft or too short and the posterior membranous wall is wide. The normal ratio of cartilage to membrane, about four to one, falls toward two to one, so the trachea is shaped more like a crescent than a C.'],
    [0.5, 'Collapse on breathing out', 'During expiration and coughing, pressure outside the trachea rises and the floppy wall collapses inward, narrowing the airway. This causes a harsh, barking cough, expiratory wheeze, noisy breathing that worsens with crying or feeding and, in severe cases, cyanotic dying spells.'],
    [0.74, 'Causes and treatment', 'Primary tracheomalacia is a developmental weakness. It is very common after repair of oesophageal atresia, and can follow compression by a vascular ring or enlarged heart. Most children improve as the cartilage stiffens over the first two years; severe cases need aortopexy, posterior tracheopexy, airway stents or ventilation.'],
  ],
  build(S) {
    const g = S.root, D = 44, N = 12;
    const cM = M(0xf4eee4, { bump: 0.4 }), memM = M(0xd89080, { bump: 0.5, side: THREE.DoubleSide });
    const rings = [...Array(N)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.07, 10, 40, Math.PI * 1.55), cM); m.rotation.set(Math.PI / 2, 0, Math.PI * 0.72); m.position.y = 1.6 - i * 0.28; g.add(m); return m; });
    const mem = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 3.3, 30, 1, true, Math.PI * 0.72, Math.PI * 0.56), memM); mem.position.y = 0.06; g.add(mem);
    const oe = tube([V(0, 2.0, -0.75), V(0, -1.8, -0.75)], 0.3, M(0xc87868, { bump: 0.5 }), 10); g.add(oe);
    const air = new Flow(g, [V(0, -1.8, 0), V(0, 0.2, 0), V(0, 2.2, 0)], 18, 0xbfe6ff, 0.05, 0.8);
    S.lab('C-shaped cartilage ring', V(0.4, 1.6, 0.2), 0.02, 0.24, [44, -10]);
    S.lab('Posterior membranous wall and trachealis', V(0, 1.0, -0.4), 0.02, 0.5, [-44, -10]);
    S.lab('Short, soft cartilage: wide membrane', V(0.3, 1.3, 0.2), 0.26, 0.5, [44, -10]);
    S.lab('Wall collapses in expiration', V(0, 0.2, -0.1), 0.52, 0.74, [44, 10]);
    S.lab('Oesophagus behind', V(0, 0.0, -0.75), 0.76, 1, [-44, 10]);
    return (t) => {
      const s = t * D, soft = ss(t, 0.26, 0.38) * (1 - 0.6 * ss(t, 0.84, 0.96)), exp = win(t, 0.5, 0.76) * (0.5 + 0.5 * Math.sin(s * 2.2));
      rings.forEach((m, i) => { m.geometry.dispose(); m.geometry = new THREE.TorusGeometry(0.4, 0.07, 10, 40, Math.PI * (1.55 - 0.35 * soft)); m.rotation.z = Math.PI * (0.72 + 0.175 * soft); m.scale.set(1, 1 - 0.45 * exp * soft, 1); });
      mem.scale.set(1, 1, 1 - 0.7 * exp * soft); air.update(s, 1 - 0.6 * exp * soft);
    };
  },
};
