/* ---------- 99. Haemolytic disease of the fetus and newborn */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, RBC } from '../anim.js?v=e17';

export default {
  id: 'rhd', look: 'real', title: 'Rhesus disease: haemolytic disease of the fetus and newborn', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.62,
  cam: [0.4, 0.4, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.2, 0, 0, 0], [0.22, -1.4, 0.4, 6.0, -0.6, 0, 0], [0.44, 0.6, 0.4, 6.6, 0, 0, 0], [0.64, 1.6, 0.4, 5.6, 0.8, 0, 0], [0.84, 0.4, 0.8, 7.0, 0, 0, 0], [1, 0.4, 0.6, 7.2, 0, 0, 0]]),
  steps: [
    [0, 'An Rh-negative mother, an Rh-positive fetus', 'If an Rh-negative woman carries an Rh-positive fetus, fetal red cells carrying the D antigen can enter her circulation, especially at delivery, miscarriage, abdominal trauma or procedures such as amniocentesis.'],
    [0.22, 'Sensitisation', 'Her immune system makes anti-D antibodies. The first pregnancy is usually unaffected, because the response comes late and the first antibodies are IgM, which do not cross the placenta.'],
    [0.44, 'The next pregnancy', 'In a later Rh-positive pregnancy, memory cells rapidly produce IgG anti-D, which crosses the placenta, coats the fetal red cells and causes their destruction.'],
    [0.64, 'Haemolytic disease', 'The fetus becomes anaemic and makes red cells in the liver and spleen, which enlarge, and immature cells appear in the blood, erythroblastosis fetalis. Severe anaemia leads to heart failure and hydrops. After birth, bilirubin rises quickly and can damage the brain, kernicterus.'],
    [0.84, 'Prevention and treatment', 'Anti-D immunoglobulin given to Rh-negative mothers during pregnancy and after delivery destroys fetal cells before she can be sensitised, and has made the disease rare. Affected fetuses can be given intrauterine blood transfusions through the umbilical vein.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const pl = ellip(M(0x8a2a3a, { bump: 0.9, coat: 0.6 }), V(0, 0, 0), [0.4, 2.2, 1.6]); g.add(pl);
    const mat = ellip(M(0xb85a5c, { op: 0.15, fade: true, side: THREE.BackSide }), V(-2.4, 0, 0), [1.8, 2.4, 1.6]); g.add(mat);
    const fet = ellip(M(0xe3a88e, { op: 0.15, fade: true, side: THREE.BackSide }), V(2.4, 0, 0), [1.8, 2.4, 1.6]); g.add(fet);
    const rb = new Flow(g, [V(2.6, -1.0, 0.4), V(1.2, -0.6, 0.3), V(0.0, -0.4, 0.3), V(-1.2, -0.6, 0.3), V(-2.4, -1.0, 0.4)], 10, 0xc01020, 0.12, 0.3, { geo: RBC });
    const igm = new Flow(g, [V(-2.6, 0.8, 0.4), V(-1.4, 0.6, 0.3), V(-0.5, 0.5, 0.3)], 10, 0xffd24a, 0.1, 0.35);
    const igg = new Flow(g, [V(-2.6, 0.8, 0.4), V(-1.2, 0.6, 0.3), V(0.0, 0.5, 0.3), V(1.2, 0.6, 0.3), V(2.4, 0.6, 0.4)], 18, 0x80e0ff, 0.07, 0.45);
    const fR = new Flow(g, [V(1.4, 1.6, 0.4), V(2.4, 0.6, 0.6), V(3.4, 1.4, 0.2), V(2.2, 2.0, 0.0)], 14, 0xc01020, 0.12, 0.25, { geo: RBC });
    const lv = ellip(M(0x7a2a24, { bump: 0.6 }), V(2.6, -1.2, 0.3), [0.7, 0.4, 0.5]); g.add(lv);
    S.lab('Mother: Rh negative', V(-2.4, 2.0, 0.5), 0.0, 1, [-44, -10]);
    S.lab('Fetus: Rh positive', V(2.4, 2.0, 0.5), 0.0, 1, [44, -10]);
    S.lab('Fetal red cells enter the mother', V(-1.2, -0.6, 0.5), 0.02, 0.22, [-44, 10]);
    S.lab('IgM anti-D cannot cross', V(-0.6, 0.6, 0.5), 0.24, 0.44, [-44, -10]);
    S.lab('IgG anti-D crosses the placenta', V(1.2, 0.6, 0.5), 0.46, 0.64, [44, -10]);
    S.lab('Enlarged liver: extramedullary haematopoiesis', V(2.8, -1.2, 0.7), 0.66, 0.84, [44, 10]);
    return (t) => {
      const s = t * D; rb.update(s, win(t, 0.02, 0.22)); igm.update(s, win(t, 0.24, 0.44)); igg.update(s, win(t, 0.44, 0.84)); fR.update(s, 1 - 0.7 * ss(t, 0.5, 0.64));
      lv.scale.set(0.7 * (1 + 0.4 * ss(t, 0.64, 0.74)), 0.4 * (1 + 0.4 * ss(t, 0.64, 0.74)), 0.5);
    };
  },
};
