/* ---------- 159. Olfactory system and Kallmann syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e29';

export default {
  id: 'kallmann', look: 'real', title: 'The olfactory placode, GnRH neurons and Kallmann syndrome', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.6,
  cam: [2.4, 0.3, 1.2, 0.1, 0.15, 0.3], view: keyCam([[0, 2.4, 0.3, 1.3, 0.1, 0.1, 0.5], [0.24, 2.2, 0.4, 0.9, 0.1, 0.2, 0.3], [0.5, 2.4, 0.3, 1.0, 0.1, 0.15, 0.3], [0.74, 2.4, 0.3, 1.2, 0.1, 0.15, 0.3], [1, 2.4, 0.3, 1.2, 0.1, 0.15, 0.3]]),
  steps: [
    [0, 'The olfactory placode', 'The nasal placodes on the front of the head sink to form nasal pits. Cells in their roof become olfactory receptor neurons, whose axons grow through the future cribriform plate to the olfactory bulb, an outgrowth of the forebrain.'],
    [0.24, 'GnRH neurons travel with them', 'Neurons that make gonadotropin-releasing hormone, GnRH, are also born in the olfactory placode. They migrate along the olfactory nerve fibres into the forebrain and settle in the hypothalamus.'],
    [0.5, 'Kallmann syndrome', 'If the olfactory axons fail to reach the brain, the GnRH neurons cannot migrate either. The result is Kallmann syndrome: an absent sense of smell, anosmia, together with hypogonadotropic hypogonadism, a failure of puberty because the pituitary receives no GnRH signal.'],
    [0.74, 'Diagnosis and treatment', 'It is more common in males and is often recognised when puberty is delayed; asking about smell is a key clue, and MRI may show absent olfactory bulbs. Hormone replacement induces puberty, and pulsatile GnRH or gonadotropins can restore fertility.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const br = ellip(M(0xe8c0b0, { bump: 0.4, op: 0.6, fade: true }), V(0, 0.8, -0.4), [1.0, 0.8, 1.1]); g.add(br);
    const bulbM = M(0xe8d0b8, { bump: 0.4, fade: true }), bulb = ellip(bulbM, V(0.15, 0.25, 0.7), [0.1, 0.06, 0.22]); g.add(bulb);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.5), M(0xeadfcf, { rough: 0.5 })); plate.position.set(0.15, 0.1, 0.75); g.add(plate);
    const epi = ellip(M(0xd89a8a, { bump: 0.5 }), V(0.15, -0.25, 0.85), [0.2, 0.1, 0.3]); g.add(epi);
    const nM = M(0xf4e8a0, { em: 0xa09040, emI: 0.4, fade: true }), nerves = [...Array(5)].map((_, i) => { const m = tube([V(0.1 + i * 0.03, -0.2, 0.7 + i * 0.06), V(0.12 + i * 0.02, 0.1, 0.72 + i * 0.05), V(0.14, 0.22, 0.75 + i * 0.03)], 0.012, nM, 10); g.add(m); return m; });
    const hyp = ellip(M(0xc0a0d0, { bump: 0.4 }), V(0, 0.1, -0.3), [0.18, 0.12, 0.15]), pit = ellip(M(0xd0b0e0, { bump: 0.4 }), V(0, -0.15, -0.35), [0.1, 0.08, 0.08]); g.add(hyp, pit);
    const N = 16, gn = new THREE.InstancedMesh(SPHs, M(0x80ffa0, { em: 0x40c060, emI: 0.6, fade: true }), N); g.add(gn); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const path = new THREE.CatmullRomCurve3([V(0.15, -0.25, 0.85), V(0.15, 0.15, 0.75), V(0.1, 0.35, 0.4), V(0.02, 0.2, 0.0), V(0, 0.12, -0.25)]);
    S.lab('Olfactory epithelium (placode)', V(0.15, -0.3, 1.0), 0.02, 0.5, [44, 10]);
    S.lab('Olfactory bulb', V(0.15, 0.3, 0.8), 0.02, 0.5, [44, -10]);
    S.lab('GnRH neurons migrating', V(0.1, 0.35, 0.4), 0.26, 0.5, [44, -20]);
    S.lab('Hypothalamus and pituitary', V(0, 0.0, -0.3), 0.26, 1, [-44, 10]);
    S.lab('No bulb, no migration', V(0.15, 0.2, 0.8), 0.52, 1, [44, -10]);
    return (t) => {
      const s = t * D, k = ss(t, 0.5, 0.58);
      setOp(br.material, 0.6); setOp(nM, ss(t, 0.06, 0.18) * (1 - k)); setOp(bulbM, 1 - 0.85 * k); setOp(gn.material, ss(t, 0.22, 0.28));
      for (let i = 0; i < N; i++) { const lim = k > 0.5 ? 0.15 : 1, u = Math.min(lim, ((i / N) * 0.9 + ss(t, 0.24, 0.48) * 0.9)) ; sc.setScalar(0.03); gn.setMatrixAt(i, m4.compose(path.getPointAt(Math.min(1, Math.max(0, u - (i / N) * 0.0))), q, sc)); } gn.instanceMatrix.needsUpdate = true;
    };
  },
};
