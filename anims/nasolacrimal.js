/* ---------- 273. The nasolacrimal duct and its obstruction */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';

export default {
  id: 'nasolacrimal', look: 'real', title: 'The nasolacrimal duct and its obstruction', ch: 'Systemic embryology', sys: 'Head and neck', dur: 44, poster: 0.6,
  cam: [1.8, 0.4, 3.6, 0.3, 0.1, 0], view: keyCam([[0, 1.8, 0.4, 3.6, 0.3, 0.1, 0], [0.24, 2.4, 0.2, 2.6, 0.4, 0.0, 0.3], [0.5, 2.4, 0.0, 2.4, 0.4, -0.1, 0.3], [0.74, 1.8, 0.4, 3.4, 0.3, 0.1, 0], [1, 1.8, 0.4, 3.6, 0.3, 0.1, 0]]),
  steps: [
    [0, 'The nasolacrimal groove', 'In the sixth week the maxillary prominence and the lateral nasal prominence meet along a furrow running from the developing eye to the nose, the nasolacrimal groove.'],
    [0.24, 'A buried cord of cells', 'Ectoderm in the floor of the groove forms a solid cord, which separates from the surface and sinks into the mesenchyme. The cord later canalises: its upper end forms the lacrimal sac and canaliculi near the eye, and its lower end the nasolacrimal duct opening into the inferior meatus of the nose.'],
    [0.5, 'The membrane at the lower end', 'The lower end of the duct is the last part to open, often only around birth. If a membrane, the valve of Hasner, persists there, tears cannot drain: congenital nasolacrimal duct obstruction, seen in up to one in five newborns.'],
    [0.74, 'Watery, sticky eyes', 'The baby has a constantly watery eye with sticky discharge and crusting, but a white eye; pressure over the lacrimal sac may express mucus. Massage over the sac helps, and most open by the first birthday. Persistent cases are treated by probing the duct. If the groove fails to close completely, an oblique facial cleft results.'],
  ],
  build(S) {
    const g = S.root, D = 44, F = face(g, { neck: false, mat: skinMat({ fade: true }) });
    const E = F.eyes[1].position.clone(), N = F.nose.position.clone(), c0 = E.clone().add(V(-0.09, -0.03, -0.04)), c1 = c0.clone().lerp(N, 0.5).add(V(0.03, -0.08, -0.08)), c2 = N.clone().add(V(0.05, -0.13, -0.12)), g0 = c0.clone().add(V(0.02, 0, 0.05)), g1 = c1.clone().add(V(0.02, 0.01, 0.17)), g2 = c2.clone().add(V(0.02, 0, 0.13));
    const sacM = M(0x80c0f0, { em: 0x3070b0, emI: 0.4, fade: true }), duct = tube([c0, c1, c2], 0.022, sacM, 16); g.add(duct);
    const sac = ellip(sacM, c0, [0.03, 0.05, 0.03]); g.add(sac);
    const grM = M(0xb05050, { fade: true }), gr = tube([g0, g1, g2], 0.012, grM, 12); g.add(gr);
    const mbM = M(0xffe060, { em: 0xc0a020, emI: 0.7, fade: true }), mb = ellip(mbM, c2, [0.025, 0.025, 0.025]); g.add(mb);
    const tear = new Flow(g, [c0, c1, c2, c2.clone().add(V(-0.05, -0.08, 0))], 10, 0x9ad0ff, 0.015, 0.25);
    const ov = dots(g, 8, M(0x9ad0ff, { coat: 1 }), (i, t) => [E.clone().add(V(0.0 + 0.01 * i, -0.07 - 0.06 * i, 0.06)), 0.02 * win(t, 0.56, 0.9)]);
    S.lab('Nasolacrimal groove', () => g1, 0.02, 0.24, [44, 10]);
    S.lab('Lacrimal sac', () => sac.position, 0.26, 0.5, [44, -10]);
    S.lab('Nasolacrimal duct to the inferior meatus', c1, 0.3, 0.5, [44, 10]);
    S.lab('Persistent membrane (valve of Hasner)', () => mb.position, 0.5, 0.74, [44, 10]);
    S.lab('Tears overflow onto the cheek', E.clone().add(V(0.02, -0.2, 0.06)), 0.6, 0.9, [-44, 10]);
    return (t) => {
      const s = t * D; setOp(F.sk, 1 - 0.42 * ss(t, 0.22, 0.3)); setOp(grM, 1 - ss(t, 0.22, 0.32)); setOp(sacM, ss(t, 0.24, 0.34)); setOp(mbM, win(t, 0.5, 0.86)); tear.update(s, ss(t, 0.3, 0.36) * (1 - 0.8 * win(t, 0.5, 0.86))); ov.set(t);
    };
  },
};
