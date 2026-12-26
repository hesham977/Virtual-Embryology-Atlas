/* ---------- 109. Nasal cavities and choanal atresia */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e33';

export default {
  id: 'choanal', look: 'real', title: 'Development of the nasal cavities and choanal atresia', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.62,
  cam: [4.2, 0.4, 2.4, 0, 0, 0], view: keyCam([[0, 4.4, 0.6, 2.2, 0, 0, 0], [0.24, 4.6, 0.2, 1.8, 0, 0, -0.2], [0.48, 4.2, 0.4, 2.0, 0, 0, -0.6], [0.72, 4.4, 0.6, 2.6, 0, 0, -0.4], [1, 4.4, 0.6, 2.2, 0, 0, 0]]),
  steps: [
    [0, 'Nasal pits deepen', 'In week 5 the nasal placodes sink into nasal pits surrounded by the medial and lateral nasal prominences. The pits deepen backward into the mesenchyme as the nasal sacs.'],
    [0.24, 'The oronasal membrane', 'Each nasal sac is separated from the oral cavity by a thin oronasal membrane. This membrane ruptures at the end of week 6, opening the primitive choana so that the nasal cavity communicates with the pharynx.'],
    [0.48, 'Choanal atresia', 'If the membrane persists, or bone forms across the posterior nasal aperture, the choana is blocked. It may be bony or membranous, and unilateral or bilateral; it is part of the CHARGE association.'],
    [0.72, 'Newborns breathe through the nose', 'Because newborns breathe mainly through the nose, bilateral atresia causes cyanosis that improves when the baby cries and worsens when feeding. An oral airway is placed at once, and the obstruction is opened surgically; a catheter cannot be passed through the nose.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const face = ellip(M(0xe3a88e, { bump: 0.4, op: 0.3, fade: true }), V(0, 0, 0), [1.3, 1.5, 1.6]); g.add(face);
    const ncM = M(0xd88a8a, { bump: 0.5, op: 0.85 }), nc = tube([V(0, 0.2, 1.4), V(0, 0.25, 0.5), V(0, 0.2, -0.6)], 0.22, ncM, 20); g.add(nc);
    const oc = tube([V(0, -0.6, 1.3), V(0, -0.6, 0.4), V(0, -0.5, -0.6)], 0.25, M(0xc8606a, { bump: 0.5, op: 0.85 }), 20); g.add(oc);
    const ph = tube([V(0, 0.2, -0.85), V(0, -0.4, -0.9), V(0, -1.6, -0.8)], 0.3, M(0xd88a8a, { bump: 0.5, op: 0.8 }), 20); g.add(ph);
    const memM = M(0xf0c8b4, { op: 0.9, fade: true }), mem = ellip(memM, V(0, 0.2, -0.65), [0.22, 0.22, 0.04]); g.add(mem);
    const bnM = M(0xeadfcf, { bump: 0.6, fade: true }), bn = ellip(bnM, V(0, 0.2, -0.68), [0.25, 0.25, 0.08]); g.add(bn);
    const air = new Flow(g, [V(0, 0.2, 1.7), V(0, 0.25, 0.5), V(0, 0.2, -0.6), V(0, -0.2, -0.9), V(0, -1.4, -0.8)], 18, 0xbfe6ff, 0.05, 0.5);
    S.lab('Nasal sac', V(0, 0.5, 0.6), 0.02, 0.24, [44, -10]);
    S.lab('Oronasal membrane', V(0, 0.4, -0.65), 0.06, 0.24, [44, -10]);
    S.lab('Primitive choana opens', V(0, 0.4, -0.65), 0.28, 0.48, [44, -10]);
    S.lab('Bony plate blocks the choana', V(0, 0.45, -0.7), 0.5, 1, [44, -10]);
    S.lab('Oral cavity', V(0, -0.8, 0.8), 0.0, 1, [44, 10]);
    return (t) => {
      const s = t * D, open = ss(t, 0.28, 0.34) * (1 - ss(t, 0.48, 0.52));
      setOp(memM, (1 - open) * (t < 0.5 ? 1 : 0)); setOp(bnM, ss(t, 0.5, 0.56));
      air.update(s, win(t, 0.32, 0.5));
    };
  },
};
