/* ---------- 192. Hemifacial microsomia (Goldenhar syndrome) */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e15';

export default {
  id: 'goldenhar', look: 'real', title: 'Hemifacial microsomia and Goldenhar syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.62,
  cam: [0.2, 0.3, 4.4, 0, 0.1, 0], view: keyCam([[0, 0.2, 0.3, 4.4, 0, 0.1, 0], [0.26, -2.4, 0.3, 3.2, -0.4, 0.1, 0], [0.5, 0.2, 0.3, 4.0, 0, 0, 0], [0.74, 1.0, 0.6, 3.6, 0.2, 0.3, 0.3], [1, 0.2, 0.3, 4.4, 0, 0.1, 0]]),
  steps: [
    [0, 'First and second arch structures', 'The mandible, maxilla, zygoma, ear and muscles of mastication and facial expression all develop from the first and second pharyngeal arches, populated by neural crest cells.'],
    [0.26, 'One side underdeveloped', 'In hemifacial microsomia, the second commonest facial anomaly after clefts, these structures are underdeveloped on one side: a small mandibular ramus and condyle, a small or absent external ear, skin tags in front of it, and weak facial muscles. A haemorrhage from the stapedial artery during development is one proposed cause.'],
    [0.5, 'Facial asymmetry', 'The chin deviates to the affected side and the plane of the teeth slopes upward on that side, worsening as the normal side grows. Hearing loss and facial nerve weakness are common on the same side.'],
    [0.74, 'Goldenhar syndrome', 'When epibulbar dermoids on the eye and anomalies of the cervical vertebrae are also present, it is called Goldenhar syndrome, or oculo-auriculo-vertebral spectrum. Treatment is staged, including jaw distraction, ear reconstruction and hearing aids.'],
  ],
  build(S) {
    const g = S.root, D = 42, sk = M(0xe3a88e, { bump: 0.4 });
    const head = ellip(sk, V(0, 0.4, 0), [0.75, 0.9, 0.8]); g.add(head);
    const jaw = [-1, 1].map(sd => { const m = ellip(M(0xe3a88e, { bump: 0.4 }), V(sd * 0.32, -0.35, 0.25), [0.3, 0.3, 0.45]); g.add(m); return m; });
    const chin = ellip(sk, V(0, -0.55, 0.55), [0.22, 0.16, 0.18]); g.add(chin);
    const ears = [-1, 1].map(sd => { const m = ellip(M(0xd8988a, { bump: 0.5 }), V(sd * 0.78, 0.35, -0.05), [0.06, 0.24, 0.16]); g.add(m); return m; });
    const tags = [0, 1].map(i => { const m = ellip(M(0xd8988a, {}), V(-0.72, 0.25 - i * 0.12, 0.2), [0.03, 0.03, 0.03]); g.add(m); return m; });
    const derm = ellip(M(0xf0e0b0, { fade: true }), V(-0.32, 0.55, 0.78), [0.05, 0.04, 0.02]); g.add(derm);
    const eyes = [-1, 1].map(sd => { const m = ellip(M(0xf4f4f0, { coat: 1 }), V(sd * 0.28, 0.55, 0.72), [0.12, 0.08, 0.05]); g.add(m); return m; });
    S.lab('Small ear and skin tags', V(-0.78, 0.35, 0.1), 0.26, 0.5, [-44, -10]);
    S.lab('Small mandible on one side', V(-0.35, -0.4, 0.5), 0.28, 0.74, [-44, 10]);
    S.lab('Chin deviates to the affected side', V(0, -0.6, 0.7), 0.5, 0.74, [44, 10]);
    S.lab('Epibulbar dermoid', V(-0.32, 0.55, 0.82), 0.76, 1, [44, -10]);
    return (t) => {
      const h = ss(t, 0.26, 0.4); jaw[0].scale.set(0.3 * (1 - 0.4 * h), 0.3 * (1 - 0.35 * h), 0.45 * (1 - 0.3 * h)); ears[0].scale.set(0.06, 0.24 * (1 - 0.6 * h), 0.16 * (1 - 0.5 * h));
      tags.forEach(m => m.visible = h > 0.5); chin.position.x = -0.12 * ss(t, 0.5, 0.6); setOp(derm.material, ss(t, 0.74, 0.8));
    };
  },
};
