/* ---------- 204. Arthrogryposis and fetal akinesia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'arthrogryposis', look: 'real', title: 'Arthrogryposis: joint contractures from lack of fetal movement', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 6.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 6.0, 0, 0, 0], [0.26, 1.6, 0.6, 4.4, 0.6, 0.2, 0], [0.5, 0.4, 0.6, 5.6, 0, 0, 0], [0.74, -1.4, 0.4, 4.6, -0.4, -0.6, 0], [1, 0.4, 0.6, 6.0, 0, 0, 0]]),
  steps: [
    [0, 'Movement shapes joints', 'Synovial joints form by cavitation of the interzone between developing bones, but they only keep their shape and range if the fetus moves them. Fetal movements begin around week 8 and are essential for joints, muscles and lungs.'],
    [0.26, 'Fetal akinesia', 'Anything that reduces fetal movement for a long period, fetal akinesia, can cause multiple joint contractures present at birth: arthrogryposis multiplex congenita. Causes include disorders of the brain, spinal cord motor neurons, nerves or muscles, connective tissue abnormalities, oligohydramnios and maternal myasthenia gravis.'],
    [0.5, 'Amyoplasia', 'The commonest form, amyoplasia, is sporadic: the limb muscles are replaced by fibrous and fatty tissue. Typically the shoulders are turned in, elbows straight, wrists flexed, and there are clubfeet and hip dislocations; intelligence is normal.'],
    [0.74, 'Associated findings and care', 'Reduced movement also causes pulmonary hypoplasia, a short umbilical cord and polyhydramnios from poor swallowing. Early physiotherapy, splinting and surgery improve function substantially.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = M(0xe3a88e, { bump: 0.4 });
    const tr = ellip(sk, V(0, 0.2, 0), [0.6, 0.9, 0.4]); g.add(tr);
    const head = ellip(sk, V(0, 1.4, 0), [0.4, 0.45, 0.4]); g.add(head);
    const mk = (sd, up) => { const grp = new THREE.Group(); grp.position.set(sd * (up ? 0.6 : 0.3), up ? 0.8 : -0.6, 0); g.add(grp); const a = tube([V(0, 0, 0), V(sd * 0.1, -0.6, 0)], 0.11, sk, 8); grp.add(a); const lo = new THREE.Group(); lo.position.set(sd * 0.1, -0.6, 0); grp.add(lo); const b = tube([V(0, 0, 0), V(0, -0.55, 0)], 0.09, sk, 8); lo.add(b); const e = ellip(sk, V(0, -0.6, 0.05), [0.09, 0.12, 0.06]); lo.add(e); return { grp, lo, e }; };
    const arms = [-1, 1].map(sd => mk(sd, true)), legs = [-1, 1].map(sd => mk(sd, false));
    S.lab('Normal flexion and extension', V(0.7, 0.2, 0.2), 0.02, 0.26, [44, -10]);
    S.lab('Fixed joints at birth', V(0.7, 0.2, 0.2), 0.28, 0.74, [44, -10]);
    S.lab('Flexed wrists', V(0.75, -0.45, 0.2), 0.5, 0.74, [44, 10]);
    S.lab('Clubfeet', V(0.35, -1.85, 0.2), 0.52, 0.74, [44, 10]);
    return (t) => {
      const s = t * D, fix = ss(t, 0.26, 0.4), mv = (1 - fix) * Math.sin(s * 2);
      arms.forEach((a, i) => { const sd = i ? 1 : -1; a.grp.rotation.z = sd * (0.25 + 0.3 * mv * (1 - fix)); a.grp.rotation.y = sd * 0.6 * fix; a.lo.rotation.x = -0.8 * mv * (1 - fix); a.e.rotation.x = 1.1 * fix; a.e.position.z = 0.05 + 0.08 * fix; });
      legs.forEach((l, i) => { l.grp.rotation.x = 0.4 * mv * (1 - fix); l.lo.rotation.x = 0.5 * mv * (1 - fix); l.e.rotation.set(0.9 * fix, 0, (i ? -1 : 1) * 0.6 * fix); });
    };
  },
};
