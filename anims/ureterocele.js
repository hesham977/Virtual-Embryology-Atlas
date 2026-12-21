/* ---------- 226. Ureterocele */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e16';
import { kidneyE } from './_kit.js?v=e16';

export default {
  id: 'ureterocele', look: 'real', title: 'Ureterocele', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.55,
  cam: [2.4, 0.6, 6.6, 0.4, 0.4, 0], view: keyCam([[0, 2.4, 0.6, 6.6, 0.4, 0.4, 0], [0.24, 2.2, -0.2, 4.0, 0.3, -0.8, 0], [0.5, 2.6, 0.6, 6.0, 0.4, 0.6, 0], [0.74, 1.2, -1.0, 4.6, 0.2, -1.2, 0], [1, 2.4, 0.6, 6.6, 0.4, 0.4, 0]]),
  steps: [
    [0, 'The ureter enters the bladder', 'The ureteric bud sprouts from the mesonephric duct, and its lower end is absorbed into the bladder wall. A thin membrane, Chwalla membrane, briefly separates the ureter from the urogenital sinus before it breaks down.'],
    [0.24, 'A ballooning end', 'A ureterocele is a cystic dilatation of the last part of the ureter inside the bladder wall, probably from incomplete breakdown of this membrane and weak muscle in the ureteric wall. The narrow orifice obstructs urine flow, and the end of the ureter balloons into the bladder.'],
    [0.5, 'Often part of a duplex kidney', 'Most occur in girls with a duplex kidney, where the ureter from the upper pole opens lower and more medially and ends in a ureterocele. The upper pole becomes obstructed and dysplastic, while the lower pole ureter often refluxes.'],
    [0.74, 'Problems and treatment', 'A large ureterocele can block the other ureter or the bladder outlet, and may prolapse through the urethra. Most are found on antenatal ultrasound or present with urinary infection. Endoscopic puncture of the ureterocele relieves obstruction; some children need further surgery to the kidney or ureters.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.45, fade: true, side: THREE.DoubleSide }), bl = ellip(blM, V(0, -1.0, 0), [1.0, 0.8, 0.75]); g.add(bl);
    const uM = M(0xe0bf9c, { bump: 0.3 });
    const kL = kidneyE(M(0x8e3236, { bump: 0.5 }), V(-1.3, 2.2, -0.4), [0.35, 0.6, 0.3]); g.add(kL);
    const uL = tube([V(-1.2, 1.7, -0.4), V(-1.1, 0.5, -0.4), V(-0.7, -0.8, -0.2), V(-0.45, -1.2, 0.1)], 0.07, uM, 30); g.add(uL);
    const kRu = kidneyE(M(0x8e3236, { bump: 0.5 }), V(1.4, 2.8, -0.4), [0.33, 0.38, 0.3]); const kRl = kidneyE(M(0x8e3236, { bump: 0.5 }), V(1.4, 2.0, -0.4), [0.35, 0.4, 0.3]); g.add(kRu, kRl);
    const uRl = tube([V(1.3, 1.7, -0.4), V(1.1, 0.5, -0.4), V(0.75, -0.7, -0.2), V(0.5, -1.0, 0.1)], 0.07, uM, 30); g.add(uRl);
    const uRuM = M(0xe0bf9c, { bump: 0.3 }), uRu = tube([V(1.55, 2.6, -0.45), V(1.3, 0.5, -0.5), V(0.7, -0.9, -0.3), V(0.25, -1.4, 0.0)], 0.07, uRuM, 30); g.add(uRu);
    const ucM = M(0xf0d0c0, { op: 0.8, fade: true, bump: 0.3 }), uc = ellip(ucM, V(0.25, -1.4, 0.05), [0.1, 0.1, 0.1]); g.add(uc);
    const ur = tube([V(0, -1.75, 0.1), V(0, -2.6, 0.2)], 0.08, M(0xe0bf9c, {}), 8); g.add(ur);
    const fl = new Flow(g, [V(1.55, 2.6, -0.45), V(1.3, 0.5, -0.5), V(0.7, -0.9, -0.3), V(0.3, -1.35, 0.0)], 16, 0xe0d040, 0.045, 0.5);
    S.lab('Ureter enters the bladder wall', V(-0.6, -0.9, 0), 0.02, 0.24, [-44, 10]);
    S.lab('Ureterocele: ballooned end of the ureter', () => uc.position, 0.26, 0.74, [44, 10]);
    S.lab('Obstructed upper pole of a duplex kidney', () => kRu.position, 0.5, 0.74, [44, -10]);
    S.lab('Can block the bladder outlet', V(0, -1.75, 0.2), 0.76, 1, [-44, 10]);
    return (t) => {
      const s = t * D, b = ss(t, 0.26, 0.42) * (1 - 0.6 * ss(t, 0.84, 0.94)), r = 0.1 + 0.35 * b + 0.1 * ss(t, 0.74, 0.82) * (1 - ss(t, 0.84, 0.94));
      uc.scale.set(r, r * 0.9, r); uc.position.set(0.25 - 0.15 * ss(t, 0.74, 0.82), -1.4 - 0.1 * ss(t, 0.74, 0.82), 0.05); setOp(ucM, 0.8 * ss(t, 0.2, 0.3)); setOp(blM, 0.45);
      kRu.scale.set(0.33, 0.38, 0.3).multiplyScalar(1 + 0.3 * ss(t, 0.5, 0.62) * (1 - ss(t, 0.86, 0.96))); uRu.scale.set(1, 1, 1);
      fl.update(s, ss(t, 0.3, 0.36));
    };
  },
};
