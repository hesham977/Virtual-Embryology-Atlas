/* ---------- 98. Amniotic fluid: polyhydramnios and oligohydramnios */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e14';

export default {
  id: 'amniofluid', look: 'real', title: 'Amniotic fluid: polyhydramnios and oligohydramnios', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.5,
  cam: [0.6, 0.4, 7.4, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 7.6, 0, 0, 0], [0.22, 2.0, 0.4, 6.4, 0.4, 0, 0], [0.44, 0.6, 0.6, 8.4, 0, 0, 0], [0.66, 0.6, 0.4, 6.4, 0, 0, 0], [0.84, 0.6, 0.8, 7.4, 0, 0, 0], [1, 0.6, 0.6, 7.6, 0, 0, 0]]),
  steps: [
    [0, 'A fluid in constant turnover', 'Amniotic fluid cushions the fetus, allows movement and lung growth, and keeps the temperature stable. It peaks at about 800 millilitres around 34 weeks. From the second half of pregnancy it comes mainly from fetal urine and lung fluid.'],
    [0.22, 'Swallowing and absorption', 'The fetus swallows several hundred millilitres a day. The fluid is absorbed by the gut and returned to the maternal circulation through the placenta, and some is absorbed across the amnion.'],
    [0.44, 'Polyhydramnios', 'Too much fluid, polyhydramnios, results when the fetus cannot swallow or absorb it, as in oesophageal or duodenal atresia and anencephaly, or when it produces too much urine, as with maternal diabetes or the recipient twin. Many cases have no cause found.'],
    [0.66, 'Oligohydramnios', 'Too little fluid results from reduced fetal urine, as in renal agenesis, urinary tract obstruction or placental insufficiency, or from rupture of the membranes.'],
    [0.84, 'Consequences', 'Long-standing oligohydramnios compresses the fetus, causing pulmonary hypoplasia, limb deformities and the flattened face of the Potter sequence. Polyhydramnios increases the risk of preterm labour, cord prolapse and malpresentation.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const sacM = M(0xbfd8ec, { op: 0.28, fade: true, rough: 0.08, coat: 1 }), sac = ellip(sacM, V(), [1, 1, 1]); g.add(sac);
    const ut = ellip(M(0xb85a5c, { bump: 0.6, op: 0.25, fade: true, side: THREE.BackSide }), V(), [1, 1, 1]); g.add(ut);
    const sk = M(0xe3a88e, { bump: 0.4 }); const body = ellip(sk, V(0, -0.3, 0), [0.6, 0.85, 0.5]), head = ellip(sk, V(0, 0.75, 0.1), [0.5, 0.5, 0.5]); g.add(body, head);
    const kid = [ellip(M(0x8e3236, { fade: true }), V(-0.2, -0.3, -0.2), [0.08, 0.14, 0.06]), ellip(M(0x8e3236, { fade: true }), V(0.2, -0.3, -0.2), [0.08, 0.14, 0.06])]; kid.forEach(k => g.add(k));
    const ur = new Flow(g, [V(0, -0.95, 0.3), V(0.5, -1.6, 0.9), V(1.4, -0.6, 1.0), V(1.0, 1.0, 1.0), V(0.15, 0.6, 0.55)], 26, 0xf4e8b0, 0.05, 0.45);
    const sw = new Flow(g, [V(0.1, 0.55, 0.55), V(0.05, 0.3, 0.3), V(0.0, -0.2, 0.2), V(0.6, -0.3, -0.6), V(2.0, 0.2, -1.4)], 18, 0xf4e8b0, 0.045, 0.45);
    S.lab('Amniotic fluid', V(1.6, 1.2, 0.6), 0.0, 0.22, [44, -10]);
    S.lab('Fetal urine', V(0.9, -1.2, 0.9), 0.02, 0.22, [44, 10]);
    S.lab('Swallowed and returned via the placenta', V(0.6, -0.3, -0.6), 0.24, 0.44, [44, 10]);
    S.lab('Polyhydramnios', V(2.2, 1.0, 0.6), 0.46, 0.66, [44, -10]);
    S.lab('Oligohydramnios: uterus compresses the fetus', V(-0.9, 1.0, 0.5), 0.68, 0.84, [-44, -10]);
    return (t) => {
      const s = t * D, poly = win(t, 0.44, 0.66), oli = ss(t, 0.66, 0.74) * (1 - ss(t, 0.94, 1));
      const k = 1 + 0.45 * poly - 0.42 * oli; sac.scale.set(1.9 * k, 2.2 * k, 1.6 * k); ut.scale.set(2.05 * k, 2.35 * k, 1.75 * k);
      ur.update(s, win(t, 0.0, 0.44)); sw.update(s, win(t, 0.22, 0.44)); kid.forEach(m => setOp(m.material, win(t, 0.0, 0.44)));
    };
  },
};
