/* ---------- 233. Syringomyelia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e18';

export default {
  id: 'syrinx', look: 'real', title: 'Syringomyelia', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.55,
  cam: [3.0, 0.6, 5.0, 0, 0.4, 0], view: keyCam([[0, 3.0, 0.6, 5.0, 0, 0.4, 0], [0.24, 3.4, 2.4, 3.8, 0, 1.6, 0], [0.5, 2.6, 0.4, 4.2, 0, 0.2, 0], [0.74, 0.2, 0.2, 3.4, 0, -0.2, 0], [1, 3.0, 0.6, 5.0, 0, 0.4, 0]]),
  steps: [
    [0, 'The central canal', 'The central canal of the spinal cord is the remnant of the lumen of the neural tube. In most adults it is narrow and partly closed, but it remains continuous with the fourth ventricle above.'],
    [0.24, 'Blocked flow at the foramen magnum', 'Most syringomyelia is associated with a Chiari I malformation, in which the cerebellar tonsils descend through the foramen magnum. They block the normal pulsatile flow of cerebrospinal fluid between the head and the spinal subarachnoid space.'],
    [0.5, 'A cavity in the cord', 'With each heartbeat, pressure waves drive fluid into the cord, forming a longitudinal fluid-filled cavity, a syrinx, usually in the cervical cord. It expands slowly over years.'],
    [0.74, 'Symptoms and treatment', 'The syrinx first damages the pain and temperature fibres crossing in front of the central canal, giving a cape-like loss of pain and temperature sensation over the shoulders and arms, with touch preserved. Later there is wasting of the hand muscles, scoliosis and spasticity in the legs. MRI is diagnostic, and treatment is surgical decompression of the foramen magnum.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const cdM = M(0xf0dcd0, { bump: 0.4, op: 0.45, fade: true }), cord = tube([V(0, 2.4, 0), V(0, 0.6, 0), V(0, -2.4, 0)], 0.5, cdM, 30); g.add(cord);
    const cnM = M(0x90c8f0, { em: 0x4080c0, emI: 0.3 }), cn = tube([V(0, 2.4, 0), V(0, -2.4, 0)], 0.03, cnM, 10); g.add(cn);
    const cbM = M(0xd8a8a0, { bump: 1.0 }), cb = ellip(cbM, V(0, 3.2, -0.2), [1.0, 0.6, 0.8]); g.add(cb);
    const tn = [-1, 1].map(s => { const m = ellip(cbM, V(s * 0.25, 2.8, 0.1), [0.18, 0.3, 0.18]); g.add(m); return m; });
    const fmM = M(0xf0e6d6, { bump: 0.5 }), fm = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.12, 10, 40), fmM); fm.rotation.x = Math.PI / 2; fm.position.y = 2.4; g.add(fm);
    const syM = M(0x7ab8f0, { op: 0.75, fade: true, em: 0x2050a0, emI: 0.2 }), sy = ellip(syM, V(0, 0.8, 0), [0.05, 1.4, 0.05]); g.add(sy);
    const fbM = M(0xf0c040, { em: 0xc09020, emI: 0.4, fade: true }), fb = [0.2, 0.6, 1.0, 1.4].map(y => { const m = tube([V(-0.38, y + 0.05, 0.12), V(0, y, 0.22), V(0.38, y - 0.05, 0.12)], 0.02, fbM, 12); g.add(m); return m; });
    const csf = new Flow(g, [V(0.7, 3.4, 0.3), V(0.7, 2.4, 0.3), V(0.62, 0.0, 0.3), V(0.62, -2.4, 0.3)], 14, 0x8ccaff, 0.04, 0.8);
    S.lab('Central canal', V(0, -1.6, 0), 0.02, 0.24, [44, 10]);
    S.lab('Cerebellar tonsils below the foramen magnum', () => tn[1].position, 0.24, 0.5, [44, -10]);
    S.lab('Syrinx expands in the cervical cord', () => sy.position, 0.5, 0.74, [44, 10]);
    S.lab('Crossing pain and temperature fibres', () => fb[2].position.clone().add(V(0, 1.0, 0.22)), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, ch = ss(t, 0.24, 0.34), sx = ss(t, 0.46, 0.7);
      tn.forEach((m, i) => m.position.set((i ? 1 : -1) * 0.25, 2.8 - 0.4 * ch, 0.1)); csf.update(s * (1 - 0.6 * ch), 1 - 0.5 * ch);
      sy.visible = sx > 0.01; sy.scale.set(0.05 + 0.3 * sx, 1.4, 0.05 + 0.3 * sx); setOp(syM, 0.75);
      fb.forEach((m, i) => setOp(m.material, ss(t, 0.74, 0.8))); fbM.color.set(t > 0.84 ? 0xa06030 : 0xf0c040); setOp(cdM, 0.45);
    };
  },
};
