/* ---------- 69. Placenta previa and placenta accreta */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e60';

export default {
  id: 'placentaab', look: 'real', title: 'Abnormal placentation: placenta praevia and the accreta spectrum', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.62,
  cam: [6.6, 0.4, 4.4, 0, 0, 0], view: keyCam([[0, 6.8, 0.8, 4.4, 0, 0.2, 0], [0.18, 7.2, 0.6, 4.8, 0, 0.3, 0], [0.28, 6.4, -0.4, 4.2, 0, -0.6, 0], [0.4, 5.8, -1.4, 3.6, 0, -1.6, 0], [0.6, 5.6, 0.0, 4.0, 0, -0.6, 0.6], [0.8, 5.2, -0.4, 3.6, 0, -0.8, 0.6], [1, 6.8, 0.8, 4.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Normal implantation', 'The blastocyst normally implants in the upper part of the uterus, on the posterior or anterior wall. The placenta develops there, and its villi are anchored in the decidua basalis, separated from the myometrium by a layer of fibrinoid that allows it to separate cleanly after birth.'],
    [0.2, 'Placenta praevia', 'If the blastocyst implants low, near the internal os of the cervix, the placenta partly or completely covers the os. As the lower uterine segment stretches in late pregnancy, the placenta separates and bleeds.'],
    [0.4, 'Painless bleeding', 'Placenta praevia typically causes painless bright red vaginal bleeding in the third trimester. Vaginal examination is avoided until ultrasound has located the placenta, and a complete praevia requires delivery by caesarean section.'],
    [0.6, 'Placenta accreta spectrum', 'Where the decidua basalis is deficient, often over a previous caesarean scar, the villi attach directly to the myometrium (accreta), invade into it (increta), or penetrate through it to the serosa or bladder (percreta).'],
    [0.8, 'Why it matters', 'The placenta cannot separate after delivery, causing massive haemorrhage. Placenta praevia over a previous caesarean scar carries the highest risk, so these pregnancies are planned with a specialist team, often with caesarean hysterectomy.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const myM = M(0xb85a5c, { bump: 0.6, op: 0.2, fade: true, side: THREE.DoubleSide }), my = ellip(myM, V(0, 0.4, 0), [1.6, 2.2, 1.5]); g.add(my);
    const cav = ellip(M(0xd8c4e0, { op: 0.1, fade: true, rough: 0.1, side: THREE.BackSide }), V(0, 0.4, 0), [1.35, 1.95, 1.25]); g.add(cav);
    const cx = tube([V(0, -1.75, 0), V(0, -2.4, 0), V(0, -3.0, 0.05)], 0.32, M(0xd89088, { bump: 0.4 }), 16); g.add(cx);
    const os = ellip(M(0x3a1418, { flat: true }), V(0, -1.82, 0), [0.12, 0.03, 0.12]); g.add(os);
    const plM = M(0x8a2a3a, { bump: 0.9, coat: 0.6 }), pl = ellip(plM, V(), [0.9, 0.22, 0.75]); g.add(pl);
    const villM = M(0xa83448, { bump: 0.5, fade: true }), vill = []; for (let i = 0; i < 7; i++) { const v = tube([V(0, 0, 0), V(0, 0.3, 0)], 0.04, villM, 6); g.add(v); vill.push(v); }
    const scarM = M(0xf0e0d0, { fade: true, flat: true }), scar = ellip(scarM, V(0, -0.75, 1.32), [0.5, 0.05, 0.05]); g.add(scar);
    const bl = ellip(M(0xd69a8c, { bump: 0.4 }), V(0, -1.4, 2.0), [0.7, 0.5, 0.45]); g.add(bl);
    const bleed = new Flow(g, [V(0, -1.6, 0.1), V(0, -1.9, 0.0), V(0, -2.5, 0.0), V(0, -3.2, 0.05), V(0, -3.8, 0.1)], 18, 0xc0101c, 0.06, 0.7);
    S.lab('Uterus', V(1.4, 1.4, 0.6), 0, 1, [44, -10]);
    S.lab('Placenta in the upper segment', V(0.2, 2.1, -0.6), 0.02, 0.2, [44, -10]);
    S.lab('Internal os', V(0, -1.85, 0.2), 0.1, 0.4, [44, 10]);
    S.lab('Placenta covers the os', V(0.6, -1.55, 0.3), 0.22, 0.4, [44, 0]);
    S.lab('Painless bleeding', V(0, -3.2, 0.1), 0.42, 0.58, [-44, 10]);
    S.lab('Previous caesarean scar', V(0, -0.72, 1.38), 0.6, 1, [-44, 10]);
    S.lab('Villi invade the myometrium', V(0, -0.6, 1.4), 0.62, 0.8, [44, -10]);
    S.lab('Percreta reaches the bladder', V(0, -1.2, 1.7), 0.72, 0.8, [44, 10]);
    return (t) => {
      const s = t * D;
      const pv = ss(t, 0.2, 0.3), acc = ss(t, 0.6, 0.66), inv = ss(t, 0.64, 0.78) * (1 - ss(t, 0.94, 1));
      let pos = V(0, 2.12, -0.35), rot = V(-0.25, 0, 0);
      if (pv > 0) { pos = V(0, lerp(2.12, -1.6, pv), lerp(-0.35, 0.0, pv)); rot = V(lerp(-0.25, 0, pv), 0, 0); }
      if (acc > 0) { pos = pos.clone().lerp(V(0, -0.75, 0.82), acc); rot = V(lerp(rot.x, -1.4, acc), 0, 0); }
      pl.position.copy(pos); pl.rotation.set(rot.x, 0, 0);
      vill.forEach((v, i) => { const off = V((i - 3) * 0.18, 0, 0); v.position.copy(pos.clone().add(off).add(V(0, 0, 0.1))); v.rotation.set(Math.PI / 2 - 0.2, 0, 0); v.scale.set(1, 0.5 + 2.6 * inv, 1); });
      setOp(villM, acc); setOp(scarM, acc);
      bleed.update(s, win(t, 0.36, 0.58) + win(t, 0.82, 0.96));
    };
  },
};
