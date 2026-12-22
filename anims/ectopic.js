/* ---------- 76. Ectopic pregnancy */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, crv } from '../anim.js?v=e21';

export default {
  id: 'ectopic', look: 'real', title: 'Ectopic (tubal) pregnancy', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [0.6, 0.6, 7.4, 0.6, 0.4, 0], view: keyCam([[0, 0.6, 0.8, 7.6, 0.4, 0.4, 0], [0.18, 2.4, 1.0, 5.2, 1.6, 0.8, 0], [0.38, 2.6, 0.6, 4.6, 2.0, 0.9, 0], [0.58, 2.4, 0.2, 4.2, 2.0, 0.6, 0], [0.8, 0.8, 0.8, 7.4, 0.6, 0.2, 0], [1, 0.6, 0.8, 7.6, 0.4, 0.4, 0]]),
  steps: [
    [0, 'The normal journey', 'Fertilisation takes place in the ampulla of the uterine tube. Cilia and muscular contractions of the tube carry the cleaving embryo to the uterus over 3 to 4 days, and the blastocyst implants in the uterine wall around day 6 to 7.'],
    [0.18, 'Implantation in the tube', 'If transport is delayed, usually because the tube has been damaged by pelvic infection, previous ectopic pregnancy, surgery or endometriosis, the blastocyst implants outside the uterus. About 1 to 2 percent of pregnancies are ectopic, and more than 95 percent of these are in the uterine tube, most often in the ampulla.'],
    [0.38, 'A tube cannot hold a pregnancy', 'The trophoblast invades the thin wall of the tube, which has no proper decidua. The tube distends, and the pregnancy test is positive but the uterus is empty on ultrasound.'],
    [0.58, 'Rupture', 'Usually by week 6 to 8 the tube ruptures or the pregnancy bleeds into the tube. Sudden abdominal pain and bleeding into the peritoneal cavity can lead to shock. Ruptured ectopic pregnancy is a surgical emergency and an important cause of maternal death in early pregnancy.'],
    [0.8, 'Other sites and treatment', 'Rarer sites include the ovary, the cervix and the abdominal cavity. An early, unruptured tubal pregnancy can be treated with methotrexate; otherwise the tube is opened or removed by laparoscopy.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xc87068, { bump: 0.5, coat: 0.9 }), ut = ellip(utM, V(0, -0.2, 0), [0.9, 1.2, 0.7]); g.add(ut);
    const cx = tube([V(0, -1.3, 0), V(0, -2.2, 0.05)], 0.3, M(0xd89088, { bump: 0.4 }), 12); g.add(cx);
    const P = [V(0.75, 0.7, 0), V(1.4, 1.05, 0.05), V(2.0, 1.1, 0.1), V(2.6, 0.9, 0.15), V(2.9, 0.4, 0.2)], C = crv(P);
    const tbM = M(0xd88a7a, { bump: 0.4 }), tb = tube(P, 0.12, tbM, 40); g.add(tb);
    const tbL = tube([V(-0.75, 0.7, 0), V(-1.4, 1.05, 0.05), V(-2.0, 1.1, 0.1), V(-2.6, 0.9, 0.15), V(-2.9, 0.4, 0.2)], 0.12, tbM, 40); g.add(tbL);
    const fim = ellip(M(0xd88a7a, { bump: 0.8 }), V(2.95, 0.3, 0.2), [0.3, 0.25, 0.25]); g.add(fim);
    const ov = ellip(M(0xe8c8b0, { bump: 0.7 }), V(2.5, -0.2, 0.1), [0.38, 0.24, 0.24]), ovL = ellip(M(0xe8c8b0, { bump: 0.7 }), V(-2.5, -0.2, 0.1), [0.38, 0.24, 0.24]); g.add(ov, ovL);
    const emM = M(0xf0dcc8, { coat: 1, rough: 0.2 }), em = ellip(emM, V(), [0.12, 0.12, 0.12]); g.add(em);
    const swM = M(0xa83448, { bump: 0.6, fade: true }), sw = ellip(swM, V(2.05, 1.1, 0.1), [0.4, 0.35, 0.35]); g.add(sw);
    const bleed = new Flow(g, [V(2.05, 1.0, 0.3), V(2.0, 0.2, 0.6), V(1.6, -0.8, 0.7), V(0.8, -1.8, 0.8)], 24, 0xb0101c, 0.07, 0.6);
    S.lab('Ampulla', V(2.0, 1.25, 0.2), 0.0, 0.18, [44, -10]);
    S.lab('Uterus', V(-0.6, -0.4, 0.6), 0.0, 1, [-44, 10]);
    S.lab('Embryo implants in the tube', V(2.05, 1.2, 0.2), 0.2, 0.38, [44, -10]);
    S.lab('Distended tube, empty uterus', V(2.05, 1.4, 0.3), 0.4, 0.58, [44, -10]);
    S.lab('Rupture: haemoperitoneum', V(1.8, -0.6, 0.7), 0.6, 0.8, [44, 10]);
    return (t) => {
      const s = t * D;
      let u = ss(t, 0.02, 0.16); let pos;
      if (t < 0.18) pos = C.getPointAt(1 - u * 0.999).clone(); else pos = C.getPointAt(0.52);
      if (t < 0.18 && u > 0.98) pos = V(0.2, 0.2, 0.5);
      em.position.copy(pos);
      const grow = ss(t, 0.3, 0.5) * (1 - ss(t, 0.84, 0.9));
      setOp(swM, grow); sw.scale.set(0.2 + 0.3 * grow, 0.2 + 0.25 * grow, 0.2 + 0.25 * grow); em.scale.setScalar(0.12 + 0.12 * grow);
      bleed.update(s, win(t, 0.6, 0.82));
    };
  },
};
