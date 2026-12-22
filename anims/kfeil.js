/* ---------- 242. Klippel-Feil syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';

export default {
  id: 'kfeil', look: 'real', title: 'Klippel-Feil syndrome: fused cervical vertebrae', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.55,
  cam: [3.2, 0.6, 4.6, 0, 0.2, 0], view: keyCam([[0, 3.2, 0.6, 4.6, 0, 0.2, 0], [0.24, 2.6, 0.4, 3.6, 0, 0.4, 0], [0.5, 3.2, 0.6, 4.0, 0, 0.2, 0], [0.74, -2.2, 1.0, 4.4, 0, 0.2, 0], [1, 3.2, 0.6, 4.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Vertebrae from two half-somites', 'Each vertebra forms from the sclerotomes of two adjacent somites: the caudal half of one joins the cranial half of the next, in a process called resegmentation. The intervertebral disc forms at the original centre of each sclerotome.'],
    [0.24, 'Failure of segmentation', 'In Klippel-Feil syndrome two or more cervical vertebrae fail to separate in the third to eighth weeks, so they are fused into a block. Mutations in genes such as GDF6, GDF3 and MEOX1, which control somite segmentation, have been found.'],
    [0.5, 'The classic triad', 'The neck is short, the posterior hairline is low and neck movement is limited, though fewer than half of patients show all three. Fusion of many segments makes the neck look short and webbed.'],
    [0.74, 'Associated problems', 'Associated anomalies include Sprengel deformity, scoliosis, kidney anomalies, deafness, congenital heart defects and mirror movements of the hands. The segments next to a fused block move too much and wear early, so there is a risk of instability and spinal cord injury after minor trauma. Contact sports are usually avoided.'],
  ],
  build(S) {
    const g = S.root, D = 44, N = 7;
    const bM = M(0xf0e6d6, { bump: 0.6 }), dM = M(0x9ac0e8, { bump: 0.3, fade: true });
    const ver = [...Array(N)].map((_, i) => { const y = 1.8 - 0.55 * i, b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.36, 32), bM); b.position.set(0, y, 0); g.add(b); const sp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.7), bM); sp.position.set(0, y + 0.02, -0.65); g.add(sp); const ar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.07, 8, 24, Math.PI), bM); ar.rotation.set(Math.PI / 2, 0, Math.PI); ar.position.set(0, y + 0.02, -0.35); g.add(ar); return { b, y }; });
    const dk = [...Array(N - 1)].map((_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.17, 32), dM); m.position.y = 1.8 - 0.55 * i - 0.275; g.add(m); return m; });
    const fuM = M(0xf0e6d6, { bump: 0.6 }), fu = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 1.0, 32), fuM); fu.position.y = 1.8 - 0.55 * 2.5; g.add(fu);
    const cdM = M(0xf0d8a0, { em: 0x806020, emI: 0.2 }), cd = tube([V(0, 2.4, -0.35), V(0, -2.0, -0.35)], 0.1, cdM, 10); g.add(cd);
    S.lab('Intervertebral discs', () => dk[1].position, 0.02, 0.24, [44, 10]);
    S.lab('C2 to C4 fail to separate: block vertebra', () => fu.position, 0.26, 0.74, [44, -10]);
    S.lab('Reduced neck movement', V(0, 1.6, 0.4), 0.5, 0.74, [-44, -10]);
    S.lab('Hypermobile segment below the block', () => dk[4].position, 0.76, 1, [44, 10]);
    return (t) => {
      const s = t * D, f = ss(t, 0.26, 0.4);
      dk.forEach((m, i) => setOp(dM, 1)); dk[1].visible = dk[2].visible = f < 0.95; dk[1].scale.y = dk[2].scale.y = 1 - f;
      fu.visible = f > 0.05; fu.scale.set(1, f, 1);
      const mv = ss(t, 0.74, 0.8) * Math.sin(s * 1.5) * 0.12;
      ver.forEach((v, i) => { v.b.rotation.x = i === 4 ? mv * 2 : 0; }); dk[4].rotation.x = mv * 2;
    };
  },
};
