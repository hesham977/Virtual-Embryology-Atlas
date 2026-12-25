/* ---------- 245. Melanocyte migration: piebaldism and Waardenburg syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e25';
import { R, dots, face, torso, torsoPt, skinMat } from './_kit.js?v=e25';

export default {
  id: 'piebald', look: 'real', title: 'Melanocyte migration: piebaldism and Waardenburg syndrome', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 46, poster: 0.5,
  cam: [0.6, 1.0, 8.4, 0, 0.6, 0], view: keyCam([[0, 0.6, 1.0, 8.4, 0, 0.6, 0], [0.24, -4.2, 1.6, -5.2, 0, 0.6, 0], [0.5, 0.4, 0.8, 7.2, 0, 0.4, 0], [0.74, 1.6, 2.6, 3.4, 0.1, 2.4, 0], [1, 0.6, 1.0, 8.4, 0, 0.6, 0]]),
  steps: [
    [0, 'Melanoblasts from the neural crest', 'Pigment cells come from neural crest cells. In the trunk, melanoblasts leave the crest later than other crest cells and take a dorsolateral route, between the dermomyotome and the surface ectoderm.'],
    [0.24, 'A long journey', 'They migrate around the body wall and down the limbs, multiplying as they go, and enter the epidermis and hair follicles. Their survival and migration depend on the KIT receptor and its ligand, and on transcription factors including PAX3, SOX10 and MITF. Cells must travel furthest to reach the ventral midline and the forehead.'],
    [0.5, 'Piebaldism', 'In piebaldism, a dominant KIT mutation, too few melanoblasts complete the journey. There are stable, sharply defined white patches on the forehead, with a white forelock, and on the front of the trunk and the limbs, while the back is pigmented. The patches are present at birth and do not change.'],
    [0.74, 'Waardenburg syndrome', 'Waardenburg syndrome, from mutations in PAX3, MITF, SOX10 and other genes, adds absent melanocytes in the inner ear: melanocytes in the stria vascularis are needed for hearing, so there is congenital deafness, with a white forelock and different coloured or bright blue irises. Some types include Hirschsprung disease, another neural crest disorder.'],
  ],
  build(S) {
    const g = S.root, D = 46, K = 0.9;
    const TG = new THREE.Group(); TG.scale.setScalar(K); g.add(TG); torso(TG, { mat: skinMat({ c: 0xf2dccc }) });
    const HG = new THREE.Group(); HG.position.y = 2.3; HG.scale.setScalar(0.62); g.add(HG); const F = face(HG, { mat: skinMat({ c: 0xf2dccc }) });
    const hM = M(0x2a1a10, { rough: 0.8, bump: 0.6 }), cap = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, 1.3), hM); cap.position.y = 0.24; cap.scale.set(0.83, 0.98, 0.92); cap.rotation.x = -0.12; HG.add(cap);
    const flM = M(0xf4f0e8, { rough: 0.8, bump: 0.6, fade: true }), fl = new THREE.Mesh(new THREE.SphereGeometry(1.01, 24, 12, Math.PI * 0.42, Math.PI * 0.16, 0.3, 0.9), flM); fl.position.y = 0.24; fl.scale.set(0.83, 0.98, 0.92); fl.rotation.x = -0.12; HG.add(fl);
    const ntM = M(0xe0c8b8, { bump: 0.4, fade: true }), nt = tube([V(0, 1.6, -0.75), V(0, -1.2, -0.75)], 0.16, ntM, 10); g.add(nt);
    const nM = M(0x5a3020, { bump: 0.3 }), N = 520;
    const mc = dots(g, N, nM, (i, t) => {
      const y = -1.35 + 3.0 * R(i), side = i % 2 ? 1 : -1, goal = Math.PI * Math.sqrt(R(i + 11)), start = 0.04 + 0.22 * R(i + 23);
      const pie = ss(t, 0.48, 0.56) * (1 - ss(t, 0.9, 0.98)), lim = Math.PI * 0.62 * pie;
      const k = ss(t, start, start + 0.28), a = Math.PI - (Math.PI - Math.max(goal, lim)) * k;
      return [torsoPt(y, side * Math.min(Math.PI, a), 1.005).multiplyScalar(K), 0.03 * ss(t, start - 0.02, start)];
    });
    const coM = M(0xf0d0a0, { em: 0xa08040, emI: 0.4, fade: true }), coch = new THREE.Mesh(new THREE.TorusKnotGeometry(0.06, 0.02, 40, 8, 2, 3), coM); coch.position.set(0.42, 2.37, 0); g.add(coch);
    S.lab('Neural crest: melanoblasts leave the dorsal neural tube', V(0, 1.2, -0.8), 0.02, 0.26, [-44, -10]);
    S.lab('Dorsolateral migration around the body', () => torsoPt(0.4, 1.4).multiplyScalar(K), 0.2, 0.5, [44, -10]);
    S.lab('Ventral midline left unpigmented', () => torsoPt(0.2, 0).multiplyScalar(K), 0.52, 0.74, [44, 10]);
    S.lab('White forelock', V(0, 2.9, 0.35), 0.54, 0.9, [-44, -10]);
    S.lab('Waardenburg: inner-ear melanocytes missing, deafness', () => coch.position, 0.76, 1, [44, -10]);
    S.lab('Heterochromia of the irises', V(-0.12, 2.47, 0.42), 0.8, 1, [-44, 10]);
    const ir = F.eyes[0].children[1];
    return (t) => { mc.set(t); setOp(flM, ss(t, 0.5, 0.58)); setOp(ntM, 1 - ss(t, 0.3, 0.5)); setOp(coM, ss(t, 0.76, 0.82)); ir.material.color.set(t > 0.78 ? 0x4a8ad0 : 0x3a2618); };
  },
};
