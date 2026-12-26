/* ---------- 163. Somite formation and the segmentation clock */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e34';

export default {
  id: 'somites', look: 'real', title: 'Somite formation: the segmentation clock and vertebral segmentation defects', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.62,
  cam: [0.4, 4.6, 2.0, 0, 0, 0], view: keyCam([[0, 0.4, 4.6, 2.0, 0, 0, 0], [0.22, 0.6, 3.8, 1.6, 0, 0, 0.6], [0.44, 0.4, 3.4, 1.4, 0, 0, -0.6], [0.66, 0.4, 4.6, 2.0, 0, 0, 0], [1, 0.4, 4.6, 2.0, 0, 0, 0]]),
  steps: [
    [0, 'Paraxial mesoderm', 'At the beginning of week 3, paraxial mesoderm forms thick strips on each side of the notochord and neural tube. From day 20, it is divided into paired blocks, the somites, starting at the head end.'],
    [0.22, 'A clock and a wavefront', 'Cells in the unsegmented presomitic mesoderm switch genes of the Notch, Wnt and FGF pathways on and off in a rhythm, the segmentation clock. Where this oscillation meets a moving front of falling FGF and Wnt signals, a boundary forms and a new somite buds off.'],
    [0.44, 'About three pairs a day', 'Somites appear at a rate of about three pairs per day, until 42 to 44 pairs have formed by the end of week 5. Because their number is so regular, it is used to date embryos in this period.'],
    [0.66, 'Fate of the somites', 'Each somite divides into sclerotome, forming vertebrae and ribs, and dermomyotome, forming muscle and dermis. Hox genes give each segment its identity: cervical, thoracic, lumbar or sacral.'],
    [0.84, 'Segmentation defects', 'Mutations in clock genes such as DLL3 cause spondylocostal dysostosis, with fused and malformed vertebrae and ribs and a short trunk. Isolated hemivertebrae, block vertebrae and Klippel-Feil fusion of cervical vertebrae also arise from faulty segmentation.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const nt = tube([V(0, 0.15, -2.4), V(0, 0.15, 2.4)], 0.2, M(0xf0e0c8, { bump: 0.3 }), 10), no = tube([V(0, -0.15, -2.4), V(0, -0.15, 2.4)], 0.07, M(0xa0c8e0, { bump: 0.3 }), 10); g.add(nt, no);
    const psm = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 1), M(0xd8a8a0, { bump: 0.6 })); g.add(m); return m; });
    const sm = []; for (const sd of [-1, 1]) for (let i = 0; i < 16; i++) { const m = ellip(M(0xc8807a, { bump: 0.6 }), V(sd * 0.55, 0, -2.2 + i * 0.27), [0.22, 0.13, 0.11]); m.visible = false; g.add(m); sm.push([m, i, sd]); }
    const wv = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.27, 0.12), M(0x60c0ff, { em: 0x40a0ff, emI: 0.8, op: 0.7, fade: true })); g.add(m); return m; });
    S.lab('Notochord and neural tube', V(0, 0.4, 1.8), 0.02, 0.22, [44, -10]);
    S.lab('Presomitic mesoderm', V(0.55, 0.1, 1.6), 0.02, 0.44, [44, 10]);
    S.lab('Clock oscillation', V(0.55, 0.15, 1.2), 0.22, 0.44, [44, -10]);
    S.lab('New somite buds off', V(0.55, 0.1, 0.2), 0.24, 0.66, [44, 0]);
    S.lab('Fused, malformed segments', V(0.55, 0.1, -1.4), 0.86, 1, [44, 10]);
    return (t) => {
      const s = t * D, n = Math.floor(lerp(2, 16, ss(t, 0.04, 0.66))), front = -2.2 + n * 0.27, def = ss(t, 0.84, 0.9);
      sm.forEach(([m, i, sd]) => { m.visible = i < n; const bad = def > 0.5 && (i === 3 || i === 4 || i === 7); m.scale.set(0.22, 0.13, bad ? 0.18 : 0.11); m.material.color.set(bad ? 0xa05a5a : 0xc8807a); });
      psm.forEach((m, i) => { const len = 2.4 - front; m.scale.z = Math.max(0.01, len); m.position.set((i ? 1 : -1) * 0.55, 0, front + len / 2); });
      const ph = (s * 0.8) % 1; wv.forEach((m, i) => { m.position.set((i ? 1 : -1) * 0.55, 0, lerp(2.3, front + 0.1, ph)); setOp(m.material, 0.7 * win(t, 0.18, 0.7)); });
    };
  },
};
