/* ---------- 299. The ovarian and uterine cycles */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e62';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e62';

export default {
  id: 'ovulation', look: 'real', title: 'The ovarian and uterine cycles', ch: 'General embryology', sys: 'Genital system', dur: 46, poster: 0.6,
  cam: [0.4, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0, 0], [0.24, 1.8, 0.6, 4.6, 1.0, 0.2, 0], [0.5, 1.8, 0.6, 4.2, 1.0, 0.2, 0], [0.74, -0.8, 0.4, 4.6, -0.8, -0.2, 0], [1, 0.4, 0.6, 7.0, 0, 0, 0]]),
  steps: [
    [0, 'Hormonal control', 'Each month, gonadotrophin-releasing hormone from the hypothalamus drives the pituitary to release FSH and LH. These act on the ovary, and the ovarian hormones in turn shape the endometrium of the uterus, preparing it for a possible implantation.'],
    [0.24, 'The follicular phase', 'FSH recruits a group of follicles; one becomes dominant and grows into a mature, Graafian follicle with a fluid-filled antrum. Its granulosa cells make rising oestrogen, which rebuilds the endometrium in the proliferative phase. The primary oocyte inside is still arrested in prophase of meiosis I.'],
    [0.5, 'Ovulation', 'High oestrogen triggers a surge of LH. The oocyte completes meiosis I, forming a secondary oocyte and a polar body, and arrests again in metaphase II. About 36 hours after the surge the follicle ruptures and releases the oocyte with its cumulus cells, swept into the uterine tube by the fimbriae.'],
    [0.74, 'The luteal phase', 'The ruptured follicle becomes the corpus luteum, which secretes progesterone and oestrogen and turns the endometrium into a secretory lining rich in glycogen. If no embryo implants, the corpus luteum regresses 10 to 12 days after ovulation, progesterone falls and the functional layer of the endometrium is shed as menstruation. If an embryo does implant, its hCG rescues the corpus luteum.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ovM = M(0xe8d0c0, { bump: 0.6, op: 0.75, fade: true }), ov = ellip(ovM, V(1.2, 0.3, 0), [0.8, 0.5, 0.5]); g.add(ov);
    const flM = M(0xf8e0a0, { op: 0.8, fade: true }), fl = ellip(flM, V(1.5, 0.35, 0.25), [0.1, 0.1, 0.1]); g.add(fl);
    const oo = ellip(M(0xf0f0ff, { em: 0x8080a0, emI: 0.3 }), V(1.5, 0.35, 0.3), [0.05, 0.05, 0.05]); g.add(oo);
    const clM = M(0xf0c030, { bump: 0.8, fade: true }), cl = ellip(clM, V(1.5, 0.35, 0.25), [0.25, 0.25, 0.2]); g.add(cl);
    const tbt = tube([V(0.4, -0.1, 0), V(0.9, 0.9, 0.2), V(1.7, 0.9, 0.3), V(2.0, 0.5, 0.4)], 0.07, M(0xe0a0b0, { bump: 0.4 }), 30); g.add(tbt);
    const utM = M(0xc06a66, { bump: 0.6 }), ut = ellip(utM, V(-0.8, -0.3, 0), [0.6, 0.8, 0.45]); g.add(ut);
    const enM = M(0xd84050, { bump: 1.0, fade: true }), en = ellip(enM, V(-0.8, -0.3, 0.05), [0.3, 0.5, 0.3]); g.add(en);
    const mn = new Flow(g, [V(-0.8, -0.8, 0.1), V(-0.8, -1.3, 0.1), V(-0.8, -2.0, 0.1)], 12, 0xa01020, 0.05, 0.5);
    const lh = dots(g, 20, M(0x60c0ff, { em: 0x3080c0, emI: 0.6 }), (i, t) => { const u = ((i / 20) + t * 3) % 1; return [V(0.0 + 1.2 * u, 2.2 - 1.6 * u, 0.2 + 0.2 * R(i)), 0.035 * win(t, 0.46, 0.56)]; });
    S.lab('FSH: dominant Graafian follicle', () => fl.position, 0.24, 0.5, [44, -10]);
    S.lab('Oestrogen: proliferative endometrium', () => en.position, 0.28, 0.5, [-44, -10]);
    S.lab('LH surge: ovulation', V(1.6, 0.4, 0.4), 0.5, 0.74, [44, 10]);
    S.lab('Corpus luteum: progesterone', () => cl.position, 0.62, 0.9, [44, -10]);
    S.lab('Secretory endometrium, then menstruation', () => en.position, 0.74, 1, [-44, 10]);
    return (t) => {
      const s = t * D, gf = ss(t, 0.06, 0.46), ovu = ss(t, 0.5, 0.58), lut = ss(t, 0.58, 0.68) * (1 - ss(t, 0.88, 0.98));
      fl.scale.setScalar(0.06 + 0.26 * gf); setOp(flM, 0.8 * (1 - ovu)); oo.position.set(lerp(1.5, 1.95, ovu), lerp(0.35, 0.55, ovu), lerp(0.3, 0.42, ovu)); setOp(clM, lut); setOp(ovM, 0.75); lh.set(t);
      const th = 0.2 + 0.35 * ss(t, 0.2, 0.5) + 0.15 * ss(t, 0.6, 0.75) - 0.5 * ss(t, 0.88, 0.96); en.scale.set(0.3 * (0.5 + th), 0.5 * (0.6 + th * 0.8), 0.3); setOp(enM, 1); mn.update(s, ss(t, 0.9, 0.95));
    };
  },
};
