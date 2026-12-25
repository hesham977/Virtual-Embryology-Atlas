/* ---------- 130. Somites, myotomes and the origin of skeletal muscle */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e25';

export default {
  id: 'myotome', look: 'real', title: 'Somites and myotomes: epaxial and hypaxial muscles', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [0.4, 3.6, 4.6, 0, 0, 0], view: keyCam([[0, 0.4, 4.4, 4.0, 0, 0, 0], [0.22, 0.6, 3.6, 4.6, 0, 0, 0], [0.44, 1.6, 2.6, 4.6, 0, 0, 0], [0.64, 0.4, 3.4, 4.6, 0, 0, 0], [0.84, 0.6, 2.6, 5.0, 0, 0, 0], [1, 0.4, 3.6, 4.6, 0, 0, 0]]),
  steps: [
    [0, 'The somite divides', 'Each somite divides into a ventromedial sclerotome, which forms the vertebrae and ribs, and a dermomyotome. The dermomyotome gives the dermis of the back and the myotome, the source of skeletal muscle of the trunk and limbs.'],
    [0.22, 'Epaxial and hypaxial divisions', 'Each myotome splits into a small dorsal epaxial division and a larger ventral hypaxial division. The dorsal primary ramus of the spinal nerve supplies the epaxial part and the ventral primary ramus the hypaxial part.'],
    [0.44, 'Epaxial muscles', 'The epaxial divisions form the deep muscles of the back, the erector spinae and transversospinal groups, which remain supplied by dorsal rami.'],
    [0.64, 'Hypaxial muscles', 'The hypaxial divisions grow round into the body wall to form the intercostal and abdominal muscles, scalenes, prevertebral muscles and the quadratus lumborum. Cells migrating into the limb buds form the limb muscles, all supplied by ventral rami.'],
    [0.84, 'Muscle anomalies', 'Absence of a muscle is usually harmless, but some matter: absence of part of the pectoralis major occurs in Poland syndrome, and a short sternocleidomastoid can cause congenital torticollis. Muscular dystrophies are genetic disorders of muscle proteins rather than of development.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const nt = tube([V(0, 0, 0.7), V(0, 0, -0.7)], 0.3, M(0xf0e0c8, { bump: 0.3 }), 12); nt.position.y = 0.5; g.add(nt);
    const noto = tube([V(0, -0.3, 0.7), V(0, -0.3, -0.7)], 0.1, M(0xa0c8e0, { bump: 0.3 }), 8); g.add(noto);
    const sclM = M(0xc88a6a, { bump: 0.6, fade: true }), dmM = M(0xb04a4e, { bump: 0.6 }), epiM = M(0xd06060, { bump: 0.6, fade: true }), hypM = M(0xa83a58, { bump: 0.6, fade: true });
    const side = (sd) => {
      const scl = ellip(sclM, V(sd * 0.45, -0.1, 0), [0.3, 0.3, 0.5]), dm = ellip(dmM, V(sd * 0.9, 0.3, 0), [0.3, 0.45, 0.5]), epi = ellip(epiM, V(), [0.3, 0.3, 0.5]), hyp = ellip(hypM, V(), [0.3, 0.4, 0.5]); g.add(scl, dm, epi, hyp); return { scl, dm, epi, hyp, sd };
    };
    const L = side(-1), R = side(1);
    const nrM = M(0xf4e8a0, { bump: 0.2, fade: true }), dr = [-1, 1].map(sd => { const m = tube([V(sd * 0.4, 0.4, 0), V(sd * 0.7, 0.9, 0.1)], 0.04, nrM, 8); g.add(m); return m; }), vr = [-1, 1].map(sd => { const m = tube([V(sd * 0.4, 0.3, 0), V(sd * 1.2, -0.4, 0.1), V(sd * 2.0, -1.4, 0.1)], 0.04, nrM, 12); g.add(m); return m; });
    S.lab('Sclerotome', V(0.45, -0.2, 0.5), 0.02, 0.22, [44, 10]);
    S.lab('Dermomyotome', V(0.9, 0.5, 0.5), 0.02, 0.22, [44, -10]);
    S.lab('Epaxial: deep back muscles', () => R.epi.position.clone().add(V(0.1, 0.05, 0.4)), 0.24, 0.84, [44, -10]);
    S.lab('Hypaxial: body wall and limbs', () => R.hyp.position.clone().add(V(0.05, 0.05, 0.4)), 0.26, 0.84, [44, 10]);
    S.lab('Dorsal and ventral rami', V(-1.2, -0.4, 0.3), 0.3, 0.64, [-44, 10]);
    return (t) => {
      const sp = ss(t, 0.22, 0.34), hy = ss(t, 0.62, 0.76);
      [L, R].forEach(o => {
        setOp(sclM, 1 - 0.6 * sp); o.dm.visible = sp < 0.5; setOp(epiM, sp); setOp(hypM, sp);
        o.epi.position.set(o.sd * 0.6, 0.95, 0); o.hyp.position.set(o.sd * lerp(1.0, 1.9, hy), lerp(0.0, -1.3, hy), 0); o.hyp.scale.set(lerp(0.3, 0.22, hy), lerp(0.4, 0.75, hy), 0.5);
      });
      setOp(nrM, ss(t, 0.22, 0.3));
    };
  },
};
