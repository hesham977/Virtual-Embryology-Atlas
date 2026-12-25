/* ---------- 264. Megacystis-microcolon-intestinal hypoperistalsis syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { mirrored, R, grow, dots, face, torso, torsoPt, torsoR, skinMat , kidneyE } from './_kit.js?v=e26';

export default {
  id: 'mmihs', look: 'real', title: 'Megacystis-microcolon-intestinal hypoperistalsis syndrome', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [-0.6, 0.4, 7.2, 0, -0.2, 0], view: keyCam([[0, -0.6, 0.4, 7.2, 0, -0.2, 0], [0.24, -1.6, -0.6, 4.6, -0.2, -1.0, 0], [0.5, -1.4, 0.6, 4.8, -0.3, 0.3, 0], [0.74, -0.6, 0.4, 6.8, 0, -0.2, 0], [1, -0.6, 0.4, 7.2, 0, -0.2, 0]]),
  steps: [
    [0, 'Smooth muscle moves contents', 'Both the bladder and the gut depend on visceral smooth muscle, derived from splanchnic mesoderm, to empty. Its contractile machinery, including smooth muscle actin, develops during the first and second trimesters.'],
    [0.24, 'A failure of visceral smooth muscle', 'In megacystis-microcolon-intestinal hypoperistalsis syndrome the smooth muscle of bladder and gut contracts poorly, usually from mutations in ACTG2 or MYH11. Ganglion cells are present, unlike Hirschsprung disease.'],
    [0.5, 'A huge bladder and an unused colon', 'The bladder cannot empty and becomes greatly enlarged, often seen on prenatal ultrasound with hydronephrosis. The intestine does not propel its contents, so the colon is small and unused, and the small bowel may be short and malrotated.'],
    [0.74, 'Outlook', 'It is much commoner in girls. Newborns have a distended abdomen, bilious vomiting and cannot pass urine. Treatment requires bladder catheterisation or vesicostomy and long-term parenteral nutrition; the outlook has been poor, and some children receive intestinal transplantation.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.6, fade: true }), bl = ellip(blM, V(0, -1.6, 0.2), [0.5, 0.42, 0.4]); g.add(bl);
    const kd = [-1, 1].map(s => { const m = kidneyE(M(0x8e3236, { bump: 0.5 }), V(s * 1.2, 1.4, -0.4), [0.3, 0.5, 0.25]); g.add(m); return m; });
    const ur = [-1, 1].map(s => { const m = tube([V(s * 1.1, 1.0, -0.3), V(s * 0.8, -0.4, -0.2), V(s * 0.35, -1.4, 0.0)], 0.06, M(0xe0bf9c, {}), 20); g.add(m); return m; });
    const smM = M(0xd88a7a, { bump: 0.6 }), sb = tube([V(-0.3, 1.4, 0.6), V(0.4, 1.0, 0.7), V(-0.4, 0.6, 0.75), V(0.5, 0.2, 0.7), V(-0.3, -0.2, 0.7), V(0.6, -0.4, 0.6)], 0.17, smM, 60); g.add(sb);
    const coM = M(0xc87868, { bump: 0.6 }), col = tube([V(0.6, -0.4, 0.6), V(1.0, 0.2, 0.4), V(1.0, 1.6, 0.3), V(-1.0, 1.7, 0.3), V(-1.05, 0.0, 0.3), V(-0.6, -1.0, 0.25), V(-0.15, -2.3, 0.1)], 0.18, coM, 60); g.add(col);
    let last = -1;
    S.lab('Visceral smooth muscle (ACTG2)', V(0.4, 1.0, 0.85), 0.02, 0.24, [44, -10]);
    S.lab('Megacystis: bladder cannot empty', () => bl.position, 0.26, 0.74, [44, 10]);
    S.lab('Hydronephrosis', () => kd[1].position, 0.4, 0.74, [44, -10]);
    S.lab('Microcolon: small, unused colon', V(-1.05, 0.0, 0.3), 0.5, 0.74, [-44, 10]);
    S.lab('Dilated small bowel, poor peristalsis', V(0.0, 0.6, 0.8), 0.52, 0.74, [44, -10]);
    return (t) => {
      const m = ss(t, 0.26, 0.42); bl.scale.set(0.5 + 1.0 * m, 0.42 + 0.9 * m, 0.4 + 0.6 * m); bl.position.y = -1.6 + 0.3 * m; setOp(blM, 1);
      kd.forEach(k => k.scale.set(0.3 + 0.1 * m, 0.5 + 0.1 * m, 0.25)); const c = ss(t, 0.46, 0.6), key = Math.round(c * 10);
      if (key !== last) { last = key; reTube(col, [V(0.6, -0.4, 0.6), V(1.0, 0.2, 0.4), V(1.0, 1.6, 0.3), V(-1.0, 1.7, 0.3), V(-1.05, 0.0, 0.3), V(-0.6, -1.0, 0.25), V(-0.15, -2.3, 0.1)], 0.18 - 0.11 * c, 60); reTube(sb, [V(-0.3, 1.4, 0.6), V(0.4, 1.0, 0.7), V(-0.4, 0.6, 0.75), V(0.5, 0.2, 0.7), V(-0.3, -0.2, 0.7), V(0.6, -0.4, 0.6)], 0.17 + 0.07 * c, 60); }
    };
  },
};
