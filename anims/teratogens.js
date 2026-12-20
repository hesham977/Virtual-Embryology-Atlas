/* ---------- 81. Teratogens and critical periods */
import * as THREE from 'three';
import { M, V, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e14';

export default {
  id: 'teratogens', look: 'real', title: 'Teratogens and critical periods of development', ch: 'Clinical embryology', sys: 'Early development', dur: 48, poster: 0.5,
  cam: [0, 0.2, 11.6, 0, 0, 0], view: keyCam([[0, 0, 0.4, 11.8, 0, 0, 0], [0.2, -2.0, 0.4, 9.4, -1.6, 0, 0], [0.4, 0.6, 0.8, 11.2, 0, 0, 0], [0.6, 1.6, 0.6, 10.6, 0.6, 0, 0], [0.8, 0.0, 1.4, 11.4, 0, 0, 0], [1, 0, 0.4, 11.8, 0, 0, 0]]),
  steps: [
    [0, 'All or none in the first two weeks', 'During the first two weeks after fertilisation, before the germ layers form, an insult usually either kills the conceptus or is fully repaired, because the remaining cells are still interchangeable. Major malformations are uncommon from exposures in this period.'],
    [0.2, 'The embryonic period is the most sensitive', 'From week 3 to week 8 the organs are forming, and each has a critical period when it is most vulnerable: the heart from about week 3 to 6, the limbs about week 4 to 6, the lip about week 5 to 6, the palate about week 6 to 9. The central nervous system remains sensitive throughout pregnancy.'],
    [0.4, 'The fetal period', 'After week 8, exposure mainly causes growth restriction, functional defects and minor anomalies, but the brain, eyes, teeth and external genitalia can still be damaged.'],
    [0.6, 'Classic teratogens', 'Thalidomide causes limb defects; isotretinoin, craniofacial, heart and brain defects; valproate, neural tube defects; warfarin, nasal hypoplasia and stippled epiphyses; ACE inhibitors in the second and third trimesters, fetal kidney damage; alcohol, fetal alcohol syndrome.'],
    [0.8, 'Infections and other agents', 'Rubella in early pregnancy causes cataract, heart defects and deafness; cytomegalovirus and toxoplasmosis damage the brain and eyes; Zika virus causes microcephaly. High fever, ionising radiation and poorly controlled maternal diabetes are also teratogenic.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const rows = [['CNS', 0x6fa8e0, 3, 38], ['Heart', 0xd04050, 3, 6], ['Limbs', 0xe0a040, 4, 6], ['Eyes', 0x40b0a0, 4, 8], ['Ears', 0xb080d0, 4, 9], ['Lip', 0xe07080, 5, 6], ['Palate', 0xe09060, 6, 9], ['Genitalia', 0x80c060, 7, 9], ['Teeth', 0xe8e0c8, 6, 8]];
    const X = (w) => lerp(-4.2, 4.2, Math.min(w, 38) <= 8 ? (w - 1) / 7 * 0.72 : 0.72 + (Math.min(w, 38) - 8) / 30 * 0.28);
    const base = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.06, 0.4), M(0x605858, {})); base.position.set(0, -2.6, 0); g.add(base);
    const bars = [];
    rows.forEach(([n, c, a, b], i) => {
      const y = 2.2 - i * 0.52, x0 = X(a), x1 = X(b);
      const bm = M(c, { coat: 0.8, rough: 0.3, fade: true }), bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.32, 0.3), bm); bar.position.set((x0 + x1) / 2, y, 0); bar.scale.x = x1 - x0; g.add(bar);
      const late = new THREE.Mesh(new THREE.BoxGeometry(1, 0.18, 0.2), M(c, { op: 0.45, fade: true })); const lx1 = X(38); late.position.set((x1 + lx1) / 2, y, 0); late.scale.x = Math.max(0.001, lx1 - x1); g.add(late);
      bars.push({ bar, bm, late, i, n, y, x0 });
      S.lab(n, V(x0 - 0.1, y, 0.2), 0.18, 0.8, [-50, 0]);
    });
    const preM = M(0x9a9090, { op: 0.3, fade: true }), pre = new THREE.Mesh(new THREE.BoxGeometry(1, 4.7, 0.2), preM); pre.position.set((X(1) + X(2.9)) / 2, 0.1, -0.2); pre.scale.x = X(2.9) - X(1); g.add(pre);
    const mk = new THREE.Mesh(new THREE.BoxGeometry(0.035, 5.2, 0.1), M(0xfff4d0, { em: 0xfff0c0, emI: 0.15 })); g.add(mk);
    [1, 3, 8, 16, 38].forEach(w => { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.3), M(0xc0b8b0, {})); tk.position.set(X(w), -2.5, 0); g.add(tk); S.lab('Week ' + w, V(X(w), -2.75, 0.2), 0.0, 1, [0, 22]); });
    S.lab('All or none (weeks 1 to 2)', V(X(2), 2.6, 0.2), 0.0, 0.2, [0, -30]);
    S.lab('Major malformations (weeks 3 to 8)', V(X(5.5), 2.6, 0.2), 0.2, 0.4, [0, -30]);
    S.lab('Functional defects and minor anomalies', V(X(20), 2.6, 0.2), 0.4, 0.6, [0, -30]);
    return (t) => {
      const sweep = lerp(1, 38, ss(t, 0.0, 0.5)); mk.position.set(X(sweep), 0, 0.1);
      bars.forEach(b => { const on = ss(t, 0.18 + b.i * 0.012, 0.26 + b.i * 0.012); setOp(b.bm, on); setOp(b.late.material, on * (t > 0.36 ? 1 : 0)); });
      setOp(preM, 1);
    };
  },
};
