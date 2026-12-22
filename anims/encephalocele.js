/* ---------- 107. Encephalocele and cranial meningocele */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e17';

export default {
  id: 'encephalocele', look: 'real', title: 'Cranium bifidum: meningocele and encephalocele', ch: 'Clinical embryology', sys: 'Nervous system', dur: 40, poster: 0.62,
  cam: [3.6, 0.6, 3.6, 0, 0.2, -0.6], view: keyCam([[0, 6.4, 1.16, 5.68, 0, 0.2, -0.4], [0.26, 4.8, 0.96, -5.16, 0, 0, -1], [0.5, 4.16, 0.7, -5.88, 0, -0.1, -1.4], [0.74, 5.76, 0.7, -4.92, 0, -0.1, -1.4], [1, 6.4, 0.84, 6.12, 0, 0.2, -0.6]]),
  steps: [
    [0, 'A defect in the skull', 'If the bones of the cranial vault fail to close over the brain, usually in the midline of the occipital region, a gap remains: cranium bifidum. Like spina bifida, it is a neural tube defect related to closure of the cranial neuropore.'],
    [0.26, 'Cranial meningocele', 'When only the meninges and cerebrospinal fluid protrude through the defect, the swelling is a cranial meningocele, and the outlook is relatively good.'],
    [0.5, 'Encephalocele', 'When brain tissue herniates into the sac, it is a meningoencephalocele, and if part of the ventricle is included, a meningohydroencephalocele. Large lesions are associated with microcephaly, hydrocephalus and developmental delay.'],
    [0.74, 'Other sites and causes', 'In parts of Southeast Asia frontal and nasal encephaloceles are more common. Encephaloceles occur in syndromes such as Meckel–Gruber, and folic acid reduces their risk as with other neural tube defects. They are repaired surgically.'],
  ],
  build(S) {
    const g = S.root, D = 40;
    const skM = M(0xeadfcf, { bump: 0.5, op: 0.5, fade: true, side: THREE.DoubleSide }), skull = ellip(skM, V(0, 0.3, 0), [1.45, 1.35, 1.7]); g.add(skull);
    const br = ellip(M(0xe6c4b8, { bump: 0.9, coat: 0.7 }), V(0, 0.3, 0.05), [1.3, 1.2, 1.55]); g.add(br);
    const holeM = M(0x1a0a0c, { flat: true, fade: true }), hole = ellip(holeM, V(0, -0.1, -1.66), [0.32, 0.32, 0.06]); g.add(hole);
    const sacM = M(0xd8c8e0, { op: 0.5, fade: true, rough: 0.2, coat: 1 }), sac = ellip(sacM, V(0, -0.15, -2.1), [0.6, 0.6, 0.55]); g.add(sac);
    const hbM = M(0xe6c4b8, { bump: 0.9, fade: true }), hb = ellip(hbM, V(0, -0.15, -2.0), [0.38, 0.38, 0.38]); g.add(hb);
    S.lab('Defect in the occipital bone', V(0, -0.1, -1.7), 0.04, 0.26, [44, 10]);
    S.lab('Meninges and CSF only', V(0.5, 0.0, -2.2), 0.28, 0.5, [44, -10]);
    S.lab('Brain tissue in the sac', V(0.3, -0.1, -2.1), 0.52, 0.74, [44, 0]);
    return (t) => {
      setOp(holeM, ss(t, 0.04, 0.1) * (1 - ss(t, 0.26, 0.3))); const sc = ss(t, 0.28, 0.36); sac.scale.set(0.6 * sc + 0.001, 0.6 * sc + 0.001, 0.55 * sc + 0.001); setOp(sacM, sc * 0.5 + 0.0);
      const en = ss(t, 0.52, 0.6) * (1 - ss(t, 0.94, 1)); setOp(hbM, en); sac.scale.multiplyScalar(1 + 0.3 * en);
    };
  },
};
