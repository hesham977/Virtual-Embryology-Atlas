/* ---------- 92. Nondisjunction and trisomy */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e15';

export default {
  id: 'nondisj', look: 'real', title: 'Nondisjunction in meiosis: trisomy 21 and monosomy X', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0, 0.2, 10.4, 0, -0.2, 0], view: keyCam([[0, 0, 0.4, 10.6, 0, -0.2, 0], [0.22, 0.8, 0.4, 9.8, 0, -0.2, 0], [0.44, -0.6, 0.6, 10.0, 0, -0.4, 0], [0.66, 0.4, 0.4, 10.2, 0, -0.4, 0], [1, 0, 0.4, 10.6, 0, -0.2, 0]]),
  steps: [
    [0, 'Normal disjunction', 'In meiosis I the paired homologous chromosomes separate to opposite poles, and in meiosis II the sister chromatids separate. Each gamete receives exactly one copy of every chromosome.'],
    [0.22, 'Nondisjunction', 'If a pair of chromosomes fails to separate, one daughter cell receives both copies and the other none. After fertilisation by a normal gamete, the zygote has 47 chromosomes, a trisomy, or 45, a monosomy.'],
    [0.44, 'Trisomy 21', 'Down syndrome is the commonest viable trisomy, about 1 in 700 to 800 births. In most cases the extra chromosome comes from nondisjunction in maternal meiosis I, and the risk rises steeply with maternal age because oocytes stay arrested in meiosis for decades.'],
    [0.66, 'Other trisomies and monosomy X', 'Trisomy 18 (Edwards) and trisomy 13 (Patau) cause severe malformations and early death. Monosomy X, 45,X, gives Turner syndrome; most such conceptions miscarry. Most other autosomal monosomies and trisomies are lost as early miscarriages.'],
    [0.84, 'Other mechanisms', 'Down syndrome can also result from a Robertsonian translocation, which can be inherited from a carrier parent, or from mosaicism after nondisjunction in an early cleavage division, which often gives a milder phenotype.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const cell = (p, r) => { const m = ellip(M(0xf0dcc8, { op: 0.35, fade: true, rough: 0.2, coat: 1 }), p, [r, r, r]); g.add(m); return m; };
    const top = cell(V(0, 1.8, 0), 0.9), L = cell(V(-1.6, -0.6, 0), 0.8), R = cell(V(1.6, -0.6, 0), 0.8);
    const chr = (c) => { const m = tube([V(0, -0.22, 0), V(0, 0.22, 0)], 0.07, M(c, { coat: 0.8, fade: true }), 8); g.add(m); return m; };
    const a1 = chr(0x4a8ae0), a2 = chr(0xe05a8a), b1 = chr(0x60c080), b2 = chr(0xe0a040);
    const zy = cell(V(0, -2.4, 0), 0.7); const z1 = chr(0x4a8ae0), z2 = chr(0xe05a8a), z3 = chr(0xc0c0c0);
    S.lab('Chromosome pair', V(0, 2.3, 0.5), 0, 0.22, [44, -10]);
    S.lab('Both copies to one cell', V(-1.6, -0.2, 0.5), 0.24, 0.44, [-44, -10]);
    S.lab('Gamete with no copy', V(1.6, -0.2, 0.5), 0.26, 0.44, [44, -10]);
    S.lab('Zygote with three copies: trisomy', V(0, -2.4, 0.6), 0.36, 0.84, [44, 10]);
    return (t) => {
      const sep = ss(t, 0.06, 0.18) * (1 - ss(t, 0.2, 0.24)), nd = ss(t, 0.26, 0.36), z = ss(t, 0.36, 0.44);
      a1.position.set(lerp(-0.2, -1.6, sep) + lerp(0, -1.4, nd), lerp(1.8, -0.6, Math.max(sep, nd)), 0.1); a2.position.set(lerp(0.2, 1.6, sep) + lerp(0, -1.8, nd), lerp(1.8, -0.6, Math.max(sep, nd)), 0.1);
      b1.position.set(lerp(-0.5, -1.9, Math.max(sep, nd)), lerp(1.8, -0.6, Math.max(sep, nd)), -0.1); b2.position.set(lerp(0.5, 1.9, Math.max(sep, nd)), lerp(1.8, -0.6, Math.max(sep, nd)), -0.1);
      [zy.material, z1.material, z2.material, z3.material].forEach(m => setOp(m, z));
      z1.position.set(-0.3, -2.4, 0.1); z2.position.set(0, -2.4, 0.1); z3.position.set(0.3, -2.4, 0.1);
    };
  },
};
