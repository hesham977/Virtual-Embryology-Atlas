/* ---------- 249. Cervical rib */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow, crv } from '../anim.js?v=e22';
import { grow } from './_kit.js?v=e22';

export default {
  id: 'cervrib', look: 'real', title: 'Cervical rib and thoracic outlet syndrome', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [1.4, 1.6, 6.4, 0.6, 0.6, 0], view: keyCam([[0, 1.4, 1.6, 6.4, 0.6, 0.6, 0], [0.24, 2.2, 1.4, 4.6, 0.8, 0.8, 0], [0.5, 1.4, 1.6, 6.0, 0.6, 0.6, 0], [0.74, 2.8, 2.0, 3.8, 1.2, 0.9, 0], [1, 1.4, 1.6, 6.4, 0.6, 0.6, 0]]),
  steps: [
    [0, 'Every vertebra has a costal element', 'The ribs develop from the costal processes of the thoracic vertebrae. Cervical and lumbar vertebrae have costal elements too, but these stay small and become part of the transverse processes, around the foramen transversarium in the neck.'],
    [0.24, 'HOX genes set regional identity', 'Whether a costal process grows into a rib depends on the identity of its segment, set by HOX genes along the body axis. A shift in this code can give the seventh cervical vertebra thoracic characteristics.'],
    [0.5, 'A cervical rib', 'The costal process of C7 then elongates into an extra rib, or a fibrous band continuing to the first rib. Cervical ribs occur in about 0.5 to 1 percent of people, are often bilateral and are usually symptomless.'],
    [0.74, 'Thoracic outlet syndrome', 'The lower trunk of the brachial plexus, C8 and T1, and the subclavian artery cross the first rib and can be lifted and compressed by a cervical rib or band. This causes pain and tingling along the inner forearm and hand, wasting of the small hand muscles and, if the artery is affected, coldness, aneurysm or emboli. Resection of the rib relieves the compression.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bM = M(0xf0e6d6, { bump: 0.6 });
    const vt = [...Array(5)].map((_, i) => { const y = 2.2 - 0.6 * i, m = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.36, 28), bM); m.position.set(0, y, 0); g.add(m); const tp = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.2), bM); tp.position.set(0, y, -0.2); g.add(tp); return y; });
    const rib = (y, mat) => tube([V(0.45, y, -0.2), V(1.2, y + 0.05, -0.1), V(1.9, y - 0.3, 0.4), V(2.0, y - 0.8, 1.0)], 0.07, mat, 40);
    const r1 = rib(vt[3], bM), r2 = rib(vt[4], bM); g.add(r1, r2);
    const crM = M(0xf8d890, { bump: 0.6, em: 0xc08020, emI: 0.15 }), cr = rib(vt[2], crM); g.add(cr);
    const ghM = M(0xf0e6d6, { op: 0.18, fade: true }), gh = rib(vt[2], ghM); g.add(gh);
    const tpM = M(0xf8d890, { em: 0xc08020, emI: 0.5, fade: true }), tp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), tpM); g.add(tp);
    const nvM = M(0xf0d050, { em: 0x908020, emI: 0.3 }), nv = tube([V(0.4, 1.0, 0.1), V(1.2, 1.2, 0.2), V(1.9, 0.9, 0.5), V(2.8, 0.2, 0.9)], 0.07, nvM, 30); g.add(nv);
    const saM = M(0xc02030, { bump: 0.3 }), sa = tube([V(0.6, 0.4, 0.5), V(1.3, 1.1, 0.45), V(1.95, 0.85, 0.7), V(2.8, 0.1, 1.0)], 0.08, saM, 30); g.add(sa);
    const hl = new Flow(g, [V(0.6, 0.4, 0.5), V(1.3, 1.1, 0.45), V(1.95, 0.85, 0.7), V(2.8, 0.1, 1.0)], 14, 0xd01a2a, 0.05, 0.6);
    S.lab('First thoracic rib', V(1.5, vt[3] - 0.1, 0.1), 0.02, 0.24, [44, 10]);
    S.lab('C7 costal element (transverse process)', V(0.5, vt[2], -0.2), 0.02, 0.3, [-44, -10]);
    S.lab('Cervical rib from C7', V(1.6, vt[2] - 0.1, 0.1), 0.5, 0.74, [44, -10]);
    S.lab('Lower trunk of brachial plexus (C8, T1)', () => V(1.9, 0.9 + nv.position.y, 0.55), 0.52, 1, [44, -10]);
    S.lab('Subclavian artery compressed', () => V(1.4, 1.08 + sa.position.y, 0.52), 0.76, 1, [44, 10]);
    return (t) => {
      const s = t * D, k = ss(t, 0.46, 0.62), lift = ss(t, 0.6, 0.74);
      grow(cr, 0.12 + 0.88 * k); setOp(ghM, 1 * win(t, 0.3, 0.62)); crM.emissiveIntensity = 0.15 + 0.5 * win(t, 0.44, 0.66); const tc = crv([V(0.45, vt[2], -0.2), V(1.2, vt[2] + 0.05, -0.1), V(1.9, vt[2] - 0.3, 0.4), V(2.0, vt[2] - 0.8, 1.0)]).getPointAt(Math.min(0.999, 0.12 + 0.88 * k)); tp.position.copy(tc); setOp(tpM, win(t, 0.44, 0.64)); nv.position.y = 0.35 * lift; sa.position.y = 0.3 * lift; hl.mesh.position.y = 0.3 * lift; hl.update(s, 1 - 0.6 * ss(t, 0.76, 0.84));
      nvM.emissiveIntensity = 0.3 + 0.6 * ss(t, 0.76, 0.82) * (0.5 + 0.5 * Math.sin(s * 4));
    };
  },
};
