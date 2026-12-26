/* ---------- 238. Placenta praevia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e29';
import { fetus as fetusKit } from './_kit.js?v=e29';

export default {
  id: 'previa', look: 'real', title: 'Placenta praevia', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.55,
  cam: [0.4, 0.2, 7.0, 0, -0.2, 0], view: keyCam([[0, 0.4, 0.8, 7.6, 0, 0.35, 0], [0.17, 0.4, 0.8, 7.4, 0, 0.35, 0], [0.26, 1.4, -0.6, 5.0, 0, -1.2, 0], [0.5, 0.6, -0.8, 5.2, 0, -1.4, 0], [0.74, 0.4, 0.0, 6.6, 0, -0.4, 0], [1, 0.4, 0.2, 7.0, 0, -0.2, 0]]),
  steps: [
    [0, 'Normal implantation', 'The blastocyst usually implants in the upper part of the posterior or anterior wall of the uterine body, and the placenta develops there, well away from the cervix.'],
    [0.24, 'Implantation low in the uterus', 'If the blastocyst implants low, the placenta develops over the lower uterine segment. When it covers the internal os it is placenta praevia; when its edge is within 2 cm of the os it is a low-lying placenta. Risk factors include previous caesarean section, multiple pregnancy, IVF, smoking and older maternal age.'],
    [0.5, 'Painless bleeding', 'As the lower segment stretches and the cervix begins to change in late pregnancy, the placenta shears from its attachment, causing sudden, painless, bright red vaginal bleeding. The fetal head cannot engage and the lie may be abnormal. A digital vaginal examination must never be done, as it can provoke catastrophic haemorrhage.'],
    [0.74, 'The placenta often moves up', 'Many placentas that appear low at the 20-week scan are no longer low later, because the lower segment grows and the placenta grows toward the better-supplied fundus. A rescan at about 32 weeks decides the plan. A true praevia is delivered by caesarean section, and placenta accreta must be considered if there was a previous caesarean.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xc06a66, { bump: 0.6, op: 0.4, fade: true, side: THREE.DoubleSide }), ut = new THREE.Mesh(new THREE.SphereGeometry(1.6, 48, 32), utM); ut.scale.set(1, 1.3, 0.9); ut.position.y = 0.4; g.add(ut);
    const cx = tube([V(0, -1.6, 0), V(0, -2.6, 0)], 0.32, M(0xd08880, { bump: 0.5 }), 10); g.add(cx);
    const fe = new THREE.Group(); fe.position.set(0, 0.5, 0); g.add(fe); const FI = new THREE.Group(); FI.rotation.z = Math.PI; FI.scale.setScalar(1.25); fe.add(FI); fetusKit(FI);
    const plM = M(0x8a2a3a, { bump: 0.8 }), pl = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 16, 0, Math.PI * 2, 0, 0.7), plM); g.add(pl);
    const bdM = M(0xc01020, { em: 0x600010, emI: 0.3 }), bd = new Flow(g, [V(0, -1.5, 0), V(0, -2.2, 0), V(0, -3.2, 0)], 14, 0, 0.06, 0.6, { mat: bdM });
    S.lab('Placenta in the upper uterus', V(0.3, 2.28, 0.3), 0.02, 0.24, [44, -10]);
    S.lab('Placenta covers the internal os', V(0, -1.45, 0.3), 0.26, 0.74, [44, 10]);
    S.lab('Painless bright red bleeding', V(0, -2.4, 0), 0.52, 0.74, [-44, 10]);
    S.lab('Lower segment grows: placenta moves away', V(0.6, -0.9, 0.6), 0.78, 1, [44, 10]);
    return (t) => {
      const s = t * D, low = ss(t, 0.24, 0.36) * (1 - 0.6 * ss(t, 0.78, 0.92)), ang = lerp(0, Math.PI, low);
      pl.rotation.set(ang, 0, 0); pl.position.set(0, 0.4, 0); pl.scale.set(1, 1.3, 0.9);
      fe.position.y = 0.5 + 0.35 * ss(t, 0.3, 0.4) * (1 - ss(t, 0.78, 0.9)); setOp(utM, 1); bd.update(s, win(t, 0.5, 0.76));
    };
  },
};
