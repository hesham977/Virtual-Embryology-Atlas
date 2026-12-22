/* ---------- 160. Möbius syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e20';
import { face, skinMat } from './_kit.js?v=e20';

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
    const f7M = nM(0xffb060), f6M = nM(0x80d0ff), f7 = tube([V(-0.6, -0.1, -0.45), V(-0.6, 0.12, -0.6), V(-0.4, -0.1, -0.2), V(0.2, -0.3, 0.2), V(0.6, -0.2, 0.6)], 0.025, f7M, 30), f6 = tube([V(-0.6, 0.05, -0.55), V(-0.3, 0.2, -0.2), V(0.35, 0.25, 0.4), V(0.5, 0.3, 0.6)], 0.022, f6M, 30); g.add(f7, f6);
    const skM = skinMat({ fade: true }), F = face(g, { mat: skM, neck: false }); F.G.scale.setScalar(1.05); F.G.position.set(0, 0.05, 0.05);
    const W = (o) => o.getWorldPosition(V());
    S.lab('Facial nucleus (VII)', V(-0.6, -0.1, -0.35), 0.02, 0.5, [-44, 10]);
    S.lab('Abducent nucleus (VI)', V(-0.6, 0.05, -0.45), 0.02, 0.5, [-44, -10]);
    S.lab('Nuclei fail to develop', V(-0.6, 0.0, -0.4), 0.26, 0.5, [44, -10]);
    S.lab('No smile, eyes cannot turn out', () => W(F.mouth).add(V(0.1, 0, 0.05)), 0.52, 1, [44, 10]);
    return (t) => {
      const s = t * D, mb = ss(t, 0.24, 0.36), fc = ss(t, 0.46, 0.54);
      setOp(bs.material, 0.85 * (1 - 0.6 * fc)); [n7.material, n6.material, f7M, f6M].forEach(m => setOp(m, (1 - 0.8 * mb) * (1 - 0.7 * fc)));
      setOp(skM, 0.25 + 0.7 * fc); F.G.visible = true; [F.nose, F.mouth, ...F.eyes, ...F.ears].forEach(o => o.visible = fc > 0.3);
      const smile = (t < 0.5 ? 1 : 0) * (0.5 + 0.5 * Math.sin(s * 2)) * (1 - mb);
      F.mouth.scale.set(1 + 0.2 * smile, 1 - 0.3 * smile, 1);
      const look = t > 0.5 ? 0.3 * Math.sin(s * 1.2) : 0; F.eyes.forEach((e, i) => { const ab = (i ? 1 : -1) * look > 0; e.children[1].position.x = ab ? 0 : 0.025 * Math.sign(look) * (i ? 1 : -1) * 0 + 0.02 * look; });
    };
  },
};
