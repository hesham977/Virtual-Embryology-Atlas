/* ---------- 329. Dividing the atrioventricular canal */
import * as THREE from 'three';
import { V, M, ss, lerp, win, Flow, RBC } from '../anim.js?v=e61';
import { matte, holdCam, MSlab, oval, ring } from './_repro.js?v=e61';
import { HSec, closed, HC } from './_hsec.js?v=e61';

export default {
  id: 'avcanal', look: 'real', title: 'Dividing the atrioventricular canal', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 80, poster: 0.72,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.4, 0.4, 7.4, 0, -0.1, 0], [0.22, 0.2, 0.3, 7.2, 0, -0.1, 0], [0.42, 0.3, 0.5, 5.4, 0, 0, 0], [0.62, 0.2, 0.3, 5.4, 0, 0, 0], [0.82, -0.3, 0.3, 5.6, 0, 0, 0], [1, -0.3, 0.3, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'At first only into the left side', 'This is the heart in the fourth to fifth week, opened from in front, with the right side of the embryo on the left of the picture. The common atrium joins the ventricles through one opening, the atrioventricular canal. At first the canal leads only into the primitive ventricle, the future left ventricle.'],
    [0.22, 'The canal moves to the middle', 'The canal then widens toward the right until it lies over both ventricles. This step matters: only now can blood from the atrium pass directly into the future right ventricle. If the canal stays on the left, both openings lead to the left ventricle, which is called double inlet left ventricle.'],
    [0.42, 'Four cushions', 'Now we look down into the canal from the atrium. Its wall carries four endocardial cushions: a ventral and a dorsal one, which are large, and a small one on each side. They are made of cardiac jelly into which cells from the endocardium have moved.'],
    [0.62, 'Two openings', 'By the end of the fifth week the ventral and dorsal cushions grow toward each other and fuse. They divide the canal into a right and a left atrioventricular opening. The side cushions and the tissue around the openings later take part in the tricuspid and mitral valves.'],
    [0.82, 'If the cushions do not fuse', 'If the ventral and dorsal cushions stay apart, one common opening remains, guarded by one common valve. The lower part of the atrial septum and the upper part of the ventricular septum are then missing as well. This is an atrioventricular septal defect, and it is typical of Down syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 80, A = new THREE.Group(), B = new THREE.Group(); g.add(A, B); const H = new HSec(A);
    const rb = { geo: RBC, mat: M(0xc82030, { rough: 0.35, coat: 0.8, coatR: 0.2, flat: true }) }, f1 = new Flow(A, [V(0.0, 1.1, 0.25), V(0.5, 0.55, 0.25), V(0.58, 0.05, 0.25), V(0.65, -0.6, 0.25), V(0.5, -1.2, 0.2)], 34, 0, 0.06, 0.6, rb), f2 = new Flow(A, [V(-0.3, 1.1, 0.25), V(-0.4, 0.5, 0.25), V(-0.42, 0.0, 0.25), V(-0.55, -0.6, 0.25), V(-0.45, -1.2, 0.2)], 30, 0, 0.06, 0.6, rb);
    // the canal seen from the atrium: ventral at the top, right side at the left
    const Z = 0.35, sl = (m) => { const s = new MSlab(m); B.add(s.mesh); return s; }, O = oval(0, 0, 1.75, 1.2, 0, 90), I = oval(0, 0, 1.42, 0.88, 0, 90); sl(matte(HC.epi)).set(ring(oval(0, 0, 1.84, 1.29, 0, 90), O), -Z, Z - 0.03); sl(matte(HC.wall)).set(ring(O, I), -Z, Z); sl(matte(0x3a0e16)).set(I, -Z - 0.08, -Z + 0.02); const cM = matte(HC.cush), c2 = matte(0xe8b470), ven = sl(cM), dor = sl(cM), la = [sl(c2), sl(c2)], rf = matte(0xf4e6bc), seam = sl(rf);
    const big = (d, k, w) => closed([[-w, d * 0.95], [-w * 0.92, d * lerp(0.62, 0.12, k)], [-w * 0.5, d * lerp(0.46, -0.0, k)], [0, d * lerp(0.4, -0.02, k)], [w * 0.5, d * lerp(0.46, 0.0, k)], [w * 0.92, d * lerp(0.62, 0.12, k)], [w, d * 0.95], [0, d * 1.02]], 90);
    S.lab('Common atrium', V(-0.5, 0.95, 0), 0.03, 0.42, [-130, -30]); S.lab('Atrioventricular canal', () => V(S.t < 0.22 ? 0.55 : 0.3, 0.08, 0.2), 0.03, 0.42, [170, -20]); S.lab('Future left ventricle', V(0.75, -0.9, 0), 0.04, 0.42, [110, 30]); S.lab('Future right ventricle', V(-0.75, -0.9, 0), 0.04, 0.42, [-110, 30]); S.lab('The canal widens to the right', V(-0.55, 0.1, 0.4), 0.29, 0.42, [-130, 0]);
    S.lab('Ventral cushion', V(0, 0.68, Z), 0.46, 0.62, [70, -60]); S.lab('Dorsal cushion', V(0, -0.68, Z), 0.46, 0.62, [70, 60]); S.lab('Side cushion', V(-1.22, 0, Z), 0.47, 0.62, [-80, 0]);
    S.lab('Right opening: tricuspid', V(-0.85, 0, 0), 0.68, 0.82, [-120, 60]); S.lab('Left opening: mitral', V(0.85, 0, 0), 0.68, 0.82, [120, 60]); S.lab('Fused cushions', V(0, 0.1, Z), 0.67, 0.82, [60, -110]);
    S.lab('One common opening', V(0.4, 0, 0), 0.86, 1, [140, 20]); S.lab('Cushions did not fuse', V(0, 0.45, Z), 0.86, 1, [-110, -80]); let k0 = '';
    return (t) => { const b = ss(t, 0.415, 0.43), s = t * D; A.visible = b < 0.5; B.visible = b >= 0.5; const m = ss(t, 0.22, 0.34); if (A.visible) { H.set({ cx: lerp(0.58, 0, m), cw: lerp(0.3, 0.72, m), ven: lerp(0.35, 0.7, m), sep: lerp(0.18, 0.4, m), cu: 0, lat: 0.6 }); f1.update(s, 1); f2.update(s, ss(t, 0.29, 0.34)); }
      const g0 = ss(t, 0.42, 0.5), k = lerp(ss(t, 0.61, 0.68), 0, ss(t, 0.8, 0.85)), q = [g0, k].map(v => v.toFixed(3)).join(); if (B.visible && q !== k0) { k0 = q; const w = lerp(0.5, 0.42, k); [[ven, 1], [dor, -1]].forEach(([o, d]) => { const P = big(d, k * 1, w * lerp(0.6, 1, g0)).map(([x, y]) => [x, d * 0.98 - (d * 0.98 - y) * lerp(0.4, 1, g0)]); o.set(d > 0 ? P : P.slice().reverse(), -Z + 0.02, Z + 0.05); }); la.forEach((o, i) => { const x = i ? -1.44 : 1.44, d = i ? 1 : -1, P = closed([[x, 0.42], [x + d * 0.26 * g0, 0.25], [x + d * 0.32 * g0, 0], [x + d * 0.26 * g0, -0.25], [x, -0.42], [x - d * 0.06, 0]], 50); o.set(i ? P.slice().reverse() : P, -Z + 0.02, Z + 0.03); }); seam.mesh.visible = k > 0.9; if (k > 0.9) seam.set(oval(0, 0, 0.36, 0.022, 0, 40), -Z, Z + 0.075); } };
  },
};
