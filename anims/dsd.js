/* ---------- 83. Disorders of sex development: CAH and androgen insensitivity */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e17';

export default {
  id: 'dsd', look: 'real', title: 'Disorders of sex development: congenital adrenal hyperplasia and androgen insensitivity', ch: 'Clinical embryology', sys: 'Genital system', dur: 48, poster: 0.3,
  cam: [0.4, 0.4, 7.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.8, 0, 0.2, 0], [0.2, 1.4, 0.2, 6.6, 0, -0.4, 0], [0.4, 0.2, -0.8, 6.0, 0, -1.4, 0], [0.6, -1.4, 0.4, 7.0, 0, 0.0, 0], [0.8, 0.4, -0.8, 6.2, 0, -1.2, 0], [1, 0.4, 0.6, 7.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Three steps in sex development', 'The chromosomal sex decides the gonad: SRY on the Y chromosome makes it a testis. The testis then makes anti-Müllerian hormone, which removes the paramesonephric ducts, and testosterone, which keeps the mesonephric ducts. Dihydrotestosterone, made from testosterone by 5-alpha-reductase, masculinises the external genitalia.'],
    [0.2, 'Congenital adrenal hyperplasia', 'In 46,XX fetuses with 21-hydroxylase deficiency, the adrenal cortex cannot make cortisol. Excess ACTH drives the gland to produce androgens instead, so the external genitalia are virilised: an enlarged clitoris and fused labioscrotal folds.'],
    [0.4, 'Internal organs are female', 'Because the gonads are ovaries and there is no anti-Müllerian hormone, the uterus and uterine tubes develop normally. In the salt-wasting form, lack of aldosterone causes dehydration and shock in the first weeks of life, so recognition is urgent.'],
    [0.6, 'Androgen insensitivity syndrome', 'In 46,XY individuals with a defective androgen receptor, the testes form and make both hormones, but the tissues cannot respond to androgens. The mesonephric ducts regress and the external genitalia develop as female.'],
    [0.8, 'No uterus, blind vagina', 'Anti-Müllerian hormone still acts, so there is no uterus or uterine tubes, and the vagina is short and blind. The testes lie in the abdomen, inguinal canals or labia. Puberty brings breast development from converted oestrogen, but no menstruation.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const gonM = M(0xe8d8cc, { bump: 0.5, coat: 0.8 }), gL = ellip(gonM, V(-1.3, 1.4, 0), [0.22, 0.35, 0.2]), gR = ellip(gonM, V(1.3, 1.4, 0), [0.22, 0.35, 0.2]); g.add(gL, gR);
    const wM = M(0x7ab0d8, { bump: 0.3, fade: true }), wL = tube([V(-1.15, 1.5, 0.05), V(-0.8, 0.6, 0.05), V(-0.25, -0.6, 0.1)], 0.06, wM, 20), wR = tube([V(1.15, 1.5, 0.05), V(0.8, 0.6, 0.05), V(0.25, -0.6, 0.1)], 0.06, wM, 20); g.add(wL, wR);
    const pM = M(0xe08aa0, { bump: 0.3, fade: true }), pL = tube([V(-1.6, 1.8, 0.1), V(-1.0, 1.1, 0.15), V(-0.2, 0.2, 0.15), V(0, -0.4, 0.15)], 0.08, pM, 20), pR = tube([V(1.6, 1.8, 0.1), V(1.0, 1.1, 0.15), V(0.2, 0.2, 0.15), V(0, -0.4, 0.15)], 0.08, pM, 20); g.add(pL, pR);
    const utM = M(0xc87068, { bump: 0.5, fade: true }), ut = ellip(utM, V(0, 0.1, 0.15), [0.42, 0.55, 0.32]); g.add(ut);
    const adM = M(0xd8a24a, { bump: 0.6, fade: true }), adL = ellip(adM, V(-1.3, 2.3, -0.2), [0.3, 0.2, 0.15]), adR = ellip(adM, V(1.3, 2.3, -0.2), [0.3, 0.2, 0.15]); g.add(adL, adR);
    const vgM = M(0xd8a090, { bump: 0.4 }), vg = new THREE.Mesh(new THREE.BufferGeometry(), vgM); g.add(vg);
    const skM = M(0xe3a88e, { bump: 0.4 }), tub = ellip(skM, V(0, -1.9, 0.6), [0.14, 0.2, 0.14]); g.add(tub);
    const foldM = M(0xd89a84, { bump: 0.7 }), fL = ellip(foldM, V(), [0.3, 0.6, 0.25]), fR = ellip(foldM, V(), [0.3, 0.6, 0.25]); g.add(fL, fR);
    S.lab('Gonad', V(-1.3, 1.8, 0.2), 0.0, 1, [-44, -10]);
    S.lab('Mesonephric duct', V(0.8, 0.6, 0.15), 0.02, 0.2, [44, 0]);
    S.lab('Paramesonephric duct', V(-1.0, 1.1, 0.25), 0.02, 0.2, [-44, 0]);
    S.lab('Adrenal glands overproduce androgens', V(1.3, 2.4, 0.0), 0.22, 0.4, [44, -10]);
    S.lab('Enlarged clitoris, fused labioscrotal folds', V(0.3, -2.0, 0.7), 0.24, 0.4, [44, 10]);
    S.lab('Normal uterus and tubes', V(0.4, 0.2, 0.4), 0.42, 0.6, [44, -10]);
    S.lab('Testes', V(1.3, 1.3, 0.2), 0.62, 0.8, [44, -10]);
    S.lab('Female external genitalia', V(0.3, -2.0, 0.7), 0.64, 0.8, [44, 10]);
    S.lab('No uterus: short, blind vagina', V(0, -0.9, 0.3), 0.82, 1, [44, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), cah = win(t, 0.2, 0.6), ais = ss(t, 0.6, 0.66), intro = 1 - ss(t, 0.16, 0.22);
      setOp(wM, intro); setOp(pM, intro + cah); setOp(utM, cah); setOp(adM, cah);
      tub.scale.set(lerp(0.12, 0.22, cah), lerp(0.16, 0.38, cah), lerp(0.12, 0.22, cah));
      const fx = lerp(0.42, 0.18, cah); fL.position.set(-fx, -2.15, 0.45); fR.position.set(fx, -2.15, 0.45);
      gonM.color.set(ais > 0.5 ? 0xf0f0f0 : 0xe8d8cc); gL.position.set(-1.3, lerp(1.4, 0.4, ais), 0); gR.position.set(1.3, lerp(1.4, 0.4, ais), 0);
      if (key !== last) { last = key; reTube(vg, [V(0, ais > 0.5 ? -1.0 : -0.4, 0.2), V(0, -1.4, 0.35), V(0, -1.95, 0.45)], 0.11, 16); }
    };
  },
};
