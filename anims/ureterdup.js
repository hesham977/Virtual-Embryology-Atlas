/* ---------- 48. Duplicated and ectopic ureters */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e21';
import { kidneyE } from './_kit.js?v=e21';

export default {
  id: 'ureterdup', look: 'real', title: 'Duplicated and ectopic ureters', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.62,
  cam: [2.4, 0.2, 9.6, 0.5, -0.4, 0], view: keyCam([[0, 2.4, 0.6, 9.8, 0.6, 0.0, 0], [0.2, 3.6, 0.6, 9.0, 0.6, 0.0, 0], [0.4, 2.8, 0.2, 9.4, 0.5, -0.3, 0], [0.56, 2.0, -0.4, 6.4, 0.4, -1.2, 0], [0.72, 3.0, -0.8, 7.4, 0.3, -1.8, 0], [0.88, 2.0, -1.0, 7.0, 0.2, -2.0, 0], [1, 2.4, 0.2, 9.6, 0.5, -0.5, 0]]),
  steps: [
    [0, 'One ureteric bud, one ureter', 'Normally a single ureteric bud grows from the mesonephric duct. Its stalk becomes the ureter, and its tip branches to form the renal pelvis, calyces and collecting tubules.'],
    [0.2, 'Bifid ureter', 'If the bud divides early, the kidney is drained by two ureters that join before they reach the bladder: a partial, or bifid, duplication. It usually causes no problems.'],
    [0.4, 'Complete duplication', 'If two ureteric buds arise from the mesonephric duct, two ureters drain the upper and lower parts of the kidney and open separately into the bladder. Duplication is one of the commonest urinary anomalies.'],
    [0.52, 'The Weigert–Meyer rule', 'The ureter from the upper pole opens lower and more medially in the bladder. It tends to be obstructed, often by a ureterocele. The ureter from the lower pole opens higher and more laterally, with a short tunnel through the bladder wall, so urine refluxes back up it.'],
    [0.72, 'Ectopic ureter', 'An upper pole ureter may open outside the bladder. In girls it can open into the urethra, vagina or vestibule below the sphincter, causing constant dribbling of urine despite normal voiding. In boys it opens above the external sphincter, so they stay dry.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kM = M(0x8e3236, { bump: 0.5, coat: 0.9, op: 0.8, fade: true }), kid = kidneyE(kM, V(1.3, 1.6, 0), [0.62, 1.05, 0.42]); g.add(kid);
    const caM = M(0xf0d2b4, { bump: 0.3 });
    const urM = M(0xe0bf9c, { bump: 0.3 });
    const bM = M(0xd8a090, { op: 0.32, fade: true, bump: 0.4, side: THREE.DoubleSide }), blad = ellip(bM, V(0, -1.7, 0.3), [1.0, 0.75, 0.75]); g.add(blad);
    const uret = tube([V(0, -2.4, 0.35), V(0, -2.9, 0.4), V(0, -3.6, 0.45)], 0.1, M(0xd8a090, { bump: 0.4 }), 20); g.add(uret);
    const sphM = M(0xb05060, { bump: 0.3 }), sph = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 10, 30), sphM); sph.position.set(0, -2.75, 0.4); sph.rotation.x = Math.PI / 2; g.add(sph);
    const uU = new THREE.Mesh(new THREE.BufferGeometry(), urM), uL = new THREE.Mesh(new THREE.BufferGeometry(), urM); g.add(uU, uL);
    const pU = ellip(caM, V(1.05, 2.15, 0.15), [0.2, 0.22, 0.12]), pL = ellip(caM, V(1.05, 1.05, 0.15), [0.2, 0.22, 0.12]); g.add(pU, pL);
    const celeM = M(0xe8c0b0, { op: 0.8, fade: true }), cele = ellip(celeM, V(0.25, -1.9, 0.35), [0.2, 0.2, 0.2]); g.add(cele);
    const hydM = M(0xe8cdb6, { op: 0.75, fade: true }), hyd = ellip(hydM, V(1.1, 2.2, 0.2), [0.35, 0.38, 0.22]); g.add(hyd);
    const oN = V(0.42, -1.45, 0.15), oL = V(0.62, -1.3, 0.1), oU = V(0.22, -1.88, 0.2), ex = V(0.02, -3.0, 0.42);
    const reflux = new Flow(g, [V(0.3, -1.7, 0.4), oL, V(0.8, -0.8, -0.1), V(0.95, 0.2, -0.02), V(1.05, 1.05, 0.15)], 18, 0xf4e7a6, 0.05, 0.5);
    const drip = new Flow(g, [V(0.45, 0.2, -0.1), V(0.3, -1.0, -0.1), V(0.1, -2.6, 0.2), ex, V(0, -3.6, 0.5), V(0, -4.2, 0.6)], 22, 0xf4e7a6, 0.045, 0.6);
    S.lab('Kidney', V(1.8, 2.2, 0.2), 0, 0.5, [40, -10]);
    S.lab('Ureter', V(0.85, 0.2, 0), 0.02, 0.2, [40, 0]);
    S.lab('Bladder', V(-0.8, -1.4, 0.6), 0, 1, [-40, -10]);
    S.lab('Bifid ureter: two join into one', V(0.75, -0.2, 0), 0.22, 0.4, [40, 10]);
    S.lab('Upper pole ureter', V(0.55, 0.3, -0.05), 0.42, 0.72, [-44, -10]);
    S.lab('Lower pole ureter', V(0.95, 0.3, 0.0), 0.42, 0.72, [40, -10]);
    S.lab('Opens low and medial: ureterocele', V(0.25, -1.9, 0.5), 0.54, 0.72, [-44, 20]);
    S.lab('Opens high and lateral: reflux', V(0.62, -1.3, 0.2), 0.56, 0.72, [44, -10]);
    S.lab('Obstructed upper pole', V(1.1, 2.3, 0.35), 0.58, 0.72, [40, -20]);
    S.lab('Ectopic opening below the sphincter', ex, 0.74, 1, [44, 10]);
    S.lab('Constant dribbling', V(0, -4.0, 0.6), 0.78, 1, [-44, 10]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const bif = ss(t, 0.2, 0.28), dup = ss(t, 0.4, 0.48), ect = ss(t, 0.72, 0.8);
      if (key !== last) {
        last = key;
        const join = V(0.7, lerp(0.3, -0.6, bif), -0.05);
        const endU = dup > 0.5 ? (ect > 0.5 ? ex : oU) : oN;
        const Upts = dup > 0.5 ? (ect > 0.5 ? [V(1.05, 2.1, 0.15), V(0.7, 1.4, 0.0), V(0.45, 0.2, -0.1), V(0.3, -1.0, -0.1), V(0.12, -2.6, 0.25), endU] : [V(1.05, 2.1, 0.15), V(0.7, 1.4, 0.0), V(0.5, 0.2, -0.1), V(0.4, -0.9, -0.1), endU])
          : bif > 0.01 ? [V(1.05, 2.1, 0.15), V(0.75, 1.3, 0.0), join, V(0.55, -0.9, -0.05), oN] : [V(1.05, 1.6, 0.15), V(0.75, 0.6, 0.0), V(0.6, -0.6, -0.05), oN];
        reTube(uU, Upts, 0.07, 60);
        const Lpts = dup > 0.5 ? [V(1.05, 1.1, 0.15), V(0.95, 0.3, 0.0), V(0.85, -0.6, -0.05), oL] : [V(1.05, 1.1, 0.15), V(0.85, 0.6, 0.0), join];
        reTube(uL, Lpts, 0.065 * (bif > 0.01 || dup > 0.5 ? 1 : 0.001) + 0.001, 40);
      }
      uL.visible = bif > 0.01 || dup > 0.5;
      pU.position.set(1.05, lerp(1.6, 2.15, Math.max(bif, dup)), 0.15); pL.visible = uL.visible;
      setOp(celeM, ss(t, 0.54, 0.6) * (1 - ect)); cele.scale.setScalar(0.2 * ss(t, 0.54, 0.6) + 0.001);
      setOp(hydM, win(t, 0.58, 0.72)); reflux.update(s, win(t, 0.58, 0.72)); drip.update(s, win(t, 0.78, 1.01));
    };
  },
};
