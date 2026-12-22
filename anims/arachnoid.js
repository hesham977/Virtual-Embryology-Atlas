/* ---------- 198. The meninges and arachnoid cysts */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e21';

export default {
  id: 'arachnoid', look: 'real', title: 'Development of the meninges and arachnoid cysts', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.62,
  cam: [0.4, 0.6, 4.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 4.6, 0, 0.2, 0], [0.26, 1.2, 0.6, 3.0, 0.5, 0.4, 0.4], [0.5, 2.6, 0.6, 3.2, 0.6, 0.2, 0], [0.74, 0.4, 0.6, 4.6, 0, 0.2, 0], [1, 0.4, 0.6, 4.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Three membranes', 'The brain and spinal cord are wrapped in three meninges. The tough outer dura mater comes from paraxial mesoderm; the delicate arachnoid and pia mater, the leptomeninges, come largely from neural crest cells.'],
    [0.26, 'The subarachnoid space', 'During weeks 5 to 7, spaces open within the leptomeningeal layer and merge to form the subarachnoid space, which fills with cerebrospinal fluid once the roof of the fourth ventricle opens.'],
    [0.5, 'Arachnoid cysts', 'If the arachnoid splits abnormally, fluid collects between its layers, forming an arachnoid cyst. The commonest site is the middle cranial fossa near the temporal lobe; others occur behind the cerebellum or above the sella.'],
    [0.74, 'Effects', 'Most arachnoid cysts are found by chance on scans and cause no symptoms. Large cysts can cause headache, a bulging skull, hydrocephalus or seizures, and are treated by opening them into the normal fluid spaces.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const brain = ellip(M(0xe8c0b0, { bump: 1.0 }), V(0, 0.4, 0), [0.95, 0.8, 1.1]); g.add(brain);
    const pia = ellip(M(0xf0b0b0, { op: 0.35, fade: true }), V(0, 0.4, 0), [0.98, 0.83, 1.13]), ara = ellip(M(0xf4f0f0, { op: 0.3, fade: true }), V(0, 0.4, 0), [1.08, 0.93, 1.23]), dura = ellip(M(0xd8c8b0, { op: 0.4, fade: true, side: THREE.DoubleSide }), V(0, 0.4, 0), [1.13, 0.98, 1.28]); g.add(pia, ara, dura);
    const cyM = M(0x9ac8f0, { op: 0.75, fade: true, coat: 1 }), cy = ellip(cyM, V(0.85, 0.1, 0.45), [0.2, 0.2, 0.25]); g.add(cy);
    S.lab('Dura mater (mesoderm)', V(0.8, 1.0, 0.46), 0.02, 0.26, [44, -10]);
    S.lab('Arachnoid and pia (neural crest)', V(0.9, 0.62, 0.66), 0.04, 0.5, [44, 0]);
    S.lab('Subarachnoid space with CSF', V(0.88, 0.25, 0.64), 0.28, 0.5, [44, 10]);
    S.lab('Arachnoid cyst in the middle cranial fossa', V(0.85, 0.1, 0.65), 0.52, 1, [44, 10]);
    return (t) => {
      setOp(pia.material, 0.35 * ss(t, 0.02, 0.1)); setOp(ara.material, 0.3 * ss(t, 0.04, 0.12)); setOp(dura.material, 0.4 * ss(t, 0.02, 0.1)); ara.scale.set(1.08 + 0.05 * ss(t, 0.26, 0.4), 0.93 + 0.05 * ss(t, 0.26, 0.4), 1.23 + 0.05 * ss(t, 0.26, 0.4));
      const c = ss(t, 0.5, 0.66); setOp(cyM, 0.75 * ss(t, 0.5, 0.54)); cy.scale.set(0.2 + 0.2 * c, 0.2 + 0.15 * c, 0.25 + 0.15 * c); brain.scale.set(0.95 - 0.05 * c, 0.8, 1.1);
    };
  },
};
