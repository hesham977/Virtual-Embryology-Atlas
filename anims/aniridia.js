/* ---------- 194. Aniridia and PAX6 */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e21';
import { irisSkin , kidneyE } from './_kit.js?v=e21';

export default {
  id: 'aniridia', look: 'real', title: 'Aniridia: PAX6 and the development of the iris', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.55,
  cam: [0.3, 0.3, 4.5, 0.0, 0.0, 0.4], view: keyCam([[0.0, 0.3, 0.3, 4.5, 0.0, 0.0, 0.4], [0.26, 2.7, 0.6, 3.0, 0.0, 0.0, 0.4], [0.5, 0.3, 0.3, 3.9, 0.0, 0.0, 0.4], [0.74, 0.6, 0.6, 5.1, 0.0, 0.0, 0.2], [1.0, 0.3, 0.3, 4.5, 0.0, 0.0, 0.4]]),
  steps: [
    [0, 'Forming the iris', 'The iris develops from the rim of the optic cup, where its two layers extend forward over the lens, together with neural crest mesenchyme that forms the stroma. The sphincter and dilator muscles of the pupil are unusual in coming from neuroectoderm of the cup.'],
    [0.26, 'PAX6, a master gene of the eye', 'The PAX6 transcription factor is needed throughout eye development, in the lens placode, optic cup, cornea and iris. One working copy is not enough for normal development.'],
    [0.5, 'Aniridia', 'In aniridia, caused by loss of one copy of PAX6, the iris is largely absent, leaving only a narrow stump. The whole eye is affected: light sensitivity, nystagmus and reduced vision from an underdeveloped fovea, and later cataract, glaucoma and corneal clouding.'],
    [0.74, 'WAGR syndrome', 'When the deletion on chromosome 11p13 also removes the neighbouring WT1 gene, it causes WAGR syndrome: Wilms tumour, aniridia, genitourinary anomalies and intellectual disability. Children with sporadic aniridia are therefore screened for Wilms tumour with regular kidney ultrasound.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(1.0, 48, 24), M(0xf4f2ee, { coat: 1, rough: 0.3 })); g.add(globe);
    const irM = M(0x4a7aa0, { bump: 0.6, coat: 0.5, side: THREE.DoubleSide }), iris = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.5, 48), irM); iris.position.z = 1.02; g.add(iris); irisSkin(iris);
    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.5, 40), M(0x101010, { side: THREE.DoubleSide })); pupil.position.z = 1.015; g.add(pupil);
    const cor = new THREE.Mesh(new THREE.SphereGeometry(0.58, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.4), M(0xd8ecff, { op: 0.3, fade: true, coat: 1, rough: 0.05 })); cor.rotation.x = Math.PI / 2; cor.position.z = 0.62; g.add(cor);
    const kid = kidneyE(M(0x8e3236, { bump: 0.5, fade: true }), V(1.8, -0.6, 0), [0.3, 0.5, 0.25]), wt = ellip(M(0xe0d0c0, { bump: 1.0, fade: true }), V(1.85, -0.45, 0.2), [0.18, 0.18, 0.15]); g.add(kid, wt);
    S.lab('Iris from the optic cup rim', V(0.35, 0.2, 0.95), 0.02, 0.5, [44, -10]);
    S.lab('Only a stump of iris remains', V(0.45, 0.2, 0.95), 0.52, 0.74, [44, -10]);
    S.lab('Wilms tumour risk (WAGR)', V(1.85, -0.45, 0.4), 0.76, 1, [44, 10]);
    return (t) => {
      const an = ss(t, 0.5, 0.62); iris.geometry.dispose(); iris.geometry = new THREE.RingGeometry(lerp(0.18, 0.44, an), 0.5, 48);
      setOp(cor.material, lerp(0.3, 0.55, ss(t, 0.66, 0.74))); setOp(kid.material, ss(t, 0.74, 0.8)); setOp(wt.material, ss(t, 0.78, 0.84));
    };
  },
};
