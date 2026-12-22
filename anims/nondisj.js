/* ---------- 92. Nondisjunction and trisomy */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e20';
import { cellBody, chromosome } from './_kit.js?v=e20';

export default {
  id: 'nondisj', look: 'real', title: 'Nondisjunction in meiosis: trisomy 21 and monosomy X', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0, 0.2, 9.0, 0, -0.2, 0], view: keyCam([[0, 0, 0.6, 5.6, 0, 1.6, 0], [0.22, 0.8, 0.4, 8.6, 0, 0.4, 0], [0.44, -0.6, 0.6, 9.0, 0, -0.4, 0], [0.66, 0.4, 0.4, 6.4, 0, -1.6, 0], [1, 0, 0.4, 9.4, 0, -0.2, 0]]),
  steps: [
    [0, 'Normal disjunction', 'In meiosis I the paired homologous chromosomes separate to opposite poles, and in meiosis II the sister chromatids separate. Each gamete receives exactly one copy of every chromosome.'],
    [0.22, 'Nondisjunction', 'If a pair of chromosomes fails to separate, one daughter cell receives both copies and the other none. After fertilisation by a normal gamete, the zygote has 47 chromosomes, a trisomy, or 45, a monosomy.'],
    [0.44, 'Trisomy 21', 'Down syndrome is the commonest viable trisomy, about 1 in 700 to 800 births. In most cases the extra chromosome comes from nondisjunction in maternal meiosis I, and the risk rises steeply with maternal age because oocytes stay arrested in meiosis for decades.'],
    [0.66, 'Other trisomies and monosomy X', 'Trisomy 18 (Edwards) and trisomy 13 (Patau) cause severe malformations and early death. Monosomy X, 45,X, gives Turner syndrome; most such conceptions miscarry. Most other autosomal monosomies and trisomies are lost as early miscarriages.'],
    [0.84, 'Other mechanisms', 'Down syndrome can also result from a Robertsonian translocation, which can be inherited from a carrier parent, or from mosaicism after nondisjunction in an early cleavage division, which often gives a milder phenotype.'],
  ],
  build(S) {
    const g = S.root;
    const mk = (p, r) => { const c = cellBody(g, { r, c: 0xf6d2c6, gran: 50, op: 0.22 }); c.G.position.copy(p); return c; };
    const top = mk(V(0, 1.8, 0), 0.95), L = mk(V(-1.6, -0.6, 0), 0.8), Rc = mk(V(1.6, -0.6, 0), 0.8);
    const a1 = chromosome(0x4a8ae0, 0.42), a2 = chromosome(0xe05a8a, 0.42), b1 = chromosome(0x60c080, 0.3), b2 = chromosome(0xe0a040, 0.3); g.add(a1, a2, b1, b2);
    const spM = M(0xcfe6ff, { op: 0.35, fade: true, em: 0x6090c0, emI: 0.3 }), spindle = new THREE.Group(); g.add(spindle);
    for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 1.0; const c = new THREE.QuadraticBezierCurve3(V(-0.85, 1.8, 0), V(0, 1.8 + 0.5 * a, 0.3 * Math.sin(i)), V(0.85, 1.8, 0)); spindle.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.006, 4), spM)); }
    const zy = mk(V(0, -2.4, 0), 0.75); const z1 = chromosome(0x4a8ae0, 0.36, { single: true }), z2 = chromosome(0xe05a8a, 0.36, { single: true }), z3 = chromosome(0xb0b0c0, 0.36, { single: true }); g.add(z1, z2, z3);
    const zMats = [...z1.userData.mats, ...z2.userData.mats, ...z3.userData.mats]; zMats.forEach(m => { m.transparent = true; });
    S.lab('Chromosome pair', () => a1.position.clone().add(V(0, 0.25, 0.1)), 0, 0.22, [44, -10]);
    S.lab('Both copies to one cell', V(-1.6, -0.2, 0.5), 0.24, 0.44, [-44, -10]);
    S.lab('Gamete with no copy', V(1.6, -0.2, 0.5), 0.26, 0.44, [44, -10]);
    S.lab('Zygote with three copies: trisomy', V(0, -2.4, 0.6), 0.36, 0.84, [44, 10]);
    return (t) => {
      const sep = ss(t, 0.06, 0.18) * (1 - ss(t, 0.2, 0.24)), nd = ss(t, 0.26, 0.36), z = ss(t, 0.36, 0.44);
      a1.position.set(lerp(-0.2, -1.6, sep) + lerp(0, -1.4, nd), lerp(1.8, -0.6, Math.max(sep, nd)), 0.1); a2.position.set(lerp(0.2, 1.6, sep) + lerp(0, -1.8, nd), lerp(1.8, -0.6, Math.max(sep, nd)), 0.1);
      b1.position.set(lerp(-0.5, -1.9, Math.max(sep, nd)), lerp(1.8, -0.6, Math.max(sep, nd)), -0.1); b2.position.set(lerp(0.5, 1.9, Math.max(sep, nd)), lerp(1.8, -0.6, Math.max(sep, nd)), -0.1);
      [a1, a2, b1, b2].forEach((c, i) => { c.rotation.z = 0.3 * (i % 2 ? 1 : -1) + 0.1 * Math.sin(t * 40 + i); });
      spindle.visible = t < 0.4; spM.opacity = 0.35 * (1 - ss(t, 0.3, 0.4));
      zy.setOp(z); zMats.forEach(m => { m.opacity = z; m.visible = z > 0.01; });
      z1.position.set(-0.3, -2.4, 0.1); z2.position.set(0, -2.4, 0.15); z3.position.set(0.3, -2.4, 0.1); z1.rotation.z = 0.3; z3.rotation.z = -0.3;
    };
  },
};
