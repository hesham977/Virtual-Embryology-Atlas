/* ---------- 297. X-inactivation and dosage compensation */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'xinact', look: 'real', title: 'X-inactivation and dosage compensation', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.6,
  cam: [0.4, 0.8, 5.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 5.6, 0, 0, 0], [0.24, 0.4, 0.6, 3.6, -0.8, 0.2, 0], [0.5, 0.4, 0.8, 5.0, 0, 0, 0], [0.74, 0.4, 1.0, 5.4, 1.0, 0, 0], [1, 0.4, 0.8, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'One X is silenced', 'Female cells carry two X chromosomes but use only one. Early in development, around the time of implantation, each cell of the embryo proper silences one X at random. The XIST RNA coats the chosen chromosome, which condenses into a Barr body at the edge of the nucleus.'],
    [0.24, 'The choice is inherited', 'Once a cell has silenced its maternal or paternal X, all its descendants keep the same choice. A female is therefore a mosaic of patches of cells expressing one X or the other, as seen in the coat of a tortoiseshell cat and in the stripes of some X-linked skin disorders, which follow the lines of Blaschko.'],
    [0.5, 'Why carrier females are usually well', 'Because about half the cells express the normal X, female carriers of X-linked recessive conditions such as haemophilia or Duchenne muscular dystrophy are usually unaffected or mildly affected. If inactivation happens to be skewed toward the normal X being silenced, a carrier can show the disease.'],
    [0.74, 'Extra and missing X chromosomes', 'In 47,XXY Klinefelter syndrome and 47,XXX, all X chromosomes but one are inactivated, which is why extra X chromosomes are tolerated. Some genes escape inactivation, however, including those in the pseudoautosomal regions, and their altered dosage explains features of Turner syndrome with a single X and of Klinefelter syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 44, N = 36;
    const cells = [...Array(N)].map((_, i) => { const x = -2.2 + (i % 9) * 0.55, y = -0.9 + Math.floor(i / 9) * 0.6, m = ellip(M(0xf0d8c8, { bump: 0.4 }), V(x, y, 0), [0.25, 0.25, 0.18]); g.add(m); const nu = ellip(M(0xd8c0e0, {}), V(x, y, 0.12), [0.12, 0.12, 0.08]); g.add(nu); const bb = ellip(M(0x6a2a80, { em: 0x401060, emI: 0.3 }), V(x + 0.09, y + 0.05, 0.19), [0.035, 0.035, 0.02]); g.add(bb); return { m, bb, mat: R(i * 3 + 1) < 0.5 }; });
    const xsM = [M(0xff7060, { em: 0xc04030, emI: 0.4, fade: true }), M(0x60a0ff, { em: 0x3060c0, emI: 0.4, fade: true })];
    const xs = [0, 1].map(k => { const G = new THREE.Group(); G.position.set(-0.5 + k * 1.0, 1.75, 0.3); g.add(G); [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.5, 4, 8), xsM[k]); c.rotation.z = s * 0.4; G.add(c); }); g.add(G); return G; });
    S.lab('Maternal X and paternal X', V(0, 1.75, 0.3), 0.02, 0.24, [44, -10]);
    S.lab('XIST coats one X: Barr body', () => cells[13].bb.position, 0.06, 0.3, [44, 10]);
    S.lab('Patches of cells use one X or the other', V(-1.1, 0.6, 0.2), 0.26, 0.5, [-44, -10]);
    S.lab('Carrier females usually unaffected', V(0.8, -0.9, 0.2), 0.52, 0.74, [44, 10]);
    S.lab('Extra X chromosomes are inactivated too', V(1.8, 0.0, 0.2), 0.76, 1, [44, -10]);
    return (t) => {
      const r = ss(t, 0.06, 0.2), p = ss(t, 0.26, 0.36), sk = ss(t, 0.52, 0.62) * (1 - ss(t, 0.7, 0.76));
      cells.forEach((c, i) => { c.bb.visible = r > (i % 10) / 10; c.m.material.color.set(p > 0.5 ? ((c.mat || (sk > 0.5 && i % 3 === 0)) ? 0xf8b0a0 : 0xa8c8ff) : 0xf0d8c8); });
      xs.forEach((G, k) => { G.children.forEach(ch => setOp(ch.material, 1 - ss(t, 0.3, 0.4))); });
    };
  },
};
