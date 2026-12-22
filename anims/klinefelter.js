/* ---------- 162. Klinefelter syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e21';

export default {
  id: 'klinefelter', look: 'real', title: 'Klinefelter syndrome (47,XXY): small testes and infertility', ch: 'Clinical embryology', sys: 'Genital system', dur: 42, poster: 0.5,
  cam: [0.6, 0.4, 5.0, 0, 0, 0], view: keyCam([[0, 0.6, 0.4, 5.0, 0, 0, 0], [0.26, 1.6, 0.2, 2.6, 0.2, -0.4, 0.2], [0.5, 0.6, 0.4, 3.0, 0, -0.1, 0.2], [0.74, 0.6, 0.4, 5.0, 0, 0, 0], [1, 0.6, 0.4, 5.0, 0, 0, 0]]),
  steps: [
    [0, 'An extra X chromosome', 'Klinefelter syndrome is caused by an extra X chromosome in a male, most often 47,XXY, after non-disjunction in either parent. It affects about 1 in 600 males, making it one of the commonest chromosome abnormalities, but it is often undiagnosed.'],
    [0.26, 'Testes', 'The Y chromosome directs testis development normally in the embryo. From puberty, however, the seminiferous tubules undergo hyalinisation and fibrosis, germ cells are lost, and the testes stay small and firm.'],
    [0.5, 'Hormones', 'Testosterone is low, so the pituitary responds with high levels of FSH and LH. Most men have azoospermia and are infertile, although sperm can sometimes be retrieved surgically for assisted reproduction.'],
    [0.74, 'Body form', 'Men are often tall with long legs, reduced body hair, and may develop gynaecomastia. Learning and language difficulties are more common. Testosterone replacement from puberty improves bone density, muscle and wellbeing.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const tes = ellip(M(0xe8d8cc, { bump: 0.4, coat: 1, fade: true }), V(0, 0, 0), [0.6, 0.8, 0.55]); g.add(tes);
    const tubs = [...Array(10)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.05, 8, 20), M(0xd8a890, { bump: 0.5, fade: true })); m.position.set(-0.3 + (i % 4) * 0.2, -0.45 + Math.floor(i / 4) * 0.35, 0.45); g.add(m); return m; });
    const N = 30, gc = new THREE.InstancedMesh(SPHs, M(0xf0e070, { em: 0xc0a030, emI: 0.4, fade: true }), N); g.add(gc); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const hM = M(0x80c0ff, { em: 0x4090d0, emI: 0.5, fade: true }), hs = [...Array(8)].map((_, i) => { const m = ellip(hM, V(-1.6 + (i % 4) * 0.12, 1.2 - Math.floor(i / 4) * 0.12, 0), [0.05, 0.05, 0.05]); g.add(m); return m; });
    const pit = ellip(M(0xd0b0e0, { bump: 0.4, fade: true }), V(-1.6, 1.6, 0), [0.2, 0.15, 0.15]); g.add(pit);
    S.lab('47,XXY testis', V(0.5, 0.6, 0.4), 0.02, 0.26, [44, -10]);
    S.lab('Seminiferous tubules hyalinise', V(0.1, 0, 0.6), 0.28, 0.5, [44, 10]);
    S.lab('Pituitary: high FSH and LH', V(-1.6, 1.6, 0.2), 0.52, 0.74, [-44, -10]);
    S.lab('Small, firm testes', V(0.4, 0.3, 0.5), 0.76, 1, [44, -10]);
    return (t) => {
      setOp(tes.material, 1 - 0.65 * ss(t, 0.18, 0.28)); const fib = ss(t, 0.28, 0.42), sm = ss(t, 0.3, 0.74);
      tes.scale.set(0.6 * (1 - 0.45 * sm), 0.8 * (1 - 0.45 * sm), 0.55 * (1 - 0.45 * sm));
      tubs.forEach((m, i) => { setOp(m.material, ss(t, 0.24, 0.3)); m.material.color.set(fib > 0.5 ? 0xe8e0d8 : 0xd8a890); m.scale.setScalar(0.85 * (1 - 0.45 * sm)); m.position.x = (-0.27 + (i % 4) * 0.18 + (i > 7 ? 0.18 : 0)) * (1 - 0.45 * sm); m.position.y = (-0.45 + Math.floor(i / 4) * 0.35) * (1 - 0.45 * sm); m.position.z = 0.12 * (1 - 0.45 * sm); });
      setOp(gc.material, ss(t, 0.24, 0.3) * (1 - fib)); for (let i = 0; i < N; i++) { sc.setScalar(0.03); gc.setMatrixAt(i, m4.compose(V((-0.27 + (i % 10 % 4) * 0.18 + (i % 10 > 7 ? 0.18 : 0)) * (1 - 0.45 * sm) + 0.05 * Math.sin(i), (-0.45 + Math.floor(i % 10 / 4) * 0.35) * (1 - 0.45 * sm), 0.15), q, sc)); } gc.instanceMatrix.needsUpdate = true;
      setOp(hM, ss(t, 0.5, 0.56)); setOp(pit.material, ss(t, 0.48, 0.54)); hs.forEach((m, i) => { m.position.y = 1.2 - Math.floor(i / 4) * 0.12 - ((t * D * 0.4 + i * 0.13) % 1) * 1.2; });
    };
  },
};
