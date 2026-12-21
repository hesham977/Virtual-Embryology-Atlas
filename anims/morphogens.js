/* ---------- 176. Signalling molecules and morphogen gradients */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, SPHs } from '../anim.js?v=e15';

export default {
  id: 'morphogens', look: 'real', title: 'Morphogen gradients: sonic hedgehog in the limb and neural tube', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [0.4, 2.6, 4.0, 0, 0, 0], view: keyCam([[0, 0.4, 2.6, 4.0, 0, 0, 0], [0.24, 0.4, 2.8, 3.4, 0.4, 0, 0], [0.5, 0.4, 2.6, 4.0, 0, 0, 0], [0.74, 2.6, 0.6, 3.6, -2.0, 0, 0], [1, 0.4, 2.6, 4.0, 0, 0, 0]]),
  steps: [
    [0, 'Signals between cells', 'Embryonic tissues instruct each other through a small set of signalling pathways used again and again: sonic hedgehog, Wnt, fibroblast growth factors, bone morphogenetic proteins, retinoic acid and Notch.'],
    [0.24, 'A morphogen gradient', 'A morphogen is a signal released from a local source that spreads to form a concentration gradient. Cells read their distance from the source by the dose they receive and switch on different genes at different thresholds.'],
    [0.5, 'The zone of polarising activity', 'In the limb bud, sonic hedgehog from the zone of polarising activity on the posterior border specifies the digits: the little finger, nearest the source, receives the highest dose, and the thumb the lowest. Extra hedgehog on the anterior side causes extra digits, preaxial polydactyly.'],
    [0.74, 'The neural tube', 'In the neural tube, sonic hedgehog from the notochord and floor plate patterns the ventral motor neurons, while BMPs from the roof plate pattern the dorsal sensory neurons. Loss of sonic hedgehog signalling causes holoprosencephaly.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bud = ellip(M(0xe3a88e, { bump: 0.4 }), V(0, 0, 0), [1.2, 0.25, 0.9]); g.add(bud);
    const zpa = ellip(M(0x40c0ff, { em: 0x2080ff, emI: 0.8, fade: true }), V(0, 0.18, -0.75), [0.3, 0.1, 0.15]); g.add(zpa);
    const N = 80, cl = new THREE.InstancedMesh(SPHs, M(0x40c0ff, { em: 0x2080ff, emI: 0.6, fade: true }), N); g.add(cl); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const dg = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.35, 4, 8), M([0xf0e0a0, 0xe8c890, 0xe0b080, 0xd89870, 0xd08060][i], { fade: true })); m.rotation.x = Math.PI / 2; m.position.set(0, 0.2, 0.55 - i * 0.28); m.rotation.z = Math.PI / 2; m.position.x = 0.9; g.add(m); return m; });
    const nt = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 30), M(0xf0e0c8, { bump: 0.3, fade: true })); nt.position.set(-2.0, 0, 0); g.add(nt);
    const fp = ellip(M(0x40c0ff, { em: 0x2080ff, emI: 0.8, fade: true }), V(-2.0, 0.17, 0.45), [0.12, 0.04, 0.08]), rp = ellip(M(0xff9040, { em: 0xff6020, emI: 0.8, fade: true }), V(-2.0, 0.17, -0.45), [0.12, 0.04, 0.08]); g.add(fp, rp);
    S.lab('Zone of polarising activity (Shh)', V(0, 0.25, -0.8), 0.26, 0.74, [44, -10]);
    S.lab('High dose: little finger', V(0.9, 0.25, -0.55), 0.5, 0.74, [44, -10]);
    S.lab('Low dose: thumb', V(0.9, 0.25, 0.55), 0.5, 0.74, [44, 10]);
    S.lab('Floor plate: Shh (ventral)', V(-2.0, 0.2, 0.5), 0.76, 1, [44, 10]);
    S.lab('Roof plate: BMP (dorsal)', V(-2.0, 0.2, -0.5), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, gr = ss(t, 0.24, 0.4); setOp(zpa.material, ss(t, 0.2, 0.26)); setOp(cl.material, ss(t, 0.24, 0.3) * (1 - 0.7 * ss(t, 0.74, 0.8)));
      for (let i = 0; i < N; i++) { const u = (i / N + s * 0.04) % 1, r = gr * u * 1.3; sc.setScalar(0.035 * (1 - u * 0.7)); cl.setMatrixAt(i, m4.compose(V(Math.cos(i * 2.4) * r * 0.8, 0.22, -0.75 + Math.abs(Math.sin(i * 1.3)) * r), q, sc)); } cl.instanceMatrix.needsUpdate = true;
      dg.forEach(m => setOp(m.material, ss(t, 0.5, 0.56))); [nt.material, fp.material, rp.material].forEach(m => setOp(m, ss(t, 0.74, 0.8)));
    };
  },
};
