/* ---------- 143. The salivary glands */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e20';

export default {
  id: 'salivary', look: 'real', title: 'Development of the salivary glands', ch: 'Systemic embryology', sys: 'Head and neck', dur: 42, poster: 0.7,
  cam: [3.4, 0.4, 4.2, 0, 0, 0], view: keyCam([[0, 3.4, 0.4, 4.2, 0, 0, 0], [0.24, 3.8, 0.6, 2.6, 0.6, 0.6, -0.2], [0.48, 3.2, -0.4, 3.4, 0.2, -0.6, 0.2], [0.72, 3.4, 0.4, 4.2, 0, 0, 0], [1, 3.4, 0.4, 4.2, 0, 0, 0]]),
  steps: [
    [0, 'Buds from the mouth', 'The salivary glands begin in weeks 6 to 8 as solid buds of the oral epithelium that grow into the underlying mesenchyme. The buds branch repeatedly, then canalise to form ducts, and their ends become secretory acini.'],
    [0.24, 'The parotid gland', 'The parotid gland is the first to appear. It develops from ectoderm near the angle of the mouth and grows back toward the ear, where branches of the facial nerve become embedded within it. Its duct opens opposite the upper second molar.'],
    [0.48, 'Submandibular and sublingual glands', 'The submandibular gland arises from endoderm in the floor of the mouth beside the tongue, and its duct opens at a papilla beside the frenulum. The sublingual glands appear later as several small buds whose many short ducts open along the floor of the mouth.'],
    [0.72, 'Clinical relevance', 'A blocked sublingual duct can form a ranula, a bluish cyst in the floor of the mouth. Because the facial nerve runs through the parotid, it is carefully preserved during parotid surgery. Secretion begins around week 18.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const head = ellip(M(0xe3a88e, { bump: 0.4, op: 0.3, fade: true }), V(0, 0.3, 0), [1.2, 1.5, 1.3]); g.add(head);
    const mouth = ellip(M(0xc87068, { bump: 0.5 }), V(0, -0.3, 0.9), [0.55, 0.12, 0.35]); g.add(mouth);
    const tongue = ellip(M(0xd07878, { bump: 0.7 }), V(0, -0.45, 0.6), [0.35, 0.12, 0.5]); g.add(tongue);
    const gl = (c) => M(c, { bump: 1.0 });
    const par = ellip(gl(0xe8c890), V(1.05, 0.0, -0.1), [0.25, 0.45, 0.3]), sm = ellip(gl(0xe0b880), V(0.7, -0.95, 0.2), [0.3, 0.2, 0.3]), sl = ellip(gl(0xe8d0a0), V(0.3, -0.65, 0.75), [0.2, 0.08, 0.22]); g.add(par, sm, sl);
    const dm = M(0xf4f0e0, {}), pd = tube([V(1.0, 0.05, 0.2), V(0.9, -0.05, 0.6), V(0.55, -0.15, 0.95)], 0.025, dm, 16), sd = tube([V(0.6, -0.9, 0.35), V(0.3, -0.62, 0.7), V(0.05, -0.55, 1.0)], 0.025, dm, 16); g.add(pd, sd);
    const nM = M(0xf4e8a0, { fade: true }), fn = [0, 1, 2].map(i => { const m = tube([V(1.0, 0.3, -0.5), V(1.15, 0.2 - i * 0.2, 0.0), V(1.0, 0.4 - i * 0.4, 0.6)], 0.018, nM, 16); g.add(m); return m; });
    const raM = M(0x9ab8e0, { coat: 1, op: 0.85, fade: true }), ra = ellip(raM, V(0.25, -0.55, 0.85), [0.15, 0.1, 0.15]); g.add(ra);
    S.lab('Parotid gland', V(1.1, 0.2, 0.1), 0.2, 1, [44, -10]);
    S.lab('Parotid duct', V(0.9, -0.05, 0.6), 0.26, 0.48, [44, 10]);
    S.lab('Facial nerve branches', V(1.15, 0.0, 0.0), 0.3, 0.48, [44, 20]);
    S.lab('Submandibular gland', V(0.7, -0.95, 0.4), 0.48, 1, [44, 10]);
    S.lab('Sublingual gland', V(0.3, -0.65, 0.9), 0.5, 0.72, [44, 20]);
    S.lab('Ranula', V(0.25, -0.55, 0.95), 0.74, 1, [-44, 10]);
    return (t) => {
      const bp = ss(t, 0.02, 0.3), bs = ss(t, 0.4, 0.6), bl = ss(t, 0.5, 0.66);
      par.scale.set(0.25 * bp + 0.01, 0.45 * bp + 0.01, 0.3 * bp + 0.01); pd.visible = bp > 0.6;
      sm.scale.set(0.3 * bs + 0.01, 0.2 * bs + 0.01, 0.3 * bs + 0.01); sd.visible = bs > 0.6; sl.scale.set(0.2 * bl + 0.01, 0.08 * bl + 0.01, 0.22 * bl + 0.01);
      setOp(head.material, 0.25); setOp(nM, ss(t, 0.28, 0.34)); setOp(raM, ss(t, 0.72, 0.78) * 0.85);
    };
  },
};
