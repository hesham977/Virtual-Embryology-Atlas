/* ---------- 91. Gametogenesis: spermatogenesis and oogenesis */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e63';
import { cellBody, chromosome, sperm, dots, R } from './_kit.js?v=e63';

export default {
  id: 'gameto', look: 'real', title: 'Gametogenesis: spermatogenesis and oogenesis', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.5,
  cam: [0, 0.4, 9.4, 0, 0, 0], view: keyCam([[0, 0, 0.6, 9.6, 0, 0, 0], [0.22, -2.4, 0.4, 7.4, -2.2, 0, 0], [0.44, -2.4, 0.6, 7.6, -2.2, 0, 0], [0.62, 2.4, 0.4, 7.4, 2.2, 0, 0], [0.82, 2.2, 0.6, 7.6, 2.2, 0, 0], [1, 0, 0.6, 9.6, 0, 0, 0]]),
  steps: [
    [0, 'Meiosis halves the chromosomes', 'Germ cells reduce their chromosome number from 46 to 23 by meiosis: two divisions with one round of DNA replication. Meiosis also shuffles the genes, by crossing over between homologous chromosomes and by random assortment.'],
    [0.22, 'Spermatogenesis', 'From puberty, spermatogonia in the seminiferous tubules divide continuously. Each primary spermatocyte completes both meiotic divisions to give four equal spermatids, which mature into spermatozoa by spermiogenesis. The whole process takes about 64 to 74 days.'],
    [0.44, 'Spermiogenesis', 'The spermatid condenses its nucleus, forms an acrosome cap from the Golgi apparatus, grows a flagellum and sheds most of its cytoplasm. Sperm gain full motility during passage through the epididymis.'],
    [0.62, 'Oogenesis begins before birth', 'Oogonia multiply in the fetal ovary and enter meiosis as primary oocytes before birth, then arrest in prophase of the first meiotic division. No new oocytes form after birth; between about 600,000 and 2 million are present at birth and about 40,000 at puberty.'],
    [0.82, 'Unequal divisions', 'At each ovulation one oocyte completes meiosis I, giving a secondary oocyte and a small first polar body. Meiosis II stops at metaphase and is completed only if a sperm enters, producing a second polar body. One oocyte therefore yields a single large ovum.'],
  ],
  build(S) {
    const g = S.root, D = 46, A = V(-2.2, 0, 0), B = V(2.2, 0, 0);
    const mk = (r, c, nuc = true) => cellBody(g, { r, c, nucleus: nuc, gran: 40, op: 0.4 });
    const cells = [mk(0.42, 0xb8d0ec), mk(0.34, 0xb8d0ec), mk(0.34, 0xb8d0ec), mk(0.24, 0xb8d0ec), mk(0.24, 0xb8d0ec), mk(0.24, 0xb8d0ec), mk(0.24, 0xb8d0ec)];
    const sps = [0, 1, 2, 3].map(() => sperm(g, { s: 0.85 }));
    const oo = cellBody(g, { r: 0.7, c: 0xf2c8d4, nucleus: true, gran: 140, op: 0.45 }); oo.G.position.copy(B);
    const zp = new THREE.Mesh(new THREE.SphereGeometry(0.86, 48, 32), M(0xe8f0f8, { op: 0.28, fade: true, coat: 1, rough: 0.1, side: THREE.DoubleSide, bump: 1.2 })); zp.position.copy(B); g.add(zp);
    const crM = M(0xf0d8b8, { bump: 0.6 }), cor = dots(g, 70, crM, (i) => { const a = R(i) * 6.283, b = Math.acos(2 * R(i + 1) - 1), q = 0.98 + 0.12 * R(i + 2); return [B.clone().add(V(q * Math.sin(b) * Math.cos(a), q * Math.cos(b), q * Math.sin(b) * Math.sin(a))), [0.09, 0.07, 0.09]]; });
    const pbM = M(0xf2c8d4, { coat: 1, rough: 0.3, fade: true }), pb1 = ellip(pbM, V(), [0.14, 0.14, 0.14]), pb2 = ellip(pbM, V(), [0.12, 0.12, 0.12]); g.add(pb1, pb2);
    const ch = chromosome(0x6a4aa0, 0.22); ch.position.copy(B).add(V(0.12, 0.05, 0.4)); ch.rotation.z = 0.4; g.add(ch);
    S.lab('Spermatogonium (46)', A.clone().add(V(0, 1.4, 0.3)), 0.02, 0.22, [-44, -10]);
    S.lab('Four spermatids (23)', A.clone().add(V(0, -1.4, 0.3)), 0.24, 0.44, [-44, 10]);
    S.lab('Acrosome and flagellum', () => sps[3].G.position.clone().add(V(0.05, -0.1, 0)), 0.46, 0.62, [44, 10]);
    S.lab('Primary oocyte arrested in prophase I', B.clone().add(V(0, 0.8, 0.4)), 0.62, 0.82, [44, -10]);
    S.lab('First polar body', () => pb1.position, 0.84, 1, [44, -10]);
    S.lab('Second polar body after fertilisation', () => pb2.position, 0.9, 1, [44, 10]);
    return (t) => {
      const sec = t * D, d1 = ss(t, 0.26, 0.32), d2 = ss(t, 0.34, 0.4), sg = ss(t, 0.46, 0.56);
      const pos = [A.clone().add(V(0, 1.4, 0)), A.clone().add(V(-0.6 * d1, 0.4, 0)), A.clone().add(V(0.6 * d1, 0.4, 0)),
        A.clone().add(V(-0.9, -0.8 - 0.6 * d2, 0)), A.clone().add(V(-0.3, -0.8 - 0.6 * d2, 0)), A.clone().add(V(0.3, -0.8 - 0.6 * d2, 0)), A.clone().add(V(0.9, -0.8 - 0.6 * d2, 0))];
      cells.forEach((c, i) => { c.G.position.copy(pos[i]); const on = i === 0 ? 1 : i < 3 ? d1 : d2 * (1 - sg); c.G.scale.setScalar(Math.max(0.001, on)); c.G.visible = on > 0.01; });
      sps.forEach((p, i) => { p.G.position.copy(pos[3 + i]).add(V(0, -0.1, 0)); p.G.rotation.z = Math.PI; p.G.scale.setScalar(Math.max(0.001, sg)); p.G.visible = sg > 0.01; p.beat(sec); });
      const m1 = ss(t, 0.84, 0.88), m2 = ss(t, 0.92, 0.96); pb1.position.copy(B.clone().add(V(0.6, 0.38, 0.25))); pb2.position.copy(B.clone().add(V(0.55, -0.42, 0.3)));
      setOp(pbM, m1); pb2.visible = m2 > 0.05; oo.G.scale.setScalar(lerp(0.8, 1, ss(t, 0.62, 0.7))); ch.visible = t > 0.6 && t < 0.86;
    };
  },
};
