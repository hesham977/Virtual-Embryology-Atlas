/* ---------- 225. Primordial germ cells: origin and migration */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'pgc', look: 'real', title: 'Primordial germ cells: from the yolk sac to the gonads', ch: 'Systemic embryology', sys: 'Urogenital system', dur: 46, poster: 0.42,
  cam: [2.6, -0.6, 4.6, 1.0, -0.8, 0], view: keyCam([[0, 2.6, -0.6, 4.6, 1.0, -0.8, 0], [0.22, 3.4, -1.0, 3.6, 1.2, -0.9, 0], [0.3, 4.6, -0.6, 3.4, 0.6, 0.1, 0], [0.48, 4.4, -0.2, 2.2, 0.4, 0.7, 0], [0.72, 3.6, 0.0, 1.8, 0.3, 0.9, 0], [0.8, -0.4, 0.8, 7.0, 0.0, 0.3, 0], [1, 0.0, 1.0, 7.2, 0.0, 0.3, 0]]),
  steps: [
    [0, 'Set aside early', 'Primordial germ cells are the founders of the eggs and sperm. They are specified in the epiblast in the second week, pass through the primitive streak during gastrulation, and by week 4 lie among the endoderm cells in the wall of the yolk sac, close to the allantois.'],
    [0.26, 'A long migration', 'During weeks 4 to 6 they crawl by amoeboid movement along the wall of the hindgut and up its dorsal mesentery, then sideways into the genital ridges on the posterior body wall. They are guided by chemokines such as SDF-1 acting on the receptor CXCR4, and survive with the help of stem cell factor acting on KIT, multiplying as they go.'],
    [0.5, 'Inducing the gonad', 'The germ cells arrive in the genital ridges in the sixth week and are taken up into the primitive sex cords. If they fail to arrive, the gonad does not develop properly. In a testis they become prospermatogonia that pause in mitosis until puberty; in an ovary they become oogonia, which enter meiosis before birth and arrest as primary oocytes.'],
    [0.76, 'Cells that stray', 'Germ cells that stray from the route can survive along the midline and later form extragonadal germ cell tumours, such as teratomas and seminoma-like tumours in the mediastinum, the retroperitoneum or the pineal region. Sacrococcygeal teratoma, the commonest tumour of newborns, is thought to arise from remnants of the primitive streak.'],
  ],
  build(S) {
    const g = S.root;
    const wallM = M(0xd89a88, { bump: 0.8, op: 0.9, fade: true }), wall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 2.4), wallM); wall.position.set(0.2, 1.55, 0); g.add(wall);
    const ao = tube([V(-2.3, 1.22, 0), V(2.6, 1.22, 0)], 0.14, M(0xb02a30, { coat: 0.6 }), 6); g.add(ao);
    const gutM = M(0xe0a088, { bump: 0.6 }), gut = tube([V(-2.4, 0, 0), V(-1.0, -0.05, 0), V(0.6, 0, 0), V(1.8, -0.1, 0), V(2.2, -0.5, 0)], 0.22, gutM, 40); g.add(gut);
    const ysM = M(0xf0d070, { bump: 0.7, op: 0.9, fade: true }), ys = ellip(ysM, V(-0.6, -2.1, 0), [0.75, 0.75, 0.75]); g.add(ys);
    g.add(tube([V(-0.8, -0.15, 0), V(-0.7, -0.9, 0), V(-0.62, -1.4, 0)], 0.13, ysM, 16));
    const al = tube([V(1.9, -0.4, 0), V(1.6, -1.2, 0.05), V(1.3, -2.0, 0.1)], 0.09, M(0xe8c090, { bump: 0.4 }), 20); g.add(al);
    const mesM = M(0xf4e0c8, { op: 0.3, fade: true, side: THREE.DoubleSide }), mes = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.15), mesM); mes.position.set(0.0, 0.62, 0); g.add(mes);
    const mnM = M(0xc87a6a, { bump: 0.8 }), grM = M(0xe8b0a0, { bump: 0.5, em: 0x603020, emI: 0.15, fade: true });
    const mn = [-1, 1].map(s => { const m = ellip(mnM, V(0.3, 1.14, s * 0.9), [1.3, 0.24, 0.22]); g.add(m); return m; });
    const gr = [-1, 1].map(s => { const m = ellip(grM, V(0.3, 1.1, s * 0.48), [1.0, 0.2, 0.16]); g.add(m); return m; });
    // sex cords inside ridges, appear later
    const cordM = M(0xffe0b0, { em: 0x806030, emI: 0.3, fade: true });
    const cords = [-1, 1].map(s => [...Array(5)].map((_, k) => { const x = -0.4 + 0.35 * k, m = tube([V(x, 1.22, s * 0.48), V(x + 0.05, 1.04, s * 0.48 + 0.02 * s), V(x, 0.96, s * 0.48)], 0.035, cordM, 10); g.add(m); return m; }));
    // germ cells
    const NP = 46, pgM = M(0x7ae07a, { em: 0x30c040, emI: 1.0 }), stM = M(0xff6a4a, { em: 0xe03010, emI: 1.0 });
    const paths = [...Array(NP)].map((_, i) => { const s = i % 2 ? 1 : -1, a = R(i) * 6.28; const p0 = V(-0.6 + 0.72 * Math.cos(a) * 0.5 + 0.35, -2.1 + 0.72 * Math.sin(a) * 0.6 + 0.35, 0.72 * Math.cos(a * 1.7) * 0.5);
      return new THREE.CatmullRomCurve3([p0, V(0.9 + 0.4 * R(i + 1), -0.75, 0.2 * s), V(1.0 - 1.6 * R(i + 2), -0.05 + 0.2 * R(i + 9), 0.24 * s), V(0.6 - 1.0 * R(i + 3), 0.6, 0.05 * s), V(0.3 + 1.6 * (R(i + 4) - 0.5), 1.08, s * 0.48 + 0.05 * s)]); });
    const pg = dots(g, NP, pgM, (i, t) => { const d = 0.06 * R(i + 7), u = ss(t, 0.26 + d, 0.48 + d), p = paths[i].getPoint(u); const wig = 0.02 * Math.sin(t * 400 + i); p.x += wig; return [p, (0.055 + 0.02 * ss(t, 0.5, 0.6)) * ss(t, 0.02, 0.08)]; });
    const strayT = [V(-2.6, 1.3, 0.2), V(-0.2, 1.3, 0.05), V(2.6, 0.9, 0.0)], strayP = strayT.map((T, i) => new THREE.CatmullRomCurve3([V(0.2, 0.55, 0), V((T.x + 0.2) / 2, 0.9, 0.1), T]));
    const st = dots(g, 6, stM, (i, t) => { const k = i % 3, p = strayP[k].getPoint(ss(t, 0.76 + 0.02 * i, 0.86 + 0.02 * i)); p.y += 0.06 * (i > 2 ? 1 : -1); return [p, 0.055 * ss(t, 0.74, 0.78)]; });
    const tuM = M(0xcaa48a, { bump: 2.0, fade: true, coat: 0.3 }), tum = strayT.map(T => { const m = ellip(tuM, T.clone().add(V(0, 0.15, 0.1)), [0.3, 0.3, 0.3]); g.add(m); return m; });
    S.lab('Germ cells in the yolk sac wall near the allantois', V(-0.2, -1.7, 0.4), 0.04, 0.24, [44, -10]);
    S.lab('Allantois', V(1.5, -1.5, 0.1), 0.04, 0.24, [44, 10]);
    S.lab('Along the hindgut and its dorsal mesentery', V(0.4, 0.4, 0.1), 0.3, 0.48, [44, -10]);
    S.lab('Genital ridge', () => gr[1].position.clone().add(V(0.8, -0.1, 0.1)), 0.34, 0.74, [44, 10]);
    S.lab('Mesonephros', () => mn[1].position.clone().add(V(-0.9, -0.1, 0.15)), 0.34, 0.5, [-44, 10]);
    S.lab('Taken into the primitive sex cords', () => gr[1].position.clone().add(V(-0.3, -0.1, 0.1)), 0.54, 0.74, [-44, -10]);
    S.lab('Strays: mediastinum', () => tum[0].position, 0.84, 1, [-44, -10]);
    S.lab('Retroperitoneum', () => tum[1].position, 0.86, 1, [44, -10]);
    S.lab('Sacrococcygeal teratoma', () => tum[2].position, 0.88, 1, [44, 10]);
    return (t) => {
      pg.set(t); st.set(t);
      const sw = ss(t, 0.5, 0.62); gr.forEach(m => m.scale.set(1.0 + 0.15 * sw, 0.2 + 0.08 * sw, 0.16 + 0.06 * sw));
      cords.flat().forEach(m => setOp(m.material, ss(t, 0.54, 0.64))); setOp(grM, 1 - 0.5 * ss(t, 0.44, 0.52));
      setOp(mesM, 0.3 * (1 - 0.5 * ss(t, 0.6, 0.7)));
      const tg = ss(t, 0.86, 0.98); tum.forEach(m => { m.scale.setScalar(0.3 * tg + 0.001); }); setOp(tuM, tg);
      setOp(wallM, 0.9 * (1 - 0.5 * ss(t, 0.66, 0.72)));
    };
  },
};
