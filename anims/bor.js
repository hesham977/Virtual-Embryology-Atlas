/* ---------- 195. Branchio-oto-renal syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';

export default {
  id: 'bor', look: 'real', title: 'Branchio-oto-renal syndrome: why ear pits and kidneys go together', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.62,
  cam: [3.0, 0.4, 4.0, 0, 0.2, 0], view: keyCam([[0, 3.0, 0.4, 4.0, 0, 0.2, 0], [0.26, 2.6, 0.8, 2.6, 0.4, 0.9, 0], [0.5, 3.0, 0.4, 3.0, 0.3, 0.3, 0], [0.74, 2.0, -0.6, 3.6, 0.2, -0.9, 0], [1, 3.0, 0.4, 4.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Shared developmental genes', 'Some genes act in several organs at once. EYA1 and SIX1 work together in the pharyngeal arches, the developing ear and the metanephric kidney, so a mutation can affect all three.'],
    [0.26, 'Branchial and ear features', 'Branchio-oto-renal syndrome causes preauricular pits or tags, branchial cysts or fistulas in the neck from remnants of the pharyngeal clefts, and malformed outer, middle or inner ears with hearing loss, which may be conductive, sensorineural or mixed.'],
    [0.5, 'Kidney anomalies', 'The kidneys may be small, dysplastic, malpositioned or absent, and range from mild changes to renal failure.'],
    [0.74, 'Clinical lesson', 'Because the ear and kidney share developmental signals, a child with ear malformations or preauricular pits together with hearing loss, a branchial anomaly or a family history should have a hearing test and renal ultrasound. It is inherited as an autosomal dominant trait with variable expression.'],
  ],
  build(S) {
    const g = S.root, D = 42, sk = M(0xe3a88e, { bump: 0.4, op: 0.85, fade: true });
    const head = ellip(sk, V(0, 1.0, 0), [0.7, 0.8, 0.75]); g.add(head);
    const neck = tube([V(0, 0.2, 0), V(0, -0.5, 0)], 0.35, sk, 8); g.add(neck);
    const ear = ellip(M(0xd8988a, { bump: 0.5 }), V(0.72, 1.0, -0.05), [0.06, 0.24, 0.16]); g.add(ear);
    const pit = ellip(M(0x502020, {}), V(0.68, 0.95, 0.2), [0.02, 0.03, 0.02]); g.add(pit);
    const fisM = M(0x502020, { fade: true }), fis = ellip(fisM, V(0.32, -0.25, 0.2), [0.02, 0.03, 0.02]); g.add(fis);
    const coch = new THREE.Mesh(new THREE.TorusKnotGeometry(0.08, 0.025, 40, 8, 2, 3), M(0xf0d0a0, { em: 0xa08040, emI: 0.3, fade: true })); coch.position.set(0.55, 1.0, -0.1); g.add(coch);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kid = [-1, 1].map(sd => { const m = ellip(kM, V(sd * 0.45, -1.3, -0.2), [0.22, 0.35, 0.18]); g.add(m); return m; });
    S.lab('Preauricular pit', V(0.68, 0.95, 0.25), 0.26, 0.5, [44, -10]);
    S.lab('Branchial fistula', V(0.32, -0.25, 0.25), 0.28, 0.5, [44, 10]);
    S.lab('Inner ear: hearing loss', V(0.55, 1.0, -0.1), 0.3, 0.5, [44, -30]);
    S.lab('Small, dysplastic kidneys', V(0.45, -1.3, 0), 0.5, 0.74, [44, 10]);
    return (t) => {
      setOp(sk, 0.85 - 0.5 * win(t, 0.28, 0.5)); setOp(fisM, ss(t, 0.26, 0.32)); setOp(coch.material, ss(t, 0.28, 0.34)); setOp(kM, ss(t, 0.48, 0.54));
      kid.forEach((m, i) => m.scale.set(0.22 * (i ? 0.7 : 1), 0.35 * (i ? 0.65 : 1), 0.18));
    };
  },
};
