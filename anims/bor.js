/* ---------- 195. Branchio-oto-renal syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e20';
import { face, torso, skinMat } from './_kit.js?v=e20';

export default {
  id: 'bor', look: 'real', title: 'Branchio-oto-renal syndrome: why ear pits and kidneys go together', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.62,
  cam: [3.0, -0.8, 8.6, 0, -1.5, 0], view: keyCam([[0, 3.0, -0.8, 8.6, 0, -1.5, 0], [0.26, 2.4, 0.3, 3.2, 0.4, -0.3, 0], [0.5, 2.2, -1.6, 4.4, 0.1, -2.2, 0], [0.74, 1.6, -2.2, 4.0, 0, -2.6, 0], [1, 3.0, -0.8, 8.6, 0, -1.5, 0]]),
  steps: [
    [0, 'Shared developmental genes', 'Some genes act in several organs at once. EYA1 and SIX1 work together in the pharyngeal arches, the developing ear and the metanephric kidney, so a mutation can affect all three.'],
    [0.26, 'Branchial and ear features', 'Branchio-oto-renal syndrome causes preauricular pits or tags, branchial cysts or fistulas in the neck from remnants of the pharyngeal clefts, and malformed outer, middle or inner ears with hearing loss, which may be conductive, sensorineural or mixed.'],
    [0.5, 'Kidney anomalies', 'The kidneys may be small, dysplastic, malpositioned or absent, and range from mild changes to renal failure.'],
    [0.74, 'Clinical lesson', 'Because the ear and kidney share developmental signals, a child with ear malformations or preauricular pits together with hearing loss, a branchial anomaly or a family history should have a hearing test and renal ultrasound. It is inherited as an autosomal dominant trait with variable expression.'],
  ],
  build(S) {
    const g = S.root, D = 42, F = face(g);
    const TG = new THREE.Group(); TG.scale.setScalar(0.72); TG.position.y = -2.35; g.add(TG);
    const T = torso(TG, { mat: skinMat({ op: 0.5, fade: true, c: 0xf0c4ac }), arms: false });
    const pitM = M(0x4a1a1a, {}), pit = ellip(pitM, V(0, 0, 0), [0.022, 0.03, 0.02]); pit.position.copy(F.ears[1].position).add(V(-0.02, 0.02, 0.2)); g.add(pit);
    const fisM = M(0x4a1a1a, { fade: true }), fis = ellip(fisM, V(0.3, -0.95, 0.16), [0.02, 0.03, 0.02]); g.add(fis);
    const trM = M(0xf0c8a0, { fade: true, op: 0.8 }), tract = tube([V(0.3, -0.95, 0.12), V(0.25, -0.6, 0.0), V(0.15, -0.35, -0.05)], 0.018, trM, 12); g.add(tract);
    const coch = new THREE.Mesh(new THREE.TorusKnotGeometry(0.06, 0.02, 40, 8, 2, 3), M(0xf0d0a0, { em: 0xa08040, emI: 0.3, fade: true })); coch.position.copy(F.ears[1].position).add(V(-0.18, 0, 0.0)); g.add(coch);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kid = [-1, 1].map(sd => { const m = ellip(kM, V(sd * 0.38, -2.5, -0.05), [0.17, 0.28, 0.13]); g.add(m); return m; });
    const uM = M(0xe0bf9c, { fade: true }), ur = [-1, 1].map(sd => { const m = tube([V(sd * 0.3, -2.75, 0.0), V(sd * 0.2, -3.2, 0.05), V(sd * 0.08, -3.4, 0.1)], 0.025, uM, 10); g.add(m); return m; });
    S.lab('Second pharyngeal arch and cleft', V(0.35, -0.7, 0.3), 0.02, 0.26, [44, 10]);
    S.lab('Preauricular pit', () => pit.position, 0.26, 0.5, [44, -10]);
    S.lab('Branchial fistula on the lower neck', () => fis.position, 0.28, 0.5, [44, 10]);
    S.lab('Inner ear: hearing loss', () => coch.position, 0.3, 0.5, [-44, -30]);
    S.lab('Small, dysplastic kidneys', () => kid[1].position, 0.5, 0.74, [44, 10]);
    return (t) => {
      setOp(F.sk, 1); setOp(T.mat, 0.5); setOp(fisM, ss(t, 0.26, 0.32)); setOp(trM, 0.8 * win(t, 0.02, 0.5)); setOp(coch.material, ss(t, 0.28, 0.34)); setOp(kM, ss(t, 0.48, 0.54)); setOp(uM, ss(t, 0.48, 0.54));
      kid.forEach((m, i) => m.scale.set(0.17 * (i ? 0.7 : 1), 0.28 * (i ? 0.65 : 1), 0.13));
    };
  },
};
