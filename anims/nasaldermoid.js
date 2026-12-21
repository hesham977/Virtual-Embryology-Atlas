/* ---------- 200. Nasal dermoid, glioma and encephalocele */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';

export default {
  id: 'nasaldermoid', look: 'real', title: 'Midline nasal masses: dermoid, glioma and encephalocele', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.62,
  cam: [3.6, 0.4, 2.4, 0.4, 0.2, 0], view: keyCam([[0, 3.6, 0.4, 2.4, 0.4, 0.2, 0], [0.26, 3.0, 0.6, 1.6, 0.6, 0.4, 0], [0.5, 3.0, 0.4, 1.8, 0.6, 0.2, 0], [0.74, 3.0, 0.2, 1.8, 0.6, 0.0, 0], [1, 3.6, 0.4, 2.4, 0.4, 0.2, 0]]),
  steps: [
    [0, 'A temporary canal', 'In the embryo, a small space, the prenasal space, separates the developing nasal bones from the nasal capsule cartilage. A projection of dura extends through it from the anterior cranial fossa toward the skin of the nose, then normally retreats as the foramen caecum closes.'],
    [0.26, 'Nasal dermoid', 'If the dural projection pulls skin with it as it retreats, a tract lined by skin remains: a nasal dermoid cyst or sinus, often seen as a midline pit on the nasal bridge with a hair protruding. It may extend toward the skull base and become infected.'],
    [0.5, 'Nasal glioma', 'If brain tissue is trapped outside the skull and its connection lost, it forms a nasal glioma, a firm, non-pulsatile mass of glial tissue, despite its name not a true tumour.'],
    [0.74, 'Nasal encephalocele', 'If the connection with the brain persists, it is an encephalocele: a soft, compressible mass that enlarges on crying, because it contains cerebrospinal fluid and brain. Because all three may connect with the cranial cavity, imaging is essential before surgery, and biopsy is avoided.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const skull = ellip(M(0xd8cbb4, { rough: 0.6, op: 0.4, fade: true }), V(-0.6, 0.6, 0), [1.0, 1.0, 1.0]); g.add(skull);
    const brain = ellip(M(0xe8c0b0, { bump: 0.9, op: 0.8, fade: true }), V(-0.6, 0.6, 0), [0.85, 0.85, 0.85]); g.add(brain);
    const nose = ellip(M(0xe3a88e, { bump: 0.4, op: 0.8, fade: true }), V(0.55, 0.0, 0), [0.35, 0.55, 0.25]); g.add(nose);
    const dM = M(0xd8c8b0, { fade: true }), dura = tube([V(0.25, 0.55, 0), V(0.5, 0.35, 0), V(0.75, 0.2, 0)], 0.03, dM, 12); g.add(dura);
    const cM = M(0xf0e0b0, { coat: 1, fade: true }), cyst = ellip(cM, V(0.6, 0.3, 0), [0.12, 0.12, 0.12]); g.add(cyst);
    const pit = ellip(M(0x502020, { fade: true }), V(0.84, 0.25, 0), [0.03, 0.03, 0.03]); g.add(pit);
    const glM = M(0xd8a8c0, { bump: 0.7, fade: true }), gl = ellip(glM, V(0.85, 0.35, 0), [0.18, 0.18, 0.15]); g.add(gl);
    const enM = M(0xe8c0b0, { bump: 0.9, op: 0.85, fade: true }), en = ellip(enM, V(0.85, 0.4, 0), [0.25, 0.22, 0.2]); g.add(en);
    const stM = M(0xe8c0b0, { bump: 0.6, fade: true }), stalk = tube([V(0.2, 0.55, 0), V(0.5, 0.48, 0), V(0.72, 0.42, 0)], 0.07, stM, 10); g.add(stalk);
    S.lab('Dural projection through the prenasal space', V(0.5, 0.35, 0.15), 0.02, 0.26, [44, -10]);
    S.lab('Dermoid tract with midline pit', V(0.84, 0.25, 0.1), 0.28, 0.5, [44, 10]);
    S.lab('Glioma: isolated glial tissue', V(0.85, 0.35, 0.2), 0.52, 0.74, [44, -10]);
    S.lab('Encephalocele: connected to the brain', V(0.85, 0.4, 0.25), 0.76, 1, [44, -10]);
    return (t) => {
      setOp(skull.material, 0.4); setOp(brain.material, 0.8); setOp(nose.material, 0.8);
      setOp(dM, win(t, 0, 0.28)); setOp(cM, win(t, 0.26, 0.5)); setOp(pit.material, win(t, 0.26, 0.5)); setOp(glM, win(t, 0.5, 0.74)); setOp(enM, ss(t, 0.74, 0.8) * 0.85); setOp(stM, ss(t, 0.74, 0.8));
    };
  },
};
