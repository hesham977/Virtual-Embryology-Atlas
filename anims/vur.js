/* ---------- 201. Vesicoureteric reflux */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, Flow } from '../anim.js?v=e20';
import { kidneyE } from './_kit.js?v=e20';

export default {
  id: 'vur', look: 'real', title: 'Vesicoureteric reflux: the valve at the ureteric orifice', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.62,
  cam: [3.64, 0.56, 6.44, 0.0, 0.2, 0.0], view: keyCam([[0.0, 3.64, 0.56, 6.44, 0.0, 0.2, 0.0], [0.24, 3.36, 0.0, 3.64, 0.5, -0.5, 0.0], [0.5, 3.64, 0.56, 6.44, 0.0, 0.2, 0.0], [0.74, 3.36, 1.4, 6.16, 0.5, 1.0, 0.0], [1.0, 3.64, 0.56, 6.44, 0.0, 0.2, 0.0]]),
  steps: [
    [0, 'The intramural ureter', 'Where the ureter enters the bladder it runs obliquely through the bladder wall for a short distance before opening at the trigone. As the bladder fills, pressure flattens this intramural segment and acts as a valve that stops urine flowing back up.'],
    [0.24, 'A short tunnel', 'The position of the ureteric orifice depends on where the ureteric bud arose from the mesonephric duct. A bud arising too low opens laterally on the bladder, with a short intramural tunnel that does not close properly.'],
    [0.5, 'Reflux', 'Urine then flows back up the ureter during bladder filling and voiding: primary vesicoureteric reflux. It is graded from I, into the ureter only, to V, with gross dilatation and tortuosity of the ureter and pelvis. It runs in families.'],
    [0.74, 'Consequences and management', 'Reflux carries infected urine to the kidney, causing pyelonephritis and scarring, which may lead to hypertension and reduced kidney function. Mild reflux often resolves as the child grows and the tunnel lengthens; recurrent infections are treated with prophylactic antibiotics, endoscopic injection or surgical reimplantation of the ureter.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.55, fade: true, side: THREE.DoubleSide }), bl = ellip(blM, V(0, -0.8, 0), [0.8, 0.65, 0.6]); g.add(bl);
    const uM = M(0xe0bf9c, { bump: 0.3 }), ur = tube([V(0.6, -0.9, -0.2), V(0.9, -0.3, -0.3), V(1.0, 0.8, -0.3), V(0.9, 1.8, -0.3)], 0.07, uM, 30); g.add(ur);
    const kid = kidneyE(M(0x8e3236, { bump: 0.5 }), V(1.05, 2.2, -0.35), [0.3, 0.5, 0.25]); g.add(kid);
    const tun = tube([V(0.3, -1.05, 0.1), V(0.5, -1.0, -0.1), V(0.62, -0.9, -0.2)], 0.075, M(0xf0c040, { em: 0xa08020, emI: 0.4, fade: true }), 12); g.add(tun);
    const scM = M(0xf0f0e0, { fade: true }), scar = ellip(scM, V(1.25, 2.4, -0.2), [0.08, 0.12, 0.05]); g.add(scar);
    const reflux = new Flow(g, [V(0.3, -1.05, 0.1), V(0.62, -0.9, -0.2), V(0.9, -0.3, -0.3), V(1.0, 0.8, -0.3), V(0.95, 1.9, -0.3)], 20, 0, 0.05, 0.6, { mat: M(0xe0d040, { em: 0xc0a020, emI: 0.5 }) });
    S.lab('Oblique tunnel through the bladder wall', V(0.5, -1.0, 0.1), 0.02, 0.5, [44, 10]);
    S.lab('Short tunnel: valve fails', V(0.5, -1.0, 0.1), 0.26, 0.5, [44, -10]);
    S.lab('Urine refluxes to the kidney', V(1.0, 0.8, -0.2), 0.52, 0.74, [44, -10]);
    S.lab('Renal scarring', V(1.25, 2.4, -0.1), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, sh = ss(t, 0.24, 0.34); setOp(tun.material, 1); tun.scale.x = 1 - 0.5 * sh; setOp(blM, 0.55); reflux.update(s, ss(t, 0.5, 0.56)); setOp(scM, ss(t, 0.76, 0.82));
    };
  },
};
