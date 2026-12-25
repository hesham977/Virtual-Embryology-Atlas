/* ---------- 128. Developmental dysplasia of the hip */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e25';
import { femur } from './_kit.js?v=e25';

export default {
  id: 'ddh', look: 'real', title: 'Joint development and developmental dysplasia of the hip', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 5.4, 0.2, 0, 0], view: keyCam([[0, 0.4, 0.6, 5.2, 0.2, 0, 0], [0.22, 1.4, 0.4, 4.4, 0.3, 0, 0], [0.44, 0.4, 0.4, 5.2, 0.3, 0, 0], [0.66, 0.6, 1.4, 5.0, 0.3, 0, 0], [0.86, 0.4, 0.6, 5.4, 0.2, 0, 0], [1, 0.4, 0.6, 5.4, 0.2, 0, 0]]),
  steps: [
    [0, 'Forming a joint', 'Synovial joints form in the mesenchyme between developing bones. The interzone becomes dense, and cavitation then opens a joint space, while the surrounding mesenchyme forms the capsule and ligaments. Movement of the fetus is needed for normal joint shape.'],
    [0.22, 'Head and socket shape each other', 'The femoral head and the acetabulum depend on each other to grow: a well-centred head stimulates a deep socket, and a deep socket keeps the head in place.'],
    [0.44, 'Developmental dysplasia of the hip', 'If the acetabulum is shallow or the capsule lax, the femoral head can sit loosely, subluxate or dislocate. It is more common in girls, after breech presentation and with a family history; ligamentous laxity under maternal hormones may contribute.'],
    [0.66, 'Examination and imaging', 'Newborns are examined with the Barlow and Ortolani manoeuvres, which detect a hip that can be pushed out of or brought back into the socket, and ultrasound is used in babies at risk. Later signs include limited abduction and leg length difference.'],
    [0.86, 'Treatment', 'If found early, holding the hips flexed and abducted in a harness keeps the head centred so the acetabulum deepens. Late diagnosis needs closed or open reduction, and untreated dysplasia leads to a limp and early arthritis.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bone = M(0xeadfcf, { bump: 0.5, rough: 0.5 });
    const il = new THREE.Shape(); il.moveTo(-0.3, -0.2); il.bezierCurveTo(-0.9, 0.4, -1.3, 1.4, -1.0, 2.0); il.bezierCurveTo(-0.6, 2.3, 0.2, 2.1, 0.35, 1.5); il.bezierCurveTo(0.2, 0.9, 0.1, 0.4, 0.2, -0.1); il.closePath();
    const pelvis = new THREE.Mesh(new THREE.ExtrudeGeometry(il, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 24 }), bone); pelvis.position.set(-0.75, 0.05, -0.45); pelvis.rotation.y = 0.35; g.add(pelvis);
    const isch = tube([V(-0.6, -0.1, -0.2), V(-0.7, -0.8, -0.1), V(-0.3, -1.2, 0.0), V(0.2, -1.0, 0.1)], 0.16, bone, 24); g.add(isch);
    const acM = M(0xd8e8f4, { op: 0.9, fade: true, side: THREE.DoubleSide }), ac = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), acM); ac.rotation.z = Math.PI / 2; g.add(ac);
    const FM = femur(g, bone, { headMat: M(0xd8e8f4, { coat: 1, rough: 0.2 }) }), head = FM.head, neck = FM.G; head.position.set(0, 0, 0);
    const capM = M(0xf0e0c8, { op: 0.35, fade: true }), cap = ellip(capM, V(), [0.75, 0.65, 0.6]); g.add(cap);
    S.lab('Acetabulum', V(-0.5, 0.9, 0.3), 0.02, 0.44, [-44, -10]);
    S.lab('Femoral head', V(0, 0.3, 0.5), 0.02, 0.44, [44, -10]);
    S.lab('Joint capsule', V(0.4, 0.6, 0.4), 0.02, 0.22, [44, -20]);
    S.lab('Shallow acetabulum: head dislocates', V(0.3, 0.3, 0.5), 0.46, 0.86, [44, -10]);
    S.lab('Abduction harness keeps the head centred', V(0.3, 0.3, 0.5), 0.88, 1, [44, -10]);
    return (t) => {
      const dys = ss(t, 0.44, 0.56) * (1 - ss(t, 0.86, 0.96)), dep = 1 - 0.55 * dys;
      ac.position.set(-0.45, 0.2, 0); ac.scale.set(1 * dep, 1, 1);
      const hp = V(lerp(-0.25, 0.25, dys), lerp(0.2, 0.75, dys), 0); neck.position.copy(hp); cap.position.copy(hp.clone().add(V(-0.15, 0, 0))); cap.scale.set(0.75, 0.65, 0.6).multiplyScalar(1 + 0.25 * dys);
      neck.rotation.z = 0.35 * ss(t, 0.88, 0.96);
    };
  },
};
