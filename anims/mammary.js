/* ---------- 80. Mammary ridges and supernumerary nipples */
import * as THREE from 'three';
import { M, V, ellip, keyCam, setOp, ss, win, tube } from '../anim.js?v=e34';
import { skinMat, torso } from './_kit.js?v=e34';

export default {
  id: 'mammary', look: 'real', title: 'Mammary ridges and supernumerary nipples', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 40, poster: 0.62,
  cam: [0, 0.2, 7.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 7.4, 0, 0, 0], [0.24, 1.4, 0.4, 6.8, 0, 0, 0], [0.48, 0.0, 0.8, 7.0, 0, 0, 0], [0.72, 1.2, -0.4, 5.4, 0.6, -0.6, 0], [1, 0.4, 0.4, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'The mammary ridges', 'In week 4 two bands of thickened ectoderm, the mammary ridges or milk lines, run along each side of the ventral body wall from the axilla to the inguinal region.'],
    [0.24, 'Most of the ridge disappears', 'In humans the ridges soon regress except in the pectoral region, where a mammary bud grows down into the mesenchyme and branches into 15 to 20 lactiferous ducts. The nipple forms late in fetal life.'],
    [0.48, 'Supernumerary nipples', 'If parts of the ridge persist, extra nipples, polythelia, or extra breasts, polymastia, develop anywhere along the milk line, most often just below the normal breast or in the axilla. They are common, affect both sexes, and may enlarge with hormonal changes.'],
    [0.72, 'Other anomalies', 'Absence of the nipple, athelia, or of the breast, amastia, is rare and may occur with absence of the pectoral muscle in Poland syndrome. Inverted nipples result from failure of the nipple to evert.'],
  ],
  build(S) {
    const g = S.root, D = 40;
    const sk = skinMat({ c: 0xdc9e86 }), TB = new THREE.Group(); TB.scale.set(1.45, 1.45, 1.45); TB.position.set(0, -0.4, -0.35); g.add(TB); torso(TB, { mat: sk, arms: false });
    const rgM = M(0xd88a7a, { bump: 0.6, fade: true }), rL = tube([V(-1.25, 1.6, 0.35), V(-1.0, 0.2, 0.55), V(-0.6, -1.6, 0.6), V(-0.35, -2.3, 0.45)], 0.07, rgM, 30), rR = tube([V(1.25, 1.6, 0.35), V(1.0, 0.2, 0.55), V(0.6, -1.6, 0.6), V(0.35, -2.3, 0.45)], 0.07, rgM, 30); g.add(rL, rR);
    const nM = M(0xb86a68, { bump: 0.4, coat: 0.6 }), nL = ellip(nM, V(-0.9, 0.85, 0.55), [0.13, 0.13, 0.07]), nR = ellip(nM, V(0.9, 0.85, 0.55), [0.13, 0.13, 0.07]); g.add(nL, nR);
    const xM = M(0xb86a68, { bump: 0.4, coat: 0.6, fade: true }), x1 = ellip(xM, V(-0.85, -0.1, 0.62), [0.08, 0.08, 0.05]), x2 = ellip(xM, V(1.15, 1.45, 0.4), [0.07, 0.07, 0.05]); g.add(x1, x2);
    S.lab('Mammary ridge (milk line)', V(-1.0, 0.2, 0.65), 0.02, 0.24, [-44, -10]);
    S.lab('Persists in the pectoral region', V(0.9, 0.85, 0.65), 0.26, 0.48, [44, -10]);
    S.lab('Supernumerary nipple below the breast', V(-0.85, -0.1, 0.7), 0.5, 0.72, [-44, 10]);
    S.lab('Axillary nipple', V(1.15, 1.45, 0.5), 0.52, 0.72, [44, -10]);
    return (t) => {
      const reg = ss(t, 0.24, 0.36);
      setOp(rgM, ss(t, 0.02, 0.08) * (1 - reg)); nL.scale.setScalar(0.13 * ss(t, 0.3, 0.4) + 0.001); nR.scale.setScalar(0.13 * ss(t, 0.3, 0.4) + 0.001); nL.scale.z = nR.scale.z = 0.07;
      setOp(xM, ss(t, 0.48, 0.54));
    };
  },
};
