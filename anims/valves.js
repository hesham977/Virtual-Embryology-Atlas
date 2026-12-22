/* ---------- 213. Formation of the heart valves */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e18';
import { R, dots } from './_kit.js?v=e18';

export default {
  id: 'valves', look: 'real', title: 'Formation of the heart valves', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [4.25, 1.0, 5.75, 0.0, 0.0, 0.0], view: keyCam([[0.0, 4.25, 1.0, 5.75, 0.0, 0.0, 0.0], [0.24, 3.0, 0.5, 4.25, 0.0, 0.1, 0.0], [0.5, 4.5, 1.75, 5.5, 0.0, -0.2, 0.0], [0.74, 0.75, 4.5, 4.5, 0.0, 0.2, 0.0], [1.0, 4.25, 1.0, 5.75, 0.0, 0.0, 0.0]]),
  steps: [
    [0, 'Endocardial cushions', 'Valves begin as endocardial cushions: swellings of cardiac jelly beneath the endocardium in the atrioventricular canal and the outflow tract, formed in the fifth week.'],
    [0.24, 'Cells invade the cushions', 'Signals from the overlying myocardium, including BMP and TGF-beta, make endocardial cells undergo epithelial-to-mesenchymal transition and invade the jelly. The outflow cushions also receive neural crest cells.'],
    [0.5, 'Sculpting the leaflets', 'The cushions are hollowed out from the ventricular side and remodelled into thin, layered leaflets with a collagen core. In the ventricles, the myocardium beneath the atrioventricular leaflets thins into chordae tendineae attached to papillary muscles; the outflow cushions become the three cusps of the aortic and pulmonary valves.'],
    [0.74, 'When valve formation fails', 'Faulty remodelling leaves thick, stiff leaflets that obstruct or leak: congenital aortic and pulmonary stenosis, a bicuspid aortic valve, cleft mitral leaflets in atrioventricular septal defects, and the displaced tricuspid leaflets of Ebstein anomaly.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const wM = M(0xa83c46, { bump: 0.6, op: 0.35, fade: true, side: THREE.DoubleSide }), wall = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 3.0, 40, 1, true), wM); g.add(wall);
    const cuM = M(0xe8d4b8, { bump: 0.4 }), cu = [0, 1].map(i => { const m = ellip(cuM, V(i ? 0.62 : -0.62, 0.3, 0), [0.4, 0.5, 0.5]); g.add(m); return m; });
    const mes = dots(g, 60, M(0xf0a060, { em: 0xc06020, emI: 0.4 }), (i, t) => { const side = i % 2 ? 1 : -1, k = ss(t, 0.24 + 0.002 * i, 0.4 + 0.002 * i), a = R(i) * 6.28; return [V(side * lerp(0.98, 0.62 + 0.25 * (R(i + 4) - 0.5), k), 0.3 + 0.7 * (R(i + 2) - 0.5), 0.6 * Math.sin(a) * k + (1 - k) * 0.3 * (R(i + 9) - 0.5)), 0.04 * win(t, 0.24, 0.6)]; });
    const lfM = M(0xf2e6d0, { bump: 0.3, side: THREE.DoubleSide }), lf = [0, 1].map(i => { const m = ellip(lfM, V(i ? 0.5 : -0.5, 0.0, 0), [0.5, 0.06, 0.55]); g.add(m); return m; });
    const papM = M(0x8e3040, { bump: 0.6 }), pap = [0, 1].map(i => { const m = ellip(papM, V(i ? 0.7 : -0.7, -1.2, 0), [0.18, 0.35, 0.18]); g.add(m); return m; });
    const chM = M(0xf4ecdc, {}), ch = [];
    for (let i = 0; i < 8; i++) { const sd = i < 4 ? -1 : 1, z = (i % 4 - 1.5) * 0.18; const m = tube([V(sd * 0.32, -0.05, z), V(sd * 0.55, -0.6, z * 0.6), V(sd * 0.7, -0.95, 0)], 0.012, chM, 10); g.add(m); ch.push(m); }
    const fl = new Flow(g, [V(0, 1.6, 0), V(0, 0.2, 0), V(0, -1.4, 0)], 14, 0xd01a2a, 0.06, 0.8);
    S.lab('Endocardial cushions in the AV canal', () => cu[0].position, 0.02, 0.24, [-44, -20]);
    S.lab('Endocardial cells undergo EMT and invade', () => cu[1].position, 0.24, 0.5, [44, -20]);
    S.lab('Thin leaflet', () => lf[1].position, 0.52, 1, [44, -10]);
    S.lab('Chordae tendineae', V(0.55, -0.6, 0), 0.55, 0.74, [44, 10]);
    S.lab('Papillary muscle', V(-0.7, -1.2, 0), 0.55, 0.74, [-44, 10]);
    S.lab('Thick, poorly remodelled leaflet: stenosis', () => lf[0].position, 0.76, 1, [-44, -20]);
    return (t) => {
      const s = t * D, r = ss(t, 0.45, 0.62), bad = ss(t, 0.76, 0.86);
      cu.forEach(m => { m.visible = r < 0.99; m.scale.set(0.4, 0.5, 0.5).multiplyScalar(1 - 0.6 * r); });
      lf.forEach((m, i) => { m.visible = r > 0.01; const open = 0.5 + 0.5 * Math.sin(s * 2.2); const th = i === 0 ? lerp(0.06, 0.2, bad) : 0.06; m.scale.set(0.5 * r, th, 0.55 * r); m.rotation.z = (i ? 1 : -1) * (0.15 + 0.9 * open * (1 - (i === 0 ? 0.8 * bad : 0))); });
      pap.forEach(m => m.scale.setScalar(r)); pap.forEach(m => m.visible = r > 0.01); ch.forEach(m => m.visible = r > 0.5);
      mes.set(t); fl.update(s, ss(t, 0.5, 0.56));
    };
  },
};
