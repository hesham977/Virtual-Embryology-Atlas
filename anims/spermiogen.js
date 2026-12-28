/* ---------- 474. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e58';
import { grow, dots, R } from './_kit.js?v=e58';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e58';
import { finger, closed } from './_hsec.js?v=e58';
import { NC, star, spark, wire } from './_cord.js?v=e58';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e58';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e58';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e58';

export default {
  id: 'spermiogen', look: 'real', title: 'Spermiogenesis: how a round spermatid becomes a sperm', ch: 'General embryology', sys: 'Genital system', dur: 86, poster: 0.55,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9),
  steps: [
    [0, 'The round spermatid', 'Meiosis is finished. The spermatid is a small round cell with twenty-three chromosomes. It will not divide again; it only changes its shape. Important for the next steps are the nucleus, the Golgi complex, the two centrioles and the mitochondria.'],
    [0.2, 'The acrosome', 'The Golgi complex makes small vesicles filled with enzymes. They join into one large vesicle on the front of the nucleus. This vesicle spreads like a cap and covers the front half of the nucleus. It is the acrosome. Its enzymes will help the sperm to reach the oocyte.'],
    [0.4, 'Nucleus and tail', 'Now the nucleus becomes smaller, longer and very dense, because its DNA is packed tightly. This protects the DNA on the long way. At the opposite end the centrioles take their place, and from one of them the tail grows out.'],
    [0.6, 'Middle piece and residual body', 'The mitochondria gather around the first part of the tail and form a tight spiral. This is the middle piece, which gives energy for swimming. Most of the cytoplasm is no longer needed. It slides back along the tail and is thrown off as the residual body.'],
    [0.8, 'Release into the lumen', 'All this time the head was held by a Sertoli cell. Now the Sertoli cell lets it go, and the sperm is free in the lumen. This release is called spermiation. The Sertoli cell eats the residual body. The sperm looks complete, but it can hardly swim yet. It learns this in the epididymis.'],
  ],
  build(S) {
    const g = new THREE.Group(); S.root.add(g); const cy = dyn(g, 0xe8c8b8), nu = dyn(g, 0x7858a8), ac = dyn(g, 0x58c078), go = [0, 1, 2, 3].map(i => K(g, 0xf0a040, band(0.2 + 0.075 * i, 0.245 + 0.075 * i, -50, 50, 0, 0, 24), 0.02, 0.1).mesh), vs = Array.from({ length: 8 }, () => ball(g, 0x70e090, 0, 0, 0.12, 0.05)), ce = [0, 1].map(() => K(g, 0xffe860, rodP([[-0.06, 0], [0.06, 0]], 0.035), 0.02, 0.14).mesh), MI = Array.from({ length: 16 }, () => ball(g, 0xe06050, 0, 0, 0.1, 0.085, 1.25, 0.7)), tail = dyn(g, 0xc8d8e8), rb = dyn(g, 0xe8c8b8), rd = Array.from({ length: 7 }, () => ball(g, 0xa07868, 0, 0, 0.1, 0.05));
    const se = dyn(g, 0x90c0a0), seN = ball(g, 0x486850, -2.45, 0.0, 0.05, 0.2, 0.8, 1.4);
    const st = (t) => { const a = ss(t, 0.24, 0.32), c = ss(t, 0.41, 0.52), m = ss(t, 0.61, 0.69), r = ss(t, 0.68, 0.74), f = ss(t, 0.83, 0.9); return { a, c, m, r, f }; };
    const nx = (c) => lerp(0, -1.05, c), at = (o) => S.root.localToWorld(V(...o)); const hx = (t) => { const q = st(t); return nx(q.c) + 0.75 * q.f; };
    S.lab('Nucleus', () => V(hx(tt), 0, 0.15), 0.02, 0.2, [-60, 190]); S.lab('Golgi complex', V(-0.93, 0.12, 0.1), 0.04, 0.2, [-120, -70]); S.lab('Centrioles', V(0.92, 0.1, 0.12), 0.06, 0.2, [120, -80]); S.lab('Mitochondria', V(0.35, -0.95, 0.1), 0.08, 0.2, [130, 40]);
    S.lab('Vesicles from the Golgi complex', () => vs[1].position.clone(), 0.22, 0.29, [-110, 110]); S.lab('Acrosome: a cap of enzymes', V(-0.5, 0.42, 0.12), 0.3, 0.4, [-90, -120]);
    S.lab('Dense, long nucleus', () => V(nx(st(tt).c), 0.05, 0.12), 0.46, 0.6, [10, -160]); S.lab('Acrosome', () => V(nx(st(tt).c) - 0.52, 0.0, 0.12), 0.49, 0.8, [-50, 150]); S.lab('Tail grows', V(1.6, 0.05, 0), 0.5, 0.6, [40, -110]);
    S.lab('Spiral of mitochondria', V(0.15, 0.1, 0.1), 0.68, 0.8, [-10, -150]); S.lab('Residual body', () => V(1.55, -0.55, 0.1), 0.72, 0.8, [80, 90]);
    S.lab('Sertoli cell', V(-2.3, -0.8, 0), 0.82, 1, [-10, 90]); S.lab('Free sperm', () => V(hx(tt), 0.1, 0.1), 0.9, 1, [10, -160]); S.lab('Residual body is eaten', () => rb0(tt), 0.9, 1, [170, 70]); let tt = 0; const rb0 = (t) => { const f = ss(t, 0.85, 0.91); return V(lerp(1.55, -1.95, f), lerp(-0.6, -0.85, f), 0.12); };
    return (t) => { tt = t; const { a, c, m, r, f } = st(t), i = Math.min(4, Math.floor(t * 5 + 1e-6)), X = nx(c) + 0.75 * f, rx = lerp(0.62, 0.44, c), ry = lerp(0.62, 0.25, c); const wob = 0;
      nu.set(sh(oval(X, 0, rx, ry, 0, 40).map(([x, y]) => [x, y * (1 + 0.12 * c * ((x - X) / rx))]), 100), -0.1, 0.08); if (a > 0.03) { ac.m.visible = true; const w = lerp(20, 88, a) * Math.PI / 180, O = [], I = []; for (let j = 0; j <= 30; j++) { const q = Math.PI - w + 2 * w * j / 30, th = lerp(0.18, 0.1, a) * (1 - 0.75 * Math.pow(Math.abs(j - 15) / 15, 3)), yf = (1 + 0.12 * c * Math.cos(q)); O.push([X + (rx + th) * Math.cos(q), (ry + th) * Math.sin(q) * yf]); I.unshift([X + rx * Math.cos(q), ry * Math.sin(q) * yf]); } ac.set([...O, ...I], -0.08, 0.11); } else ac.m.visible = false;
      const gx = lerp(-0.72, 0.55, c), gs = 1 - ss(t, 0.5, 0.58); go.forEach(e => { e.visible = gs > 0.05 && t < 0.58; e.position.set(lerp(-0.68, 0.2, c) - 0.02, lerp(0.08, 0.38, c), 0); e.rotation.z = Math.PI; e.scale.setScalar(Math.max(0.01, gs * lerp(0.85, 0.55, c))); });
      vs.forEach((v, j) => { const u = ss(t, 0.205 + 0.008 * j, 0.235 + 0.008 * j), an = Math.PI + (R(j) - 0.5) * 1.1; v.visible = i === 1 && u > 0.02 && u < 0.98; v.position.set(lerp(-0.98, (rx + 0.06) * Math.cos(an), u), lerp(0.08 + (R(j + 5) - 0.5) * 0.3, ry * Math.sin(an) * 0.7, u) + 0.12 * Math.sin(u * 3.14) * (j % 2 ? 1 : -1), 0.12); });
      const cx0 = lerp(0.92, X + rx + 0.07, c); ce.forEach((e, j) => { e.position.set(cx0 + (j ? 0.0 : 0.03), lerp(j ? 0.16 : 0.04, j ? 0.05 : -0.02, c), 0); e.rotation.z = j ? Math.PI / 2 : 0; e.scale.setScalar(lerp(1, 0.75, c)); });
      const L = 3.2 * ss(t, 0.45, 0.54); tail.m.visible = L > 0.06; if (L > 0.06) tail.set(rodP(Array.from({ length: 40 }, (_, j) => { const u = j / 39, x = X + rx + 0.08 + L * u; return [x, 0.12 * u * Math.sin(u * 7 + (i === 4 ? t * 60 : 0))]; }), 0.055, 0.02), -0.06, 0.05);
      MI.forEach((e, j) => { const an = (j < 8 ? 1 : -1) * (0.55 + (j % 8) / 7 * 2.04), q0 = [0.93 * Math.cos(an), 0.93 * Math.sin(an)]; const q1 = [lerp(X + 0.6, X + 1.5, R(j)), (j % 2 ? 1 : -1) * lerp(0.2, 0.42, R(j + 7))], q2 = [X + rx + 0.2 + 0.058 * j, (j % 2 ? 0.035 : -0.035)]; const b = [lerp(q0[0], q1[0], c), lerp(q0[1], q1[1], c)]; e.position.set(lerp(b[0], q2[0], m), lerp(b[1], q2[1], m), 0.09); e.rotation.z = lerp(an, 1.15, m); });
      cy.m.visible = r < 0.9; if (cy.m.visible) cy.set(sh(c < 0.02 ? oval(0, 0, 1.22, 1.2, 0, 60) : Array.from({ length: 60 }, (_, j) => { const q = j / 60 * 6.283, cs = Math.cos(q), sn = Math.sin(q); const E = [lerp(1.22 * cs, 0.1 + 1.72 * cs, c), 1.2 * sn]; const y1 = sn * lerp(0.4, 0.62, (cs + 1) / 2), y2 = sn * (cs < -0.35 ? 0.38 : 0.13); return [lerp(E[0], X + 0.42 + 1.12 * cs, Math.max(m, c * 0.6)), lerp(lerp(E[1], y1, c), y2, r)]; }), 140), -0.3, -0.12);
      rb.m.visible = r > 0.05 && f < 0.999; const rp = rb0(t), k = r * lerp(1, 0.75, ss(t, 0.85, 0.91)); const by = lerp(-0.1, rp.y, r), bx = lerp(0.7, rp.x, r); if (rb.m.visible) rb.set(sh([[-0.42, 0.05], [-0.1, 0.27], [0.35, 0.2], [0.45, -0.08], [0.1, -0.27], [-0.32, -0.2]].map(p => [bx + p[0] * k, by + p[1] * k]), 70), -0.1, 0.1); rd.forEach((e, j) => { e.visible = r > 0.3; e.position.set(bx + (R(j) - 0.5) * 0.6 * k, by + (R(j + 3) - 0.5) * 0.3 * k, 0.12); });
      const on = i === 4; se.m.visible = seN.visible = on; if (on) { const o = ss(t, 0.82, 0.86); se.set(sh([[-3.0, 1.6], [-2.2, 1.45], [-1.75, 0.9], [lerp(-1.0, -1.75, o), lerp(0.38, 0.5, o)], [lerp(-1.55, -1.85, o), 0.0], [lerp(-1.0, -1.75, o), lerp(-0.38, -0.45, o)], [-1.45, -0.85], [-1.7, -1.35], [-2.3, -1.6], [-3.0, -1.6]], 120), -0.35, -0.14); } };
  },
};
