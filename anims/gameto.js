/* ---------- 91. Gametogenesis: spermatogenesis and oogenesis */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e15';

export default {
  id: 'gameto', look: 'real', title: 'Gametogenesis: spermatogenesis and oogenesis', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.5,
  cam: [0, 0.4, 9.4, 0, 0, 0], view: keyCam([[0, 0, 0.6, 9.6, 0, 0, 0], [0.22, -2.4, 0.4, 7.4, -2.2, 0, 0], [0.44, -2.4, 0.6, 7.6, -2.2, 0, 0], [0.62, 2.4, 0.4, 7.4, 2.2, 0, 0], [0.82, 2.2, 0.6, 7.6, 2.2, 0, 0], [1, 0, 0.6, 9.6, 0, 0, 0]]),
  steps: [
    [0, 'Meiosis halves the chromosomes', 'Germ cells reduce their chromosome number from 46 to 23 by meiosis: two divisions with one round of DNA replication. Meiosis also shuffles the genes, by crossing over between homologous chromosomes and by random assortment.'],
    [0.22, 'Spermatogenesis', 'From puberty, spermatogonia in the seminiferous tubules divide continuously. Each primary spermatocyte completes both meiotic divisions to give four equal spermatids, which mature into spermatozoa by spermiogenesis. The whole process takes about 64 days.'],
    [0.44, 'Spermiogenesis', 'The spermatid condenses its nucleus, forms an acrosome cap from the Golgi apparatus, grows a flagellum and sheds most of its cytoplasm. Sperm gain full motility during passage through the epididymis.'],
    [0.62, 'Oogenesis begins before birth', 'Oogonia multiply in the fetal ovary and enter meiosis as primary oocytes before birth, then arrest in prophase of the first meiotic division. No new oocytes form after birth; about two million are present at birth and about 40,000 at puberty.'],
    [0.82, 'Unequal divisions', 'At each ovulation one oocyte completes meiosis I, giving a secondary oocyte and a small first polar body. Meiosis II stops at metaphase and is completed only if a sperm enters, producing a second polar body. One oocyte therefore yields a single large ovum.'],
  ],
  build(S) {
    const g = S.root, D = 46, A = V(-2.2, 0, 0), B = V(2.2, 0, 0);
    const sM = M(0x8ab4e0, { coat: 1, rough: 0.2 }), oM = M(0xf0c8d8, { coat: 1, rough: 0.2 }), pbM = M(0xf0c8d8, { coat: 1, rough: 0.3, fade: true });
    const sp = [0, 1, 2, 3, 4, 5, 6].map(() => { const m = ellip(sM, V(), [0.3, 0.3, 0.3]); g.add(m); return m; });
    const tails = [0, 1, 2, 3].map(() => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.005, 1.0, 6), M(0xd8e4f0, { fade: true })); g.add(t); return t; });
    const oo = ellip(oM, B.clone(), [0.7, 0.7, 0.7]), pb1 = ellip(pbM, V(), [0.15, 0.15, 0.15]), pb2 = ellip(pbM, V(), [0.13, 0.13, 0.13]); g.add(oo, pb1, pb2);
    const zp = ellip(M(0xe8eef4, { op: 0.25, fade: true, side: THREE.DoubleSide }), B.clone(), [0.85, 0.85, 0.85]); g.add(zp);
    S.lab('Spermatogonium (46)', A.clone().add(V(0, 1.4, 0.3)), 0.02, 0.22, [-44, -10]);
    S.lab('Four spermatids (23)', A.clone().add(V(0, -1.4, 0.3)), 0.24, 0.44, [-44, 10]);
    S.lab('Acrosome and flagellum', A.clone().add(V(0.8, -1.4, 0.3)), 0.46, 0.62, [44, 10]);
    S.lab('Primary oocyte arrested in prophase I', B.clone().add(V(0, 0.8, 0.4)), 0.62, 0.82, [44, -10]);
    S.lab('First polar body', B.clone().add(V(0.8, 0.3, 0.3)), 0.84, 1, [44, -10]);
    S.lab('Second polar body after fertilisation', B.clone().add(V(0.7, -0.5, 0.3)), 0.9, 1, [44, 10]);
    return (t) => {
      const d1 = ss(t, 0.26, 0.32), d2 = ss(t, 0.34, 0.4), sg = ss(t, 0.46, 0.56);
      const pos = [A.clone().add(V(0, 1.4, 0)), A.clone().add(V(-0.6 * d1, 0.4, 0)), A.clone().add(V(0.6 * d1, 0.4, 0)),
        A.clone().add(V(-0.9, -0.8 - 0.6 * d2, 0)), A.clone().add(V(-0.3, -0.8 - 0.6 * d2, 0)), A.clone().add(V(0.3, -0.8 - 0.6 * d2, 0)), A.clone().add(V(0.9, -0.8 - 0.6 * d2, 0))];
      sp.forEach((m, i) => { m.position.copy(pos[i]); const on = i === 0 ? 1 : i < 3 ? d1 * (1 - d2 * 0.0) : d2; m.scale.set(0.3 * on + 0.001, (i >= 3 ? lerp(0.3, 0.16, sg) : 0.3) * on + 0.001, 0.3 * on + 0.001); });
      tails.forEach((tl, i) => { tl.position.copy(pos[3 + i]).add(V(0, -0.65, 0)); setOp(tl.material, sg); });
      const m1 = ss(t, 0.84, 0.88), m2 = ss(t, 0.92, 0.96); pb1.position.copy(B.clone().add(V(0.78, 0.25, 0.2))); pb2.position.copy(B.clone().add(V(0.72, -0.45, 0.25)));
      setOp(pbM, m1); pb2.visible = m2 > 0.05; oo.scale.setScalar(lerp(0.55, 0.7, ss(t, 0.62, 0.7)));
    };
  },
};
