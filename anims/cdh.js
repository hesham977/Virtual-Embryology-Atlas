/* ---------- 66. Congenital diaphragmatic hernia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e25';

export default {
  id: 'cdh', look: 'real', title: 'Congenital diaphragmatic hernia', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.5,
  cam: [0.6, 0.6, 7.4, 0, 0.2, 0], view: keyCam([[0, 0.6, 1.0, 7.6, 0, 0.2, 0], [0.2, 2.6, -0.6, 6.0, 0.6, -0.2, -0.4], [0.4, 0.4, 0.6, 7.2, 0.3, 0.6, 0], [0.62, -2.2, 0.8, 6.4, 0, 0.6, 0], [0.82, 0.8, 0.6, 7.4, 0, 0.2, 0], [1, 0.6, 1.0, 7.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Closing the pericardioperitoneal canals', 'The diaphragm forms from the septum transversum, the pleuroperitoneal membranes, dorsal mesentery of the oesophagus and muscle from the body wall. The pleuroperitoneal membranes close the canals between the chest and abdomen by about week 7, the left one later than the right.'],
    [0.2, 'A posterolateral defect', 'If a pleuroperitoneal membrane fails to close its canal, a posterolateral defect remains, the foramen of Bochdalek. About 85 percent are on the left. It occurs in about 1 in 2,500 to 3,000 births.'],
    [0.4, 'Herniation of the gut', 'When the intestines return from the umbilical cord around week 10, loops of bowel, the stomach, spleen and sometimes the liver pass through the defect into the chest. They push the heart to the opposite side.'],
    [0.62, 'Pulmonary hypoplasia', 'The herniated organs compress the developing lungs, which have fewer airways and alveoli and abnormal, muscular pulmonary arteries. After birth the baby has severe respiratory distress, a scaphoid abdomen, bowel sounds in the chest and persistent pulmonary hypertension.'],
    [0.82, 'Management', 'The diagnosis is usually made on prenatal ultrasound. The baby is ventilated gently and stabilised, and the viscera are returned to the abdomen and the defect closed once the pulmonary hypertension has settled. Outcome depends on the degree of lung hypoplasia.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const rib = M(0xeadfcf, { bump: 0.5, op: 0.5, fade: true }); for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.06, 8, 40, Math.PI * 1.6), rib); r.position.set(0, 2.2 - i * 0.45, 0); r.rotation.set(Math.PI / 2, 0, Math.PI * 0.7); r.scale.set(1, 0.7, 1); g.add(r); }
    const lM = M(0xd89494, { bump: 0.6, op: 0.85 }), lR = ellip(lM, V(-0.95, 1.3, 0), [0.65, 1.0, 0.6]), lL = ellip(lM, V(), [0.6, 0.95, 0.55]); g.add(lR, lL);
    const ht = ellip(M(0x9c3438, { bump: 0.5 }), V(), [0.6, 0.65, 0.55]); g.add(ht);
    const diM = M(0xb04a4e, { bump: 0.6, side: THREE.DoubleSide }), dia = new THREE.Mesh(new THREE.SphereGeometry(1.75, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.6), diM); dia.position.set(0, -0.5, 0); dia.scale.set(1, 0.45, 0.75); g.add(dia);
    const holeM = M(0x1a0a0c, { flat: true, fade: true }), hole = ellip(holeM, V(0.85, 0.12, -0.55), [0.38, 0.06, 0.3]); g.add(hole);
    const lv = ellip(M(0x7a2a24, { bump: 0.6 }), V(-0.6, -0.9, 0), [1.0, 0.45, 0.7]); g.add(lv);
    const st = ellip(M(0xd48474, { bump: 0.5 }), V(), [0.42, 0.32, 0.3]); g.add(st);
    const bwM = M(0xd88a7a, { bump: 0.5, coat: 0.9 }), bw = new THREE.Mesh(new THREE.BufferGeometry(), bwM); g.add(bw);
    S.lab('Diaphragm', V(-1.2, -0.2, 0.6), 0, 0.2, [-44, 10]);
    S.lab('Lungs', V(-1.2, 1.6, 0.5), 0, 0.2, [-44, -10]);
    S.lab('Heart', V(0.2, 1.0, 0.6), 0, 0.4, [44, -10]);
    S.lab('Foramen of Bochdalek (left posterolateral)', V(0.85, 0.12, -0.4), 0.2, 0.4, [44, 10]);
    S.lab('Bowel and stomach in the chest', V(0.9, 1.0, 0.3), 0.42, 0.82, [44, -10]);
    S.lab('Heart pushed to the right', V(-0.2, 1.0, 0.6), 0.44, 0.62, [-44, -20]);
    S.lab('Hypoplastic left lung', V(0.95, 1.8, -0.2), 0.62, 0.82, [44, -20]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), her = ss(t, 0.4, 0.54) * (1 - ss(t, 0.86, 0.96)), hyp = ss(t, 0.56, 0.7) * (1 - 0.3 * ss(t, 0.9, 1));
      setOp(holeM, ss(t, 0.2, 0.26) * (1 - ss(t, 0.94, 0.99)));
      ht.position.set(lerp(0.3, -0.45, her), 0.9, 0.4); lL.position.set(0.95, lerp(1.3, 1.7, her), lerp(0, -0.25, her)); lL.scale.set(0.6 * (1 - 0.5 * hyp), 0.95 * (1 - 0.5 * hyp), 0.55 * (1 - 0.45 * hyp));
      lR.scale.set(0.65 * (1 - 0.2 * hyp), 1.0 * (1 - 0.15 * hyp), 0.6);
      st.position.set(lerp(0.9, 0.75, her), lerp(-0.95, 0.75, her), lerp(0.0, -0.1, her));
      if (key !== last) {
        last = key; const pts = [];
        for (let i = 0; i <= 50; i++) { const u = i / 50, a = i * 0.7, r = 0.35 + 0.1 * Math.sin(i * 0.4); const below = V(0.3 + r * Math.cos(a) * 1.2, -1.1 - u * 0.9, 0.3 + r * Math.sin(a)), above = V(0.85 + r * Math.cos(a) * 0.9, 1.1 - u * 1.0, -0.05 + r * Math.sin(a) * 0.8); const k = Math.min(1, her * 1.4 - u * 0.4); pts.push(below.lerp(above, Math.max(0, k))); }
        reTube(bw, pts, 0.1, 300);
      }
    };
  },
};
