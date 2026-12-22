/* ---------- 123. Remnants of the genital ducts */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';

export default {
  id: 'ductremn', look: 'real', title: 'Remnants of the genital ducts: appendix testis, Gartner cyst and paroophoron', ch: 'Clinical embryology', sys: 'Genital system', dur: 46, poster: 0.36,
  cam: [0.4, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 7.0, 0, 0.4, 0], [0.2, -1.6, 0.6, 6.2, -1.4, 0, 0], [0.4, -1.8, 0.0, 4.6, -1.6, -0.6, 0], [0.6, 1.6, 0.6, 6.2, 1.4, 0, 0], [0.8, 1.8, -0.4, 4.6, 1.5, -1.0, 0], [1, 0.4, 0.8, 7.0, 0, 0.4, 0]]),
  steps: [
    [0, 'Two duct systems in every embryo', 'Until week 7 both sexes have two pairs of genital ducts: the mesonephric (Wolffian) ducts and the paramesonephric (Müllerian) ducts. One set develops and the other regresses, but small remnants of the regressed set often persist.'],
    [0.2, 'In the male', 'Testosterone maintains the mesonephric duct as the epididymis, ductus deferens, seminal vesicle and ejaculatory duct. Anti-Müllerian hormone removes the paramesonephric duct, except for its cranial tip, the appendix of the testis, and its caudal end, the prostatic utricle.'],
    [0.4, 'Torsion of the appendix testis', 'The appendix testis, a small stalked body at the upper pole of the testis, can twist, causing acute scrotal pain in boys, sometimes with a blue dot visible through the skin. It must be distinguished from torsion of the testis itself.'],
    [0.6, 'In the female', 'Without testosterone the mesonephric duct regresses, leaving small remnants in the broad ligament: the epoophoron and paroophoron near the ovary, and the duct of Gartner along the side of the uterus and vagina.'],
    [0.8, 'Gartner duct cyst', 'A cystic remnant of the mesonephric duct in the anterolateral wall of the upper vagina, a Gartner duct cyst, is usually small and harmless but may enlarge and be mistaken for a cystocele. Remnants near the ovary can form paraovarian cysts.'],
  ],
  build(S) {
    const g = S.root, D = 46, A = V(-1.6, 0, 0), B = V(1.6, 0, 0);
    const tes = ellip(M(0xe8d8cc, { bump: 0.3, coat: 1 }), A.clone().add(V(0, -0.8, 0)), [0.35, 0.5, 0.3]); g.add(tes);
    const epi = tube([A.clone().add(V(0.3, -0.3, -0.1)), A.clone().add(V(0.35, -0.9, -0.15)), A.clone().add(V(0.25, -1.3, -0.1))], 0.1, M(0xd8a890, { bump: 0.4 }), 16); g.add(epi);
    const vd = tube([A.clone().add(V(0.25, -1.3, -0.1)), A.clone().add(V(0.6, -0.6, -0.1)), A.clone().add(V(0.7, 1.4, -0.2))], 0.06, M(0x7ab0d8, { bump: 0.3 }), 20); g.add(vd);
    const atM = M(0xd8b080, { bump: 0.4 }), at = ellip(atM, A.clone().add(V(0.05, -0.25, 0.2)), [0.07, 0.07, 0.07]); g.add(at);
    const ut = ellip(M(0xc87068, { bump: 0.5 }), B.clone().add(V(0, 0, 0)), [0.5, 0.7, 0.4]); g.add(ut);
    const vg = tube([B.clone().add(V(0, -0.7, 0)), B.clone().add(V(0, -1.9, 0.05))], 0.2, M(0xd8a090, { bump: 0.4 }), 12); g.add(vg);
    const tb = tube([B.clone().add(V(0.3, 0.6, 0)), B.clone().add(V(1.1, 0.9, 0)), B.clone().add(V(1.5, 0.5, 0.1))], 0.07, M(0xd88a7a, { bump: 0.4 }), 16); g.add(tb);
    const ov = ellip(M(0xe8c8b0, { bump: 0.7 }), B.clone().add(V(1.3, 0.1, 0.1)), [0.28, 0.18, 0.18]); g.add(ov);
    const remM = M(0x7ab0d8, { bump: 0.3, fade: true }), gart = tube([B.clone().add(V(0.9, 0.4, -0.1)), B.clone().add(V(0.45, -0.3, -0.1)), B.clone().add(V(0.25, -1.7, -0.05))], 0.03, remM, 20); g.add(gart);
    const cyM = M(0xf0dcc0, { rough: 0.15, coat: 1, op: 0.85, fade: true }), cy = ellip(cyM, B.clone().add(V(0.25, -1.3, 0.05)), [0.18, 0.22, 0.18]); g.add(cy);
    S.lab('Male: mesonephric duct becomes the ductus deferens', A.clone().add(V(0.7, 0.8, 0)), 0.02, 0.4, [-44, -10]);
    S.lab('Appendix testis', A.clone().add(V(0.05, -0.25, 0.3)), 0.22, 0.6, [-44, 10]);
    S.lab('Female: paramesonephric duct becomes uterus and tubes', B.clone().add(V(0.4, 0.8, 0.2)), 0.6, 0.8, [44, -10]);
    S.lab('Duct of Gartner', B.clone().add(V(0.45, -0.3, 0.0)), 0.62, 1, [44, 10]);
    S.lab('Gartner duct cyst', B.clone().add(V(0.25, -1.3, 0.2)), 0.82, 1, [44, 10]);
    return (t) => {
      const tor = win(t, 0.4, 0.6); atM.color.set(tor > 0.5 ? 0x3a3a7a : 0xd8b080); at.scale.setScalar(0.07 * (1 + 0.6 * tor));
      setOp(remM, ss(t, 0.6, 0.66)); setOp(cyM, ss(t, 0.8, 0.86));
    };
  },
};
