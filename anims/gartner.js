/* ---------- 225. Remnants of the genital ducts */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e61';

export default {
  id: 'gartner', look: 'real', title: 'Remnants of the genital ducts: Gartner duct cysts and appendages', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.55,
  cam: [0.4, 0.4, 6.8, 0, -0.2, 0], view: keyCam([[0, 0.4, 0.4, 6.8, 0, -0.2, 0], [0.24, 2.4, 0.6, 4.4, 1.0, 0.3, 0], [0.5, 1.2, -0.6, 4.4, 0.4, -1.4, 0], [0.74, 0.4, 0.4, 6.4, 0, -0.2, 0], [1, 0.4, 0.4, 6.8, 0, -0.2, 0]]),
  steps: [
    [0, 'Two pairs of ducts', 'Every embryo has two pairs of genital ducts: the mesonephric ducts and the paramesonephric ducts. In the female the paramesonephric ducts become the uterine tubes, uterus and upper vagina, and the mesonephric ducts regress, but not always completely.'],
    [0.24, 'Remnants beside the ovary', 'Mesonephric tubules and the duct leave small structures in the broad ligament: the epoophoron near the ovary and the paroophoron nearer the uterus. They can form cysts beside the ovary, called paraovarian cysts. A small cyst at the fimbrial end of the tube, the hydatid of Morgagni, is a paramesonephric remnant.'],
    [0.5, 'Gartner duct cysts', 'Remnants of the mesonephric duct along the side of the uterus and vagina can swell into Gartner duct cysts, found in the anterolateral wall of the upper vagina. Most are small and cause no symptoms; large ones may cause pain, difficulty with intercourse or tampon use, and are excised or marsupialised. They are associated with ectopic ureters and kidney anomalies.'],
    [0.74, 'The male counterparts', 'In the male the reverse happens. The mesonephric duct becomes the epididymis, ductus deferens and seminal vesicle, while the paramesonephric duct leaves the appendix testis at the top of the testis and the prostatic utricle. The appendix epididymis is a mesonephric remnant. Torsion of an appendix causes acute scrotal pain that mimics testicular torsion.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xd88a8a, { bump: 0.5 }), ut = ellip(utM, V(0, -0.2, 0), [0.55, 0.75, 0.4]); g.add(ut);
    const vg = tube([V(0, -0.9, 0), V(0, -2.4, 0.05)], 0.2, M(0xc87878, { bump: 0.4 }), 10); g.add(vg);
    const tbM = M(0xe0a0b0, { bump: 0.4 }), tb = [-1, 1].map(s => { const m = tube([V(s * 0.45, 0.35, 0), V(s * 1.1, 0.7, 0.05), V(s * 1.75, 0.55, 0.1), V(s * 2.0, 0.1, 0.15)], 0.07, tbM, 30); g.add(m); return m; });
    const ovM = M(0xe8d0c0, { bump: 0.5 }), ov = [-1, 1].map(s => { const m = ellip(ovM, V(s * 1.45, 0.1, -0.1), [0.3, 0.18, 0.18]); g.add(m); return m; });
    const mdM = M(0x80b0e0, { fade: true }), md = [-1, 1].map(s => { const m = tube([V(s * 1.45, 0.4, -0.25), V(s * 0.75, 0.1, -0.2), V(s * 0.5, -0.8, -0.1), V(s * 0.25, -2.2, 0.05)], 0.035, mdM, 40); g.add(m); return m; });
    const cyM = M(0xf2e8d8, { op: 0.85, fade: true, bump: 0.3 }), cys = [V(1.2, 0.45, -0.2), V(0.85, 0.2, -0.2), V(2.05, 0.05, 0.15), V(0.27, -1.6, 0.15)].map(p => { const m = ellip(cyM, p, [0.1, 0.1, 0.1]); g.add(m); return m; });
    S.lab('Uterine tube, uterus, vagina (paramesonephric)', () => ut.position, 0.02, 0.24, [-44, -20]);
    S.lab('Regressing mesonephric duct', V(0.75, 0.1, -0.2), 0.02, 0.3, [44, 20]);
    S.lab('Epoophoron', () => cys[0].position, 0.26, 0.5, [44, -20]);
    S.lab('Paroophoron', () => cys[1].position, 0.28, 0.5, [-10, 30]);
    S.lab('Hydatid of Morgagni', () => cys[2].position, 0.3, 0.5, [44, 10]);
    S.lab('Gartner duct cyst in the vaginal wall', () => cys[3].position, 0.52, 0.74, [44, 10]);
    S.lab('In the male: appendix testis and appendix epididymis', () => ov[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      setOp(mdM, 1 - 0.85 * ss(t, 0.12, 0.3)); setOp(cyM, 0.85);
      cys.forEach((m, i) => { const k = i < 3 ? ss(t, 0.26 + 0.03 * i, 0.36 + 0.03 * i) : ss(t, 0.5, 0.62); m.scale.setScalar((i === 3 ? 0.22 : 0.1) * k + 0.001); });
    };
  },
};
