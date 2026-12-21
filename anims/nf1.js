/* ---------- 199. Neurofibromatosis type 1 */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'nf1', look: 'real', title: 'Neurofibromatosis type 1: a disorder of neural crest derivatives', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 5.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 5.6, 0, 0.2, 0], [0.26, 0.4, 0.6, 3.6, 0.3, 0.2, 0], [0.5, 1.4, 0.6, 3.6, 0.4, -0.2, 0], [0.74, 0.4, 1.0, 4.0, 0, 1.4, 0], [1, 0.4, 0.6, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Neural crest derivatives', 'Melanocytes and the Schwann cells of peripheral nerves both come from the neural crest. Neurofibromatosis type 1 affects both, because the NF1 gene, encoding neurofibromin, normally restrains cell growth in these lineages.'],
    [0.26, 'Café-au-lait macules and freckling', 'The earliest sign, in infancy, is multiple light-brown café-au-lait macules, six or more being a diagnostic criterion, followed by freckling in the armpits and groin.'],
    [0.5, 'Neurofibromas', 'From late childhood, soft benign tumours of nerve sheath cells, neurofibromas, appear in the skin. Plexiform neurofibromas along larger nerves can be disfiguring and occasionally turn malignant.'],
    [0.74, 'Other features', 'Lisch nodules, harmless pigmented spots on the iris, optic gliomas, learning difficulties, scoliosis and bowing of the tibia are common. It is autosomal dominant, but about half of cases are new mutations; children are followed for vision, blood pressure and tumour growth.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = M(0xe3c0a0, { bump: 0.4 });
    const tr = ellip(sk, V(0, 0, 0), [0.9, 1.3, 0.5]); g.add(tr);
    const head = ellip(sk, V(0, 1.75, 0), [0.45, 0.5, 0.45]); g.add(head);
    const cM = M(0xb08860, { fade: true }), cal = [[0.3, 0.6], [-0.4, 0.2], [0.5, -0.5], [-0.2, -0.7], [0.1, 0.0], [-0.55, 0.7]].map(([x, y]) => { const m = ellip(cM, V(x, y, 0.47), [0.14, 0.1, 0.02]); g.add(m); return m; });
    const fM = M(0x9a7050, { fade: true }), frk = [...Array(10)].map((_, i) => { const m = ellip(fM, V(0.75 + 0.03 * Math.sin(i), 0.8 - i * 0.04, 0.15 + 0.03 * Math.cos(i * 2)), [0.015, 0.015, 0.01]); g.add(m); return m; });
    const nM = M(0xe0b0a0, { bump: 0.4, fade: true }), nfs = [[0.2, 0.3], [-0.3, -0.2], [0.45, -0.1], [-0.1, 0.8], [0.0, -0.4], [0.6, 0.4]].map(([x, y]) => { const m = ellip(nM, V(x, y, 0.5), [0.07, 0.07, 0.07]); g.add(m); return m; });
    const eye = ellip(M(0x4a7aa0, { coat: 1 }), V(0.18, 1.8, 0.42), [0.08, 0.08, 0.02]); g.add(eye);
    const lisM = M(0xa08040, { fade: true }), lis = [...Array(5)].map((_, i) => { const m = ellip(lisM, V(0.18 + 0.04 * Math.cos(i * 1.3), 1.8 + 0.04 * Math.sin(i * 1.3), 0.44), [0.01, 0.01, 0.005]); g.add(m); return m; });
    S.lab('Café-au-lait macules', V(0.3, 0.6, 0.55), 0.26, 0.5, [44, -10]);
    S.lab('Axillary freckling', V(0.75, 0.7, 0.2), 0.3, 0.5, [44, -10]);
    S.lab('Cutaneous neurofibromas', V(0.45, -0.1, 0.6), 0.52, 0.74, [44, 10]);
    S.lab('Lisch nodules on the iris', V(0.18, 1.8, 0.46), 0.76, 1, [44, -10]);
    return (t) => { setOp(cM, ss(t, 0.24, 0.3)); setOp(fM, ss(t, 0.3, 0.36)); setOp(nM, ss(t, 0.5, 0.56)); nfs.forEach(m => m.scale.setScalar(0.07 * (0.3 + 0.7 * ss(t, 0.5, 0.66)))); setOp(lisM, ss(t, 0.74, 0.8)); };
  },
};
