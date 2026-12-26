/* ---------- 222. Congenital adrenal hyperplasia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e33';

export default {
  id: 'cah', look: 'real', title: 'Congenital adrenal hyperplasia', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.55,
  cam: [0.6, 0.2, 7.6, 0.0, -0.4, 0.0], view: keyCam([[0.0, 0.6, 0.2, 7.6, 0.0, -0.4, 0.0], [0.24, 1.4, 0.2, 4.6, 0.6, -0.6, 0.0], [0.5, 0.4, -0.8, 5.6, 0.0, -1.6, 0.0], [0.74, 0.6, 0.2, 7.2, 0.0, -0.4, 0.0], [1.0, 0.6, 0.2, 7.6, 0.0, -0.4, 0.0]]),
  steps: [
    [0, 'The fetal adrenal cortex', 'The adrenal cortex develops from coelomic mesoderm, and from the eighth week it is making steroids. ACTH from the pituitary controls its cortisol and androgens; aldosterone depends mainly on angiotensin.'],
    [0.24, 'A blocked enzyme', 'In about 95 percent of congenital adrenal hyperplasia, 21-hydroxylase is deficient, an autosomal recessive condition. Cortisol cannot be made, so the pituitary releases more ACTH. The cortex enlarges, and the precursors pile up and are diverted into androgens.'],
    [0.5, 'Virilisation of a female fetus', 'In a 46,XX fetus excess androgens enlarge the genital tubercle into a clitoris resembling a penis and fuse the labioscrotal folds, while the ovaries, uterus and tubes are normal. Affected boys have normal genitalia at birth.'],
    [0.74, 'Salt-wasting and treatment', 'In the severe form aldosterone is also lacking, and in the second week of life babies develop vomiting, dehydration, low sodium and high potassium, which can be fatal. Newborn screening measures 17-hydroxyprogesterone. Treatment replaces glucocorticoid and mineralocorticoid; surgery on the genitalia is individualised.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ptM = M(0xd0a088, { bump: 0.5 }), pit = ellip(ptM, V(0, 2.6, 0), [0.22, 0.18, 0.2]); g.add(pit);
    const kM = M(0x8e3236, { bump: 0.5 }), kd = [-1, 1].map(s => { const m = ellip(kM, V(s * 1.1, 0.2, -0.2), [0.35, 0.6, 0.3]); g.add(m); return m; });
    const adM = M(0xe0b050, { bump: 0.6 }), ad = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.45, 3), adM); m.position.set(s * 1.1, 0.95, -0.2); g.add(m); return m; });
    const AC = [-1, 1].map(s => new Flow(g, [V(0, 2.4, 0), V(s * 0.6, 1.8, 0.2), V(s * 1.1, 1.0, -0.1)], 10, 0x80c0ff, 0.045, 0.7));
    const AN = [-1, 1].map(s => new Flow(g, [V(s * 1.1, 0.95, 0), V(s * 0.6, -0.6, 0.3), V(0, -1.9, 0.45)], 12, 0xf0a030, 0.045, 0.7));
    const gtM = M(0xd8a090, { bump: 0.5 }), gt = ellip(gtM, V(0, -2.1, 0.4), [0.16, 0.22, 0.16]); g.add(gt);
    const lbM = M(0xd09080, { bump: 0.5 }), lb = [-1, 1].map(s => { const m = ellip(lbM, V(s * 0.36, -2.45, 0.3), [0.14, 0.34, 0.15]); g.add(m); return m; });
    const utM = M(0xd88a8a, { bump: 0.4 }), ut = ellip(utM, V(0, -1.2, -0.2), [0.3, 0.38, 0.22]); g.add(ut);
    const ovM = M(0xe8d0c0, { bump: 0.4 }), ov = [-1, 1].map(s => { const m = ellip(ovM, V(s * 0.75, -1.0, -0.2), [0.14, 0.09, 0.09]); g.add(m); return m; });
    S.lab('Pituitary: ACTH', () => pit.position, 0.02, 0.5, [44, -10]);
    S.lab('Adrenal cortex', () => ad[1].position, 0.02, 0.24, [44, -10]);
    S.lab('Enlarged adrenal, excess androgens', () => ad[1].position, 0.26, 0.5, [44, -10]);
    S.lab('Enlarged clitoris, fused labioscrotal folds', () => gt.position, 0.52, 1, [44, 10]);
    S.lab('Uterus and ovaries normal', () => ut.position, 0.55, 0.74, [-44, -10]);
    S.lab('Newborn screening: 17-hydroxyprogesterone', () => ad[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      const s = t * D, up = ss(t, 0.26, 0.4) * (1 - 0.7 * ss(t, 0.84, 0.94));
      ad.forEach(m => m.scale.setScalar(1 + 0.6 * up)); AC.forEach(f => f.update(s * (1 + up), 0.6 + 0.6 * up)); AN.forEach(f => f.update(s, ss(t, 0.3, 0.4) * (1 - 0.7 * ss(t, 0.84, 0.94))));
      const v = ss(t, 0.46, 0.6); gt.scale.set(0.16 + 0.06 * v, 0.22 + 0.2 * v, 0.16 + 0.06 * v); lb.forEach((m, i) => m.position.x = (i ? 1 : -1) * (0.36 - 0.18 * v));
    };
  },
};
