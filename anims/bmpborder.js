/* ---------- 486. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e59';
import { grow, dots, R } from './_kit.js?v=e59';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e59';
import { finger, closed } from './_hsec.js?v=e59';
import { NC, star, spark, wire } from './_cord.js?v=e59';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e59';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e59';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e59';

export default {
  id: 'bmpborder', look: 'real', title: 'One sheet, three fates: skin, neural tube and neural crest', ch: 'General embryology', sys: 'Early development', dur: 90, poster: 0.55,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9),
  steps: [
    [0, 'All cells are alike', 'This is a cut across the ectoderm in the third week. It is a simple sheet of cells, and at first they are all alike. The whole sheet contains a signal called BMP. As long as this signal is strong, the cells become skin.'],
    [0.2, 'The midline blocks the signal', 'Below the midline lies the notochord. The node and the notochord give out other proteins, such as noggin and chordin. They catch the BMP and hold it. So in the middle of the sheet the signal becomes weak, while at the sides it stays strong.'],
    [0.4, 'Three levels, three tissues', 'The curve above shows the strength of the signal. Where it is high, the cells become surface ectoderm, the later epidermis. Where it is very low, they become the neural plate. At the border, where it is in between, they become the neural crest.'],
    [0.6, 'The plate folds', 'The neural plate sinks and its edges rise. The border cells now lie on the top of the folds, and this is why they are called the crest. On the outside of each fold the surface ectoderm begins.'],
    [0.8, 'Three separate tissues', 'The folds meet. The neural tube lies deep, and it forms the brain, the spinal cord and the retina. The surface ectoderm closes above it and forms the epidermis with hair, nails and glands. The crest cells lie between the two. They will travel and form ganglia, pigment cells and much of the face.'],
  ],
  build(S) {
    const g = S.root, NE = 0x9068d0, CR = 0xf09030, EP = 0x58a8e8, GR = new THREE.Color(0xc8c0c0), N = 31, H = 15; const ce = Array.from({ length: N }, (_, j) => { const e = new THREE.Group(); g.add(e); const m = matte(0xc8c0c0); K(e, m, cellBox(0, 0, 0.074, 0.17, 40), -0.25, 0.02); ball(e, 0x382848, 0, 0, 0.04, 0.045); const d = Math.abs(j - H); return { e, m, j, c: new THREE.Color(d < 7 ? NE : d < 9 ? CR : EP), k: d < 7 ? 0 : d < 9 ? 1 : 2 }; });
    const nt = ball(g, 0xf08030, 0, -0.75, 0, 0.2); const M4 = new THREE.Matrix4(), NB = 110, bm = dots(g, NB, tissue(0x70d0ff, { em: 0x30a0e0, emI: 0.7 }), () => [V(), 0]), NG0 = 40, ng = dots(g, NG0, tissue(0xffe060, { em: 0xffc020, emI: 0.8 }), () => [V(), 0]);
    const ax = K(g, 0x687488, box(-2.6, 0.72, 2.6, 0.745), -0.1, 0), cv = wire(g, matte(0x70d0ff), Array.from({ length: 60 }, (_, j) => { const x = -2.6 + 5.2 * j / 59, a = Math.abs(x); return V(x, 0.8 + 0.85 / (1 + Math.exp(-(a - 1.22) * 7)), 0); }), 0.035, 160), zn = [[-2.6, -1.42, EP], [-1.42, -1.1, CR], [-1.1, 1.1, NE], [1.1, 1.42, CR], [1.42, 2.6, EP]].map(([a, b, c]) => K(g, c, box(a + 0.01, 0.62, b - 0.01, 0.7), -0.1, 0.02));
    const P = (j, s) => { const d = j - H, a = Math.abs(d), q = Math.sign(d); if (s === 0) return [d * 0.167, 0.15, 0]; const f = s === 1; if (a < 7) { const w = -Math.PI / 2 + d / 6.5 * (f ? 1.95 : 3.14), r = f ? 0.66 : 0.52, cy = f ? 0.1 : -0.1; return [r * Math.cos(w) * (f ? 1.05 : 0.85), cy + r * Math.sin(w) * (f ? 1.1 : 1.1), w + Math.PI / 2]; } if (a < 9) { if (f) return a === 7 ? [q * 0.72, 0.47, q * 1.25] : [q * 0.86, 0.64, q * 0.5]; return a === 7 ? [q * 0.42, 0.62, q * 0.5] : [q * 0.68, 0.45, q * 0.9]; } const u = (a - 9) / 6; return f ? [q * lerp(1.05, 2.45, u), lerp(0.62, 0.35, u), -q * 0.18] : [q * lerp(0.09, 2.4, u), lerp(0.98, 0.7, u * u), -q * 0.2 * u]; };
    const st = (t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)); return { i, b: i < 1 ? 0 : i === 1 ? ss(t, 0.24, 0.33) : 1, c: i < 2 ? 0 : i === 2 ? ss(t, 0.45, 0.52) : 1, f: i < 3 ? 0 : i === 3 ? ss(t, 0.61, 0.72) : 1, z: i === 4 ? ss(t, 0.81, 0.91) : 0 }; };
    const pos = (j, s) => { const A = P(j, 0), B = P(j, 1), C = P(j, 2), x = [0, 1, 2].map(k => lerp(lerp(A[k], B[k], s.f), C[k], s.z)); return x; }; let tt = 0; const L = (j, dy = 0) => () => { const p = pos(j, st(tt)); return V(p[0], p[1] + dy, 0.08); };
    S.lab('Ectoderm: one sheet of cells', L(19), 0.03, 0.2, [120, 90]); S.lab('BMP signal', V(-1.4, 0.75, 0.1), 0.07, 0.2, [-90, -70]); S.lab('Notochord', V(0, -0.8, 0.1), 0.05, 1, [-170, 60]);
    S.lab('Noggin and chordin', V(0.15, -0.35, 0.1), 0.27, 0.4, [190, 60]); S.lab('Signal still strong', V(1.9, 0.6, 0.1), 0.3, 0.4, [70, -90]);
    S.lab('Strength of BMP', V(-2.1, 1.65, 0), 0.43, 0.6, [-30, -60]); S.lab('Low: neural plate', L(15, -0.1), 0.48, 0.6, [150, 110]); S.lab('Middle: neural crest', L(8, -0.1), 0.5, 0.6, [-110, 130]); S.lab('High: surface ectoderm', L(28, -0.1), 0.52, 0.6, [50, 120]);
    S.lab('Neural crest', L(22), 0.68, 0.8, [90, -90]); S.lab('Neural groove', V(0, 0.2, 0), 0.7, 0.8, [-10, -190]); S.lab('Surface ectoderm', L(27), 0.71, 0.8, [80, -60]); S.lab('Neural plate', L(12), 0.72, 0.8, [-170, 60]);
    S.lab('Surface ectoderm: epidermis', L(26), 0.89, 1, [70, -80]); S.lab('Neural tube: brain and cord', L(18), 0.9, 1, [190, 40]); S.lab('Neural crest: ganglia, pigment, face', L(8), 0.91, 1, [-110, -90]);
    return (t) => { tt = t; const s = st(t), { i, b, c, f } = s; ce.forEach(q => { const p = pos(q.j, s); q.e.position.set(p[0], p[1], q.k === 1 ? 0.03 : 0); q.e.rotation.z = p[2]; q.m.color.copy(GR).lerp(q.c, c); const z = q.k === 0 ? lerp(1, 0.9, s.z) : 1; q.e.scale.set(q.k === 1 && s.z > 0 ? 1.15 : q.k === 2 ? lerp(lerp(1, 1.5, f), 2.35, s.z) : lerp(1, 1.3, s.z), q.k === 2 ? lerp(1, 0.72, c) : q.k === 0 ? lerp(1, 1.12, c) : lerp(1, 0.75, s.z), 1); }); nt.position.y = lerp(-0.45, -1.0, Math.max(f, 0)); const y0 = nt.position.y; nt.position.y = i < 3 ? -0.62 : lerp(-0.62, -1.0, f);
      const on = i < 2 || (i === 2 && c < 0.5); for (let j = 0; j < NB; j++) { const x = -2.55 + 5.1 * R(j), y = 0.48 + 0.42 * R(j + 200) + 0.03 * Math.sin(t * 150 + j), k = Math.abs(x) < 1.1 ? 1 - b : Math.abs(x) < 1.45 ? 1 - 0.5 * b : 1, z = on && R(j + 400) < k ? 0.034 : 0; M4.makeScale(z, z, z); M4.setPosition(x, y, 0.05); bm.mesh.setMatrixAt(j, M4); } bm.mesh.instanceMatrix.needsUpdate = true;
      for (let j = 0; j < NG0; j++) { const u = (t * 9 + R(j)) % 1, z = i === 1 && t > 0.22 ? 0.034 : 0, w = (R(j + 9) - 0.5) * 2; M4.makeScale(z, z, z); M4.setPosition(w * lerp(0.1, 1.1, u), lerp(-0.55, 0.75, u), 0.12); ng.mesh.setMatrixAt(j, M4); } ng.mesh.instanceMatrix.needsUpdate = true;
      const cw = i === 2; ax.mesh.visible = cw && t > 0.41; const cu = cw ? ss(t, 0.41, 0.46) : 0; grow(cv, cu); cv.visible = cu > 0.02; zn.forEach(q => { q.mesh.visible = cw && c > 0.3; }); };
  },
};
