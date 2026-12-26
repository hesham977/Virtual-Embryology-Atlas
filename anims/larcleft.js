/* ---------- 255. Laryngotracheo-oesophageal cleft */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e33';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e33';

export default {
  id: 'larcleft', look: 'real', title: 'Laryngotracheo-oesophageal cleft', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.6,
  cam: [3.0, 0.8, 4.6, 0, 0.6, 0], view: keyCam([[0, 3.0, 0.8, 4.6, 0, 0.6, 0], [0.24, 2.6, 0.4, 3.2, 0, 0.8, 0], [0.5, 0.2, 3.6, 2.6, 0, 1.0, 0], [0.74, 3.0, 0.8, 4.2, 0, 0.6, 0], [1, 3.0, 0.8, 4.6, 0, 0.6, 0]]),
  steps: [
    [0, 'Separating airway from gut', 'The respiratory diverticulum grows from the ventral wall of the foregut. Tracheoesophageal folds grow in from the sides and fuse into the tracheoesophageal septum, separating the trachea in front from the oesophagus behind, starting caudally and moving upward toward the larynx.'],
    [0.24, 'Incomplete fusion at the top', 'The last part to fuse is the posterior wall of the larynx, between the arytenoids and the cricoid lamina. If fusion stops short, a cleft remains between the larynx or trachea and the oesophagus. Its length defines the type: type 1 above the vocal folds, type 2 into the cricoid, type 3 into the cervical trachea and type 4 into the thoracic trachea.'],
    [0.5, 'Milk enters the airway', 'Feeds and saliva spill through the cleft into the airway, causing coughing and choking with feeds, cyanotic episodes, stridor and recurrent aspiration pneumonia. A small cleft may be missed for years.'],
    [0.74, 'Diagnosis and repair', 'Diagnosis needs direct laryngoscopy and bronchoscopy, with the arytenoids parted to see the cleft. Clefts are associated with oesophageal atresia, VACTERL and Opitz G syndrome. Short clefts are repaired endoscopically; long ones need open surgery, often with tracheostomy and gastrostomy.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const trM = M(0xe8d0c0, { bump: 0.4, op: 0.85, fade: true }), tr = tube([V(0, 2.4, 0.25), V(0, -1.4, 0.25)], 0.22, trM, 20); g.add(tr);
    const rgM = M(0xf4eee4, { bump: 0.3 }); [...Array(10)].forEach((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.035, 6, 24, Math.PI * 1.4), rgM); m.rotation.set(Math.PI / 2, 0, Math.PI * 0.8); m.position.set(0, 1.4 - 0.3 * i, 0.25); g.add(m); });
    const lx = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.7, 28, 1, true), M(0xf0e6d6, { bump: 0.4, side: THREE.DoubleSide })); lx.position.set(0, 2.1, 0.2); g.add(lx);
    const oeM = M(0xc87868, { bump: 0.5, op: 0.85, fade: true }), oe = tube([V(0, 2.4, -0.3), V(0, -1.6, -0.3)], 0.2, oeM, 20); g.add(oe);
    const sM = M(0xd8a898, { bump: 0.4, side: THREE.DoubleSide }), sep = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 1, 1, 1), sM); sep.rotation.y = Math.PI / 2; g.add(sep);
    const ml = new Flow(g, [V(0, 2.8, -0.3), V(0, 2.0, -0.25), V(0, 1.4, 0.0), V(0, 0.6, 0.25), V(0, -0.6, 0.25)], 16, 0xfff4e0, 0.05, 0.6);
    S.lab('Tracheoesophageal septum fuses upward', V(0.1, 0.4, -0.02), 0.02, 0.24, [44, 10]);
    S.lab('Larynx', V(0.3, 2.1, 0.3), 0.02, 0.24, [44, -10]);
    S.lab('Cleft between larynx, trachea and oesophagus', V(0, 1.5, -0.02), 0.26, 0.74, [44, -10]);
    S.lab('Feeds spill into the airway', V(0, 0.6, 0.3), 0.52, 0.74, [-44, 10]);
    S.lab('Endoscopic or open repair', V(0, 1.5, -0.02), 0.78, 1, [44, -10]);
    return (t) => {
      const s = t * D, cl = ss(t, 0.26, 0.4) * (1 - ss(t, 0.8, 0.92)), top = lerp(2.4, 0.8, cl) * 1, bot = -1.4;
      sep.scale.y = top - bot; sep.position.set(0, (top + bot) / 2, -0.02); setOp(trM, 0.85); setOp(oeM, 0.85); ml.update(s, win(t, 0.5, 0.78));
    };
  },
};
