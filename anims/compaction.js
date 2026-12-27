/* ---------- 481. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e51';
import { grow, dots, R } from './_kit.js?v=e51';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e51';
import { finger, closed } from './_hsec.js?v=e51';
import { NC, star, spark, wire } from './_cord.js?v=e51';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e51';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e51';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e51';

export default {
  id: 'compaction', look: 'real', title: 'Compaction, morula, blastocyst: the first choice of the cells', ch: 'General embryology', sys: 'Early development', dur: 90, poster: 0.72,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9),
  steps: [
    [0, 'Eight loose cells', 'On the third day the embryo has eight cells inside the zona pellucida. They are round and touch each other only a little. As far as we know they are still all alike, and none of them has a fixed task yet.'],
    [0.2, 'Compaction', 'Now the cells pull close together and become flat against each other. Their borders can hardly be seen any more. This is compaction. The adhesion protein E-cadherin holds them together, and tight junctions seal the outside. For the first time there is an inside and an outside.'],
    [0.4, 'Morula: place decides', 'The cells go on dividing, and the solid ball is called a morula. Some cells now lie inside, others outside. Their place decides their task. The outer cells become the trophoblast, for the placenta. The inner cells become the inner cell mass, for the embryo itself.'],
    [0.6, 'Fluid makes a blastocyst', 'About day four the embryo is in the uterus. The outer cells move fluid inwards, and one cavity forms, the blastocystic cavity. The inner cell mass is pushed to one side. This side is called the embryonic pole. The cells of the trophoblast become flat.'],
    [0.8, 'Hatching', 'About day five the blastocyst leaves the zona pellucida through a small hole. Until now the zona has kept the cells together and has stopped the embryo from sticking to the uterine tube. Only a free blastocyst can grow in size and attach to the uterus.'],
  ],
  build(S) {
    const g = S.root, A = new THREE.Group(), B = new THREE.Group(); g.add(A, B); const zn = dyn(g, 0x90c8d8), zi = dyn(g, 0x243444);
    const c8 = [[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]].map((p, j) => { const m = matte([0xf0b088, 0xecaa84, 0xf2b890, 0xe8a480, 0xeeb08a, 0xf0b48c, 0xe8a884, 0xecb088][j]); const b = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), m); A.add(b); return { b, p: new THREE.Vector3(...p) }; }); A.rotation.set(0.35, 0.45, 0);
    const TR = 0x58b098, IC = 0xf0a060; const tr = dyn(B, TR), inn = dyn(B, 0xf0d8c8), cav = dyn(B, 0x90c8e8), NT = 18, nt = Array.from({ length: NT }, () => ball(B, 0x205848, 0, 0, 0.12, 0.075, 1.3, 0.8)), bd = Array.from({ length: NT }, () => { const w = new THREE.Mesh(new THREE.BoxGeometry(1, 0.022, 0.02), matte(0x1c5044)); B.add(w); return w; });
    const ic = [[0, 0], [0.33, 0.06], [-0.33, 0.04], [0.17, 0.32], [-0.18, 0.32], [0.17, -0.27], [-0.17, -0.27], [0.5, 0.33], [-0.5, 0.32]].map(([x, y], j) => { const e = new THREE.Group(); B.add(e); K(e, IC, oval(0, 0, 0.19, 0.18, 0, 40), -0.1, 0.05); ball(e, 0x904820, 0, 0, 0.06, 0.075); return { e, x, y }; });
    const jn = Array.from({ length: 12 }, (_, j) => { const a = j / 12 * 6.283; return ball(g, tissue(0xffe860, { em: 0xffd840, emI: 0.6 }), 0.98 * Math.cos(a), 0.98 * Math.sin(a), 0.5, 0.045); }), fl = dots(g, 40, tissue(0xb0e0ff, { em: 0x60b0f0, emI: 0.6 }), () => [V(), 0]), M4 = new THREE.Matrix4();
    const st = (t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)); return { i, c: i === 0 ? 0 : i === 1 ? ss(t, 0.22, 0.32) : 1, b: i < 3 ? 0 : i === 3 ? ss(t, 0.62, 0.72) : 1, h: i === 4 ? ss(t, 0.82, 0.92) : 0 }; }, ZR = 1.42;
    const outl = (s, n = 120, k = 0) => { const R0 = lerp(1.02, 1.3, s.b) - k; return Array.from({ length: n }, (_, j) => { const a = j / n * 6.283 + 1.5708, x0 = R0 * Math.cos(a), y0 = R0 * Math.sin(a); if (!s.h) return [x0, y0]; const c = Math.cos(a), sn = Math.sin(a), nk = 1 - lerp(0, 0.62, s.h) * Math.exp(-Math.pow((c * 1.75 - 0.05) / 0.42, 2)), x1 = (1.95 - k) * c + 0.15, y1 = (1.18 - k * (0.9 + 0.1)) * sn * nk - (nk < 0.7 ? 0 : 0) ; return [lerp(x0, x1, s.h), lerp(y0, y1, s.h)]; }); };
    let tt = 0; const P = (f) => () => f(st(tt));
    S.lab('Zona pellucida', () => { const s = st(tt); return V(-1.0 - 0.95 * s.h, 1.03, 0); }, 0.02, 1, [-90, -60]); S.lab('Eight cells (blastomeres)', V(0.75, 0.55, 0.8), 0.04, 0.2, [150, -60]); S.lab('Gaps between the cells', V(0.02, -0.02, 0.9), 0.07, 0.2, [230, 120]);
    S.lab('Borders disappear', V(0.1, 0.1, 0.95), 0.31, 0.4, [220, -110]); S.lab('Tight junctions outside', () => jn[10].position.clone(), 0.31, 0.4, [120, 60]);
    S.lab('Outer cells: trophoblast', V(0.8, 0.45, 0.1), 0.45, 0.6, [150, -70]); S.lab('Inner cells: inner cell mass', V(0.2, -0.05, 0.1), 0.48, 0.6, [210, 120]);
    S.lab('Inner cell mass', P(s => V(lerp(0.25, -0.88, s.h), lerp(0.78, 0.45, s.h), 0.1)), 0.69, 1, [-190, 60]); S.lab('Blastocystic cavity', P(s => V(lerp(0.1, 1.15, s.h), lerp(-0.45, 0, s.h), 0.05)), 0.7, 1, [200, 90]); S.lab('Trophoblast', P(s => V(lerp(1.22, 1.6, s.h), lerp(0.1, 0.65, s.h), 0.1)), 0.67, 1, [110, -70]); S.lab('Embryonic pole', V(0, 1.3, 0.1), 0.71, 0.8, [120, -40]); S.lab('Hole in the zona', V(0.2, 0.55, 0.05), 0.88, 1, [60, -150]);
    return (t) => { tt = t; const s = st(t), { i, c, b, h } = s, zx = -0.95 * h, zr = ZR, gp = 0.5 * h; const a0 = gp * 0.85; if (h > 0.05) { const N = 90, O = [], I = []; for (let j = 0; j <= N; j++) { const a = lerp(a0, 6.283 - a0, j / N); O.push([zx + (zr + 0.09) * Math.cos(a), (zr + 0.09) * Math.sin(a)]); I.unshift([zx + (zr - 0.04) * Math.cos(a), (zr - 0.04) * Math.sin(a)]); } zn.set([...O, ...I], -0.3, 0.1); } else zn.set(ring(oval(0, 0, zr + 0.13, zr + 0.13, 0, 110), oval(0, 0, zr, zr, 0, 110)), -0.3, 0.1); zi.m.visible = h < 0.05; if (h < 0.05) zi.set(oval(0, 0, zr, zr, 0, 90), -1.4, -1.3);
      A.visible = i < 2; B.visible = i > 1; c8.forEach(q => { const d = lerp(0.46, 0.345, c), r = lerp(0.47, 0.6, c); q.b.position.copy(q.p).multiplyScalar(d); q.b.scale.setScalar(r); q.b.material.color.lerp(new THREE.Color(0xf0b088), 0); }); jn.forEach((q, j) => { q.visible = i === 1 && t > 0.29 + 0.002 * j; });
      if (i > 1) { const th = lerp(0.36, 0.14, b); tr.set(outl(s, 150), -0.2, 0.06); inn.m.visible = b < 0.5; if (b < 0.5) inn.set(outl(s, 110, th), -0.15, 0.03); cav.m.visible = b > 0.03; if (cav.m.visible) { const io = outl(s, 120, th); cav.set(b > 0.97 ? io : io.map(([x, y]) => [lerp(0, x, b), lerp(-0.25, y, b)]), -0.15, 0.065); }
        const mid = outl(s, NT, th / 2), o2 = outl(s, NT * 2), i2 = outl(s, NT * 2, th); nt.forEach((q, j) => { q.position.set(mid[j][0], mid[j][1], 0.08); const z = lerp(1, 0.75, b); q.scale.set(1.3 * z, 0.8 * z, z); const p = mid[(j + 1) % NT], r = mid[(j + NT - 1) % NT]; q.rotation.z = Math.atan2(p[1] - r[1], p[0] - r[0]); }); bd.forEach((w, j) => { const p = o2[j * 2 + 1], q = i2[j * 2 + 1]; w.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.07); w.scale.x = Math.hypot(p[0] - q[0], p[1] - q[1]); w.rotation.z = Math.atan2(p[1] - q[1], p[0] - q[0]); });
        const k = i === 2 ? ss(t, 0.41, 0.45) : 1; ic.forEach((q, j) => { const f = lerp(1, 0.88, b); q.e.position.set(lerp(q.x * f * (b > 0 ? lerp(1, 1.12, b) : 1), -0.9 + q.x * 0.66, h), lerp(q.y * f + lerp(-0.02, 0.74 - (Math.abs(q.x) > 0.45 ? 0.05 : 0), b), 0.46 + q.y * 0.62, h), 0.06); q.e.visible = j < 7 || b > 0.6; const z = lerp(1, 0.85, h); q.e.scale.set(z, z, 1); }); }
      for (let j = 0; j < 40; j++) { const a = R(j) * 6.283, u = (t * 12 + R(j + 7)) % 1, r = lerp(1.38, 0.85, u), s0 = i === 3 && a % 6.283 > 2.6 ? 0.035 : 0; M4.makeScale(s0, s0, s0); M4.setPosition(r * Math.cos(a), r * Math.sin(a), 0.2); fl.mesh.setMatrixAt(j, M4); } fl.mesh.instanceMatrix.needsUpdate = true; };
  },
};
