/* ---------- 280. Duane retraction syndrome and the nerves of eye movement */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e26';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e26';

export default {
  id: 'duane', look: 'real', title: 'Duane retraction syndrome and the nerves of eye movement', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 3.2, 0, 0.3, 0], view: keyCam([[0, 0.4, 0.6, 3.2, 0, 0.3, 0], [0.24, 1.8, 2.2, 1.4, 0.3, 0.3, -0.4], [0.5, 1.8, 2.2, 1.4, 0.3, 0.3, -0.4], [0.74, 0.3, 0.4, 2.4, 0, 0.4, 0.3], [1, 0.4, 0.6, 3.2, 0, 0.3, 0]]),
  steps: [
    [0, 'Muscles and their nerves', 'The extraocular muscles develop from head mesoderm around the optic cup. Each is supplied by a nerve whose axons must find it: the oculomotor nerve to most muscles, the trochlear nerve to the superior oblique and the abducens nerve to the lateral rectus, which turns the eye outward.'],
    [0.24, 'A missing abducens nerve', 'In Duane retraction syndrome the abducens nucleus and nerve fail to develop, around the fourth to eighth week. The lateral rectus is left without its own nerve. These are congenital cranial dysinnervation disorders, linked to genes such as MAFB and CHN1.'],
    [0.5, 'Miswiring by the oculomotor nerve', 'Branches of the oculomotor nerve meant for the medial rectus also grow into the lateral rectus. When the person tries to look inward, both muscles contract together: the eye cannot turn outward and on looking inward it retracts into the orbit and the eyelid opening narrows.'],
    [0.74, 'Presentation', 'It is usually one-sided, more often the left eye and in girls. Many children turn the head to keep single vision and do not need treatment; surgery is reserved for a marked head turn, misalignment or upshoots. It can occur with other anomalies, as in Okihiro syndrome with radial ray defects.'],
  ],
  build(S) {
    const g = S.root, D = 44, F = face(g, { neck: false, mat: skinMat({ fade: true }) });
    const E = F.eyes[1].position.clone(), mM = M(0xb03a40, { bump: 0.6, fade: true });
    const lr = tube([E.clone().add(V(0.08, 0, -0.03)), E.clone().add(V(0.12, 0, -0.25)), E.clone().add(V(0.02, 0, -0.55))], 0.03, mM, 16), mr = tube([E.clone().add(V(-0.08, 0, -0.03)), E.clone().add(V(-0.1, 0, -0.25)), E.clone().add(V(-0.02, 0, -0.55))], 0.03, mM, 16); g.add(lr, mr);
    const n6M = M(0xf0d050, { em: 0x908020, emI: 0.3, fade: true }), n6 = tube([E.clone().add(V(0.0, -0.05, -0.55)), E.clone().add(V(0.06, -0.03, -0.35)), E.clone().add(V(0.1, 0, -0.22))], 0.012, n6M, 12); g.add(n6);
    const n3M = M(0x80d0ff, { em: 0x3080c0, emI: 0.3, fade: true }), n3 = tube([E.clone().add(V(-0.02, 0.03, -0.55)), E.clone().add(V(-0.08, 0.0, -0.35)), E.clone().add(V(-0.09, 0, -0.22))], 0.012, n3M, 12); g.add(n3);
    const n3b = tube([E.clone().add(V(-0.02, 0.03, -0.55)), E.clone().add(V(0.05, 0.02, -0.4)), E.clone().add(V(0.1, 0, -0.24))], 0.012, n3M, 12); g.add(n3b);
    S.lab('Lateral rectus: abducens nerve (VI)', () => E.clone().add(V(0.12, 0, -0.25)), 0.02, 0.24, [44, -10]);
    S.lab('Medial rectus: oculomotor nerve (III)', () => E.clone().add(V(-0.1, 0, -0.25)), 0.02, 0.24, [-44, -10]);
    S.lab('Abducens nerve absent', () => E.clone().add(V(0.06, -0.03, -0.35)), 0.26, 0.5, [44, 10]);
    S.lab('Oculomotor branch miswires to the lateral rectus', () => E.clone().add(V(0.05, 0.02, -0.4)), 0.5, 0.74, [44, -10]);
    S.lab('Eye cannot abduct; retracts on adduction', () => E, 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D; setOp(F.sk, 1 - 0.45 * win(t, -0.08, 0.76)); setOp(mM, win(t, 0.0, 0.76)); setOp(n6M, (1 - ss(t, 0.26, 0.34)) * win(t, 0.0, 0.76)); setOp(n3M, win(t, 0.0, 0.76)); n3b.visible = t > 0.5;
      const look = t > 0.74 ? Math.sin(s * 1.2) : 0; F.eyes.forEach((e, i) => { const r = i ? Math.min(0.05, -0.25 * look) : -0.25 * look; e.children[1].position.x = r * 0.15; });
      F.eyes[1].position.z = E.z - (t > 0.74 && look < 0 ? 0.014 * -look : 0);
    };
  },
};
