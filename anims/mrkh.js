/* ---------- 224. Müllerian agenesis (MRKH syndrome) */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e62';

export default {
  id: 'mrkh', look: 'real', title: 'Müllerian agenesis (Mayer-Rokitansky-Küster-Hauser syndrome)', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 6.8, 0, -0.2, 0], view: keyCam([[0, 0.4, 0.4, 6.8, 0, -0.2, 0], [0.24, 0.6, 0.6, 5.2, 0, -0.4, 0], [0.5, 1.6, 0.4, 5.6, 0, -0.4, 0], [0.74, 0.4, -0.4, 5.8, 0, -1.0, 0], [1, 0.4, 0.4, 6.8, 0, -0.2, 0]]),
  steps: [
    [0, 'The paramesonephric ducts', 'In a female fetus, without anti-Müllerian hormone, the paramesonephric ducts persist. Their upper ends stay separate as the uterine tubes, and in the eighth to ninth week their lower ends fuse in the midline to form the uterus and the upper part of the vagina.'],
    [0.24, 'Meeting the urogenital sinus', 'The fused ducts reach the back of the urogenital sinus, where the sinovaginal bulbs form a solid vaginal plate. The plate canalises by the fifth month to form the lower vagina.'],
    [0.5, 'Agenesis of the ducts', 'In Mayer-Rokitansky-Küster-Hauser syndrome the paramesonephric ducts fail to develop in a 46,XX individual. The uterus and upper vagina are absent or present only as small rudiments. The ovaries come from the gonadal ridge, not these ducts, so they are normal, and puberty and breast development are normal.'],
    [0.74, 'Presentation and care', 'It presents with primary amenorrhoea in a girl with normal secondary sexual characteristics and a short, blind vagina. Kidney anomalies, including a single kidney, and skeletal anomalies are common. A neovagina can be created by dilators or surgery; motherhood is possible through surrogacy and, increasingly, uterus transplantation.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ovM = M(0xe8d0c0, { bump: 0.5 }), ov = [-1, 1].map(s => { const m = ellip(ovM, V(s * 1.5, 0.6, -0.1), [0.28, 0.18, 0.18]); g.add(m); return m; });
    const dM = M(0xe0a0b0, { bump: 0.4, fade: true }), dc = [-1, 1].map(s => { const m = tube([V(s * 1.6, 1.0, 0.1), V(s * 1.0, 0.8, 0.1), V(s * 0.45, 0.2, 0.1), V(s * 0.15, -0.8, 0.1)], 0.08, dM, 30); g.add(m); return m; });
    const utM = M(0xd88a8a, { bump: 0.5, fade: true }), ut = ellip(utM, V(0, -0.2, 0.1), [0.5, 0.65, 0.35]); g.add(ut);
    const vgM = M(0xc87878, { bump: 0.4, fade: true }), vg = tube([V(0, -0.8, 0.1), V(0, -1.6, 0.15)], 0.14, vgM, 10); g.add(vg);
    const lvM = M(0xd09088, { bump: 0.4 }), lv = tube([V(0, -1.6, 0.15), V(0, -2.3, 0.2)], 0.12, lvM, 10); g.add(lv);
    const usM = M(0xd8b0a0, { bump: 0.4 }), us = ellip(usM, V(0, -2.5, 0.2), [0.45, 0.2, 0.3]); g.add(us);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kd = [-1, 1].map(s => { const m = ellip(kM, V(s * 1.2, 2.0, -0.5), [0.3, 0.5, 0.25]); g.add(m); return m; });
    S.lab('Paramesonephric ducts', V(1.0, 0.8, 0.2), 0.02, 0.3, [44, -10]);
    S.lab('Fusion forms uterus and upper vagina', () => ut.position, 0.14, 0.5, [-44, -10]);
    S.lab('Lower vagina from the urogenital sinus', () => lv.position.clone().add(V(0, -1.9, 0.2)), 0.26, 0.5, [44, 10]);
    S.lab('Ovaries normal', () => ov[1].position, 0.52, 0.74, [44, -10]);
    S.lab('No uterus: short, blind vagina', V(0, -1.6, 0.3), 0.55, 1, [-44, 10]);
    S.lab('Single kidney is common', () => kd[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      const fu = ss(t, 0.06, 0.24), ag = ss(t, 0.5, 0.62);
      dc.forEach(m => setOp(m.material, 1 - ag)); setOp(utM, fu * (1 - ag)); ut.scale.set(0.5 * fu + 0.01, 0.65 * fu + 0.01, 0.35); setOp(vgM, ss(t, 0.18, 0.3) * (1 - ag));
      lv.scale.y = 1 - 0.3 * ag; setOp(kM, 1);
      kd[0].scale.set(0.3, 0.5, 0.25).multiplyScalar(1 - 0.9 * ss(t, 0.78, 0.86));
    };
  },
};
