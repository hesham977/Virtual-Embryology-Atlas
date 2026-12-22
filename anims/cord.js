/* ---------- 97. Umbilical cord anomalies */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e21';

export default {
  id: 'cord', look: 'real', title: 'The umbilical cord and its anomalies', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.62,
  cam: [0.4, 1.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.6, 1.2, 6.4, 0, 0.2, 0], [0.2, 1.4, 0.4, 3.6, 0, 0.6, 0], [0.4, 0.4, 3.4, 4.6, 0, 1.0, 0], [0.6, 0.4, 4.4, 5.6, -0.2, 1.2, 1.0], [0.77, 0.6, 4.6, 5.4, 0, 1.2, 1.2], [0.86, 1.2, 0.6, 5.0, 0, -0.2, 0], [1, 0.6, 1.2, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'The normal cord', 'The umbilical cord forms from the connecting stalk and the yolk sac stalk, covered by amnion. It is usually 30 to 90 centimetres long and contains two umbilical arteries and one umbilical vein, embedded in Wharton jelly, and attaches near the centre of the placenta.'],
    [0.2, 'Single umbilical artery', 'In about 1 percent of cords there is only one artery. It is associated with fetal anomalies, particularly of the kidneys, heart and gut, and with growth restriction, so a detailed ultrasound examination is advised.'],
    [0.4, 'Velamentous insertion', 'Sometimes the cord attaches to the membranes rather than to the placenta, and the vessels run unprotected through the membranes before reaching the placental disc.'],
    [0.6, 'Vasa praevia', 'If those unprotected vessels cross the internal os of the cervix, they can tear when the membranes rupture. The blood lost is the baby\'s own, and fetal death from exsanguination can follow within minutes, so the diagnosis is made by ultrasound and delivery is by caesarean section.'],
    [0.8, 'Length and knots', 'A very long cord tends to prolapse, wrap around the fetus or form true knots, which can tighten during labour. A very short cord can limit fetal movement or cause placental abruption.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const pl = ellip(M(0x8a2a3a, { bump: 0.9, coat: 0.6 }), V(0, 1.4, -0.4), [2.2, 0.25, 1.6]); g.add(pl);
    const memM = M(0xd8e4ec, { op: 0.3, fade: true, side: THREE.DoubleSide }), mem = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), memM); mem.rotation.x = -Math.PI / 2; mem.position.set(0, 1.38, 1.2); g.add(mem);
    const os = ellip(M(0x3a1418, { flat: true, fade: true }), V(0.6, 1.36, 2.3), [0.35, 0.02, 0.3]); g.add(os);
    const whM = M(0xe8e0d0, { op: 0.45, fade: true, rough: 0.2, coat: 1 }), wh = new THREE.Mesh(new THREE.BufferGeometry(), whM); g.add(wh);
    const aM = M(0xc8303a, { bump: 0.3 }), vM = M(0x5a3a8a, { bump: 0.3 }), a1 = new THREE.Mesh(new THREE.BufferGeometry(), aM), a2 = new THREE.Mesh(new THREE.BufferGeometry(), aM), vn = new THREE.Mesh(new THREE.BufferGeometry(), vM); g.add(a1, a2, vn);
    const fetus = ellip(M(0xe3a88e, { bump: 0.4 }), V(0, -2.0, 0.4), [0.8, 0.6, 0.6]); g.add(fetus);
    const knM = M(0xe8e0d0, { fade: true, rough: 0.2, coat: 1 }), knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.28, 0.09, 64, 10), knM); knot.position.set(0, -0.6, 0.4); g.add(knot);
    S.lab('Two arteries and one vein', V(0.14, -0.4, 0.2), 0.02, 0.2, [44, 0]);
    S.lab('Wharton jelly', V(-0.3, -0.2, 0.05), 0.04, 0.2, [-44, 0]);
    S.lab('Single umbilical artery', V(0.14, -0.4, 0.2), 0.22, 0.4, [44, 0]);
    S.lab('Cord inserts into the membranes', V(-1.2, 1.45, 1.8), 0.42, 0.6, [-44, -10]);
    S.lab('Vessels cross the internal os', V(0.6, 1.45, 2.3), 0.62, 0.8, [44, 10]);
    S.lab('True knot', V(0.4, -0.6, 0.6), 0.82, 1, [44, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), sua = win(t, 0.2, 0.4), vel = ss(t, 0.4, 0.48) * (1 - ss(t, 0.8, 0.86)), vp = ss(t, 0.6, 0.66) * (1 - ss(t, 0.8, 0.86));
      if (key !== last) {
        last = key;
        const top = V(lerp(0, -1.4, vel), lerp(1.2, 1.38, vel), lerp(-0.4, 1.8, vel));
        const core = (dx, dz) => { const p = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = u * 16; p.push(V(dx * Math.cos(a) - dz * Math.sin(a), lerp(top.y, -1.5, u), dx * Math.sin(a) + dz * Math.cos(a) + lerp(top.z, 0.4, u)).add(V(lerp(top.x, 0, u), 0, 0))); } return p; };
        reTube(wh, core(0, 0), 0.34, 60); reTube(a1, core(0.16, 0), 0.07, 90); reTube(a2, core(-0.16, 0), sua > 0.5 ? 0.001 : 0.07, 90); reTube(vn, core(0, 0.14), 0.1, 90);
        g.userData.mv = g.userData.mv || []; g.userData.mv.forEach(m => { g.remove(m); m.geometry.dispose(); }); g.userData.mv = [];
        if (vel > 0.5) { const end = vp > 0.5 ? V(0.6, 1.4, 2.3) : V(-0.2, 1.4, 1.2); [[0.0, aM], [0.25, vM], [-0.25, aM]].forEach(([dx, mm]) => { const m = tube([top.clone().add(V(dx, 0.02, 0)), end.clone().add(V(dx, 0, 0)), V(dx * 2, 1.45, 0.4)], 0.06, mm, 20); g.add(m); g.userData.mv.push(m); }); }
      }
      setOp(memM, ss(t, 0.38, 0.44)); setOp(os.material, vp); setOp(knM, ss(t, 0.82, 0.88));
    };
  },
};
