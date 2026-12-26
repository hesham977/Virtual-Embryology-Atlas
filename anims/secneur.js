/* ---------- 305. Secondary neurulation (caudal end of the embryo, side view) */
import { V, M, ellip, tube, reTube, keyCam, ss, setOp, lerp, Blobs, tissue } from '../anim.js?v=e34';
import { dots, R, grow } from './_kit.js?v=e34';

export default {
  id: 'secneur', look: 'real', title: 'Secondary neurulation: the caudal end of the spinal cord', ch: 'Systemic embryology', sys: 'Nervous system', dur: 78, poster: 0.5,
  cam: [0.6, 0.2, 6, 0, 0, 0], view: keyCam([[0, 1.4, 0.6, 6.4, 0, 0, 0], [0.2, 0.8, 0.2, 5.6, 0.2, -0.3, 0], [0.42, 0.6, 0, 4.8, 0.3, -0.6, 0], [0.62, 0.8, 0.2, 5.8, 0.1, -0.2, 0], [0.8, 1.2, 0.3, 6.0, 0.1, -0.3, 0], [1, 0.8, 0.3, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Two ways to build one tube', 'Most of the neural tube is made by primary neurulation, in which the neural plate folds and closes. This ends when the caudal neuropore closes, about day twenty-eight, at the upper sacral level. The lowest sacral and coccygeal segments of the cord are made in a different way.'],
    [0.2, 'The caudal eminence', 'Below the closed neuropore, under intact skin, lies the caudal eminence, or tail bud. It is a mass of multipotent mesenchyme left by the regressing primitive streak. Some of its cells gather together in the midline to form a solid rod, the medullary cord.'],
    [0.42, 'A solid cord becomes hollow', 'Small cavities appear inside the medullary cord and join into a single canal. This canal then becomes continuous with the canal of the primary neural tube above. Secondary neurulation is therefore a process of condensation and cavitation, not of folding, and it is completed by about the sixth week.'],
    [0.62, 'Regression', 'Much of this caudal part then regresses. It leaves the tip of the conus medullaris, a small terminal ventricle in the central canal, and the filum terminale, a thin strand that ties the conus to the coccyx. The vertebral column then outgrows the cord, so the lumbar and sacral roots lengthen into the cauda equina.'],
    [0.8, 'Closed spinal dysraphism', 'Because this process takes place under the skin, its errors are usually covered by skin. They include a thick or fatty filum, terminal lipoma and terminal myelocystocele, and they may tether the cord. A dimple, tuft of hair or fatty lump over the lower back can be the only outward sign.'],
  ],
  build(S) {
    const g = S.root;
    const skM = tissue(0xe0a890, { op: 0.26, fade: true }), sk = new Blobs(64, skM, 2.6); sk.begin(); for (let i = 0; i <= 14; i++) { const u = i / 14; sk.add(V(0.1 + 0.55 * u * u, 2.1 - 4.1 * u, 0), [0.95 - 0.5 * u * u, 0.6, 0.8 - 0.4 * u * u], 0xffffff); } sk.end(); g.add(sk.mc);
    const X = (y) => -0.25 + 0.55 * ((2.1 - y) / 4.1) ** 2 * 1.6, ax = (a, b, dx = 0, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const y = lerp(a, b, i / n); return V(X(y) + dx, y, 0); });
    const prM = tissue(0x6a8ad8, { op: 0.5, fade: true, glow: 0xb0c8ff }), pr = tube(ax(2.3, -0.4), 0.24, prM, 40), prC = tube(ax(2.3, -0.4), 0.09, M(0xa8e0ff, { em: 0x3a80b0, emI: 0.5 }), 40); g.add(pr, prC);
    const no = tube(ax(2.3, -1.5, 0.48), 0.09, tissue(0xc850a0), 40); g.add(no);
    const som = [1.9, 1.45, 1.0, 0.55, 0.1, -0.35].flatMap(y => [-1, 1].map(s => { const m = ellip(tissue(0xc85a4a, { op: 0.75, fade: true }), V(X(y) + 0.1, y, s * 0.48), [0.24, 0.18, 0.18]); g.add(m); return m; }));
    const cM = tissue(0xe0b060, { fade: true }), cells = dots(g, 150, cM, (i, t) => { const k = ss(t, 0.24, 0.4), y = -0.55 - 1.15 * R(i), a = R(i + 7) * 6.283, r = lerp(0.42, 0.17, k) * Math.sqrt(R(i + 3)) * (1 - 0.35 * (-0.55 - y)), f = (i % 5 < 3 ? 1 : 0), rr = f ? r : lerp(0.42, 0.5, k) * Math.sqrt(0.4 + 0.6 * R(i + 3)); return [V(X(y) + 0.02 + rr * Math.cos(a), y, rr * Math.sin(a)), 0.072 * (f ? 1 - ss(t, 0.4, 0.46) : (1 - 0.35 * k) * (1 - ss(t, 0.62, 0.7)))]; });
    const mcM = tissue(0xe0b060, { op: 0.55, fade: true }), mc = tube(ax(-0.4, -1.7), 0.2, mcM, 30); g.add(mc);
    const cav = dots(g, 6, M(0xa8e0ff, { em: 0x3a80b0, emI: 0.5 }), (i, t) => { const y = -0.55 - 0.18 * i, k = ss(t, 0.43 + 0.008 * i, 0.5), m = ss(t, 0.5, 0.56); return [V(X(y), y, 0), [0.07 * k, lerp(0.05, 0.13, m) * k, 0.07 * k].map(v => v * (1 - ss(t, 0.555, 0.565)))]; });
    const can = tube(ax(-0.35, -1.6), 0.085, M(0xa8e0ff, { em: 0x3a80b0, emI: 0.5, fade: true }), 30); g.add(can);
    const fiM = tissue(0xf0e0b0), fi = tube(ax(-0.8, -1.8), 0.04, fiM, 24); g.add(fi); const tv = ellip(M(0xa8e0ff, { em: 0x3a80b0, emI: 0.5 }), V(X(-0.55), -0.55, 0), [0.12, 0.2, 0.12]); g.add(tv);
    const rM = tissue(0xf4e4a0), rt = [-1, 1].flatMap(s => [0.9, 0.5, 0.1, -0.2].map((y, i) => { const m = tube([V(X(y), y, s * 0.18), V(X(y) + 0.08, y - 0.5, s * (0.24 + 0.03 * i)), V(X(y - 1.2) + 0.06, y - 1.25, s * (0.3 + 0.05 * i))], 0.028, rM, 20); g.add(m); return m; }));
    const fat = ellip(M(0xf8d060, { bump: 0.9 }), V(X(-1.4) - 0.14, -1.35, 0), [0.24, 0.42, 0.26]); g.add(fat); const hr = dots(g, 60, M(0x4a3020), (i, t) => { const y = -1.0 - 0.45 * R(i), k = ss(t, 0.84, 0.9); return [V(X(y) - 0.52 - 0.1 * R(i + 2) + 0.12 * (y + 1.0), y, 0.32 * (R(i + 5) - 0.5)), [0.16 * k, 0.008 * k, 0.008 * k]]; });
    S.lab('Primary neural tube', V(X(1.2), 1.2, 0.2), 0.02, 0.62, [-90, -20]); S.lab('Site of caudal neuropore', V(X(-0.4) - 0.2, -0.4, 0.1), 0.04, 0.2, [-80, 10]); S.lab('Notochord', V(X(0.6) + 0.48, 0.6, 0.08), 0.03, 0.42, [90, -10]); S.lab('Skin is intact', V(-0.55, -0.7, 0.3), 0.24, 0.42, [-60, 40]);
    S.lab('Caudal eminence', V(0.75, -1.2, 0.3), 0.06, 0.42, [60, 20]); S.lab('Medullary cord', V(X(-1.0), -1.0, 0.2), 0.34, 0.5, [90, -60]); S.lab('Cavities join', V(X(-1.1), -1.1, 0.1), 0.47, 0.62, [80, 40]);
    S.lab('Conus medullaris', V(X(-0.4), -0.45, 0.2), 0.68, 1, [90, -40]); S.lab('Terminal ventricle', V(X(-0.55), -0.55, 0.1), 0.68, 0.8, [-90, 10]); S.lab('Filum terminale', V(X(-1.3), -1.3, 0.04), 0.7, 1, [90, 20]); S.lab('Cauda equina roots', V(X(-0.6) + 0.07, -0.6, 0.32), 0.72, 0.8, [100, -100]);
    S.lab('Fatty filum (lipoma)', V(X(-1.4) - 0.2, -1.5, 0.2), 0.84, 1, [-80, 40]); S.lab('Tuft of hair on the skin', V(X(-1.2) - 0.65, -1.15, 0.1), 0.86, 1, [-40, -40]);
    return (t) => { const rg = ss(t, 0.62, 0.72); cells.set(t); cav.set(t); setOp(cM, 1); const m = ss(t, 0.38, 0.45); setOp(mcM, m); reTube(mc, ax(-0.4, lerp(-1.7, -0.85, rg)), 0.21 * (1 - 0.2 * rg), 30); const c = ss(t, 0.545, 0.565); setOp(can.material, c * (1 - rg)); grow(can, 1); can.visible = c * (1 - rg) > 0.01; fi.visible = rg > 0.05; if (fi.visible) reTube(fi, ax(-0.8, -1.8), 0.04 * rg + 0.05 * ss(t, 0.82, 0.88), 24); tv.scale.set(0.12, 0.2, 0.12).multiplyScalar(Math.max(0.001, rg)); rt.forEach(r => grow(r, ss(t, 0.66, 0.76))); fat.scale.set(0.24, 0.42, 0.26).multiplyScalar(Math.max(0.001, ss(t, 0.82, 0.9))); hr.set(t); };
  },
};
