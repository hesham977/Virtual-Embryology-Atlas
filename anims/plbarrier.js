/* ---------- 96. The placental barrier and placental transfer */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e18';

export default {
  id: 'plbarrier', look: 'real', title: 'The placental membrane and placental transfer', ch: 'General embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.5,
  cam: [0.6, 0.4, 6.6, 0, 0, 0], view: keyCam([[0, 0.6, 0.8, 6.8, 0, 0, 0], [0.2, 1.4, 0.4, 4.6, 0.4, 0, 0], [0.4, -1.2, 0.6, 5.4, 0, 0, 0], [0.6, 1.2, 0.2, 5.0, 0.3, -0.3, 0], [0.8, 0.4, 1.0, 6.0, 0, 0, 0], [1, 0.6, 0.8, 6.8, 0, 0, 0]]),
  steps: [
    [0, 'A villus bathed in maternal blood', 'In the human haemochorial placenta, chorionic villi containing fetal capillaries hang in the intervillous space, which is filled with maternal blood from the spiral arteries. The two circulations do not normally mix.'],
    [0.2, 'The placental membrane', 'Early in pregnancy the barrier has four layers: syncytiotrophoblast, cytotrophoblast, connective tissue and fetal capillary endothelium. Later the cytotrophoblast thins out and capillaries press against the syncytium, so the barrier becomes very thin, which speeds exchange.'],
    [0.4, 'Gases and nutrients', 'Oxygen and carbon dioxide cross by simple diffusion; fetal haemoglobin binds oxygen more strongly than adult haemoglobin. Glucose crosses by facilitated diffusion, and amino acids and iron by active transport.'],
    [0.6, 'Antibodies and hormones', 'Maternal IgG antibodies are carried across by receptor-mediated transcytosis, giving the newborn passive immunity, but IgM does not cross. The syncytiotrophoblast makes hCG, progesterone, oestrogens and human placental lactogen.'],
    [0.8, 'What else crosses', 'Most drugs, alcohol, nicotine and some viruses, such as rubella, cytomegalovirus and HIV, cross the placenta. Maternal antibodies against fetal red cells can cross and cause haemolytic disease of the newborn.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ivs = ellip(M(0x8a1c2a, { op: 0.25, fade: true, side: THREE.BackSide }), V(0, 0, 0), [3.0, 2.2, 1.8]); g.add(ivs);
    const vM = M(0xe8b0a0, { bump: 0.5, op: 0.6, fade: true }), vil = tube([V(0, 2.4, 0), V(0, 0.8, 0), V(0, -1.2, 0)], 0.9, vM, 24), cap = ellip(vM, V(0, -1.2, 0), [0.9, 0.9, 0.9]); g.add(vil, cap);
    const ctM = M(0xd8a890, { bump: 0.4, op: 0.5, fade: true }), ct = tube([V(0, 2.4, 0), V(0, 0.8, 0), V(0, -1.2, 0)], 0.78, ctM, 24); g.add(ct);
    const fcM = M(0xb03040, { bump: 0.3 }), fc = tube([V(-0.3, 2.4, 0.2), V(-0.5, 0.6, 0.35), V(0, -1.4, 0.35), V(0.5, 0.6, 0.35), V(0.3, 2.4, 0.2)], 0.14, fcM, 60); g.add(fc);
    const mat = new Flow(g, [V(-2.8, -2.0, 0.4), V(-1.6, -1.8, 0.8), V(0, -2.0, 1.2), V(1.6, -1.0, 1.0), V(2.6, 0.6, 0.6)], 30, 0xc0101c, 0.07, 0.3);
    const fet = new Flow(g, [V(-0.3, 2.4, 0.2), V(-0.5, 0.6, 0.35), V(0, -1.4, 0.35), V(0.5, 0.6, 0.35), V(0.3, 2.4, 0.2)], 24, 0xe8304a, 0.05, 0.4);
    const ox = new Flow(g, [V(1.6, -1.0, 1.0), V(0.9, -1.0, 0.7), V(0.45, -1.0, 0.4)], 12, 0x9ad8ff, 0.04, 0.5);
    const ab = new Flow(g, [V(-1.8, -0.4, 0.9), V(-1.0, -0.2, 0.6), V(-0.5, -0.1, 0.4)], 10, 0xffd24a, 0.05, 0.4);
    S.lab('Intervillous space: maternal blood', V(1.8, -1.4, 1.1), 0.0, 0.2, [44, 10]);
    S.lab('Chorionic villus', V(0.8, 1.6, 0.6), 0.0, 0.2, [44, -10]);
    S.lab('Fetal capillaries', V(0.5, 0.6, 0.45), 0.02, 0.4, [44, 0]);
    S.lab('Syncytiotrophoblast', V(-0.9, 1.2, 0.3), 0.2, 0.4, [-44, -10]);
    S.lab('Cytotrophoblast thins out', V(-0.75, 0.6, 0.3), 0.24, 0.4, [-44, 10]);
    S.lab('Oxygen by diffusion', V(1.0, -1.0, 0.8), 0.42, 0.6, [44, 10]);
    S.lab('IgG by transcytosis', V(-1.0, -0.2, 0.7), 0.62, 0.8, [-44, 10]);
    return (t) => {
      const s = t * D; setOp(ctM, 1 - 0.85 * ss(t, 0.26, 0.38));
      mat.update(s, 1); fet.update(s, 1); ox.update(s, win(t, 0.4, 0.62)); ab.update(s, win(t, 0.6, 0.82));
    };
  },
};
