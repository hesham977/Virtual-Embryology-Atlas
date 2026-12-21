/* ---------- 160. Möbius syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'moebius', look: 'real', title: 'Möbius syndrome: facial and abducent nerve palsy', ch: 'Clinical embryology', sys: 'Nervous system', dur: 42, poster: 0.62,
  cam: [3.6, 0.4, 2.4, 0, 0, 0], view: keyCam([[0, 3.6, 0.4, 2.4, 0, 0, 0], [0.24, 3.0, 0.2, 1.2, -0.6, -0.2, -0.2], [0.5, 0.4, 0.4, 4.2, 0, 0.2, 0.4], [0.74, 0.4, 0.4, 4.2, 0, 0.2, 0.4], [1, 3.6, 0.4, 2.4, 0, 0, 0]]),
  steps: [
    [0, 'Motor nuclei in the brainstem', 'The nuclei of the cranial nerves develop from the basal plates of the brainstem. In the pons, the motor nucleus of the facial nerve lies close to the abducent nucleus, and facial nerve fibres loop around it.'],
    [0.24, 'A brainstem developmental defect', 'In Möbius syndrome the facial and abducent nuclei or nerves fail to develop properly, probably because of an interruption of blood supply to the brainstem in early pregnancy. Exposure to misoprostol or cocaine has been linked to it.'],
    [0.5, 'A face without expression', 'Facial weakness is usually on both sides: the baby cannot smile, frown or close the eyes fully, and has difficulty sucking. Because the abducent nerve is affected, the eyes cannot turn outward.'],
    [0.74, 'Associated features and care', 'It may be accompanied by limb defects, such as clubfoot or absent fingers, and by Poland anomaly of the chest. Care includes feeding support, protection of the eyes, speech therapy, and in some children muscle transfer surgery that allows a smile.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const bs = ellip(M(0xe8c0b0, { bump: 0.4, op: 0.85, fade: true }), V(-0.6, 0, -0.6), [0.35, 0.9, 0.35]); g.add(bs);
    const nM = (c) => M(c, { em: c, emI: 0.5, fade: true });
    const n7 = ellip(nM(0xffb060), V(-0.6, -0.1, -0.45), [0.08, 0.08, 0.08]), n6 = ellip(nM(0x80d0ff), V(-0.6, 0.05, -0.55), [0.07, 0.07, 0.07]); g.add(n7, n6);
    const f7M = nM(0xffb060), f6M = nM(0x80d0ff), f7 = tube([V(-0.6, -0.1, -0.45), V(-0.6, 0.12, -0.6), V(-0.4, -0.1, -0.2), V(0.2, -0.3, 0.2), V(0.6, -0.2, 0.6)], 0.025, f7M, 30), f6 = tube([V(-0.6, 0.05, -0.55), V(-0.3, 0.2, -0.2), V(0.35, 0.25, 0.3)], 0.025, f6M, 20); g.add(f7, f6);
    const face = ellip(M(0xe3a88e, { bump: 0.4, op: 0.9, fade: true }), V(0, 0.1, 0.3), [0.85, 1.0, 0.6]); g.add(face);
    const eyeG = []; const eyes = [-1, 1].map(sd => { const e = ellip(M(0xf4f4f0, { coat: 1 }), V(sd * 0.3, 0.3, 0.82), [0.13, 0.09, 0.06]); const i = ellip(M(0x4a3020, {}), V(sd * 0.3, 0.3, 0.88), [0.05, 0.05, 0.02]); g.add(e, i); eyeG.push(e, i); return i; });
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 30, Math.PI), M(0xb05050, {})); mouth.position.set(0, -0.3, 0.85); g.add(mouth);
    S.lab('Facial nucleus (VII)', V(-0.6, -0.1, -0.35), 0.02, 0.5, [-44, 10]);
    S.lab('Abducent nucleus (VI)', V(-0.6, 0.05, -0.45), 0.02, 0.5, [-44, -10]);
    S.lab('Nuclei fail to develop', V(-0.6, 0.0, -0.4), 0.26, 0.5, [44, -10]);
    S.lab('No smile, eyes cannot turn out', V(0.3, -0.3, 0.9), 0.52, 1, [44, 10]);
    return (t) => {
      const s = t * D, mb = ss(t, 0.24, 0.36), fc = ss(t, 0.46, 0.54);
      setOp(bs.material, 0.85 * (1 - 0.6 * fc)); setOp(n7.material, 1 - 0.8 * mb); setOp(n6.material, 1 - 0.8 * mb); setOp(f7M, 1 - 0.8 * mb); setOp(f6M, 1 - 0.8 * mb); setOp(face.material, fc * 0.95);
      eyeG.forEach(m => m.visible = fc > 0.4); mouth.visible = fc > 0.4;
      const smile = (1 - mb) * (0.5 + 0.5 * Math.sin(s * 2)); mouth.rotation.z = Math.PI + 0; mouth.scale.set(1, lerp(0.05, 0.6, smile), 1);
      const look = Math.sin(s * 1.5) * 0.06 * (1 - mb); eyes.forEach((e, i) => { e.position.x = (i ? 1 : -1) * 0.3 + look; });
    };
  },
};
