/* ---------- 266. Persistent Müllerian duct syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e26';

export default {
  id: 'pmds', look: 'real', title: 'Persistent Müllerian duct syndrome', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.6,
  cam: [0.44, -0.75, 7.6, 0.0, -1.05, 0.0], view: keyCam([[0.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0], [0.24, 1.6, -0.15, 5.4, 0.6, -0.55, 0.0], [0.5, 0.3, -1.75, 5.8, 0.0, -1.75, 0.0], [0.74, 0.44, -0.75, 7.2, 0.0, -1.05, 0.0], [1.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0]]),
  steps: [
    [0, 'Two hormones from the testis', 'In a male fetus the testis makes two hormones with separate jobs. Testosterone from Leydig cells keeps the mesonephric ducts and masculinises the external genitalia; anti-Müllerian hormone from Sertoli cells makes the paramesonephric ducts regress between the eighth and tenth weeks.'],
    [0.24, 'No anti-Müllerian signal', 'In persistent Müllerian duct syndrome the anti-Müllerian hormone gene, AMH, or its type II receptor, AMHR2, is mutated. Testosterone works normally, but the paramesonephric ducts receive no signal to regress.'],
    [0.5, 'A uterus in a man', 'The individual is a 46,XY male with normal external genitalia and normal mesonephric derivatives, but with a uterus and uterine tubes. The persisting structures often drag the testes with them, so one or both testes are undescended.'],
    [0.74, 'Presentation', 'It is usually discovered during surgery for undescended testes or an inguinal hernia that contains a uterus or tube, a hernia uteri inguinale, sometimes with both testes on the same side. Treatment is orchidopexy, taking care to protect the vasa deferentia that run along the Müllerian remnants. Fertility may be reduced and the testes carry a cancer risk.'],
  ],
  build(S) {
    const g = S.root, D = 44, gM = M(0xe8d8c8, { bump: 0.5 });
    const ts = [-1, 1].map(s => { const m = ellip(gM, V(s * 1.3, 1.2, 0), [0.32, 0.45, 0.3]); g.add(m); return m; });
    const wM = M(0x80b0e0, { bump: 0.3, fade: true }), wd = [-1, 1].map(s => { const m = tube([V(s * 1.15, 0.8, 0), V(s * 0.8, -0.4, 0.05), V(s * 0.25, -1.4, 0.1)], 0.06, wM, 24); g.add(m); return m; });
    const mM = M(0xe0a0c0, { bump: 0.3, fade: true }), md = [-1, 1].map(s => { const m = tube([V(s * 1.55, 0.9, 0.2), V(s * 1.0, -0.4, 0.25), V(s * 0.12, -1.3, 0.25)], 0.06, mM, 24); g.add(m); return m; });
    const utM = M(0xd88a8a, { bump: 0.5, fade: true }), ut = ellip(utM, V(0, -1.0, 0.25), [0.32, 0.4, 0.22]); g.add(ut);
    const gtM = skinMat({ c: 0xd8a090 }), gt = ellip(gtM, V(0, -2.2, 0.4), [0.18, 0.24, 0.18]); g.add(gt);
    const lb = [-1, 1].map(s => { const m = ellip(skinMat({ c: 0xd09080 }), V(s * 0.36, -2.45, 0.3), [0.15, 0.36, 0.16]); g.add(m); return m; });

    const T = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 0.7, -0.4, 0.3), V(0, -2.1, 0.45)], 12, 0xf0c040, 0.045, 0.7));
    const A2 = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 1.4, 0.6, 0.25), V(s * 1.1, -0.3, 0.3)], 8, 0x60c0ff, 0.045, 0.6));
    S.lab('Testosterone: keeps mesonephric ducts, masculinises', V(0.7, -0.4, 0.3), 0.04, 0.3, [44, 10]);
    S.lab('Anti-Müllerian hormone (absent here)', V(-1.4, 0.6, 0.25), 0.04, 0.5, [-44, -10]);
    S.lab('Paramesonephric ducts persist: uterus and tubes', () => ut.position, 0.5, 0.74, [44, -10]);
    S.lab('Undescended testis', () => ts[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      const s = t * D; T.forEach(f => f.update(s, win(t, 0.04, 0.7))); A2.forEach(f => f.update(s, 0.3 * win(t, 0.02, 0.24)));
      setOp(wM, 1); setOp(mM, 1); setOp(utM, ss(t, 0.46, 0.58)); gt.scale.set(0.18, 0.4, 0.18); lb.forEach((m, i) => m.position.x = (i ? 1 : -1) * 0.12);
      ts[1].position.set(1.3 - 0.9 * ss(t, 0.3, 0.5), 1.2 - 3.7 * ss(t, 0.3, 0.5), 0.3 * ss(t, 0.3, 0.5)); ts[0].position.set(-1.3 + 0.4 * ss(t, 0.76, 0.86), 1.2 - 1.6 * ss(t, 0.76, 0.86), 0.1);
    };
  },
};
