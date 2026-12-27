/* ---------- 323. The heart fields (embryonic disc seen from the dorsal side, head end up, ectoderm lifted off) */
import * as THREE from 'three';
import { V, M, ellip, tube, ball, ss, setOp, lerp, tissue, win, VarTube, crv } from '../anim.js?v=e47';
import { R, dots, grow } from './_kit.js?v=e47';
import { matte, holdCam, slab, MSlab } from './_repro.js?v=e47';
import { closed } from './_hsec.js?v=e47';

export default {
  id: 'cardfield', look: 'real', title: 'The heart fields: how the heart is started', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 88, poster: 0.55,
  cam: [0, -1, 6, 0, 0, 0], view: holdCam([[0, 0.5, 1.6, 7.0, 0, 0, 0], [0.2, 0.3, 1.5, 5.8, 0, 0.3, 0], [0.4, 0.8, 1.4, 5.2, 0, 0.6, 0], [0.6, -0.6, 1.5, 5.6, 0, 0.45, 0], [0.8, 0.5, 0.6, 7.2, 0, 0.1, 0], [1, 0.5, 0.6, 7.2, 0, 0.1, 0]]),
  steps: [
    [0, 'Why the heart comes first', 'In the first two weeks the embryo is so small that oxygen and food reach every cell by diffusion. By the third week it is too big for this. The cardiovascular system is therefore the first organ system to work: the heart begins to form about day eighteen, beats from about day twenty-two, and moves blood in the fourth week.'],
    [0.2, 'The first heart field', 'This is the embryonic disc from its dorsal side, head end up, with the ectoderm lifted away. Heart cells leave the primitive streak and settle in the splanchnic mesoderm as a horseshoe in front of and beside the neural plate. This is the first heart field, or cardiogenic area. It later gives mainly the left ventricle and parts of the atria.'],
    [0.4, 'Signals that make heart cells', 'The endoderm beneath the horseshoe releases BMP. At the same place WNT signals, which would stop heart formation, are blocked by inhibitors. BMP together with the block of WNT switches on the gene NKX2.5, the best known marker of the future heart cells.'],
    [0.6, 'The second heart field', 'Medial to the first field lies the second heart field, in the splanchnic mesoderm in front of the pharynx. Its cells keep dividing and are added later to both ends of the heart tube. They build the right ventricle and the outflow tract, and part of the atria. When they are disturbed, defects of the outflow tract follow.'],
    [0.8, 'From horseshoe to tube', 'Clusters of angiogenic cells in the horseshoe join into two endocardial tubes, one on each side. When the embryo folds, the tubes meet and fuse. The colours show the plan: the first field forms the early tube with the left ventricle, and the second field lengthens it with the right ventricle and the outflow tract.'],
  ],
  build(S) {
    const g = S.root, D = 88, A = new THREE.Group(); g.add(A);
    const O = closed([[0, 1.75], [0.75, 1.55], [1.2, 0.95], [1.12, 0.1], [0.8, -0.8], [0.6, -1.5], [0, -1.8], [-0.6, -1.5], [-0.8, -0.8], [-1.12, 0.1], [-1.2, 0.95], [-0.75, 1.55]], 120).reverse(), sc = (P, k) => P.map(([x, y]) => [x * k, y * k]);
    const ccw = O.slice().reverse(); slab(A, matte(0xe8b840), sc(ccw, 1.02), -0.32, -0.2); slab(A, matte(0xe08a88), ccw, -0.19, -0.02); const ecM = matte(0x3a68b8, { op: 0.62 }), ec = slab(A, ecM, sc(ccw, 1.0), 0.02, 0.1);
    const nP = [[0, 0.95], [0.42, 0.85], [0.52, 0.45], [0.3, 0.0], [0.18, -0.5], [0.12, -0.75], [-0.12, -0.75], [-0.18, -0.5], [-0.3, 0.0], [-0.52, 0.45], [-0.42, 0.85]], np = slab(A, matte(0x8a68d8), closed(nP, 90).reverse(), -0.02, 0.09);
    A.add(tube([V(0, 0.75, -0.01), V(0, 0, 0.0), V(0, -0.75, 0.0)], 0.05, matte(0xd050a0), 20)); const om = ellip(matte(0xf4e4b0), V(0, 1.1, 0.0), [0.13, 0.09, 0.05]); A.add(om, tube([V(0, -0.9, 0.04), V(0, -1.45, 0.04)], 0.05, matte(0xf0d0b0), 10));
    const arc = (r, w, y0, n = 30) => Array.from({ length: n }, (_, i) => { const a = lerp(-0.42, Math.PI + 0.42, i / (n - 1)); return V(w * Math.cos(a), y0 + r * Math.sin(a), 0.02); });
    const h1M = tissue(0xd83a44, { fade: true }), h2M = tissue(0xf09a38, { fade: true }), h1 = tube(arc(0.92, 0.95, 0.5), 0.12, h1M, 90), h2 = tube(arc(0.62, 0.7, 0.56), 0.085, h2M, 80); A.add(h1, h2);
    const mig = dots(A, 70, M(0xffa0a0, { em: 0xd04040, emI: 0.6 }), (i, t) => { const s = i % 2 ? 1 : -1, u = (R(i) + t * 7) % 1, e = arc(0.92, 0.95, 0.5, 21)[s > 0 ? i % 11 : 20 - i % 11], p = V(s * 0.08, -0.95, 0.06).lerp(e, u); p.x += s * 0.35 * Math.sin(u * Math.PI); return [p, 0.035 * win(t, 0.2, 0.4, 0.02) * Math.sin(u * Math.PI)]; });
    const bmp = dots(A, 60, M(0xffe060, { em: 0xe0a020, emI: 0.8 }), (i, t) => { const p = arc(0.92, 0.95, 0.5, 60)[i], u = (R(i) + t * 9) % 1; return [V(p.x, p.y, lerp(-0.2, 0.45, u)), 0.035 * win(t, 0.41, 0.6, 0.02) * Math.sin(u * Math.PI)]; });
    const wnt = [...Array(9)].map((_, i) => { const a = lerp(0.1, Math.PI - 0.1, i / 8), m = ball(0.05, tissue(0x50b0e0)); m.position.set(1.32 * Math.cos(a), 0.45 + 1.38 * Math.sin(a), 0.12); const b = tube([V(1.14 * Math.cos(a) - 0.07 * Math.sin(a), 0.47 + 1.16 * Math.sin(a) + 0.07 * Math.cos(a), 0.14), V(1.14 * Math.cos(a) + 0.07 * Math.sin(a), 0.47 + 1.16 * Math.sin(a) - 0.07 * Math.cos(a), 0.14)], 0.018, matte(0xf4f4f4), 4); const G = new THREE.Group(); G.add(m, b); A.add(G); return G; });
    // the plan of the tube
    const T = new THREE.Group(); T.position.set(2.45, 0.1, 0); g.add(T); const cols = (u) => u < 0.24 ? 0xe06a50 : u < 0.55 ? 0xd83a44 : 0xf09a38, tb = new VarTube(100, 26, cols, tissue(0xffffff, { vc: true })); T.add(tb.mesh); const tc = crv([V(0.1, -1.4, 0), V(0.0, -0.9, 0), V(0.25, -0.3, 0.1), V(-0.05, 0.4, 0.1), V(0.0, 1.0, 0), V(0, 1.5, 0)]); tb.update(tc, (u) => 0.2 + 0.13 * Math.exp(-(((u - 0.4) / 0.1) ** 2)) + 0.1 * Math.exp(-(((u - 0.66) / 0.08) ** 2)) + 0.08 * Math.exp(-(((u - 0.14) / 0.08) ** 2)));
    S.lab('Ectoderm', V(-0.9, 0.0, 0.1), 0.03, 0.2, [-70, 20]); S.lab('Neural plate', V(0.25, 0.5, 0.1), 0.03, 0.4, [140, 40]); S.lab('Primitive streak', V(0, -1.3, 0.08), 0.03, 0.4, [80, 20]);
    S.lab('First heart field (cardiogenic area)', V(-0.75, 1.1, 0.12), 0.25, 0.6, [-60, -40]); S.lab('Oropharyngeal membrane', V(0, 1.1, 0.05), 0.27, 0.4, [120, -70]);
    S.lab('BMP from the endoderm', V(0.95, 0.5, 0.3), 0.45, 0.6, [70, 30]); S.lab('WNT is blocked', V(0.95, 1.4, 0.15), 0.46, 0.6, [60, -20]); S.lab('NKX2.5 switched on', V(0.0, 1.44, 0.1), 0.5, 0.6, [-30, -50]);
    S.lab('Second heart field', V(0.6, 0.85, 0.1), 0.65, 0.8, [110, 20]); S.lab('First heart field', () => V(-0.9, 0.8, 0.12).add(A.position), 0.65, 1, [-60, -30]);
    S.lab('Outflow tract', V(2.45, 1.25, 0.2), 0.86, 1, [40, -20]); S.lab('Right ventricle', V(2.4, 0.35, 0.3), 0.86, 1, [60, -10]); S.lab('Left ventricle', V(2.65, -0.25, 0.3), 0.87, 1, [40, 20]); S.lab('Atria', V(2.5, -0.95, 0.2), 0.87, 1, [40, 30]);
    return (t) => { const e = ss(t, 0.17, 0.22); setOp(ecM, 1 - e); ec.mesh.position.z = 0.9 * e; ec.mesh.visible = e < 0.98; grow(h1, ss(t, 0.21, 0.33)); h1.visible = t > 0.21; grow(h2, ss(t, 0.61, 0.69)); h2.visible = t > 0.61; const pu = win(t, 0.48, 0.6, 0.02); h1M.emissive.set(0xff3030); h1M.emissiveIntensity = 0.35 * pu * (0.6 + 0.4 * Math.sin(t * D * 4)); setOp(h1M, 1); setOp(h2M, 1); mig.set(t); bmp.set(t); const w = win(t, 0.43, 0.6, 0.02); wnt.forEach(m => { m.visible = w > 0.02; m.scale.setScalar(Math.max(0.001, w)); }); const k = ss(t, 0.81, 0.86); T.visible = k > 0.01; T.scale.setScalar(Math.max(0.001, k)); A.position.x = -1.1 * ss(t, 0.795, 0.84); const s = t * D; tb.mesh.scale.setScalar(1 + 0.03 * Math.max(0, Math.sin(s * 5)) ** 3); };
  },
};
