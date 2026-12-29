/* ---------- 93. The ovarian cycle and ovulation */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e65';

export default {
  id: 'ovarian', look: 'real', title: 'The ovarian cycle: follicle development, ovulation and the corpus luteum', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.52,
  cam: [0.4, 0.4, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.2, 0, 0, 0], [0.2, 1.4, 0.4, 5.6, 0.4, 0, 0], [0.4, 1.8, 0.2, 5.0, 0.8, 0.2, 0], [0.56, 2.6, 0.4, 4.6, 1.2, 0.4, 0], [0.74, 1.4, 0.6, 5.4, 0.6, 0.2, 0], [1, 0.4, 0.6, 7.2, 0, 0, 0]]),
  steps: [
    [0, 'Primordial follicles', 'The ovary contains primordial follicles, each a primary oocyte surrounded by a single layer of flat follicular cells. Each month, under follicle-stimulating hormone, a group of them begins to grow.'],
    [0.2, 'Growing follicles', 'The follicular cells become cuboidal and multiply to form the granulosa layer, and the zona pellucida forms around the oocyte. The surrounding stroma forms the theca interna, which makes androgens that granulosa cells convert to oestrogen.'],
    [0.4, 'The mature follicle', 'Fluid collects in an antrum, and usually only one dominant follicle reaches maturity. The oocyte sits on a mound of granulosa cells, the cumulus oophorus, and the follicle bulges from the ovarian surface.'],
    [0.56, 'Ovulation', 'A surge of luteinising hormone triggers completion of meiosis I and, about a day and a half later, rupture of the follicle. The secondary oocyte, surrounded by the corona radiata, is released and swept into the uterine tube by the fimbriae.'],
    [0.74, 'Corpus luteum', 'The remaining granulosa and theca cells form the corpus luteum, which secretes progesterone and oestrogen to prepare the endometrium. If pregnancy occurs, hCG from the trophoblast maintains it; otherwise it degenerates 10 to 12 days after ovulation into the corpus albicans.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ov = ellip(M(0xe8c8b0, { bump: 0.7, op: 0.45, fade: true }), V(0, 0, 0), [2.4, 1.6, 1.2]); g.add(ov);
    const prim = []; for (let i = 0; i < 8; i++) { const p = ellip(M(0xf0dcc8, { coat: 0.6 }), V(-1.6 + (i % 4) * 0.4, -0.8 + Math.floor(i / 4) * 0.35, 0.6), [0.1, 0.1, 0.1]); g.add(p); prim.push(p); }
    const fM = M(0xe8b878, { bump: 0.8, op: 0.75, fade: true }), fol = ellip(fM, V(), [1, 1, 1]); g.add(fol);
    const anM = M(0xf8f0c0, { op: 0.55, fade: true, rough: 0.1, coat: 1 }), ant = ellip(anM, V(), [1, 1, 1]); g.add(ant);
    const ooM = M(0xf0c8d8, { coat: 1, rough: 0.2 }), oo = ellip(ooM, V(), [0.16, 0.16, 0.16]); g.add(oo);
    const cl = ellip(M(0xe0b030, { bump: 0.8, fade: true }), V(1.2, 0.5, 0.2), [0.7, 0.6, 0.6]); g.add(cl);
    S.lab('Primordial follicles', V(-1.2, -0.6, 0.7), 0.0, 0.2, [-44, 10]);
    S.lab('Granulosa cells and zona pellucida', V(1.2, 0.5, 0.6), 0.22, 0.4, [44, -10]);
    S.lab('Antrum', V(1.2, 0.6, 0.5), 0.42, 0.56, [44, -10]);
    S.lab('Cumulus oophorus with oocyte', V(1.0, 0.3, 0.6), 0.42, 0.56, [-44, 10]);
    S.lab('Oocyte released', V(2.6, 1.3, 0.5), 0.6, 0.74, [44, -10]);
    S.lab('Corpus luteum: progesterone', V(1.2, 0.5, 0.7), 0.76, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.2, 0.36), an = ss(t, 0.4, 0.5), ovu = ss(t, 0.58, 0.66), lu = ss(t, 0.74, 0.8);
      const r = lerp(0.18, 0.75, gr) + 0.25 * an; fol.position.set(lerp(0.2, 1.3, gr), lerp(0, 0.55, gr), lerp(0.4, 0.4, gr)); fol.scale.setScalar(r);
      setOp(fM, ss(t, 0.18, 0.22) * (1 - lu)); ant.position.copy(fol.position).add(V(0.12, 0.08, 0)); ant.scale.setScalar(r * 0.7 * an + 0.001); setOp(anM, an * (1 - ovu));
      const op = fol.position.clone().add(V(-r * 0.4, -r * 0.3, 0.1)); oo.position.copy(op.lerp(V(2.8, 1.5, 0.4), ovu)); setOp(cl.material, lu);
    };
  },
};
