/* ---------- 185. Infantile haemangioma */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e18';

export default {
  id: 'hemangioma', look: 'real', title: 'Infantile haemangioma: growth and involution', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 42, poster: 0.5,
  cam: [2.4, 1.6, 3.2, 0, 0, 0], view: keyCam([[0, 2.4, 1.6, 3.2, 0, 0, 0], [0.26, 2.0, 1.2, 2.6, 0, 0, 0], [0.5, 2.4, 1.6, 3.2, 0, 0, 0], [0.74, 2.6, 0.6, 2.8, 0, -0.2, 0], [1, 2.4, 1.6, 3.2, 0, 0, 0]]),
  steps: [
    [0, 'A tumour of infancy', 'Infantile haemangioma is the commonest tumour of infancy, affecting several percent of babies, more often girls, premature and low birth weight infants. It is a benign proliferation of endothelial cells resembling placental microvessels.'],
    [0.26, 'Rapid growth', 'Usually absent or faint at birth, it appears in the first weeks and grows quickly over the first 3 to 5 months into a bright red, raised strawberry mark, or a bluish swelling if it lies deeper in the skin.'],
    [0.5, 'Involution', 'Growth then stops, and over several years the lesion slowly involutes: it turns grey, softens and flattens as the vessels are replaced by fibrous and fatty tissue. Most have largely resolved by about age 4, sometimes leaving residual skin changes.'],
    [0.74, 'When to treat', 'Haemangiomas near the eye, airway, nose or lips, ulcerated lesions, large facial lesions that may be part of PHACE syndrome, and multiple lesions with liver involvement need early treatment. Oral propranolol, a beta blocker, is highly effective. Vascular malformations, by contrast, are present at birth and do not involute.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const skin = new THREE.Mesh(new THREE.BoxGeometry(3, 0.4, 2.4), M(0xe3a88e, { bump: 0.5 })); skin.position.y = -0.2; g.add(skin);
    const hM = M(0xd8203a, { bump: 1.2, coat: 0.6 }), hem = new THREE.Mesh(new THREE.SphereGeometry(0.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), hM); g.add(hem);
    const vM = M(0xc0302e, { fade: true }), ves = [...Array(6)].map((_, i) => { const a = i * 1.05; const m = tube([V(0, -0.3, 0), V(Math.cos(a) * 0.4, -0.15, Math.sin(a) * 0.4), V(Math.cos(a) * 0.6, 0.0, Math.sin(a) * 0.6)], 0.025, vM, 10); g.add(m); return m; });
    S.lab('Faint mark at birth', V(0, 0.05, 0.3), 0.02, 0.26, [44, -10]);
    S.lab('Rapid growth: strawberry haemangioma', V(0.3, 0.5, 0.3), 0.28, 0.5, [44, -10]);
    S.lab('Involution: grey, flatter', V(0.3, 0.3, 0.3), 0.52, 0.74, [44, -10]);
    S.lab('Propranolol shrinks it', V(0.3, 0.3, 0.3), 0.76, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.26, 0.42), inv = ss(t, 0.5, 0.7) + ss(t, 0.76, 0.86) * 0.3;
      const h = Math.max(0.05, lerp(0.05, 1, gr) * (1 - 0.75 * Math.min(1, inv))); hem.scale.set(lerp(0.6, 1, gr), h, lerp(0.6, 1, gr));
      hM.color.set(new THREE.Color(0xd8203a).lerp(new THREE.Color(0xc0a0a0), Math.min(1, inv))); setOp(vM, win(t, 0.26, 0.5));
    };
  },
};
