/* ---------- 301. Fate of the sinus venosus (posterior view: the patient's left is the viewer's left) */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, setOp, lerp, Blobs, tissue } from '../anim.js?v=e33';

export default {
  id: 'sinusven', look: 'real', title: 'The sinus venosus and its fate', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 80, poster: 0.12,
  cam: [0, 0.4, 6.6, 0, 0, 0], view: keyCam([[0, 0.5, 0.4, 7.8, 0, 0, 0], [0.2, 0, 0.2, 7.2, 0, 0, 0], [0.4, -1.4, 0, 6.4, -0.2, -0.2, 0], [0.6, 1.6, 0.4, 6.2, 0.4, 0, 0], [0.8, 0, 0.3, 7.2, 0, 0, 0], [1, 0.4, 0.4, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'Two horns, three pairs of veins', 'This is the back of the heart in the fourth week. The sinus venosus is its venous end, with a right and a left horn. Each horn receives three veins: the vitelline vein from the yolk sac, the umbilical vein from the placenta and the common cardinal vein from the body of the embryo.'],
    [0.2, 'Blood shifts to the right', 'Left-to-right shunts develop between the veins in the fourth and fifth weeks, so more and more blood returns to the right horn. The right horn enlarges, and the opening of the sinus into the atrium moves to the right. The left horn, now carrying little blood, begins to shrink.'],
    [0.4, 'The left horn: coronary sinus', 'The left umbilical and left vitelline veins lose their connection with the sinus, and by about ten weeks the left common cardinal vein has closed as well. What remains of the left horn is the coronary sinus, which drains the heart wall itself, together with the small oblique vein of the left atrium.'],
    [0.6, 'The right horn: sinus venarum', 'The right horn is absorbed into the wall of the right atrium, where it forms the smooth-walled sinus venarum. The original atrium is pushed aside as the rough auricle with its pectinate muscles. The crista terminalis inside, and the sulcus terminalis outside, mark the line where the two parts meet.'],
    [0.8, 'Valves and clinical points', 'The right venous valve leaves the valve of the inferior vena cava and the valve of the coronary sinus, while the left valve fuses with the atrial septum. If the left common cardinal vein persists, a left superior vena cava drains into the coronary sinus. A sinus venosus defect lies high in the atrial septum, near the opening of the superior vena cava.'],
  ],
  build(S) {
    const g = S.root;
    const B = new Blobs(72, tissue(0xffffff, { vc: true }), 2.2); g.add(B.mc);
    const cardM = tissue(0x5a6cae), umbM = tissue(0xb04a56, { fade: true }), vitM = tissue(0xd8a848, { fade: true }), lcM = tissue(0x5a6cae, { fade: true }), lsM = tissue(0x7a86d0, { fade: true, op: 0.9 });
    const e = () => tube([V(0, 0, 0), V(0, 0.1, 0)], 0.1, cardM, 4), Rc = e(), Lc = e(), Ru = e(), Lu = e(), Rv = e(), Lv = e(), ob = e(), lsvc = e(); Lc.material = lcM; Ru.material = Lu.material = umbM; Rv.material = vitM; const lvM = tissue(0xd8a848, { fade: true }); Lv.material = lvM; ob.material = cardM; lsvc.material = lsM; g.add(Rc, Lc, Ru, Lu, Rv, Lv, ob, lsvc);
    const ct = tube([V(1.05, 0.95, 0.2), V(1.32, 0.35, 0.42), V(1.2, -0.45, 0.35)], 0.035, M(0xf0d8b0, { fade: true }), 24); g.add(ct);
    let last = '';
    const shape = (sh, le, ab) => { const k = [sh, le, ab].map(v => v.toFixed(2)).join(); if (k === last) return; last = k; B.begin();
      const A = 0xa84450, SV = 0x7080c8;
      B.add(V(0, 0.35, -0.35), [1.15, 0.75, 0.6], A); B.add(V(0.95, 0.3, -0.25), [0.55 + 0.12 * ab, 0.6, 0.5], A); B.add(V(-0.95, 0.35, -0.25), [0.55, 0.6, 0.5], A); B.add(V(0, -0.75, -0.6), [0.9, 0.75, 0.5], 0x8e2c38);
      const hr = lerp(0.3, 0.46, sh), hx = lerp(0.75, 0.68, ab), hz = lerp(0.5, 0.2, ab);
      B.add(V(hx, 0.25, hz), [hr, lerp(0.55, 0.72, sh), hr], SV); B.add(V(hx, -0.35, hz), [hr, 0.45, hr], SV);
      const lr = lerp(0.3, 0.13, le); for (let i = 0; i <= 7; i++) { const u = i / 7, x = lerp(hx - 0.1, lerp(-0.85, -0.75, le), u); B.add(V(x, -0.3 + 0.12 * u * (1 - le), lerp(0.42, 0.28, le)), [0.24, lr, lr], SV); }
      B.add(V(-0.8, lerp(0.05, -0.25, le), lerp(0.45, 0.3, le)), [lr, lerp(0.5, 0.16, le), lr], SV); B.end(); };
    S.lab('Left horn', V(-0.8, 0.0, 0.8), 0.02, 0.4, [-50, 20]); S.lab('Right horn', V(0.8, 0.0, 0.9), 0.02, 0.6, [50, 20]);
    S.lab('Common cardinal vein', V(1.05, 1.5, 0.6), 0.03, 0.2, [40, -10]); S.lab('Umbilical vein', V(1.35, -1.4, 0.5), 0.05, 0.4, [36, 0]); S.lab('Vitelline vein', V(0.6, -1.7, 0.55), 0.05, 0.4, [-40, 24]);
    S.lab('Blood now returns mainly to the right', V(0.85, 1.35, 0.75), 0.24, 0.4, [40, -14]);
    S.lab('Coronary sinus', V(-0.2, -0.25, 0.5), 0.44, 1, [-60, 40]); S.lab('Oblique vein of the left atrium', V(-0.95, 0.25, 0.42), 0.46, 0.8, [-40, -20]);
    S.lab('Superior vena cava', V(1.0, 1.6, 0.6), 0.44, 1, [40, -14]); S.lab('Inferior vena cava', V(0.78, -1.5, 0.7), 0.44, 1, [44, 10]);
    S.lab('Sinus venarum (smooth part)', V(0.7, 0.2, 0.7), 0.64, 1, [-120, -90]); S.lab('Sulcus terminalis (crista terminalis inside)', V(1.32, 0.35, 0.44), 0.66, 1, [30, 10]);
    S.lab('Persistent left superior vena cava', V(-1.0, 1.3, 0.55), 0.86, 1, [-20, -30]);
    return (t) => { const sh = ss(t, 0.2, 0.36), le = ss(t, 0.24, 0.5), lc = ss(t, 0.4, 0.54), ab = ss(t, 0.6, 0.72);
      shape(sh, le, ab); const z = 0.5 - 0.15 * ab;
      reTube(Rc, [V(1.1, 2.3, 0.3), V(1.0, 1.5, z), V(0.8, 0.6, z)], lerp(0.15, 0.24, sh), 24);
      reTube(Lc, [V(-1.1, 2.3, 0.3), V(-1.05, 1.4, 0.45), V(-0.85, 0.3, 0.45), V(-0.8, -0.2, 0.35)], 0.15 * (1 - 0.75 * le), 24); setOp(lcM, 1 - lc);
      const um = 1 - ss(t, 0.36, 0.44); reTube(Ru, [V(1.7, -2.2, 0.3), V(1.4, -1.4, 0.45), V(0.95, -0.35, 0.5)], 0.13 * (0.35 + 0.65 * (1 - ss(t, 0.24, 0.4))), 24); reTube(Lu, [V(-1.7, -2.2, 0.3), V(-1.4, -1.4, 0.45), V(-0.9, -0.1, 0.45)], 0.13 * (0.35 + 0.65 * (1 - ss(t, 0.24, 0.4))), 24); setOp(umbM, um);
      reTube(Rv, [V(lerp(0.55, 0.8, sh), -2.3, 0.35), V(lerp(0.65, 0.78, sh), -1.4, z), V(0.72, -0.4, z)], lerp(0.13, 0.25, sh), 24); vitM.color.set(0xd8a848).lerp(new THREE.Color(0x5a6cae), ss(t, 0.36, 0.46)); reTube(Lv, [V(-0.55, -2.3, 0.35), V(-0.6, -1.3, 0.45), V(-0.75, -0.2, 0.45)], 0.13 * (0.35 + 0.65 * (1 - le)), 24); setOp(lvM, um);
      ob.visible = lc > 0.3; if (ob.visible) reTube(ob, [V(-0.78, -0.25, 0.36), V(-0.95, 0.25, 0.38), V(-0.9, 0.7, 0.3)], 0.04 * lc, 16);
      const ps = ss(t, 0.84, 0.9); setOp(lsM, ps); lsvc.visible = ps > 0.01; if (lsvc.visible) reTube(lsvc, [V(-1.1, 2.3, 0.3), V(-1.05, 1.4, 0.5), V(-0.98, 0.4, 0.5), V(-0.8, -0.2, 0.35)], 0.15 * ps, 24);
      setOp(ct.material, ss(t, 0.64, 0.7)); };
  },
};
