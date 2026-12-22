/* ---------- 252. Congenitally corrected transposition of the great arteries */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e22';
export default {
  id: 'cctga', look: 'real', title: 'Congenitally corrected transposition of the great arteries', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [0.4, 1.2, 7.0, 0, 0.5, 0], view: keyCam([[0, 0.4, 1.2, 7.0, 0, 0.5, 0], [0.24, 1.4, 1.6, 4.8, 0.3, 1.0, 0], [0.5, -0.6, 1.0, 5.4, 0, 0.6, 0.2], [0.74, 0.6, 1.4, 6.4, 0.1, 0.6, 0], [1, 0.4, 1.2, 7.0, 0, 0.5, 0]]),
  steps: [
    [0, 'The direction of looping', 'In the fourth week the straight heart tube normally bends to the right, a D-loop, which places the morphological right ventricle on the right. If it bends to the left, an L-loop, the ventricles end up on the opposite sides.'],
    [0.24, 'Two discordances', 'In congenitally corrected transposition the right atrium connects through a mitral valve to a morphological left ventricle, which gives rise to the pulmonary trunk, and the left atrium connects through a tricuspid valve to a morphological right ventricle, which gives rise to the aorta. Atrioventricular and ventriculoarterial connections are both discordant.'],
    [0.5, 'Physiologically corrected', 'Because the two errors cancel out, venous blood still reaches the lungs and oxygenated blood still reaches the body, and the baby is not cyanosed. But the systemic circulation is driven by a right ventricle and a tricuspid valve, which are not built for long-term high pressure.'],
    [0.74, 'Problems over a lifetime', 'Associated defects are common: ventricular septal defect, pulmonary stenosis and a displaced, leaking systemic tricuspid valve. The displaced conduction tissue makes complete heart block increasingly likely with age. Many develop failure of the systemic right ventricle in adulthood, needing valve surgery, pacing or a double switch operation.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({ tga: 1 });
    const F = stdFlows(g, P, { real: true });
    const lab = (txt, col) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 6, 28), M(col, { em: col, emI: 0.6, fade: true })); g.add(m); return m; };
    const rRV = lab('', 0x60a0ff), rLV = lab('', 0xff7060);
    const avM = M(0xffd060, { em: 0xc09020, emI: 0.7, fade: true }), av = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 10), avM); av.position.set(-0.05, 0.25, 0.5); g.add(av);
    S.lab('Heart tube loops to the left (L-loop)', () => P.rv, 0.02, 0.24, [-44, 10]);
    S.lab('Morphological left ventricle on the right, to the pulmonary trunk', () => P.rv, 0.26, 0.5, [-44, 10]);
    S.lab('Morphological right ventricle on the left, to the aorta', () => P.lv, 0.26, 0.5, [44, 10]);
    S.lab('Systemic right ventricle and tricuspid valve', () => P.lv, 0.52, 0.74, [44, 10]);
    S.lab('Displaced AV node: complete heart block', () => av.position, 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D; rRV.position.copy(P.rv).add(V(0, 0, 0.35)); rLV.position.copy(P.lv).add(V(0, 0, 0.35));
      setOp(rRV.material, win(t, 0.24, 0.74)); setOp(rLV.material, win(t, 0.24, 0.74)); rRV.material.color.set(0xff7060); rLV.material.color.set(0x60a0ff);
      setOp(avM, ss(t, 0.76, 0.82) * (0.4 + 0.6 * Math.abs(Math.sin(s * (t > 0.86 ? 0.8 : 3)))));
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1);
    };
  },
};
