/* ---------- 237. Cord insertion and vasa praevia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow, RBC } from '../anim.js?v=e18';

export default {
  id: 'velament', look: 'real', title: 'Velamentous cord insertion and vasa praevia', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.62,
  cam: [0.6, 3.8, 4.4, 0, 0, 0], view: keyCam([[0, 0.6, 3.8, 4.4, 0, 0, 0], [0.24, 1.4, 3.2, 3.6, 0.6, 0, 0], [0.5, -0.6, 3.4, 3.8, -0.6, 0, 0.4], [0.74, -1.2, 2.4, 3.6, -1.0, 0, 0.6], [1, 0.6, 3.8, 4.4, 0, 0, 0]]),
  steps: [
    [0, 'Where the cord joins the placenta', 'The umbilical cord forms from the connecting stalk, and normally inserts near the centre of the chorionic plate. Its two arteries and one vein branch over the surface of the placenta, protected within the cord by Wharton jelly.'],
    [0.24, 'Marginal and velamentous insertion', 'An insertion at the edge of the placenta is marginal. In a velamentous insertion the cord ends in the membranes, and its vessels run unprotected between the amnion and chorion before reaching the placenta. It is commoner in twins, IVF pregnancies and low-lying placentas, and may come from the placenta growing preferentially toward better-perfused areas.'],
    [0.5, 'Vasa praevia', 'If these unprotected fetal vessels pass over or close to the internal os of the cervix, ahead of the presenting part, the condition is called vasa praevia. They may also connect a main placenta to a separate lobe.'],
    [0.74, 'A fetal emergency', 'When the membranes rupture the vessels can tear, and the bleeding is fetal blood: a fetus has only about 80 to 100 millilitres per kilogram, so death can follow within minutes. Diagnosed by transvaginal colour Doppler, vasa praevia is managed with hospital admission and planned caesarean birth at around 34 to 36 weeks, which gives survival above 95 percent.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const mbM = M(0xf2e4d8, { op: 0.5, fade: true, side: THREE.DoubleSide }), mb = new THREE.Mesh(new THREE.CircleGeometry(2.6, 60), mbM); mb.rotation.x = -Math.PI / 2; mb.position.y = -0.02; g.add(mb);
    const plM = M(0x8a2a3a, { bump: 0.8 }), pl = ellip(plM, V(0.9, 0, 0), [1.2, 0.18, 1.1]); g.add(pl);
    const osM = M(0x502030, { em: 0x300010, emI: 0.3 }), os = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 10, 30), osM); os.rotation.x = Math.PI / 2; os.position.set(-1.6, 0.02, 0.6); g.add(os);
    const vA = M(0xb02838, { bump: 0.3 }), vV = M(0x5a2a6a, { bump: 0.3 });
    const cord = tube([V(0, 0.2, 0), V(0, 1.4, 0.2), V(0.4, 2.4, 0.3)], 0.12, M(0xe8e0f0, { bump: 0.3, op: 0.8, fade: true }), 20); g.add(cord);
    const vessels = [];
    const mk = (ins) => { vessels.forEach(m => { g.remove(m); m.geometry.dispose(); }); vessels.length = 0; const pts = [[V(ins.x, 0.18, ins.z), V(lerp(ins.x, 0.3, 0.5), 0.17, ins.z + 0.15), V(0.4, 0.18, 0.2)], [V(ins.x, 0.19, ins.z), V(lerp(ins.x, 0.3, 0.5), 0.18, ins.z - 0.1), V(0.4, 0.18, -0.25)], [V(ins.x, 0.2, ins.z), V(lerp(ins.x, 0.3, 0.5), 0.19, ins.z + 0.02), V(0.35, 0.19, 0.0)]]; pts.forEach((p, i) => { const m = tube(p, 0.045, i < 2 ? vA : vV, 24); g.add(m); vessels.push(m); }); };
    let lastK = -1;
    const bl = new Flow(g, [V(-1.6, 0.05, 0.6), V(-1.6, -0.6, 0.6), V(-1.6, -1.6, 0.6)], 14, 0, 0.06, 0.8, { geo: RBC, mat: M(0xc01020, { em: 0x600010, emI: 0.3 }) });
    S.lab('Central insertion', V(0.9, 0.2, 0), 0.02, 0.24, [44, -10]);
    S.lab('Velamentous: vessels run in the membranes', V(-0.5, 0.2, 0.3), 0.26, 0.5, [-44, -10]);
    S.lab('Vasa praevia: vessels over the cervical os', () => os.position, 0.5, 0.74, [-44, 10]);
    S.lab('Rupture: fetal blood loss', () => os.position, 0.78, 1, [44, 10]);
    return (t) => {
      const s = t * D, k = ss(t, 0.24, 0.5), key = Math.round(k * 40);
      const ins = V(lerp(0.9, -1.6, k), 0, lerp(0, 0.75, k));
      if (key !== lastK) { lastK = key; mk(ins); }
      cord.position.set(ins.x - 0, 0, ins.z); setOp(cord.material, 0.8); setOp(mbM, 0.5);
      bl.update(s, ss(t, 0.78, 0.84));
    };
  },
};
