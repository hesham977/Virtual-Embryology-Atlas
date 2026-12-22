/* ---------- 228. Primary megaureter */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, crv } from '../anim.js?v=e20';
import { kidneyE } from './_kit.js?v=e20';

export default {
  id: 'megaureter', look: 'real', title: 'Primary obstructive megaureter', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.55,
  cam: [2.6, 0.4, 6.4, 0.3, 0.3, 0], view: keyCam([[0, 2.6, 0.4, 6.4, 0.3, 0.3, 0], [0.24, 2.4, -0.4, 4.4, 0.4, -0.6, 0], [0.5, 2.6, 0.6, 6.0, 0.3, 0.6, 0], [0.74, 2.6, 0.4, 6.4, 0.3, 0.3, 0], [1, 2.6, 0.4, 6.4, 0.3, 0.3, 0]]),
  steps: [
    [0, 'Peristalsis moves urine', 'The ureter is not a passive pipe. Smooth muscle differentiates in the mesenchyme around the ureteric bud, starting near the bladder, and from the second trimester waves of peristalsis carry urine down to the bladder.'],
    [0.24, 'An aperistaltic segment', 'In primary obstructive megaureter the last few centimetres of the ureter above the bladder cannot transmit peristaltic waves. Its muscle is disorganised or replaced by collagen. There is no anatomical blockage, but urine cannot be pushed through this segment efficiently.'],
    [0.5, 'Dilatation above', 'The ureter above becomes wide and may become tortuous, and the kidney pelvis dilates. Megaureter can also be refluxing, when the ureterovesical valve fails, or secondary to bladder outlet obstruction such as posterior urethral valves; these must be distinguished.'],
    [0.74, 'Outcome', 'Most cases are found on antenatal ultrasound, and the majority improve as the child grows. Infants may receive prophylactic antibiotics against urinary infection. Surgery, excising the narrow segment and reimplanting a tapered ureter, is needed when function falls or infections recur.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kd = kidneyE(M(0x8e3236, { bump: 0.5 }), V(1.1, 2.6, -0.3), [0.4, 0.65, 0.32]); g.add(kd);
    const pvM = M(0xe0c8a8, { bump: 0.3, fade: true }), pv = ellip(pvM, V(0.8, 2.3, 0), [0.15, 0.2, 0.12]); g.add(pv);
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.55, fade: true }), bl = ellip(blM, V(0, -1.6, 0), [0.85, 0.65, 0.6]); g.add(bl);
    const C = crv([V(0.8, 2.1, 0), V(0.9, 1.2, 0), V(0.8, 0.2, 0), V(0.65, -0.6, 0), V(0.45, -1.2, 0.05)]);
    const P = Array.from({ length: 41 }, (_, i) => C.getPointAt(i / 40));
    const uM = M(0xe0bf9c, { bump: 0.3 }), segs = [];
    for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), uM); g.add(m); segs.push(m); }
    const nsM = M(0xc0a880, { em: 0x806020, emI: 0.3, fade: true }), ns = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 20), nsM); ns.position.copy(C.getPointAt(0.86)); ns.lookAt(C.getPointAt(0.95)); g.add(ns);
    S.lab('Peristaltic wave', () => P[12], 0.02, 0.24, [44, -10]);
    S.lab('Aperistaltic distal segment', () => ns.position, 0.24, 1, [44, 10]);
    S.lab('Dilated ureter above', () => P[16], 0.5, 1, [44, -10]);
    S.lab('Dilated renal pelvis', () => pv.position, 0.55, 0.74, [-44, -10]);
    return (t) => {
      const s = t * D, ap = ss(t, 0.24, 0.32), dil = ss(t, 0.44, 0.6) * (1 - 0.6 * ss(t, 0.84, 0.96));
      const wave = (s * 0.35) % 1;
      for (let i = 0; i < 40; i++) {
        const a = P[i], b = P[i + 1], u = i / 40, m = segs[i], d = a.distanceTo(b);
        const distal = u > 0.8, w = Math.exp(-(((u - wave) / 0.05) ** 2)) * (distal ? 1 - ap : 1);
        const base = distal ? 0.06 : 0.07 + 0.16 * dil * (0.5 + 0.5 * u);
        const r = base * (1 - 0.6 * w);
        m.position.copy(a).lerp(b, 0.5); m.scale.set(r, d * 1.05, r); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      }
      setOp(nsM, ss(t, 0.24, 0.3)); pv.scale.set(0.15, 0.2, 0.12).multiplyScalar(1 + 1.4 * dil); setOp(pvM, 1); setOp(blM, 0.55);
    };
  },
};
