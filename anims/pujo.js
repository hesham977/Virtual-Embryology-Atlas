/* ---------- 167. Pelviureteric junction obstruction */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';
import { kidneyE } from './_kit.js?v=e16';

export default {
  id: 'pujo', look: 'real', title: 'Pelviureteric junction obstruction and congenital hydronephrosis', ch: 'Clinical embryology', sys: 'Urinary system', dur: 42, poster: 0.62,
  cam: [0.6, 0.4, 5.0, 0, 0.3, 0], view: keyCam([[0, 0.6, 0.4, 5.0, 0, 0.3, 0], [0.26, 1.2, 0.2, 3.2, 0.2, -0.2, 0], [0.5, 0.6, 0.4, 4.6, 0, 0.3, 0], [0.74, 1.4, 0.6, 4.4, 0, 0.3, 0], [1, 0.6, 0.4, 5.0, 0, 0.3, 0]]),
  steps: [
    [0, 'The renal pelvis', 'The ureteric bud forms the ureter, and its expanded upper end forms the renal pelvis and calyces. The ureter lumen is temporarily closed during development and then recanalises.'],
    [0.26, 'A narrow junction', 'At the junction between the pelvis and the ureter, a short segment may be narrow or have poorly organised smooth muscle that does not propel urine, or a lower-pole crossing vessel may kink it. This is the commonest cause of hydronephrosis found before birth.'],
    [0.5, 'Hydronephrosis', 'Urine accumulates above the obstruction: the pelvis and calyces dilate, while the ureter below remains normal. It is more common on the left and in boys, and many mild cases improve without treatment.'],
    [0.74, 'Diagnosis and treatment', 'Ultrasound and a nuclear renogram measure dilatation and drainage. If function falls or symptoms develop, such as flank pain, infection or a mass, the narrow segment is removed and the ureter rejoined to the pelvis, a pyeloplasty.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const kM = M(0x8e3236, { bump: 0.5, op: 0.55, fade: true, side: THREE.DoubleSide }), kid = kidneyE(kM, V(0, 1.0, 0), [0.75, 1.1, 0.5]); g.add(kid);
    const pM = M(0xe0d0a0, { coat: 1, op: 0.9, fade: true }), pel = ellip(pM, V(-0.25, 0.9, 0.05), [0.25, 0.3, 0.2]); g.add(pel);
    const cal = [[0.2, 1.6], [0.35, 1.0], [0.2, 0.4]].map(([x, y]) => { const m = ellip(pM, V(x, y, 0.05), [0.12, 0.1, 0.1]); g.add(m); return m; });
    const ur = tube([V(-0.4, 0.55, 0.05), V(-0.5, 0.2, 0.05), V(-0.4, -1.0, 0.1), V(-0.2, -2.2, 0.1)], 0.07, M(0xe0bf9c, { bump: 0.3 }), 20); g.add(ur);
    const nM = M(0xb05040, { fade: true }), nar = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.04, 8, 20), nM); nar.rotation.x = Math.PI / 2; nar.position.set(-0.45, 0.45, 0.05); g.add(nar);
    const vs = tube([V(-1.2, 0.5, 0.25), V(-0.45, 0.45, 0.2), V(0.4, 0.45, 0.25)], 0.05, M(0xc0302e, { fade: true }), 12); g.add(vs);
    S.lab('Renal pelvis and calyces', V(-0.25, 0.9, 0.3), 0.02, 0.26, [-44, -10]);
    S.lab('Ureter', V(-0.4, -1.0, 0.2), 0.02, 1, [-44, 10]);
    S.lab('Narrow pelviureteric junction', V(-0.45, 0.45, 0.15), 0.28, 0.74, [44, 10]);
    S.lab('Crossing vessel', V(0.3, 0.45, 0.25), 0.36, 0.5, [44, 20]);
    S.lab('Dilated pelvis and calyces', V(-0.3, 1.0, 0.3), 0.52, 0.74, [-44, -10]);
    S.lab('Pyeloplasty', V(-0.45, 0.45, 0.15), 0.76, 1, [44, 10]);
    return (t) => {
      const hn = ss(t, 0.48, 0.62) * (1 - ss(t, 0.8, 0.92)), fix = ss(t, 0.76, 0.84);
      setOp(kM, 0.55); pel.scale.set(0.25 * (1 + 1.4 * hn), 0.3 * (1 + 1.2 * hn), 0.2 * (1 + 1.0 * hn)); cal.forEach(m => m.scale.setScalar(0.11 * (1 + 1.2 * hn)));
      setOp(nM, ss(t, 0.26, 0.32) * (1 - fix)); setOp(vs.material, win(t, 0.34, 0.5));
    };
  },
};
