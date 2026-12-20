/* ---------- 77. Amniotic band sequence */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e12';

export default {
  id: 'amnioband', look: 'real', title: 'Amniotic band sequence', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 40, poster: 0.62,
  cam: [1.0, 0.6, 6.4, 0, 0.4, 0], view: keyCam([[0, 0.6, 1.0, 7.4, 0, 0.6, 0], [0.24, 2.0, 0.6, 5.6, 0.2, 0.6, 0], [0.48, 1.2, 0.4, 4.6, 0.4, 0.8, 0], [0.72, -1.2, 0.6, 5.0, 0.2, 0.8, 0], [1, 0.8, 0.8, 6.6, 0, 0.6, 0]]),
  steps: [
    [0, 'Rupture of the amnion', 'If the amnion tears early in pregnancy, the fetus may come into contact with the chorion, and strands of fibrous tissue, amniotic bands, form from the damaged membrane.'],
    [0.24, 'Bands entangle the limbs', 'The bands can wrap around fingers, limbs or other parts of the fetus. As the fetus grows, a band tightens and cuts into the tissue.'],
    [0.48, 'Constriction and swelling', 'A tight band produces a deep circular constriction ring. The part beyond it swells with obstructed lymph and blood, and digits may be fused at their tips by the band.'],
    [0.72, 'Amputation and other defects', 'If the constriction is severe, the distal part dies and is lost, a congenital amputation. Bands across the face or body can cause clefts and wall defects. The pattern is asymmetrical and does not follow embryological lines, which helps to distinguish it from genetic malformations. Constriction rings are released surgically.'],
  ],
  build(S) {
    const g = S.root, D = 40;
    const amM = M(0xcfe0ec, { op: 0.1, fade: true, side: THREE.DoubleSide, rough: 0.2, coat: 1 }), am = new THREE.Mesh(new THREE.SphereGeometry(4.2, 48, 32, 0, Math.PI * 1.7), amM); g.add(am);
    const sk = M(0xe3a88e, { bump: 0.4 });
    const arm = new THREE.Mesh(new THREE.BufferGeometry(), sk), dist = new THREE.Mesh(new THREE.BufferGeometry(), sk); g.add(arm, dist);
    const handM = M(0xe3a88e, { bump: 0.4, fade: true }), hand = ellip(handM, V(0.7, 1.75, 0.0), [0.32, 0.38, 0.14]); g.add(hand);
    const fingM = M(0xe3a88e, { bump: 0.4, fade: true }), fing = [0, 1, 2, 3].map(i => { const f = tube([V(0.52 + i * 0.12, 2.05, 0), V(0.52 + i * 0.12, 2.5, 0.02)], 0.055, fingM, 8); g.add(f); return f; });
    const bdM = M(0xf2ece0, { bump: 0.2, fade: true }), band = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.035, 10, 40), bdM); band.position.set(0.45, 0.9, 0); band.rotation.set(Math.PI / 2, 0, -0.35); g.add(band);
    const str = tube([V(0.45, 0.9, 0.25), V(1.4, 1.6, 0.8), V(2.2, 2.0, 1.2)], 0.025, bdM, 20), str2 = tube([V(0.6, 0.95, -0.2), V(1.8, 0.4, -1.4), V(2.4, 0.0, -1.8)], 0.02, bdM, 20); g.add(str, str2);
    const body = ellip(sk, V(-0.8, -0.8, 0), [0.8, 1.1, 0.6]); g.add(body);
    S.lab('Torn amnion', V(2.4, 1.6, 1.2), 0.02, 0.24, [44, -10]);
    S.lab('Fibrous amniotic band', V(1.4, 1.6, 0.8), 0.2, 0.48, [44, -10]);
    S.lab('Constriction ring', V(0.45, 0.9, 0.25), 0.5, 0.72, [44, 10]);
    S.lab('Distal swelling', V(0.7, 1.4, 0.3), 0.52, 0.72, [-44, -10]);
    S.lab('Congenital amputation', V(0.5, 1.1, 0.3), 0.76, 1, [44, -10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), wrap = ss(t, 0.24, 0.36), tight = ss(t, 0.48, 0.6), amp = ss(t, 0.74, 0.86);
      if (key !== last) {
        last = key; const pinch = 0.2 * (1 - 0.55 * tight);
        reTube(arm, [V(-0.4, -0.2, 0), V(0.15, 0.4, 0), V(0.42, 0.82, 0), V(0.45, 0.9, 0)], 0.2, 20);
        reTube(dist, [V(0.45, 0.9, 0), V(0.48, 0.96, 0), V(0.6, 1.3, 0), V(0.7, 1.6, 0)], Math.max(0.001, (0.2 + 0.08 * tight) * (1 - amp)), 20);
        band.scale.setScalar(lerp(1.3, 1.0 - 0.55 * tight, wrap) * 1);
      }
      setOp(bdM, ss(t, 0.02, 0.1)); setOp(handM, 1 - amp); setOp(fingM, 1 - amp); hand.scale.set(0.32 * (1 + 0.15 * tight), 0.38, 0.14 * (1 + 0.3 * tight));
    };
  },
};
