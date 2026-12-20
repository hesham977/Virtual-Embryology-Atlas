/* ---------- 89. Twin-twin transfusion syndrome */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e12';

export default {
  id: 'ttts', look: 'real', title: 'Twin-twin transfusion syndrome', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.5,
  cam: [0, 1.6, 7.6, 0, 0, 0], view: keyCam([[0, 0, 2.6, 7.4, 0, 0.4, 0], [0.22, 0.4, 4.6, 3.6, 0, 1.6, -0.6], [0.42, 0, 1.6, 7.8, 0, 0, 0], [0.62, -2.4, 1.0, 6.6, -0.6, 0, 0], [0.82, 0.4, 3.6, 4.4, 0, 1.6, -0.6], [1, 0, 1.6, 7.6, 0, 0, 0]]),
  steps: [
    [0, 'Monochorionic twins share a placenta', 'Twins from one zygote that splits after the chorion has formed, around days 4 to 8, share a single placenta in separate amniotic sacs. Their circulations are linked by vascular anastomoses on the surface and deep in the placenta.'],
    [0.22, 'Unbalanced anastomoses', 'Deep arteriovenous anastomoses carry blood in one direction only, from one twin to the other. When they are not balanced by surface connections, blood is steadily transfused from a donor twin to a recipient twin. This occurs in about 10 to 15 percent of monochorionic twin pregnancies.'],
    [0.42, 'The donor', 'The donor becomes anaemic and growth-restricted, makes little urine and lies in a sac with almost no fluid, a stuck twin pressed against the wall.'],
    [0.62, 'The recipient', 'The recipient becomes polycythaemic and volume-overloaded, produces large amounts of urine and has polyhydramnios. Its heart enlarges and may fail, leading to hydrops.'],
    [0.82, 'Treatment', 'Untreated severe disease is often fatal for both twins. Fetoscopic laser coagulation of the connecting vessels on the placental surface separates the two circulations, and is the treatment of choice in severe cases.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const pl = ellip(M(0x8a2a3a, { bump: 0.9, coat: 0.6 }), V(0, 1.6, -0.8), [2.4, 0.3, 1.3]); g.add(pl);
    const sk = M(0xe3a88e, { bump: 0.4 });
    const dB = ellip(sk, V(), [0.45, 0.7, 0.4]), dH = ellip(sk, V(), [0.35, 0.35, 0.35]); const rB = ellip(sk, V(), [0.55, 0.85, 0.5]), rH = ellip(sk, V(), [0.4, 0.4, 0.4]); g.add(dB, dH, rB, rH);
    const sacDM = M(0xcfe0ec, { op: 0.22, fade: true, rough: 0.1, coat: 1 }), sacD = ellip(sacDM, V(), [1, 1, 1]), sacRM = M(0xcfe0ec, { op: 0.22, fade: true, rough: 0.1, coat: 1 }), sacR = ellip(sacRM, V(), [1, 1, 1]); g.add(sacD, sacR);
    const cdM = M(0xd8c8d0, { bump: 0.3 }), cdD = tube([V(-1.2, 1.35, -0.5), V(-1.3, 0.8, 0), V(-1.4, 0.2, 0.2)], 0.07, cdM, 16), cdR = tube([V(1.0, 1.35, -0.5), V(1.1, 0.8, 0), V(1.2, 0.2, 0.2)], 0.09, cdM, 16); g.add(cdD, cdR);
    const anM = M(0xb83040, { bump: 0.3, fade: true }), an = tube([V(-1.2, 1.9, -0.3), V(-0.2, 2.0, -0.2), V(1.0, 1.9, -0.3)], 0.06, anM, 20); g.add(an);
    const flow = new Flow(g, [V(-1.2, 1.92, -0.3), V(-0.2, 2.02, -0.2), V(1.0, 1.92, -0.3)], 14, 0xd01a2a, 0.05, 0.5);
    const lzM = M(0x60ff80, { em: 0x40ff60, emI: 1.0, fade: true }), lz = tube([V(-0.2, 2.6, 0.6), V(-0.2, 2.04, -0.2)], 0.02, lzM, 6); g.add(lz);
    const htR = ellip(M(0x9c3438, { bump: 0.4 }), V(), [0.15, 0.15, 0.15]); g.add(htR);
    S.lab('Shared placenta', V(1.6, 1.8, -0.4), 0.0, 0.22, [44, -10]);
    S.lab('Arteriovenous anastomosis', V(-0.2, 2.05, -0.1), 0.22, 0.42, [44, -20]);
    S.lab('Donor: small, anaemic, stuck', V(-1.4, -0.4, 0.5), 0.42, 0.62, [-44, 10]);
    S.lab('Oligohydramnios', V(-1.9, 0.4, 0.4), 0.44, 0.62, [-44, -10]);
    S.lab('Recipient: polyhydramnios, large heart', V(1.4, 0.0, 1.2), 0.62, 0.82, [44, 10]);
    S.lab('Laser coagulation', V(-0.2, 2.4, 0.5), 0.84, 1, [44, -10]);
    return (t) => {
      const s = t * D, tx = ss(t, 0.24, 0.6), cure = ss(t, 0.86, 0.92);
      const ds = lerp(1, 0.72, tx), rs = lerp(1, 1.15, tx);
      const dc = V(-1.4, lerp(-0.4, 0.1, tx), 0.3), rc = V(1.2, -0.4, 0.4);
      dB.position.copy(dc); dB.scale.set(0.45 * ds, 0.7 * ds, 0.4 * ds); dH.position.copy(dc.clone().add(V(0, 0.75 * ds, 0))); dH.scale.setScalar(0.35 * ds);
      rB.position.copy(rc); rB.scale.set(0.5 * rs, 0.78 * rs, 0.45 * rs); rH.position.copy(rc.clone().add(V(0, 0.8 * rs, 0))); rH.scale.setScalar(0.38 * rs);
      htR.position.copy(rc.clone().add(V(0, 0.25, 0.42 * rs))); htR.scale.setScalar(lerp(0.12, 0.22, ss(t, 0.62, 0.72)));
      sacD.position.copy(dc.clone().add(V(0, 0.3, 0))); sacD.scale.set(lerp(1.2, 0.62, tx), lerp(1.6, 1.15, tx), lerp(1.0, 0.55, tx));
      sacR.position.copy(rc.clone().add(V(0, 0.3, 0))); sacR.scale.set(lerp(1.2, 1.7, tx), lerp(1.6, 1.9, tx), lerp(1.0, 1.35, tx));
      setOp(anM, ss(t, 0.2, 0.26) * (1 - 0.7 * cure)); flow.update(s, win(t, 0.24, 0.86)); setOp(lzM, win(t, 0.84, 0.94));
    };
  },
};
