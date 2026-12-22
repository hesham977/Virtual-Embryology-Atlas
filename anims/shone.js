/* ---------- 254. Shone complex: obstruction at four levels of the left heart */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e21';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e21';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e21';
export default {
  id: 'shone', look: 'real', title: 'Shone complex: obstruction at four levels of the left heart', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [1.2, 1.0, 6.8, 0.2, 0.5, 0], view: keyCam([[0, 1.2, 1.0, 6.8, 0.2, 0.5, 0], [0.24, 1.6, 0.6, 4.2, 0.5, 0.3, 0], [0.5, 1.8, 1.0, 4.6, 0.4, 0.6, 0], [0.74, 1.6, 1.8, 4.6, 0.6, 1.2, 0], [1, 1.2, 1.0, 6.8, 0.2, 0.5, 0]]),
  steps: [
    [0, 'A series of left-sided narrowings', 'Shone complex is a combination of obstructions along the path of blood through the left heart: above the mitral valve, at the mitral valve, below the aortic valve and in the aortic arch. Incomplete forms with two or three lesions are more common than all four.'],
    [0.24, 'Supravalvar ring and parachute mitral valve', 'A fibrous ring can form on the atrial side of the mitral valve. In a parachute mitral valve, all the chordae insert into a single papillary muscle, so the leaflets cannot open widely. Both arise from abnormal remodelling of the atrioventricular cushions and ventricular trabeculae.'],
    [0.5, 'Subaortic stenosis', 'Below the aortic valve a fibromuscular membrane or ridge narrows the left ventricular outflow tract. It often progresses and can damage the aortic valve.'],
    [0.74, 'Coarctation and outlook', 'The fourth lesion is coarctation of the aorta, often with a small transverse arch. Reduced flow through the left heart in fetal life may itself cause the structures to stay small. Children need several operations over time, and mitral valve disease largely decides the outcome.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({ coarc: 1 });
    const F = stdFlows(g, P, { real: true });
    const rM = M(0xf0e2c8, { bump: 0.4, fade: true, em: 0x806040, emI: 0.15 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.045, 10, 30), rM); ring.position.copy(P.mit).add(V(0, 0.12, 0.05)); ring.rotation.x = Math.PI / 2; g.add(ring);
    const pmM = M(0x8e3040, { bump: 0.6, fade: true }), pm = ellip(pmM, V(0.6, -0.85, 0.3), [0.15, 0.25, 0.15]); g.add(pm);
    const chM = M(0xf4ecdc, { fade: true }), ch = [...Array(6)].map((_, i) => { const a = (i / 6) * Math.PI * 2, m = tube([V(0.55 + 0.15 * Math.cos(a), 0.15, 0.3 + 0.12 * Math.sin(a)), V(0.6, -0.65, 0.3)], 0.01, chM, 6); g.add(m); return m; });
    const sbM = M(0xf0e2c8, { bump: 0.4, fade: true }), sb = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.05, 10, 30), sbM); g.add(sb);
    const jet = new Flow(g, [P.lv, P.lvOut, P.aoRoot, P.aoUp], 20, 0, 0.04, 1.3, rbcOpts(REAL.art));
    S.lab('Supravalvar mitral ring', () => ring.position, 0.24, 0.5, [44, -10]);
    S.lab('Parachute mitral valve: single papillary muscle', () => pm.position, 0.28, 0.5, [44, 10]);
    S.lab('Subaortic membrane', () => sb.position, 0.5, 0.74, [44, -20]);
    S.lab('Coarctation of the aorta', () => P.isth, 0.74, 1, [44, -10]);
    return (t) => {
      const s = t * D; setOp(rM, ss(t, 0.24, 0.3)); setOp(pmM, ss(t, 0.28, 0.34)); setOp(chM, ss(t, 0.28, 0.34));
      sb.position.copy(P.lvOut).lerp(P.aoRoot, 0.4); sb.lookAt(P.aoRoot); setOp(sbM, ss(t, 0.5, 0.56)); jet.update(s, ss(t, 0.5, 0.56));
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1);
    };
  },
};
