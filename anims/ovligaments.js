/* ---------- 269. Descent of the ovary: the ovarian and round ligaments */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'ovligaments', look: 'real', title: 'Descent of the ovary: the ovarian and round ligaments', ch: 'Systemic embryology', sys: 'Genital system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0, 0], [0.24, 1.6, 0.6, 5.0, 0.6, 0.4, 0], [0.5, 0.4, 0.4, 5.8, 0, -0.2, 0], [0.74, 2.0, -0.4, 4.6, 0.8, -0.8, 0], [1, 0.4, 0.6, 7.0, 0, 0, 0]]),
  steps: [
    [0, 'A gubernaculum in both sexes', 'In both sexes a band of mesenchyme, the gubernaculum, runs from the lower pole of the gonad down to the labioscrotal swellings. In the male it guides the testis into the scrotum.'],
    [0.24, 'The ovary descends a short way', 'In the female the ovary descends only into the pelvis, just below the rim of the true pelvis. The gubernaculum becomes attached to the side of the uterus where the uterine tube joins it, because the paramesonephric ducts fuse across its path.'],
    [0.5, 'Two ligaments from one band', 'The part of the gubernaculum between the ovary and the uterus becomes the ovarian ligament. The part from the uterus through the inguinal canal to the labium majus becomes the round ligament of the uterus.'],
    [0.74, 'Clinical correlations', 'A small pouch of peritoneum can follow the round ligament into the labium as the canal of Nuck; if it stays open, a hydrocele or hernia of the canal of Nuck can form, and an ovary may herniate into it. Ectopic or undescended ovaries are rare.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xd88a8a, { bump: 0.5 }), ut = ellip(utM, V(0, -0.3, 0), [0.5, 0.65, 0.35]); g.add(ut);
    const tb = [-1, 1].map(s => { const m = tube([V(s * 0.45, 0.15, 0), V(s * 1.1, 0.4, 0.05), V(s * 1.7, 0.3, 0.1), V(s * 1.9, -0.05, 0.15)], 0.06, M(0xe0a0b0, { bump: 0.4 }), 30); g.add(m); return m; });
    const ovM = M(0xe8d0c0, { bump: 0.5 }), ov = [-1, 1].map(s => { const m = ellip(ovM, V(s * 1.5, 2.2, -0.1), [0.25, 0.16, 0.16]); g.add(m); return m; });
    const gbM = M(0xd8b890, { bump: 0.4 }), gb = [-1, 1].map(s => { const m = tube([V(s * 1.5, 2.0, -0.1), V(s * 1.3, 0.0, -0.05), V(s * 1.0, -1.6, 0.3), V(s * 0.6, -2.6, 0.6)], 0.035, gbM, 30); g.add(m); return m; });
    const olM = M(0xf0d080, { em: 0x907020, emI: 0.3, fade: true }), rlM = M(0x80c0f0, { em: 0x204080, emI: 0.3, fade: true });
    const ol = [-1, 1].map(s => { const m = tube([V(s * 1.45, -0.05, -0.1), V(s * 0.95, 0.0, -0.05), V(s * 0.42, 0.05, 0)], 0.04, olM, 12); g.add(m); return m; });
    const rl = [-1, 1].map(s => { const m = tube([V(s * 0.42, 0.05, 0.05), V(s * 1.0, -0.8, 0.35), V(s * 1.0, -1.6, 0.4), V(s * 0.6, -2.6, 0.6)], 0.04, rlM, 20); g.add(m); return m; });
    const lb = [-1, 1].map(s => { const m = ellip(skinMat({ c: 0xd09080 }), V(s * 0.6, -2.8, 0.65), [0.15, 0.3, 0.16]); g.add(m); return m; });
    const nkM = M(0xa0d0ff, { op: 0.6, fade: true }), nk = ellip(nkM, V(0.85, -2.2, 0.55), [0.1, 0.25, 0.1]); g.add(nk);
    S.lab('Gubernaculum', V(1.3, 0.0, -0.05), 0.02, 0.26, [44, -10]);
    S.lab('Ovary descends into the pelvis', () => ov[1].position, 0.24, 0.5, [44, -10]);
    S.lab('Ovarian ligament', V(0.95, 0.0, -0.05), 0.5, 0.74, [44, -20]);
    S.lab('Round ligament to the labium majus', V(1.0, -1.2, 0.4), 0.52, 0.74, [44, 10]);
    S.lab('Canal of Nuck hydrocele', () => nk.position, 0.76, 1, [44, 10]);
    return (t) => {
      const d = ss(t, 0.22, 0.42); ov.forEach((m, i) => m.position.set((i ? 1 : -1) * lerp(1.5, 1.5, d), lerp(2.2, -0.05, d), -0.1));
      gb.forEach(m => setOp(m.material, 1 - ss(t, 0.48, 0.56))); [olM, rlM].forEach(m => setOp(m, ss(t, 0.48, 0.56))); setOp(nkM, 0.6 * ss(t, 0.76, 0.84));
    };
  },
};
