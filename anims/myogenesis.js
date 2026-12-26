/* ---------- 250. Skeletal muscle formation */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e33';
import { R, dots } from './_kit.js?v=e33';

export default {
  id: 'myogenesis', look: 'real', title: 'Skeletal muscle formation: myoblasts to fibres', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.62,
  cam: [0.4, 1.2, 6.0, 0, 0, 0], view: keyCam([[0, 0.4, 1.2, 6.0, 0, 0, 0], [0.24, 0.6, 1.0, 4.6, 0, 0, 0], [0.5, 1.4, 0.8, 3.6, 0.4, 0, 0], [0.74, 0.4, 1.2, 5.6, 0, 0, 0], [1, 0.4, 1.2, 6.0, 0, 0, 0]]),
  steps: [
    [0, 'Committed myoblasts', 'Trunk and limb muscles come from the myotomes of the somites; limb muscle precursors migrate into the limb buds guided by PAX3 and the receptor MET. Cells commit to the muscle lineage when they switch on the myogenic regulatory factors MYF5 and MYOD.'],
    [0.24, 'Alignment and fusion', 'Myoblasts proliferate, stop dividing as they switch on myogenin, line up end to end and fuse their membranes. The result is a myotube: a single long cell containing many nuclei in a central chain.'],
    [0.5, 'From myotube to fibre', 'Actin and myosin assemble into sarcomeres, which line up into myofibrils, and the nuclei move to the edge of the cell. Primary fibres form first, from about the seventh week, and serve as scaffolds for smaller secondary fibres. A motor nerve must reach each fibre for it to mature and survive.'],
    [0.74, 'Satellite cells and growth', 'Some PAX7-expressing cells do not fuse and remain beneath the basal lamina as satellite cells, the stem cells that repair muscle after injury. Almost all fibres are present at birth, and muscle then grows by enlargement of fibres. In Duchenne muscular dystrophy, lack of dystrophin makes fibres tear with contraction, and satellite cells are eventually exhausted.'],
  ],
  build(S) {
    const g = S.root, D = 46, N = 9;
    const cM = M(0xd8706a, { bump: 0.5 }), nM = M(0x503080, { em: 0x302060, emI: 0.2 });
    const cells = [...Array(N)].map((_, i) => { const m = ellip(cM, V(0, 0, 0), [0.32, 0.18, 0.18]); g.add(m); const n = ellip(nM, V(), [0.09, 0.07, 0.07]); g.add(n); return { m, n, sx: -2.4 + 4.8 * R(i), sy: 1.6 * (R(i + 9) - 0.5), sz: 0.8 * (R(i + 19) - 0.5), rz: R(i + 29) * 3 }; });
    const tbM = M(0xc8605c, { bump: 0.6, fade: true }), tb = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 4.4, 12, 32), tbM); tb.rotation.z = Math.PI / 2; g.add(tb);
    const sM = M(0xf0d0c0, { fade: true }), sarc = [...Array(40)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.008, 4, 24), sM); m.rotation.y = Math.PI / 2; m.position.x = -2.2 + 0.11 * i; g.add(m); return m; });
    const scM = M(0x60a0e0, { em: 0x3060b0, emI: 0.4, fade: true }), sc = ellip(scM, V(0.6, 0.26, 0.05), [0.18, 0.07, 0.1]); g.add(sc);
    const nvM = M(0xf0d050, { em: 0x908020, emI: 0.3, fade: true }), nv = tube([V(0.2, 1.8, 0.2), V(0.1, 0.9, 0.1), V(0, 0.2, 0.05)], 0.035, nvM, 16); g.add(nv);
    S.lab('Myoblasts (MYF5, MYOD)', () => cells[2].m.position, 0.02, 0.24, [44, -10]);
    S.lab('Align and fuse', () => cells[4].m.position, 0.26, 0.42, [44, -10]);
    S.lab('Multinucleated myotube', V(1.0, 0.2, 0), 0.42, 0.56, [44, -10]);
    S.lab('Sarcomeres; nuclei move to the edge', V(1.4, 0.2, 0), 0.56, 0.74, [44, -10]);
    S.lab('Motor nerve', V(0.1, 0.9, 0.1), 0.6, 0.74, [-44, -10]);
    S.lab('Satellite cell (PAX7)', () => sc.position, 0.76, 1, [44, 10]);
    return (t) => {
      const al = ss(t, 0.22, 0.36), fu = ss(t, 0.36, 0.48), mat = ss(t, 0.5, 0.62);
      cells.forEach((c, i) => { const x = lerp(c.sx, -1.9 + 3.8 * i / (N - 1), al), y = lerp(c.sy, 0, al), z = lerp(c.sz, 0, al); c.m.position.set(x, y, z); c.m.rotation.z = c.rz * (1 - al); c.m.visible = fu < 0.98; c.m.scale.set(0.32 + 0.12 * fu, 0.18, 0.18);
        c.n.position.set(x, lerp(y, 0, 1) + 0.17 * mat * (i % 2 ? 1 : -1), z + 0.06 * mat); c.n.visible = i < N - 1 || t < 0.74; });
      cells[N - 1].n.visible = true; setOp(tbM, fu); tb.visible = fu > 0.01; sarc.forEach(m => setOp(sM, mat)); setOp(nvM, ss(t, 0.58, 0.64)); setOp(scM, ss(t, 0.76, 0.82));
      tb.scale.set(1 + 0.25 * ss(t, 0.84, 0.96), 1, 1 + 0.25 * ss(t, 0.84, 0.96));
    };
  },
};
