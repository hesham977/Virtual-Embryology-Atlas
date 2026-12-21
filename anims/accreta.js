/* ---------- 236. Placenta accreta spectrum */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';
import { R } from './_kit.js?v=e16';

export default {
  id: 'accreta', look: 'real', title: 'Placenta accreta spectrum', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.62,
  cam: [4.76, 1.68, 6.44, 0.0, -0.2, 0.0], view: keyCam([[0.0, 4.76, 1.68, 6.44, 0.0, -0.2, 0.0], [0.24, 4.2, 0.84, 5.32, 0.0, -0.4, 0.0], [0.5, 4.76, 0.28, 5.6, 0.0, -0.8, 0.0], [0.74, 4.76, 1.68, 6.44, 0.0, -0.4, 0.0], [1.0, 4.76, 1.68, 6.44, 0.0, -0.2, 0.0]]),
  steps: [
    [0, 'The decidua limits invasion', 'Trophoblast normally invades only as far as the decidua basalis, the transformed endometrium beneath the placenta. A layer of decidua, including a fibrinoid layer, marks the boundary, and at delivery the placenta separates cleanly within it.'],
    [0.24, 'Where the decidua is missing', 'If the decidua is deficient, usually over the scar of a previous caesarean section or other uterine surgery, villi attach directly to the myometrium: placenta accreta. The risk rises with each caesarean, and is highest when the placenta also lies low over the scar.'],
    [0.5, 'Deeper invasion', 'In placenta increta villi penetrate into the myometrium, and in placenta percreta they pass through the full thickness of the wall to the serosa and sometimes into the bladder. Together these form the placenta accreta spectrum.'],
    [0.74, 'Danger at delivery', 'The placenta cannot separate after birth, and attempts to remove it cause massive haemorrhage. The condition is suspected on ultrasound by loss of the clear zone behind the placenta and abnormal vessels, and confirmed with MRI. Delivery is planned by caesarean in a specialist centre, often with hysterectomy leaving the placenta in place.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const L = (y, h, c, op) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3.2, h, 2.0), M(c, { bump: 0.6, op, fade: op < 1 })); m.position.y = y; g.add(m); return m; };
    const pl = L(1.25, 0.5, 0x8a2a3a, 1), dec = L(0.85, 0.3, 0xe0b0a0, 0.95), myo = L(0.0, 1.4, 0xb05a58, 0.6), ser = L(-0.8, 0.1, 0xf0e0d0, 0.8), bl = L(-1.35, 0.6, 0xd8b090, 0.6);
    const scM = M(0xf8f0e8, { bump: 0.4, fade: true }), scar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.32, 2.02), scM); scar.position.set(0.6, 0.85, 0); g.add(scar);
    const vM = M(0x9a3040, { bump: 0.5 }), vi = [...Array(14)].map((_, i) => { const x = -1.3 + 0.2 * i + 0.05 * R(i), z = 0.8 * (R(i + 5) - 0.5); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1, 8), vM); m.userData = { x, z, i }; g.add(m); return m; });
    S.lab('Decidua basalis: cleavage plane', V(-1.2, 0.85, 1.0), 0.02, 0.24, [-44, 10]);
    S.lab('Caesarean scar: no decidua', () => scar.position.clone().add(V(0, 0, 1.0)), 0.24, 0.5, [44, -10]);
    S.lab('Accreta: villi on the myometrium', V(0.4, 0.7, 0.5), 0.3, 0.5, [44, 10]);
    S.lab('Increta: into the myometrium', V(0.6, 0.0, 0.5), 0.5, 0.62, [44, 10]);
    S.lab('Percreta: through the serosa to the bladder', V(0.8, -1.1, 0.5), 0.62, 0.74, [44, 10]);
    S.lab('Placenta cannot separate: haemorrhage', V(0, 1.25, 1.0), 0.76, 1, [-44, -10]);
    return (t) => {
      setOp(scM, ss(t, 0.24, 0.3)); const deep = [ss(t, 0.3, 0.4), ss(t, 0.48, 0.58), ss(t, 0.6, 0.7)];
      vi.forEach(m => { const { x, z, i } = m.userData, inScar = x > 0.1 && x < 1.1; const d = inScar ? 0.3 + 0.55 * deep[0] + 0.8 * deep[1] + 0.7 * deep[2] * (i % 2 ? 1 : 0.6) : 0.3; m.scale.y = d; m.position.set(x, 1.0 - d / 2, z); });
      bl.material.color.set(t > 0.66 ? 0xd8a080 : 0xd8b090); setOp(bl.material, 0.6); setOp(myo.material, 0.6); setOp(ser.material, 0.8); setOp(dec.material, 0.95);
    };
  },
};
