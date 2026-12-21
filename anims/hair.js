/* ---------- 125. Hair, glands and nails */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e15';

export default {
  id: 'hair', look: 'real', title: 'Development of hair follicles, sebaceous and sweat glands and nails', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.5,
  cam: [2.4, 0.4, 4.4, 0, -0.4, 0], view: keyCam([[0, 2.4, 0.6, 4.4, 0, -0.2, 0], [0.22, 2.0, 0.0, 3.6, -0.4, -0.8, 0], [0.42, 2.6, 0.2, 3.8, 0.4, -0.6, 0], [0.62, 2.0, 0.0, 3.6, 1.2, -0.8, 0], [0.82, 3.4, 1.8, 3.2, 0, -0.2, 0], [1, 2.4, 0.6, 4.4, 0, -0.2, 0]]),
  steps: [
    [0, 'The hair bud', 'Hair follicles begin in weeks 9 to 12 as solid buds of epidermis that grow down into the dermis. The deep end of each bud widens into a hair bulb, invaginated by a dermal papilla of mesenchyme.'],
    [0.22, 'The hair shaft', 'Epithelial cells of the bulb over the papilla form the germinal matrix, which produces the hair shaft as it keratinises. The first fine hairs, lanugo, appear around week 12 and are mostly shed before birth. Melanoblasts in the bulb give the hair its colour.'],
    [0.42, 'Sebaceous glands and arrector pili', 'Sebaceous glands bud from the side of each follicle and secrete sebum, which forms part of the vernix caseosa. A small band of smooth muscle from the dermis, the arrector pili, attaches to the follicle.'],
    [0.62, 'Sweat glands', 'Eccrine sweat glands grow as solid buds from the epidermis into the dermis, coil at their ends and then hollow out. Apocrine glands, in the axilla and groin, develop from hair follicles and open into them.'],
    [0.82, 'Nails', 'Nails form at the tips of the digits from week 10 as nail fields, which migrate to the dorsal surface and are surrounded by nail folds. The nail plate grows from the proximal fold and reaches the fingertip by about week 32, later on the toes, a sign used to judge prematurity.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ep = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 2), M(0xe8b8a0, { bump: 0.6 })); ep.position.y = 0.4; g.add(ep);
    const der = new THREE.Mesh(new THREE.BoxGeometry(4, 2.4, 2), M(0xe8c0b0, { bump: 0.9, op: 0.45, fade: true })); der.position.y = -0.95; g.add(der);
    const fM = M(0xe0a890, { bump: 0.4 }), fol = tube([V(-0.4, 0.3, 0), V(-0.45, -0.6, 0), V(-0.5, -1.5, 0)], 0.16, fM, 16); g.add(fol);
    const bulb = ellip(fM, V(-0.5, -1.55, 0), [0.26, 0.22, 0.26]), pap = ellip(M(0xc06a6a, { bump: 0.6 }), V(-0.5, -1.62, 0), [0.12, 0.12, 0.12]); g.add(bulb, pap);
    const shM = M(0x3a2414, { bump: 0.2, fade: true }), sh = tube([V(-0.5, -1.45, 0), V(-0.45, 0.4, 0), V(-0.3, 1.6, 0.1)], 0.045, shM, 20); g.add(sh);
    const sgM = M(0xf0d878, { bump: 0.6, fade: true }), sg = ellip(sgM, V(-0.25, -0.35, 0), [0.14, 0.2, 0.14]); g.add(sg);
    const apM = M(0xb04a4e, { bump: 0.4, fade: true }), ap = tube([V(-0.4, -0.9, 0.05), V(0.2, -0.4, 0.05), V(0.6, 0.15, 0.05)], 0.035, apM, 12); g.add(ap);
    const swM = M(0xd8e8f0, { bump: 0.3, fade: true }), swp = []; for (let i = 0; i <= 30; i++) { const u = i / 30; swp.push(i < 14 ? V(1.2, 0.3 - u * 3.2, 0) : V(1.2 + 0.2 * Math.cos(u * 30), -1.3 - 0.05 * i + 0.7, 0.2 * Math.sin(u * 30))); }
    const sw = tube(swp, 0.05, swM, 80); g.add(sw);
    const nM = M(0xf0e8e0, { coat: 1, rough: 0.2, fade: true }), nail = ellip(nM, V(0, 1.6, 0.9), [0.5, 0.05, 0.7]); g.add(nail);
    S.lab('Hair bud grows into the dermis', V(-0.5, -0.6, 0.3), 0.02, 0.22, [-44, 0]);
    S.lab('Dermal papilla', V(-0.5, -1.65, 0.3), 0.04, 0.42, [-44, 10]);
    S.lab('Hair shaft', V(-0.35, 1.0, 0.2), 0.24, 0.42, [-44, -10]);
    S.lab('Sebaceous gland', V(-0.25, -0.35, 0.3), 0.44, 0.62, [44, -10]);
    S.lab('Arrector pili muscle', V(0.2, -0.4, 0.2), 0.46, 0.62, [44, 10]);
    S.lab('Eccrine sweat gland', V(1.3, -1.0, 0.3), 0.64, 0.82, [44, 10]);
    S.lab('Nail plate', V(0.4, 1.6, 1.0), 0.84, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.02, 0.18); fol.scale.set(1, gr + 0.001, 1); fol.position.y = 0.3 * (1 - gr); bulb.visible = pap.visible = gr > 0.8;
      setOp(shM, ss(t, 0.22, 0.32)); setOp(sgM, ss(t, 0.42, 0.5)); setOp(apM, ss(t, 0.44, 0.52)); setOp(swM, ss(t, 0.62, 0.7)); setOp(nM, ss(t, 0.82, 0.88));
    };
  },
};
