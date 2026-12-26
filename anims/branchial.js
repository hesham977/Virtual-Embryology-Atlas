/* ---------- 65. Branchial (lateral cervical) cysts, sinuses and fistulas */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e33';

export default {
  id: 'branchial', look: 'real', title: 'Branchial cysts, sinuses and fistulas', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.62,
  cam: [3.6, 0.4, 4.6, 0, 0.2, 0], view: keyCam([[0, 4.0, 0.6, 4.4, 0, 0.4, 0], [0.2, 4.6, 0.2, 3.4, 0.2, 0.0, 0], [0.4, 3.8, 0.8, 4.8, 0, 0.2, 0], [0.6, 4.8, 0.0, 3.2, 0.3, -0.4, 0], [0.8, 2.8, 1.4, 4.8, 0, 0.6, 0], [1, 4.0, 0.6, 4.4, 0, 0.2, 0]]),
  steps: [
    [0, 'The cervical sinus', 'The second pharyngeal arch grows down over the third and fourth arches and buries the second, third and fourth clefts. These clefts become a temporary cavity lined by ectoderm, the cervical sinus, which normally disappears completely.'],
    [0.2, 'Branchial cyst', 'If part of the cervical sinus persists, it forms a lateral cervical cyst. It lies along the anterior border of the sternocleidomastoid muscle, usually below the angle of the mandible, and often only appears in late childhood or early adulthood when it enlarges or becomes infected.'],
    [0.4, 'Branchial sinus', 'If the second arch fails to cover the clefts completely, a blind tract opens on the side of the neck along the anterior border of the sternocleidomastoid. It may discharge mucus.'],
    [0.6, 'Branchial fistula', 'Rarely the second pouch and second cleft both persist and connect, forming a fistula from the tonsillar fossa to the skin of the neck. The tract passes between the internal and external carotid arteries, above the hypoglossal nerve.'],
    [0.8, 'Treatment', 'These remnants are prone to recurrent infection and are excised completely, following the whole tract to avoid recurrence and injury to the nerves and vessels around it.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const neckM = M(0xe3a88e, { op: 0.3, fade: true, bump: 0.4, side: THREE.DoubleSide }), neck = tube([V(0, 2.4, -0.2), V(0, 0.4, -0.3), V(0, -2.0, -0.3)], 1.25, neckM, 20); g.add(neck);
    const jaw = tube([V(-0.9, 1.4, 1.0), V(0, 1.2, 1.5), V(0.9, 1.4, 1.0), V(1.1, 1.6, 0.0), V(1.0, 2.5, -0.5)], 0.13, M(0xeadfcf, { bump: 0.6, rough: 0.6 }), 40); g.add(jaw);
    const scm = tube([V(1.0, 2.0, -0.6), V(0.95, 0.4, 0.3), V(0.25, -1.8, 0.9)], 0.22, M(0xb04a4e, { bump: 0.5 }), 30); g.add(scm);
    const ica = tube([V(0.6, -1.8, 0.2), V(0.6, 0.6, 0.2), V(0.55, 2.4, -0.1)], 0.09, M(0xbf3544, { bump: 0.3 }), 30), eca = tube([V(0.6, 0.6, 0.2), V(0.75, 1.4, 0.65), V(0.8, 2.2, 0.8)], 0.07, M(0xbf3544, { bump: 0.3 }), 20); g.add(ica, eca);
    const tons = ellip(M(0xc8606a, { bump: 0.6 }), V(0.3, 1.8, 0.4), [0.12, 0.2, 0.14]); g.add(tons);
    const csM = M(0xe8d0b8, { op: 0.6, fade: true }), cs = ellip(csM, V(0.95, 0.6, 0.65), [0.22, 0.6, 0.2]); g.add(cs);
    const cyM = M(0xf0dcc0, { rough: 0.15, coat: 1, op: 0.85, fade: true }), cyst = ellip(cyM, V(0.85, 0.85, 0.75), [0.4, 0.42, 0.36]); g.add(cyst);
    const sinM = M(0xd8a898, { bump: 0.3, fade: true }), sinus = tube([V(0.55, -0.6, 1.1), V(0.8, 0.0, 0.85), V(0.85, 0.5, 0.6)], 0.06, sinM, 16); g.add(sinus);
    const fiM = M(0xd8a898, { bump: 0.3, fade: true }), fis = tube([V(0.55, -0.6, 1.1), V(0.8, 0.2, 0.75), V(0.68, 0.9, 0.42), V(0.55, 1.4, 0.35), V(0.32, 1.8, 0.4)], 0.05, fiM, 30); g.add(fis);
    const mucus = new Flow(g, [V(0.85, 0.5, 0.6), V(0.7, -0.2, 0.95), V(0.55, -0.6, 1.1), V(0.4, -0.9, 1.6)], 10, 0xeee8d0, 0.04, 0.3);
    const arch2M = M(0xe8b8a0, { op: 0.5, fade: true }), arch2 = ellip(arch2M, V(0.95, 0.9, 0.85), [0.5, 0.5, 0.3]); g.add(arch2);
    S.lab('Second arch grows down', () => arch2.position.clone().add(V(0.3, 0.1, 0.22)), 0.02, 0.18, [44, -10]);
    S.lab('Cervical sinus', V(0.95, 0.4, 0.85), 0.02, 0.18, [44, 10]);
    S.lab('Sternocleidomastoid', V(0.5, -1.0, 0.85), 0.1, 1, [-44, 10]);
    S.lab('Lateral cervical cyst', V(1.1, 0.95, 1.0), 0.22, 0.4, [44, -10]);
    S.lab('Sinus opening on the neck', V(0.55, -0.6, 1.15), 0.42, 0.6, [44, 10]);
    S.lab('Opens into the tonsillar fossa', V(0.32, 1.85, 0.5), 0.62, 0.8, [-44, -10]);
    S.lab('Between internal and external carotid', V(0.62, 0.95, 0.45), 0.64, 0.8, [44, -10]);
    return (t) => {
      const s = t * D;
      setOp(csM, 1 - ss(t, 0.14, 0.2)); setOp(arch2M, win(t, -0.1, 0.2)); arch2.position.y = lerp(1.6, 0.9, ss(t, 0.0, 0.14));
      setOp(cyM, win(t, 0.2, 0.4)); cyst.scale.setScalar(lerp(0.2, 0.42, ss(t, 0.22, 0.32)));
      setOp(sinM, win(t, 0.4, 0.6)); setOp(fiM, ss(t, 0.6, 0.66) * (1 - ss(t, 0.92, 0.98)));
      mucus.update(s, win(t, 0.44, 0.6));
    };
  },
};
