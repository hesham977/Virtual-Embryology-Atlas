/* ---------- 248. Development of the thymus */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e20';
import { R, dots } from './_kit.js?v=e20';

export default {
  id: 'thymus', look: 'real', title: 'Development of the thymus', ch: 'Systemic embryology', sys: 'Head and neck', dur: 46, poster: 0.62,
  cam: [2.6, 0.4, 6.0, 0, 0.0, 0], view: keyCam([[0, 2.6, 0.4, 6.0, 0, 0.4, 0], [0.24, 2.0, 0.4, 5.2, 0, 0.0, 0], [0.5, 1.4, 0.0, 5.4, 0, -0.8, 0], [0.74, 1.0, -0.4, 4.4, 0, -1.2, 0], [1, 2.6, 0.4, 6.0, 0, 0.0, 0]]),
  steps: [
    [0, 'From the third pharyngeal pouch', 'The thymus arises in the sixth week from the ventral part of the third pharyngeal pouch on each side, whose endoderm expresses FOXN1. The dorsal part of the same pouch forms the inferior parathyroid gland. Neural crest mesenchyme surrounds the primordium and forms its capsule and septa.'],
    [0.24, 'Descent into the chest', 'Each thymic primordium loses its connection with the pharynx and migrates caudally and medially. The two halves meet and lie side by side in the anterior superior mediastinum, in front of the great vessels and pericardium. The inferior parathyroids are carried down with them, past the superior parathyroids from the fourth pouch.'],
    [0.5, 'Colonised by lymphocytes', 'From the ninth week lymphoid progenitors from the fetal liver and later the bone marrow colonise the epithelial framework. The epithelium forms a cortex and a medulla, where developing T cells are selected; Hassall corpuscles appear in the medulla.'],
    [0.74, 'Anomalies and later life', 'Thymic tissue can be left along the path of descent as ectopic thymus in the neck, and the inferior parathyroids can be found anywhere from the angle of the jaw to the mediastinum. Failure of the third and fourth pouches in 22q11 deletion causes thymic hypoplasia and T-cell deficiency. The thymus is large in infancy and involutes after puberty.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const phM = M(0xd8a090, { bump: 0.5, op: 0.6, fade: true }), ph = tube([V(0, 2.4, -0.3), V(0, 0.8, -0.3)], 0.4, phM, 10); g.add(ph);
    const pchM = M(0xe0b0a0, { bump: 0.4, fade: true }), pch = [-1, 1].map(s => [0.4, -0.2].map((dy, k) => { const m = ellip(pchM, V(s * 0.6, 1.6 + dy, -0.3), [0.3, 0.12, 0.2]); g.add(m); return m; })).flat();
    const thM = M(0xe8d0c8, { bump: 0.8 }), th = [-1, 1].map(s => { const m = ellip(thM, V(s * 0.8, 1.4, 0), [0.2, 0.35, 0.18]); g.add(m); return m; });
    const ptM = M(0xd8b040, { bump: 0.5 }), ipt = [-1, 1].map(s => { const m = ellip(ptM, V(s * 0.85, 1.6, -0.25), [0.08, 0.06, 0.06]); g.add(m); return m; }), spt = [-1, 1].map(s => { const m = ellip(ptM, V(s * 0.75, 1.95, -0.3), [0.08, 0.06, 0.06]); g.add(m); return m; });
    const ht = ellip(M(0x8e2830, { bump: 0.6 }), V(0, -1.6, -0.4), [0.8, 0.75, 0.6]); g.add(ht);
    const ao = tube([V(0.2, -1.0, -0.3), V(0.3, -0.2, -0.4), V(-0.2, 0.1, -0.7), V(-0.5, -1.0, -0.9)], 0.16, M(0xd9a99a, { bump: 0.4 }), 30); g.add(ao);
    const lM = M(0x6080e0, { em: 0x3050b0, emI: 0.4 }), ly = dots(g, 40, lM, (i, t) => { const k = ss(t, 0.48 + 0.004 * i, 0.62 + 0.004 * i), s = i % 2 ? 1 : -1; const from = V(s * 2.2, -1.6 - R(i), 0.3), to = V(s * (0.22 + 0.15 * (R(i + 3) - 0.5)), -0.5 + 0.5 * (R(i + 5) - 0.5), 0.15 + 0.1 * R(i + 7)); return [from.lerp(to, k), 0.04 * ss(t, 0.46, 0.5)]; });
    const etM = M(0xe8d0c8, { bump: 0.8, fade: true }), et = ellip(etM, V(0.6, 0.9, 0), [0.1, 0.12, 0.1]); g.add(et);
    S.lab('Third pharyngeal pouch', () => pch[0].position, 0.02, 0.24, [-44, -10]);
    S.lab('Thymic primordium (ventral part)', () => th[1].position, 0.04, 0.3, [44, -10]);
    S.lab('Inferior parathyroid (dorsal part)', () => ipt[1].position, 0.06, 0.5, [44, 10]);
    S.lab('Thymus in the anterior mediastinum', () => th[1].position, 0.4, 0.74, [44, -10]);
    S.lab('Lymphoid progenitors colonise', V(1.2, -1.2, 0.3), 0.5, 0.74, [44, 10]);
    S.lab('Ectopic thymus left in the neck', () => et.position, 0.78, 1, [44, -10]);
    return (t) => {
      const d = ss(t, 0.24, 0.46);
      th.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(s * lerp(0.8, 0.24, d), lerp(1.4, -0.5, d), lerp(0, 0.1, d)); m.scale.set(0.2 + 0.15 * d, 0.35 + 0.35 * d, 0.18 + 0.05 * d); });
      ipt.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(s * lerp(0.85, 0.7, d), lerp(1.6, 0.85, d), -0.25); });
      setOp(pchM, 1 - ss(t, 0.2, 0.3)); setOp(phM, 0.6); ly.set(t); setOp(etM, ss(t, 0.78, 0.84));
    };
  },
};
