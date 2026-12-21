/* ---------- 234. Choroid plexus and the circulation of cerebrospinal fluid */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e16';
import { R, dots } from './_kit.js?v=e16';

export default {
  id: 'csf', look: 'real', title: 'Choroid plexus and the circulation of cerebrospinal fluid', ch: 'Systemic embryology', sys: 'Nervous system', dur: 46, poster: 0.55,
  cam: [3.6, 1.0, 5.2, 0, 0.2, 0], view: keyCam([[0, 3.6, 1.0, 5.2, 0, 0.2, 0], [0.24, 2.6, 1.6, 3.4, 0, 0.8, 0], [0.5, 4.6, 0.6, 3.0, 0, 0.0, 0], [0.74, 3.6, 1.6, 5.6, 0, 0.4, 0], [1, 3.6, 1.0, 5.2, 0, 0.2, 0]]),
  steps: [
    [0, 'The ventricles', 'The lumen of the neural tube becomes the ventricular system: the lateral ventricles in the cerebral hemispheres, the third ventricle in the diencephalon, the narrow cerebral aqueduct in the midbrain and the fourth ventricle in the hindbrain, which continues into the central canal of the spinal cord.'],
    [0.24, 'Choroid plexus', 'Where the wall of the neural tube is reduced to a single layer of ependyma, vascular pia mater pushes it into the ventricle as a fringe of folds, the choroid plexus. It forms in the roofs of the third and fourth ventricles and along the medial wall of the lateral ventricles from about the sixth to eighth weeks, and secretes cerebrospinal fluid.'],
    [0.5, 'The path of the fluid', 'Fluid flows from the lateral ventricles through the interventricular foramina into the third ventricle, along the aqueduct into the fourth, and out through its median and lateral apertures into the subarachnoid space around the brain and spinal cord. These apertures open in the third and fourth months.'],
    [0.74, 'Absorption and blockage', 'Fluid is absorbed into the venous sinuses through arachnoid granulations, which develop mostly after birth. The aqueduct is the narrowest point, and its stenosis, or failure of the fourth ventricle apertures to open, causes hydrocephalus in the fetus.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const brM = M(0xe0b8b0, { bump: 1.0, op: 0.18, fade: true }), br = ellip(brM, V(0, 0.6, 0), [1.6, 1.4, 1.9]); g.add(br);
    const vM = M(0x7ab8f0, { op: 0.7, fade: true, em: 0x204080, emI: 0.25 });
    const lv = [-1, 1].map(s => { const m = tube([V(s * 0.45, 0.9, 1.1), V(s * 0.6, 1.3, 0.2), V(s * 0.55, 1.0, -0.8), V(s * 0.5, 0.2, -0.6), V(s * 0.55, -0.2, 0.3)], 0.17, vM, 40); g.add(m); return m; });
    const v3 = ellip(vM, V(0, 0.5, 0.2), [0.07, 0.4, 0.5]); g.add(v3);
    const aq = tube([V(0, 0.25, -0.25), V(0, 0.0, -0.55), V(0, -0.3, -0.8)], 0.04, vM, 12); g.add(aq);
    const v4 = ellip(vM, V(0, -0.55, -0.95), [0.3, 0.3, 0.15]); g.add(v4);
    const cc = tube([V(0, -0.85, -0.95), V(0, -2.6, -0.95)], 0.025, vM, 8); g.add(cc);
    const cpM = M(0xc84050, { bump: 1.2, em: 0x601020, emI: 0.2 });
    const cp = dots(g, 40, cpM, (i, t) => { const k = ss(t, 0.24 + 0.002 * i, 0.38 + 0.002 * i), j = i % 4; const base = [V(-0.55, 1.25, 0.1), V(0.55, 1.25, 0.1), V(0, 0.85, 0.2), V(0, -0.45, -0.95)][j]; return [base.clone().add(V(0.1 * (R(i) - 0.5), 0.1 * (R(i + 3) - 0.5), 0.3 * (R(i + 6) - 0.5))), 0.05 * k]; });
    const F1 = [-1, 1].map(s => new Flow(g, [V(s * 0.6, 1.3, 0.2), V(s * 0.45, 0.9, 0.6), V(0, 0.75, 0.5), V(0, 0.5, 0.1), V(0, 0.25, -0.25), V(0, 0.0, -0.55), V(0, -0.5, -0.95), V(s * 0.4, -0.6, -1.0), V(s * 1.2, -0.3, -0.6), V(s * 1.5, 0.8, 0.0), V(s * 0.6, 2.0, 0.2), V(0, 2.05, 0.2)], 34, 0xbfe6ff, 0.04, 0.6));
    const agM = M(0x8a4a90, { bump: 0.5 }), sss = tube([V(0, 2.05, 1.6), V(0, 2.1, 0), V(0, 1.6, -1.6), V(0, 0.4, -2.0)], 0.1, agM, 30); g.add(sss);
    const gran = dots(g, 6, M(0xe8e0f0, {}), (i, t) => [V((i % 2 ? 0.12 : -0.12), 2.02 - 0.02 * i, 0.6 - 0.3 * i), 0.06 * ss(t, 0.74, 0.8)]);
    S.lab('Lateral ventricle', () => lv[1].position.clone().add(V(0.6, 1.3, 0.2)), 0.02, 0.24, [44, -10]);
    S.lab('Third ventricle', () => v3.position, 0.04, 0.24, [-44, 10]);
    S.lab('Cerebral aqueduct', V(0, 0.0, -0.55), 0.06, 0.24, [44, 10]);
    S.lab('Fourth ventricle', () => v4.position, 0.08, 0.24, [-44, 10]);
    S.lab('Choroid plexus secretes CSF', V(0.55, 1.25, 0.1), 0.26, 0.5, [44, -10]);
    S.lab('Out through the fourth ventricle apertures', V(0.4, -0.6, -1.0), 0.52, 0.74, [44, 10]);
    S.lab('Arachnoid granulations into the sagittal sinus', V(0, 2.05, 0.2), 0.76, 1, [44, -10]);
    return (t) => { const s = t * D; setOp(brM, 0.18); setOp(vM, 0.7); cp.set(t); gran.set(t); F1.forEach(f => f.update(s, ss(t, 0.46, 0.52))); sss.visible = t > 0.7; };
  },
};
