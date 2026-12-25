/* ---------- 171. The yolk sac and primordial germ cells */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs, crv } from '../anim.js?v=e25';

export default {
  id: 'yolksac', look: 'real', title: 'The yolk sac and the migration of primordial germ cells', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.5,
  cam: [4.76, 1.4, 6.16, 0.0, -0.2, 0.0], view: keyCam([[0.0, 4.76, 1.4, 6.16, 0.0, -0.2, 0.0], [0.22, 3.64, 0.56, 5.04, 0.0, -0.8, 0.0], [0.44, 4.2, 1.4, 4.48, 0.0, -0.2, -0.2], [0.66, 0.56, 1.68, 6.16, 0.0, 0.2, -0.4], [0.84, 4.76, 1.4, 6.16, 0.0, -0.2, 0.0], [1.0, 4.76, 1.4, 6.16, 0.0, -0.2, 0.0]]),
  steps: [
    [0, 'The yolk sac', 'The human yolk sac contains no yolk, but it is vital in early pregnancy. After folding, part of it is taken into the embryo as the gut, and the rest stays outside, connected by the vitelline duct.'],
    [0.22, 'First blood and vessels', 'Blood islands in the wall of the yolk sac form the first blood cells and vessels from week 3, before the liver takes over blood formation.'],
    [0.44, 'Primordial germ cells', 'The primordial germ cells, the ancestors of eggs and sperm, are set aside very early and appear in the wall of the yolk sac near the allantois by the end of week 3.'],
    [0.66, 'Migration to the gonads', 'During weeks 4 to 6 they migrate by amoeboid movement along the dorsal mesentery of the hindgut into the genital ridges. If they do not arrive, the gonads do not develop.'],
    [0.84, 'Lost germ cells', 'Germ cells that stray from this path may survive in the midline and later form germ cell tumours, such as sacrococcygeal or mediastinal teratomas. The yolk sac itself shrinks and is usually gone by week 20; its duct may persist as Meckel diverticulum.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const emb = ellip(M(0xe8c0a8, { bump: 0.5 }), V(0, 0.4, 0), [0.6, 1.0, 0.45]); g.add(emb);
    const ys = ellip(M(0xe8c880, { bump: 0.6, coat: 0.5, fade: true }), V(0.2, -1.4, 0.6), [0.55, 0.5, 0.5]); g.add(ys);
    const vd = tube([V(0.1, -0.2, 0.35), V(0.15, -0.6, 0.55), V(0.2, -0.95, 0.6)], 0.07, M(0xe8c880, { bump: 0.4, fade: true }), 12); g.add(vd);
    const biM = M(0xd01a2a, { em: 0xd01a2a, emI: 0.4, fade: true }), bi = [...Array(10)].map((_, i) => { const a = i * 0.63; const m = ellip(biM, V(0.2 + 0.52 * Math.cos(a), -1.4 + 0.48 * Math.sin(a) * 0.6, 0.6 + 0.45 * Math.sin(a)), [0.05, 0.05, 0.05]); g.add(m); return m; });
    const grM = M(0xe8b0a0, { bump: 0.5, fade: true }), gr = [-1, 1].map(sd => { const m = ellip(grM, V(sd * 0.3, 0.3, -0.3), [0.08, 0.35, 0.08]); g.add(m); return m; });
    const path = crv([V(0.3, -1.0, 0.3), V(0.1, -0.5, 0.0), V(0.0, -0.1, -0.25), V(0.1, 0.2, -0.3), V(0.3, 0.3, -0.3)]);
    const N = 14, pg = new THREE.InstancedMesh(SPHs, M(0x80ffa0, { em: 0x40c060, emI: 0.6, fade: true }), N); g.add(pg); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const tM = M(0xd0c0d8, { bump: 1.0, fade: true }), ter = ellip(tM, V(0, -0.65, -0.45), [0.18, 0.16, 0.16]); g.add(ter);
    S.lab('Embryo', V(0.6, 0.8, 0.3), 0.02, 0.22, [44, -10]);
    S.lab('Yolk sac', V(0.7, -1.4, 0.8), 0.02, 0.84, [44, 10]);
    S.lab('Vitelline duct', V(0.15, -0.6, 0.65), 0.04, 0.22, [44, 0]);
    S.lab('Blood islands', V(0.7, -1.2, 0.9), 0.24, 0.44, [44, -10]);
    S.lab('Primordial germ cells', V(0.3, -1.0, 0.35), 0.44, 0.66, [44, 10]);
    S.lab('Genital ridges', V(0.35, 0.3, -0.25), 0.62, 0.84, [44, -10]);
    S.lab('Stray germ cells: teratoma', V(0, -0.65, -0.35), 0.86, 1, [-44, 10]);
    return (t) => {
      setOp(biM, win(t, 0.22, 0.46)); setOp(grM, ss(t, 0.6, 0.66)); setOp(pg.material, ss(t, 0.42, 0.48)); setOp(tM, ss(t, 0.86, 0.9));
      const ysz = 1 - 0.55 * ss(t, 0.86, 0.98); ys.scale.set(0.55 * ysz, 0.5 * ysz, 0.5 * ysz); setOp(ys.material, 1); setOp(vd.material, 1);
      const mig = ss(t, 0.62, 0.82);
      for (let i = 0; i < N; i++) { const u = Math.min(1, Math.max(0, mig * 1.2 - (i / N) * 0.2)); const p = path.getPointAt(u); if (i % 2) p.x = -p.x * (u > 0.7 ? 1 : 0.2); sc.setScalar(0.04); pg.setMatrixAt(i, m4.compose(p.add(V(0.03 * Math.sin(i), 0.03 * Math.cos(i * 2), 0)), q, sc)); } pg.instanceMatrix.needsUpdate = true;
    };
  },
};
