/* ---------- 276. Development of the meninges */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';

export default {
  id: 'meninges', look: 'real', title: 'Development of the meninges', ch: 'Systemic embryology', sys: 'Nervous system', dur: 44, poster: 0.6,
  cam: [0.56, 3.36, 5.6, 0.0, 0.0, 0.0], view: keyCam([[0.0, 0.56, 3.36, 5.6, 0.0, 0.0, 0.0], [0.24, 2.24, 2.24, 4.2, 0.6, 0.0, 0.0], [0.5, 0.56, 3.64, 4.2, 0.6, 0.0, 0.0], [0.74, 0.56, 3.36, 5.04, 0.0, 0.0, 0.0], [1.0, 0.56, 3.36, 5.6, 0.0, 0.0, 0.0]]),
  steps: [
    [0, 'The meninx primitiva', 'Around the neural tube, mesenchyme condenses into a loose layer called the meninx primitiva. The dura mater comes mainly from mesoderm; the arachnoid and pia mater come largely from neural crest cells.'],
    [0.24, 'Splitting into layers', 'The outer part thickens into the dura mater, and the inner part, the leptomeninx, forms the arachnoid and the pia mater. Spaces appear within the leptomeninx and merge into the subarachnoid space, which fills with cerebrospinal fluid once the roof of the fourth ventricle opens.'],
    [0.5, 'Pia and arachnoid', 'The pia mater stays tightly applied to the surface of the brain and cord, carrying blood vessels. Thin strands, the arachnoid trabeculae, still connect it to the arachnoid, a reminder that they came from one layer. Meningeal cells also send signals that help organise the developing cortex.'],
    [0.74, 'Clinical relevance', 'Arachnoid cysts are fluid collections within splits of the arachnoid. A meningocele is a sac of meninges protruding through a defect in the skull or vertebrae. Between the dura and arachnoid there is normally no real space; bleeding from bridging veins opens one as a subdural haematoma.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const nt = tube([V(0, 0, -1.6), V(0, 0, 1.6)], 0.5, M(0xf0dcd0, { bump: 0.3 }), 10); nt.rotation.x = 0; g.add(nt);
    const lum = tube([V(0, 0, -1.62), V(0, 0, 1.62)], 0.1, M(0x7ab8f0, {}), 8); g.add(lum);
    const sh = (r, c, op, o = {}) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 3.0, 48, 1, true, 0, Math.PI * 1.5), M(c, { op, fade: true, side: THREE.DoubleSide, bump: 0.5, ...o })); m.rotation.x = Math.PI / 2; m.rotation.y = 0; g.add(m); return m; };
    const mp = sh(0.9, 0xe8c8b8, 0.6), dura = sh(1.05, 0xd8c0a0, 0.9), arach = sh(0.78, 0xf0eef0, 0.55), pia = sh(0.53, 0xd07080, 0.7);
    const csf = sh(0.66, 0x7ab8f0, 0.25, { em: 0x2050a0, emI: 0.2 });
    const tr = dots(g, 40, M(0xf0eef0, {}), (i, t) => { const a = R(i) * Math.PI * 1.5, z = -1.4 + 2.8 * R(i + 9); return [V(0.65 * Math.sin(a), 0.65 * Math.cos(a), z), [0.012, 0.012, 0.012]]; });
    const trs = [...Array(24)].map((_, i) => { const a = R(i + 50) * Math.PI * 1.5, z = -1.3 + 2.6 * R(i + 60); const m = tube([V(0.54 * Math.sin(a), 0.54 * Math.cos(a), z), V(0.77 * Math.sin(a + 0.1), 0.77 * Math.cos(a + 0.1), z)], 0.008, M(0xf8f4f4, { fade: true }), 4); g.add(m); return m; });
    S.lab('Meninx primitiva around the neural tube', V(0.0, 0.9, 0.5), 0.02, 0.24, [44, -10]);
    S.lab('Dura mater', V(-0.74, 0.74, 0.8), 0.26, 1, [-44, -10]);
    S.lab('Arachnoid', V(-0.55, 0.55, 0.0), 0.3, 1, [-44, 10]);
    S.lab('Subarachnoid space with CSF', V(0.0, 0.66, -0.4), 0.34, 0.74, [44, -10]);
    S.lab('Pia mater with vessels', V(0.37, 0.37, 0.4), 0.5, 0.74, [44, 10]);
    S.lab('Arachnoid trabeculae', V(0.46, 0.46, -0.6), 0.52, 0.74, [44, 10]);
    return (t) => {
      const sp = ss(t, 0.24, 0.4); setOp(mp.material, 0.6 * (1 - sp)); setOp(dura.material, 0.9 * sp); setOp(arach.material, 0.55 * sp); setOp(pia.material, 0.7 * sp); setOp(csf.material, 0.25 * ss(t, 0.34, 0.44)); trs.forEach(m => setOp(m.material, ss(t, 0.48, 0.56))); tr.mesh.visible = false;
    };
  },
};
