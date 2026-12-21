/* ---------- 245. Melanocyte migration: piebaldism and Waardenburg syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';
import { R, dots } from './_kit.js?v=e16';

export default {
  id: 'piebald', look: 'real', title: 'Melanocyte migration: piebaldism and Waardenburg syndrome', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 46, poster: 0.5,
  cam: [0.4, 1.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 1.4, 6.2, 0, 0, 0], [0.24, 2.6, 2.0, 4.2, 0, 0.4, 0], [0.5, 0.2, -1.2, 5.8, 0, -0.2, 0], [0.74, 0.4, 1.4, 6.0, 0, 0, 0], [1, 0.4, 1.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Melanoblasts from the neural crest', 'Pigment cells come from neural crest cells. In the trunk, melanoblasts leave the crest later than other crest cells and take a dorsolateral route, between the dermomyotome and the surface ectoderm.'],
    [0.24, 'A long journey', 'They migrate around the body wall and down the limbs, multiplying as they go, and enter the epidermis and hair follicles. Their survival and migration depend on the KIT receptor and its ligand, and on transcription factors including PAX3, SOX10 and MITF. Cells must travel furthest to reach the ventral midline and the forehead.'],
    [0.5, 'Piebaldism', 'In piebaldism, a dominant KIT mutation, too few melanoblasts complete the journey. There are stable, sharply defined white patches on the forehead, with a white forelock, and on the front of the trunk and the limbs, while the back is pigmented. The patches are present at birth and do not change.'],
    [0.74, 'Waardenburg syndrome', 'Waardenburg syndrome, from mutations in PAX3, MITF, SOX10 and other genes, adds absent melanocytes in the inner ear: melanocytes in the stria vascularis are needed for hearing, so there is congenital deafness, with a white forelock and different coloured or bright blue irises. Some types include Hirschsprung disease, another neural crest disorder.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const bdM = M(0xf2dccc, { bump: 0.4 }), body = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.2, 48, 1, true), bdM); body.material.side = THREE.DoubleSide; g.add(body);
    const ntM = M(0xe0c8b8, { bump: 0.4 }), nt = tube([V(0, 1.6, -0.7), V(0, -1.6, -0.7)], 0.22, ntM, 10); g.add(nt);
    const nM = M(0x5a3020, { bump: 0.3 }), N = 240;
    const mc = dots(g, N, nM, (i, t) => {
      const y = -1.5 + 3.0 * R(i), side = i % 2 ? 1 : -1, goal = R(i + 11) * Math.PI, start = 0.04 + 0.2 * R(i + 23);
      const pie = ss(t, 0.48, 0.56) * (1 - ss(t, 0.9, 0.98)), lim = Math.PI * (1 - 0.45 * pie) * (R(i + 37) < 0.85 ? 1 : 1);
      const a = Math.min(goal, lim) * ss(t, start, start + 0.3), ang = -Math.PI / 2 + side * a;
      return [V(1.12 * Math.cos(ang), y, 1.12 * Math.sin(ang)), 0.06 * ss(t, start - 0.02, start)];
    });
    S.lab('Neural crest: melanoblasts', V(0, 1.2, -0.9), 0.02, 0.26, [-44, -10]);
    S.lab('Dorsolateral migration around the body', V(1.1, 0.2, 0.2), 0.2, 0.5, [44, -10]);
    S.lab('Ventral midline left unpigmented', V(0, 0.0, 1.12), 0.52, 0.74, [44, 10]);
    S.lab('Inner ear melanocytes: deafness', V(0, 1.6, 0.4), 0.76, 1, [-44, -10]);
    return (t) => { mc.set(t); };
  },
};
