/* ---------- 480. */
import * as THREE from 'three';
import { V, M, ss, lerp, tissue, win, ellip, tube, setOp } from '../anim.js?v=e54';
import { grow, dots, R } from './_kit.js?v=e54';
import { vtube, matte, holdCam, MSlab, slab, oval, ring, smooth, sheet, cellBox } from './_repro.js?v=e54';
import { finger, closed } from './_hsec.js?v=e54';
import { NC, star, spark, wire } from './_cord.js?v=e54';
import { BC, ccw, sh, both, mixP, K, dyn, ball, pop, still, box, pv, arrow } from './_brain.js?v=e54';
import { EC, band, mvr, eyeSec, stream, headFront, eyesFront } from './_sense.js?v=e54';
import { PC, prof, womb, chrom, ped, line, person, hand, FG, pill, rodP } from './_clin.js?v=e54';

export default {
  id: 'zonablock', look: 'real', title: 'Three walls around the oocyte and the block to a second sperm', ch: 'General embryology', sys: 'Early development', dur: 90, poster: 0.72,
  cam: [0, 0, 6, 0, 0, 0], view: still(6.9),
  steps: [
    [0, 'First wall: the corona radiata', 'We look at a small piece of the surface of the oocyte, from outside to inside. Of the many millions of sperm only a few hundred come so far. First they push between the cells of the corona radiata. Their beating tails and the enzyme hyaluronidase help them.'],
    [0.2, 'Second wall: the zona pellucida', 'The head of the sperm binds to a protein of the zona. This starts the acrosome reaction: the cap opens and gives out its enzymes. One of them, acrosin, helps to cut a narrow path through the zona. Several sperm may be in the zona at the same time.'],
    [0.4, 'Third wall: the cell membrane', 'The first sperm to reach the oocyte lies flat on its membrane. The two membranes fuse. The head and the tail enter the oocyte, but the membrane of the sperm stays behind on the surface. Now the oocyte must act quickly.'],
    [0.6, 'The door is closed', 'Just under its membrane the oocyte keeps many small sacs, the cortical granules. They open and empty their enzymes into the space outside. The membrane and the zona change, and no other sperm can bind or pass. This is the zona reaction, the block to polyspermy.'],
    [0.8, 'If two sperm enter', 'Sometimes two sperm enter at almost the same time. Then there are three sets of chromosomes, sixty-nine instead of forty-six. This is called triploidy. Nearly all of these embryos die early. They make up about one fifth of the miscarriages that are due to abnormal chromosomes.'],
  ],
  build(S) {
    const g = new THREE.Group(), C = new THREE.Group(); S.root.add(g, C); const wv = (y, a, x0 = -2.75, x1 = 2.75) => Array.from({ length: 40 }, (_, j) => { const x = lerp(x0, x1, j / 39); return [x, y - a * x * x]; });
    const bandY = (y0, y1, a = 0.035) => [...wv(y0, a), ...wv(y1, a).reverse()];
    K(g, 0xf4dca0, bandY(-0.62, -1.75), -0.45, -0.25); const mem = dyn(g, 0xe0a040), zo = K(g, 0x78c8d8, bandY(0.55, -0.32), -0.4, -0.12), zm = zo.mesh.material; const zf = dyn(g, 0x7060c0); const yv = K(g, 0x283848, bandY(-0.32, -0.62), -0.45, -0.35);
    const co = [-2.35, -1.75, -1.0, -0.2, 0.62, 1.35, 1.95, 2.5].map((x, j) => { const e = new THREE.Group(); e.position.set(x, 1.0 - 0.035 * x * x + 0.1 * (j % 2), 0); e.rotation.z = -0.07 * x; g.add(e); K(e, 0xd0a8dc, cellBox(0, 0, 0.21, 0.32, 40), -0.25, -0.02); ball(e, 0x6a4090, 0, 0, 0, 0.1); return e; });
    const cg = Array.from({ length: 13 }, (_, j) => { const x = -2.4 + 0.4 * j; return { x, y: -0.78 - 0.035 * x * x, m: ball(g, 0xe05878, x, -0.78 - 0.035 * x * x, -0.2, 0.085) }; }), en = dots(g, 78, tissue(0xff80a0, { em: 0xff5080, emI: 0.7 }), () => [V(), 0]), en2 = dots(g, 40, tissue(0x70f090, { em: 0x40e060, emI: 0.7 }), () => [V(), 0]), M4 = new THREE.Matrix4(), put = (d, j, x, y, s, z = 0.1) => { M4.makeScale(s, s, s); M4.setPosition(x, y, z); d.mesh.setMatrixAt(j, M4); d.mesh.instanceMatrix.needsUpdate = true; };
    const sperm = (G) => { const e = new THREE.Group(); G.add(e); const hd = K(e, 0x5080d0, sh([[0, -0.21], [0.12, -0.08], [0.125, 0.06], [0.05, 0.17], [-0.05, 0.17], [-0.125, 0.06], [-0.12, -0.08]], 50), -0.05, 0.1), cap = K(e, 0x58d078, sh([[0, -0.25], [0.15, -0.1], [0.155, 0.0], [0.12, 0.0], [0, -0.13], [-0.12, 0.0], [-0.155, 0.0], [-0.15, -0.1]], 60), -0.02, 0.13); const tl = wire(e, matte(0x90b0e0), pv(Array.from({ length: 16 }, (_, j) => [0.05 * Math.sin(j * 0.8), 0.17 + 0.05 * j]), 0.03), 0.022, 40); return { G: e, hd, cap, tl }; };
    const sp = [[-1.38, 0], [0.22, 1], [0.99, 2], [-0.6, 3], [2.22, 4]].map(([x, k]) => ({ ...sperm(g), x, k }));
    const pth = dyn(g, 0x283848);
    K(C, 0x78c8d8, ring(oval(0, 0, 1.62, 1.58, 0, 110), oval(0, 0, 1.4, 1.36, 0, 110)), -0.3, -0.1); K(C, 0x283848, oval(0, 0, 1.4, 1.36, 0, 110), -0.4, -0.32); K(C, 0xf4dca0, oval(0, 0, 1.3, 1.26, 0, 110), -0.35, -0.15); ball(C, 0xf0c888, 0.2, 1.31, 0, 0.1, 1.5, 0.7); const pn = [[-0.62, 0.28, 0x4a90e0], [0.62, 0.28, 0x4a90e0], [0, -0.55, 0xe05878]].map(([x, y, c], j) => { const e = new THREE.Group(); C.add(e); K(e, 0xe8d8f0, oval(0, 0, 0.4, 0.4, 0, 60), -0.15, 0); [[-0.17, 0.05, 0.3], [0.0, 0.1, -0.4], [0.17, -0.02, 0.2], [-0.02, -0.16, 1.3]].forEach(([a, b, r]) => K(e, c, rodP([[a - 0.09 * Math.sin(r), b - 0.09 * Math.cos(r)], [a + 0.09 * Math.sin(r), b + 0.09 * Math.cos(r)]], 0.038), 0, 0.08)); return { G: e, x, y }; });
    const sy = (s, t) => { const i = Math.min(4, Math.floor(t * 5 + 1e-6)), c = 0.035 * s.x * s.x, u = (a, b) => ss(t, a, b); if (s.k === 1) return (i === 0 ? lerp(2.1, 0.82, u(0.02, 0.13)) : i === 1 ? lerp(0.82, -0.12, u(0.23, 0.33)) : i === 2 ? lerp(-0.12, -0.98, u(0.42, 0.52)) : lerp(-0.98, -1.25, u(0.6, 0.68))) - c; const e = [1.05, 0, 0.95, 1.15, 1.25][s.k], f = [0.42, 0, 0.3, 0.86, 0.9][s.k]; if (i === 0) return lerp(2.4 + 0.2 * s.k, e, u(0.03, 0.13)) - c; if (i === 1) return lerp(e, f, u(0.23, 0.33)) - c; if (i < 4) return f - c; return f - c; };
    let tt = 0; const at = (k, dy = 0) => () => V(sp[k].x, sy(sp[k], tt) + dy, 0.1);
    S.lab('Corona radiata', V(-1.75, 1.0, 0), 0.02, 0.4, [-70, -90]); S.lab('Zona pellucida', V(2.2, -0.05, -0.1), 0.03, 0.8, [70, -90]); S.lab('Sperm', at(1), 0.05, 0.2, [150, -90]); S.lab('Oocyte', V(1.9, -1.4, -0.2), 0.04, 0.8, [110, 20]);
    S.lab('Enzymes open a path', () => V(0.22, sy(sp[1], tt) - 0.25, 0.1), 0.26, 0.4, [-190, 150]); S.lab('Acrosome has opened', at(0), 0.29, 0.4, [-90, 130]);
    S.lab('Membranes fuse', V(0.32, -0.64, 0.05), 0.46, 0.6, [-190, -40]); S.lab('Sperm inside the oocyte', at(1, -0.1), 0.5, 0.6, [-100, 90]); S.lab('Cortical granules', () => cg[2].m.position.clone(), 0.42, 0.66, [-60, 60]);
    S.lab('Enzymes are set free', V(-0.9, -0.52, 0.1), 0.65, 0.8, [-190, 130]); S.lab('Zona has changed', V(1.5, 0.2, -0.05), 0.71, 0.8, [110, -160]); S.lab('Other sperm cannot pass', at(3, 0.1), 0.72, 0.8, [-120, -90]);
    S.lab('From sperm 1: 23', V(-0.62, 0.4, 0.1), 0.84, 1, [-190, -70]); S.lab('From sperm 2: 23', V(0.62, 0.4, 0.1), 0.86, 1, [190, -70]); S.lab('From the oocyte: 23', V(0, -0.65, 0.1), 0.88, 1, [220, 70]); S.lab('Together 69', V(0, 0.02, 0), 0.91, 1, [-270, 90]);
    return (t) => { tt = t; const i = Math.min(4, Math.floor(t * 5 + 1e-6)); g.visible = i < 4; C.visible = i === 4; if (i === 4) { pn.forEach((p, j) => { const a = ss(t, 0.82, 0.92); p.G.position.set(lerp(p.x * 1.35, p.x * 0.78, a), lerp(p.y * 1.3, p.y * 0.78, a), 0); }); return; }
      const op = i === 0 ? 0 : i === 1 ? ss(t, 0.24, 0.28) : 1, z = i === 3 ? ss(t, 0.65, 0.73) : 0; sp.forEach(s => { const y = sy(s, t); s.G.position.set(s.x, y, s.k === 1 ? 0.05 : 0); const wall = y + 0.035 * s.x * s.x < 0.75; s.cap.mesh.visible = !(op > 0.5 && wall) ; s.G.rotation.z = -0.07 * s.x + 0.05 * Math.sin(t * 160 + s.k); s.hd.mesh.scale.setScalar(1); });
      mem.set([...wv(-0.6, 0.035), ...wv(-0.68, 0.035).reverse()], -0.4, -0.12); const y1 = sy(sp[1], t) - 0.2; pth.m.visible = i > 0 && y1 < 0.5; if (pth.m.visible) pth.set(rodP([[0.22, 0.34], [0.22, Math.max(-0.3, y1)]], 0.17), -0.3, -0.105); zf.m.visible = z > 0.02; if (z > 0.02) zf.set([...wv(lerp(-0.31, 0.54, z), 0.035), ...wv(-0.31, 0.035).reverse()], -0.3, -0.1);
      cg.forEach((q, j) => { const d = Math.abs(q.x - 0.22), k = i === 3 ? ss(t, 0.61 + 0.012 * d, 0.63 + 0.012 * d) : 0; q.m.position.y = lerp(q.y, q.y + 0.14, k); q.m.scale.setScalar(1 - k + 0.001); for (let n = 0; n < 6; n++) { const r = j * 6 + n, u = i === 3 ? ss(t, 0.625 + 0.012 * d, 0.67 + 0.012 * d) : 0; put(en, r, q.x + (R(r) - 0.5) * 0.5 * u, lerp(q.y + 0.14, -0.48 - 0.035 * q.x * q.x + (R(r + 5) - 0.5) * 0.2, u), u > 0.02 ? 0.032 : 0); } });
      for (let j = 0; j < 40; j++) { const s = sp[[0, 1, 1, 2][j % 4]], u = (t * 14 + R(j)) % 1, on = i === 1 && t > 0.25; put(en2, j, s.x + (R(j + 9) - 0.5) * 0.4 * u, sy(s, t) - 0.18 - 0.28 * u, on ? 0.03 : 0); } };
  },
};
