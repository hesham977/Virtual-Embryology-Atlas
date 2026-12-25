/* ---------- 197. Hydranencephaly and porencephaly */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';

export default {
  id: 'hydranenc', look: 'real', title: 'Hydranencephaly and porencephaly: destruction of the developing brain', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.62,
  cam: [3.6, 0.6, 2.6, 0, 0.2, 0], view: keyCam([[0, 3.6, 0.6, 2.6, 0, 0.2, 0], [0.26, 3.0, 1.4, 2.4, 0, 0.4, 0], [0.5, 3.6, 0.6, 2.6, 0, 0.2, 0], [0.74, 0.4, 0.6, 4.2, 0, 0.2, 0], [1, 3.6, 0.6, 2.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Malformation versus destruction', 'Some brain anomalies are errors of formation; others result from destruction of a brain that had formed normally, usually from loss of blood supply or infection in the second or third trimester.'],
    [0.26, 'Porencephaly', 'In porencephaly, a localised area of brain tissue is destroyed, often from a stroke or haemorrhage in the fetus, leaving a fluid-filled cavity that may connect with the lateral ventricle. Children may have hemiplegia, seizures or developmental delay depending on its site.'],
    [0.5, 'Hydranencephaly', 'In hydranencephaly, most of both cerebral hemispheres are destroyed, typically after occlusion of both internal carotid arteries, and replaced by a sac of cerebrospinal fluid. The brainstem, cerebellum and parts supplied by the posterior circulation are preserved, as are the skull and meninges.'],
    [0.74, 'Recognising it', 'A baby may look normal at birth and feed and cry, because these functions depend on the brainstem, but the head lights up completely when transilluminated, and development does not progress. Causes include twin-to-twin transfusion, infections such as cytomegalovirus and toxoplasmosis, and vascular events.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const skM = M(0xe3a88e, { bump: 0.4, op: 0.35, fade: true, side: THREE.DoubleSide }), skull = ellip(skM, V(0, 0.5, 0), [1.2, 1.1, 1.3]); g.add(skull);
    const cM = M(0xe8c0b0, { bump: 0.9 }), hem = [-1, 1].map(sd => { const m = ellip(cM, V(sd * 0.55, 0.65, 0), [0.55, 0.85, 1.15]); g.add(m); return m; });
    const porM = M(0x9ac8f0, { op: 0.8, fade: true, em: 0x305080, emI: 0.3 }), por = ellip(porM, V(0.96, 0.8, 0.35), [0.2, 0.32, 0.36]); g.add(por);
    const csfM = M(0x9ac8f0, { op: 0.5, fade: true, em: 0xffffff, emI: 0.0 }), csf = ellip(csfM, V(0, 0.6, 0), [1.1, 1.0, 1.2]); g.add(csf);
    const cb = ellip(M(0xe0b0a8, { bump: 1.0 }), V(0, -0.25, -0.75), [0.55, 0.28, 0.35]), bs = tube([V(0, 0.2, -0.3), V(0, -1.2, -0.4)], 0.17, M(0xe8c0b0, { bump: 0.3 }), 10); g.add(cb, bs);
    S.lab('Cerebral hemispheres', V(0.6, 1.1, 0.5), 0.02, 0.26, [44, -10]);
    S.lab('Porencephalic cavity', V(1.14, 0.85, 0.4), 0.28, 0.5, [44, -10]);
    S.lab('Hemispheres replaced by fluid', V(0.4, 0.9, 0.6), 0.52, 1, [44, -10]);
    S.lab('Brainstem and cerebellum preserved', V(0, -0.4, -0.5), 0.52, 1, [-44, 10]);
    return (t) => {
      setOp(skM, 1); setOp(porM, 0.8 * win(t, 0.26, 0.52)); const hy = ss(t, 0.5, 0.64); hem.forEach(m => { m.scale.set(0.55 * (1 - 0.9 * hy) + 0.01, 0.85 * (1 - 0.9 * hy) + 0.01, 1.15 * (1 - 0.9 * hy) + 0.01); });
      setOp(csfM, 1 * hy); csfM.emissiveIntensity = 1.2 * ss(t, 0.76, 0.84);
    };
  },
};
