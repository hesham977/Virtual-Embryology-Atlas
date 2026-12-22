/* ---------- 192. Hemifacial microsomia (Goldenhar syndrome) */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, SPHs, Flow } from '../anim.js?v=e18';
import { R, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'goldenhar', look: 'real', title: 'Hemifacial microsomia and Goldenhar syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 42, poster: 0.62,
  cam: [0.24, 0.36, 5.28, 0.0, 0.1, 0.0], view: keyCam([[0.0, 0.24, 0.36, 5.28, 0.0, 0.1, 0.0], [0.26, -2.88, 0.36, 3.84, -0.4, 0.1, 0.0], [0.5, 0.24, 0.36, 4.8, 0.0, 0.0, 0.0], [0.74, 1.2, 0.72, 4.32, 0.2, 0.3, 0.3], [1.0, 0.24, 0.36, 5.28, 0.0, 0.1, 0.0]]),
  steps: [
    [0, 'First and second arch structures', 'The mandible, maxilla, zygoma, ear and muscles of mastication and facial expression all develop from the first and second pharyngeal arches, populated by neural crest cells.'],
    [0.26, 'One side underdeveloped', 'In hemifacial microsomia, the second commonest facial anomaly after clefts, these structures are underdeveloped on one side: a small mandibular ramus and condyle, a small or absent external ear, skin tags in front of it, and weak facial muscles. A haemorrhage from the stapedial artery during development is one proposed cause.'],
    [0.5, 'Facial asymmetry', 'The chin deviates to the affected side and the plane of the teeth slopes upward on that side, worsening as the normal side grows. Hearing loss and facial nerve weakness are common on the same side.'],
    [0.74, 'Goldenhar syndrome', 'When epibulbar dermoids on the eye and anomalies of the cervical vertebrae are also present, it is called Goldenhar syndrome, or oculo-auriculo-vertebral spectrum. Treatment is staged, including jaw distraction, ear reconstruction and hearing aids.'],
  ],
  build(S) {
    const g = S.root, D = 42, F = face(g), sk = F.sk;
    const tagM = skinMat(), tags = [0, 1, 2].map(i => { const m = ellip(tagM, V(-0.7 + 0.03 * i, 0.18 - 0.1 * i, 0.22 + 0.04 * i), [0.035, 0.035, 0.035]); g.add(m); return m; });
    const dM = M(0xf2e2b0, { bump: 0.5, fade: true }), derm = ellip(dM, V(-0.24, 0.42, 0.72), [0.03, 0.024, 0.02]); g.add(derm);
    const vM = M(0xf0e6d6, { bump: 0.4, fade: true }), vert = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), vM); m.position.set(0, -0.75 - 0.17 * i, -0.35); g.add(m); return m; });
    S.lab('First and second pharyngeal arches build the jaw and ear', V(0.55, -0.4, 0.45), 0.02, 0.26, [44, 10]);
    S.lab('Small, malformed ear and preauricular tags', () => F.ears[0].position, 0.26, 0.5, [-44, -10]);
    S.lab('Small mandible on one side', () => F.cheeks[0].position, 0.28, 0.74, [-44, 10]);
    S.lab('Chin deviates to the affected side', () => F.chin.position, 0.5, 0.74, [44, 10]);
    S.lab('Epibulbar dermoid', () => derm.position, 0.76, 1, [44, -10]);
    S.lab('Vertebral anomalies (Goldenhar)', V(0, -0.95, -0.2), 0.8, 1, [44, 10]);
    let lastK = -1;
    return (t) => {
      const h = ss(t, 0.26, 0.4), dv = ss(t, 0.5, 0.6), k = Math.round(h * 30);
      if (k !== lastK) { lastK = k; F.set({ jawL: 1 - 0.42 * h }); }
      F.ears[0].scale.setScalar(1 - 0.5 * h); tags.forEach(m => m.visible = h > 0.4);
      F.mouth.rotation.z = 0.12 * dv; F.mouth.position.x = -0.04 * dv;
      setOp(dM, ss(t, 0.74, 0.8)); setOp(vM, ss(t, 0.78, 0.84)); vert[1].rotation.z = 0.35 * ss(t, 0.78, 0.86);
    };
  },
};
