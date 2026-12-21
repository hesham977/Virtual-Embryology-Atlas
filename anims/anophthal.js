/* ---------- 156. Anophthalmia and microphthalmia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';

export default {
  id: 'anophthal', look: 'real', title: 'Anophthalmia, microphthalmia and cyclopia', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.5,
  cam: [0.4, 0.4, 4.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.4, 4.6, 0, 0.2, 0], [0.24, 1.8, 0.6, 3.6, 0.5, 0.2, 0.4], [0.5, 0.4, 0.4, 4.2, 0, 0.2, 0], [0.74, 0.2, 0.4, 4.4, 0, 0.2, 0], [1, 0.4, 0.4, 4.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The optic vesicles', 'The eyes begin in week 4 as optic grooves in the forebrain that bulge out as optic vesicles. Each vesicle induces a lens placode in the overlying ectoderm and folds into a two-layered optic cup.'],
    [0.24, 'Microphthalmia', 'If the vesicle grows poorly, the eye is small, microphthalmia, often with coloboma, cataract or retinal defects. Causes include intrauterine infections such as rubella and toxoplasmosis, and genes such as SOX2 and PAX6.'],
    [0.5, 'Anophthalmia', 'If the optic vesicle fails to form at all, there is no eye: anophthalmia. The eyelids form but the orbit is small. Implants and conformers are used to support growth of the orbit and face.'],
    [0.74, 'Cyclopia', 'The eye fields begin as a single field in the forebrain that is split in two by signals, especially sonic hedgehog, from the prechordal plate. If this fails, as in severe holoprosencephaly, a single median eye forms, with a tube-like nose above it.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const face = ellip(M(0xe3a88e, { bump: 0.4 }), V(0, 0.2, -0.2), [1.3, 1.5, 1.0]); g.add(face);
    const orb = [-1, 1].map(sd => { const m = ellip(M(0x8a5048, { bump: 0.4 }), V(sd * 0.5, 0.4, 0.72), [0.3, 0.24, 0.1]); g.add(m); return m; });
    const eyeM = M(0xf4f4f0, { coat: 1, rough: 0.2, fade: true }), eyes = [-1, 1].map(sd => { const m = ellip(eyeM, V(sd * 0.5, 0.4, 0.68), [0.22, 0.22, 0.22]); g.add(m); return m; });
    const irM = M(0x5a3a20, { fade: true }), iris = [-1, 1].map(sd => { const m = ellip(irM, V(sd * 0.5, 0.4, 0.88), [0.09, 0.09, 0.03]); g.add(m); return m; });
    const cyM = M(0xf4f4f0, { coat: 1, rough: 0.2, fade: true }), cyc = ellip(cyM, V(0, 0.3, 0.72), [0.3, 0.24, 0.22]); g.add(cyc);
    const prM = M(0xe3a88e, { bump: 0.4, fade: true }), pro = tube([V(0, 0.75, 0.75), V(0, 0.95, 1.0)], 0.1, prM, 8); g.add(pro);
    const nose = ellip(M(0xe3a88e, { bump: 0.4 }), V(0, -0.1, 0.8), [0.16, 0.28, 0.18]); g.add(nose);
    S.lab('Normal eye', V(0.5, 0.4, 0.9), 0.02, 0.24, [44, -10]);
    S.lab('Small eye: microphthalmia', V(0.5, 0.4, 0.9), 0.26, 0.5, [44, -10]);
    S.lab('No eye: anophthalmia', V(-0.5, 0.4, 0.8), 0.52, 0.74, [-44, -10]);
    S.lab('Single median eye', V(0, 0.3, 0.95), 0.76, 1, [44, 10]);
    S.lab('Proboscis', V(0, 0.95, 1.0), 0.78, 1, [44, -10]);
    return (t) => {
      const mi = ss(t, 0.24, 0.34), an = ss(t, 0.5, 0.58), cy = ss(t, 0.74, 0.82);
      eyes.forEach((m, i) => { const s = i === 1 ? 0.22 * (1 - 0.5 * mi) : 0.22 * (1 - 0.5 * mi * 0) * (1 - an); m.scale.setScalar(Math.max(0.001, s)); }); iris.forEach((m, i) => { m.scale.set(0.09 * (i ? 1 - 0.5 * mi : 1 - an), 0.09 * (i ? 1 - 0.5 * mi : 1 - an), 0.03); });
      setOp(eyeM, 1 - cy); setOp(irM, 1 - cy); orb.forEach(m => m.visible = cy < 0.5); setOp(cyM, cy); setOp(prM, cy); nose.visible = cy < 0.5;
    };
  },
};
