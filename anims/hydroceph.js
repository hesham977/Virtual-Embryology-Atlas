/* ---------- 63. Hydrocephalus and the Chiari II malformation */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e20';

export default {
  id: 'hydroceph', look: 'real', title: 'Cerebrospinal fluid, hydrocephalus and the Chiari II malformation', ch: 'Clinical embryology', sys: 'Nervous system', dur: 46, poster: 0.5,
  cam: [3.8, 0.6, 4.6, 0, 0.2, 0], view: keyCam([[0, 3.4, 1.0, 5.0, 0, 0.4, 0], [0.2, 5.6, 0.4, 1.4, 0, 0.2, 0], [0.4, 3.6, 1.4, 5.2, 0, 0.4, 0], [0.62, 5.0, -0.6, 2.2, 0, -0.8, 0], [0.82, 3.4, 1.0, 5.4, 0, 0.2, 0], [1, 3.4, 1.0, 5.0, 0, 0.4, 0]]),
  steps: [
    [0, 'The ventricles and CSF', 'The cavity of the neural tube becomes the ventricular system. Cerebrospinal fluid is made by the choroid plexus in the lateral, third and fourth ventricles, flows through the cerebral aqueduct, and leaves the fourth ventricle through its foramina into the subarachnoid space, where it is absorbed.'],
    [0.2, 'Obstruction', 'If the flow is blocked, fluid accumulates and the ventricles dilate. In the fetus the commonest site is the narrow cerebral aqueduct, aqueductal stenosis, which may be genetic or follow infection or haemorrhage.'],
    [0.4, 'Hydrocephalus', 'The lateral and third ventricles enlarge and thin the brain tissue around them. Because the skull bones have not fused, the head enlarges and the fontanelles bulge; the sutures widen and the eyes may deviate downward.'],
    [0.62, 'Chiari II malformation', 'In babies with a myelomeningocele the hindbrain is pulled down: the cerebellar vermis and lower brainstem herniate through the foramen magnum into the cervical canal, blocking the outflow of the fourth ventricle. Most of these children develop hydrocephalus.'],
    [0.82, 'Treatment', 'Fluid is diverted with a ventriculoperitoneal shunt, from a lateral ventricle to the peritoneal cavity, or by an endoscopic third ventriculostomy that opens the floor of the third ventricle.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const headM = M(0xe3a88e, { op: 0.16, fade: true, side: THREE.DoubleSide, bump: 0.3 }), head = ellip(headM, V(0, 0.6, 0), [1.9, 1.7, 2.1]); g.add(head);
    const brM = M(0xe6c4b8, { op: 0.3, fade: true, bump: 0.7 }), brain = ellip(brM, V(0, 0.7, 0), [1.7, 1.4, 1.9]); g.add(brain);
    const vM = M(0x6fb4e0, { em: 0x2a70a0, emI: 0.25, rough: 0.15, coat: 1 });
    const latL = ellip(vM, V(), [1, 1, 1]), latR = ellip(vM, V(), [1, 1, 1]), third = ellip(vM, V(0, 0.4, 0), [0.06, 0.3, 0.45]), fourth = ellip(vM, V(), [0.25, 0.18, 0.18]); g.add(latL, latR, third, fourth);
    const aq = new THREE.Mesh(new THREE.BufferGeometry(), vM); g.add(aq);
    const cbM = M(0xd8a8a0, { bump: 0.8 }), cb = ellip(cbM, V(), [0.75, 0.45, 0.55]); g.add(cb);
    const bs = new THREE.Mesh(new THREE.BufferGeometry(), M(0xe8cdb8, { bump: 0.4 })); g.add(bs);
    const fmM = M(0xeadfcf, { bump: 0.6 }), fm = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 10, 30), fmM); fm.position.set(0, -1.0, -0.55); fm.rotation.x = Math.PI / 2; g.add(fm);
    const shM = M(0xf4f2ee, { rough: 0.3, fade: true }), shunt = tube([V(0.5, 1.0, 0.0), V(1.3, 1.6, 0.3), V(1.9, 0.2, 0.4), V(1.6, -1.8, 0.6), V(1.0, -3.2, 0.8)], 0.04, shM, 40); g.add(shunt);
    const csf = new Flow(g, [V(-0.4, 0.9, 0.3), V(0, 0.4, 0.1), V(0, 0.15, -0.35), V(0, -0.15, -0.55), V(0, -0.45, -0.75), V(0, -0.2, -1.4), V(0, 1.2, -1.9), V(0, 2.2, -0.5)], 26, 0xbfe6ff, 0.04, 0.5);
    S.lab('Lateral ventricles', V(0.55, 1.2, 0.3), 0, 0.2, [40, -20]);
    S.lab('Third ventricle', V(0, 0.4, 0.4), 0.02, 0.2, [-44, 10]);
    S.lab('Cerebral aqueduct', V(0, 0.0, -0.45), 0.02, 0.4, [-44, 10]);
    S.lab('Fourth ventricle', V(0, -0.35, -0.7), 0.02, 0.2, [44, 10]);
    S.lab('Aqueductal stenosis', V(0, 0.0, -0.45), 0.22, 0.4, [44, 0]);
    S.lab('Dilated ventricles, thin cortex', V(0.8, 1.4, 0.3), 0.42, 0.62, [40, -20]);
    S.lab('Enlarged head', V(1.8, 1.8, 0.0), 0.42, 0.62, [44, -10]);
    S.lab('Vermis and brainstem through the foramen magnum', V(0, -1.2, -0.6), 0.64, 0.82, [44, 10]);
    S.lab('Ventriculoperitoneal shunt', V(1.9, 0.2, 0.4), 0.84, 1, [44, 0]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const dil = ss(t, 0.3, 0.5) * (1 - 0.6 * ss(t, 0.86, 0.96)), ch = ss(t, 0.62, 0.72) * (1 - 0.0 * t), sten = ss(t, 0.2, 0.28);
      const hs = 1 + 0.22 * dil; head.scale.set(1.9 * hs, 1.7 * hs, 2.1 * hs); brain.scale.set(1.7 * hs, 1.4 * hs, 1.9 * hs);
      [[latL, -1], [latR, 1]].forEach(([m, sd]) => { m.position.set(sd * lerp(0.28, 0.6, dil), 0.95, 0.15); m.scale.set(lerp(0.14, 0.55, dil), lerp(0.22, 0.7, dil), lerp(0.75, 1.15, dil)); });
      third.scale.set(lerp(0.06, 0.2, dil), lerp(0.3, 0.42, dil), 0.45);
      if (key !== last) {
        last = key;
        fourth.position.set(0, lerp(-0.35, -1.15, ch), lerp(-0.7, -0.7, ch)); fourth.scale.set(0.25, 0.18 * (1 - 0.4 * ch), 0.18);
        reTube(aq, [V(0, 0.2, -0.3), V(0, -0.1, -0.5), fourth.position.clone().add(V(0, 0.15, 0))], lerp(0.06, 0.02, sten), 20);
        cb.position.set(0, lerp(-0.4, -0.9, ch), lerp(-1.0, -0.85, ch)); cb.scale.set(0.75 * (1 - 0.2 * ch), 0.45 * (1 + 0.5 * ch), 0.55 * (1 - 0.3 * ch));
        reTube(bs, [V(0, 0.2, -0.3), V(0, -0.6, -0.5), V(0, lerp(-1.4, -2.0, ch), -0.45), V(0, -2.8, -0.4)], 0.22, 30);
      }
      setOp(brM, 1); setOp(shM, ss(t, 0.84, 0.88)); csf.update(s, win(t, 0.02, 0.22) + win(t, 0.9, 1.01));
    };
  },
};
