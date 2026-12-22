/* ---------- 90. Dandy-Walker malformation */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';

export default {
  id: 'dandywalker', look: 'real', title: 'Dandy-Walker malformation of the cerebellum', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.62,
  cam: [5.2, 0.4, 1.6, 0, 0, -0.4], view: keyCam([[0, 5.4, 0.6, 1.8, 0, 0.2, -0.4], [0.24, 4.4, 0.0, 1.0, 0, -0.4, -0.8], [0.48, 5.4, 0.4, 1.6, 0, -0.2, -0.6], [0.72, 4.6, 0.8, 2.4, 0, 0.0, -0.4], [1, 5.4, 0.6, 1.8, 0, 0.2, -0.4]]),
  steps: [
    [0, 'The cerebellum and fourth ventricle', 'The cerebellum develops from the rhombic lips of the metencephalon, which grow over the roof of the fourth ventricle. The two halves fuse in the midline to form the vermis. Cerebrospinal fluid leaves the fourth ventricle through openings in its roof.'],
    [0.24, 'A hypoplastic vermis', 'In the Dandy–Walker malformation the cerebellar vermis is small or partly absent, and the roof of the fourth ventricle fails to develop normally.'],
    [0.48, 'A cystic fourth ventricle', 'The fourth ventricle expands into a large cyst that fills an enlarged posterior cranial fossa and pushes the tentorium and the venous sinuses upward.'],
    [0.72, 'Clinical features', 'Most children develop hydrocephalus and an enlarging head, with delayed motor development and ataxia. Other brain and heart anomalies are common. Treatment is mainly by shunting the cyst or the lateral ventricles.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const cer = ellip(M(0xe6c4b8, { bump: 0.7, op: 0.5, fade: true }), V(0, 0.9, 0.6), [1.4, 1.2, 1.8]); g.add(cer);
    const bs = tube([V(0, 0.4, 0.1), V(0, -0.6, -0.1), V(0, -1.8, -0.2)], 0.25, M(0xe8cdb8, { bump: 0.4 }), 20); g.add(bs);
    const cbM = M(0xd8a8a0, { bump: 0.9 }), cbL = ellip(cbM, V(-0.6, -0.5, -0.85), [0.55, 0.45, 0.5]), cbR = ellip(M(0xd8a8a0, { bump: 0.9, op: 0.4, fade: true }), V(0.6, -0.5, -0.85), [0.55, 0.45, 0.5]); g.add(cbL, cbR);
    const vmM = M(0xc89890, { bump: 0.9 }), vermis = ellip(vmM, V(0, -0.45, -0.95), [0.22, 0.42, 0.4]); g.add(vermis);
    const v4M = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25, op: 0.75, fade: true }), v4 = ellip(v4M, V(0, -0.45, -0.45), [0.15, 0.2, 0.15]); g.add(v4);
    const tentM = M(0xd8c8e0, { op: 0.5, fade: true, side: THREE.DoubleSide }), tent = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), tentM); tent.rotation.x = -Math.PI / 2 + 0.3; g.add(tent);
    const latM = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25 }), lat = ellip(latM, V(0, 1.0, 0.6), [0.4, 0.3, 0.9]); g.add(lat);
    S.lab('Cerebellar hemispheres', V(0.8, -0.4, -0.9), 0.0, 0.24, [44, 10]);
    S.lab('Vermis', () => vermis.position.clone().add(V(0.15, 0.1, -0.1)), 0.02, 0.24, [-44, -10]);
    S.lab('Fourth ventricle', V(0, -0.45, -0.4), 0.02, 0.24, [-44, 10]);
    S.lab('Small vermis', () => vermis.position.clone().add(V(0.15, 0, -0.1)), 0.26, 0.48, [-44, -10]);
    S.lab('Cystic fourth ventricle', () => v4.position.clone().add(V(0.6, -0.1, -0.3)), 0.5, 0.72, [44, 10]);
    S.lab('Tentorium pushed up', V(0.6, 0.35, -0.9), 0.54, 0.72, [44, -10]);
    S.lab('Hydrocephalus', V(0.4, 1.2, 0.9), 0.74, 1, [44, -10]);
    return (t) => {
      const hy = ss(t, 0.24, 0.34), cy = ss(t, 0.48, 0.6), hc = ss(t, 0.72, 0.82);
      vermis.scale.set(0.22, 0.42 * (1 - 0.6 * hy), 0.4 * (1 - 0.4 * hy)); vermis.position.y = lerp(-0.45, -0.1, hy);
      v4.scale.set(lerp(0.15, 0.9, cy), lerp(0.2, 0.9, cy), lerp(0.15, 1.0, cy)); v4.position.set(0, lerp(-0.45, -0.7, cy), lerp(-0.45, -1.0, cy));
      cbL.position.set(lerp(-0.6, -1.05, cy), -0.5, -0.85); cbR.position.set(lerp(0.6, 1.05, cy), -0.5, -0.85);
      tent.position.set(0, lerp(0.15, 0.5, cy), -0.9); setOp(tentM, 1);
      lat.scale.set(lerp(0.15, 0.55, hc), lerp(0.12, 0.45, hc), lerp(0.6, 1.0, hc));
    };
  },
};
