/* ---------- 8. Lungs: from lung bud to bronchial tree */
import * as THREE from 'three';
import { M, V, ball, lerp, makeTree, rnd, setOp, splitDirs, ss } from '../anim.js?v=e61';

export default {
  id: 'lungs', look: 'real', title: 'Respiratory system: lung bud to bronchial tree', ch: 'Systemic embryology', dur: 42, poster: 0.9,
  cam: [0.6, 0.0, 5.2, 0, -0.5, 0], view: (t) => { const a = -0.3 + t * 1.1; return [Math.sin(a) * 5.2, lerp(0.4, 0, t), Math.cos(a) * 5.2, 0, lerp(0.1, -0.7, ss(t, 0.2, 0.6)), 0]; },
  steps: [
    [0, 'Respiratory diverticulum (week 4)', 'A groove in the ventral wall of the foregut deepens into the respiratory (laryngotracheal) diverticulum, or lung bud. Its endoderm forms the epithelium of the larynx, trachea, bronchi and alveoli; the surrounding splanchnic mesoderm forms cartilage, muscle and connective tissue.'],
    [0.14, 'Tracheoesophageal septum', 'Tracheoesophageal folds fuse into a septum that separates the dorsal oesophagus from the ventral trachea and lung buds. Incomplete separation causes oesophageal atresia with tracheoesophageal fistula.'],
    [0.26, 'Bronchial buds (week 5)', 'The end of the trachea divides into two bronchial buds, the future main bronchi. The right one is larger and more vertical, which is why inhaled objects usually enter the right main bronchus.'],
    [0.4, 'Lobar bronchi: three on the right, two on the left', 'The right bud forms three secondary (lobar) bronchi and the left bud two, matching the lobes of each lung. The lungs grow into the pericardioperitoneal canals, the future pleural cavities.'],
    [0.54, 'Segmental bronchi (week 7)', 'Each lobar bronchus branches into tertiary (segmental) bronchi: ten on the right and eight to ten on the left, the basis of the bronchopulmonary segments.'],
    [0.66, 'Pseudoglandular period (weeks 5–17)', 'Branching continues: by week 17 all conducting airways down to the terminal bronchioles have formed. There are no alveoli yet, so a fetus born now cannot breathe.'],
    [0.82, 'Canalicular, saccular and alveolar periods', 'Weeks 16–26: respiratory bronchioles and capillaries form. Week 26 to birth: terminal sacs (primitive alveoli), type I cells and surfactant-producing type II cells. Alveoli keep forming until about 8 years. Lack of surfactant in preterm infants causes respiratory distress syndrome.'],
  ],
  build(S) {
    const g = S.root;
    const eso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 3.2, 32), M(0xe2b04a)); eso.position.set(0, 0.2, -0.35); g.add(eso);
    const ph = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), M(0xe2b04a)); ph.scale.set(0.55, 0.35, 0.45); ph.position.set(0, 1.85, -0.15); g.add(ph);
    const sepMat = M(0xe0d2c0, { fade: true }), sep = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.3), sepMat); g.add(sep);
    const Rr = rnd(17), TOP = V(0, 1.55, 0.05), dirs = [];
    const tree = makeTree((add) => {
      const tr = add(TOP, V(0, -1, 0), 1.25, 0.13, 0.02, 0.2, 0, null); tr.color = 0xf6d36b;
      const tip = TOP.clone().add(V(0, -1.25, 0));
      const R = add(tip, V(-0.45, -1, 0.05), 0.55, 0.095, 0.26, 0.36, 1, tr), L = add(tip, V(0.85, -0.7, 0.0), 0.62, 0.09, 0.26, 0.36, 1, tr);
      R.color = L.color = 0xf3c54e;
      const lob = [[R, V(-1, 0.35, 0.1)], [R, V(-0.7, -0.55, 0.45)], [R, V(-0.3, -1, -0.2)], [L, V(1, 0.3, 0.05)], [L, V(0.45, -1, -0.15)]];
      let gen = [];
      for (const [p, d] of lob) { const b = add(tip.clone().addScaledVector(p.dir, p.len), d, 0.42, 0.07, 0.4, 0.5, 2, p); b.color = 0xf0b24a; gen.push(b); }
      const W = [[0.54, 0.63], [0.63, 0.72], [0.71, 0.8], [0.79, 0.88], [0.86, 0.95]];
      let len = 0.33, r = 0.052;
      for (let lv = 0; lv < W.length; lv++) {
        const next = [];
        for (const b of gen) {
          const e = b.p0.clone().addScaledVector(b.dir, b.len), out = e.clone().sub(TOP.clone().add(V(0, -1.25, 0))).normalize();
          const base = b.dir.clone().lerp(out, 0.3).normalize();
          for (const d of splitDirs(base, 0.48 + Rr() * 0.2, Rr() * Math.PI)) { const c = add(e, d, len * (0.85 + Rr() * 0.3), r, W[lv][0] + Rr() * 0.02, W[lv][1], 3 + lv, b); c.color = [0xeea24a, 0xec9447, 0xe98745, 0xe57b46, 0xe06f48][lv]; next.push(c); }
        }
        gen = next; len *= 0.74; r *= 0.78;
      }
    });
    g.add(tree.group);
    const mesMat = M(0xf0a7a0, { op: 0.16, rough: 0.8, fade: true });
    const lungs = [-1, 1].map(sg => { const m = ball(1, mesMat); m.position.set(sg * 0.95, -0.75, 0); g.add(m); return m; });
    const br = tree.br;
    S.lab('Foregut (pharynx)', () => ph.position.clone().add(V(0.4, 0.1, 0)), 0, 0.3, [30, -24]);
    S.lab('Respiratory diverticulum (lung bud)', () => tree.end(br[0], ss(S.t, 0.02, 0.2)), 0.02, 0.24, [30, 20]);
    S.lab('Oesophagus', () => V(0.15, -0.6, -0.35), 0.14, 1, [-34, 30]);
    S.lab('Trachea', () => V(0, 0.9, 0.12), 0.16, 1, [30, -20]);
    S.lab('Tracheoesophageal septum', () => sep.position.clone(), 0.14, 0.4, [-30, -26]);
    S.lab('Bronchial buds', () => tree.end(br[1], 0.8), 0.27, 0.4, [-34, 0]);
    S.lab('Right main bronchus', () => tree.end(br[1], 0.5), 0.4, 0.66, [-36, -10]);
    S.lab('Left main bronchus', () => tree.end(br[2], 0.5), 0.4, 0.66, [36, -10]);
    S.lab('Lobar bronchi (3 right)', () => tree.end(br[4], 0.6), 0.44, 0.66, [-36, 20]);
    S.lab('Lobar bronchi (2 left)', () => tree.end(br[6], 0.6), 0.44, 0.66, [36, 26]);
    S.lab('Segmental bronchi', () => tree.end(br[8], 0.8), 0.56, 0.74, [36, -20]);
    S.lab('Terminal bronchioles', () => tree.end(br[br.length - 3], 1), 0.84, 1, [36, 20]);
    S.lab('Splanchnic mesoderm (lung)', () => lungs[1].position.clone().add(V(0.6, 0.4, 0.3)), 0.5, 1, [30, -30]);
    return (t) => {
      tree.update(t);
      const sk = ss(t, 0.12, 0.26); sep.visible = t > 0.12; setOp(sepMat, 1 - ss(t, 0.36, 0.42)); sep.scale.set(1, Math.max(0.01, sk * 1.1), 1); sep.position.set(0, 1.1 - 0.55 * sk, -0.15);
      const k = ss(t, 0.36, 0.95); lungs.forEach((m, i) => { const sz = i ? 0.9 : 1.06; m.scale.set(lerp(0.35, 1.05, k) * sz, lerp(0.45, 1.35, k) * (i ? 0.97 : 1), lerp(0.35, 0.85, k) * sz); m.position.set((i ? 1 : -1) * lerp(0.5, 1.1, k), lerp(-0.15, -0.8, k), 0); });
      setOp(mesMat, ss(t, 0.3, 0.45));
    };
  },
};
