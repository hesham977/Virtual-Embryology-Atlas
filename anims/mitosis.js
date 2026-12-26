/* ---------- 311. Cell cycle and mitosis (four chromosomes drawn for clarity) */
import * as THREE from 'three';
import { V, M, ss, setOp, lerp, tissue, tube, ball } from '../anim.js?v=e34';
import { R, dots } from './_kit.js?v=e34';
import { holdCam, Rod, chromatid, cellSkin } from './_repro.js?v=e34';

export default {
  id: 'mitosis', look: 'real', title: 'The cell cycle and mitosis', ch: 'General embryology', sys: 'Early development', dur: 80, poster: 0.5,
  cam: [0, 0.6, 5.4, 0, 0, 0], view: holdCam([[0, 0.4, 0.6, 5.0, 0, 0, 0], [0.2, 0.2, 0.4, 4.4, 0, 0, 0], [0.4, 0.8, 0.5, 4.6, 0, 0, 0], [0.56, 0.2, 0.4, 4.9, 0, 0, 0], [0.76, 0, 0.6, 6.2, 0, 0, 0], [1, 0.3, 0.7, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'Interphase', 'Between two divisions the cell is in interphase. In G1 it grows and makes proteins, in S phase it copies its DNA, and in G2 it gets ready to divide. The chromosomes are loose threads called chromatin, and only in this form can DNA be read and copied. A resting cell leaves the cycle and is said to be in G zero.'],
    [0.2, 'Prophase', 'Mitosis begins with prophase. The chromosomes condense, and each is now seen to have two sister chromatids joined at the centromere. The two centrosomes move to opposite poles and build the spindle from microtubules. The nucleolus disappears, the nuclear envelope breaks down, and spindle fibres catch the kinetochores.'],
    [0.4, 'Metaphase', 'In metaphase the chromosomes line up on the equator of the cell. Each chromatid is attached by its kinetochore to one pole. Chromosomes are now at their shortest and are easiest to see, so cells for a karyotype are stopped at this stage with colchicine, which blocks the spindle.'],
    [0.58, 'Anaphase', 'In anaphase the centromeres split and the sister chromatids separate; each is now a chromosome in its own right. The kinetochore fibres shorten and pull them to the poles, while the polar fibres lengthen and push the two poles apart.'],
    [0.76, 'Telophase and cytokinesis', 'In telophase a new nuclear envelope forms around each set, and the chromosomes loosen again. In cytokinesis a ring of actin and myosin tightens like a belt, and the cleavage furrow cuts the cell in two. The result is two identical diploid cells, each with forty-six chromosomes. Only four are drawn here to keep the picture clear.'],
  ],
  build(S) {
    const g = S.root, memM = M(0xc4dcf4, { op: 0.13, fade: true, rough: 0.15 }), sk = cellSkin(g, memM), envM = tissue(0x9a78c8, { op: 0.25, fade: true }), env = new THREE.Mesh(new THREE.SphereGeometry(0.78, 48, 32), envM), nlM = tissue(0x6a3a8a, { fade: true }), nl = ball(0.17, nlM, V(0.25, 0.2, 0.1)); g.add(env, nl);
    const env2 = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.46, 40, 28), tissue(0x9a78c8, { op: 0.35, fade: true })); g.add(m); return m; });
    const thM = tissue(0x5a80d8, { fade: true }), thR = tissue(0xe0606a, { fade: true }), th = [0, 1, 2, 3].map(k => { const m = tube(Array.from({ length: 26 }, (_, i) => { const a = R(i * 3 + k * 91) * 6.28, b = Math.acos(2 * R(i * 5 + k * 17) - 1), r = 0.62 * Math.cbrt(R(i * 7 + k * 31)); return V(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); }), 0.018, k % 2 ? thR : thM, 320); g.add(m); return m; });
    const gr = dots(g, 90, M(0xe8b8a0, { op: 0.7, fade: true }), (i, t) => { const a = R(i) * 6.28, b = Math.acos(2 * R(i + 1) - 1), r = lerp(0.9, 1.25, R(i + 2)), dd = 0.95 * ss(t, 0.62, 0.84), p = V(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)); p.x += (p.x > 0 ? 1 : -1) * dd; p.y *= 1 - 0.15 * ss(t, 0.62, 0.84); p.z *= 1 - 0.15 * ss(t, 0.62, 0.84); return [p, 0.028]; });
    const spec = [[0x4a78d8, 0.95, 0.42, 0.28], [0xd84a58, 0.95, -0.42, -0.24], [0x4a78d8, 0.6, 0.15, -0.42], [0xd84a58, 0.6, -0.12, 0.42]], start = [V(-0.3, 0.25, 0.2), V(0.28, -0.25, 0.1), V(0.3, 0.32, -0.25), V(-0.25, -0.35, -0.1)];
    const ch = spec.map(([c, l], i) => { const G = new THREE.Group(); g.add(G); return { G, a: chromatid(G, c, l, -1), b: chromatid(G, c, l, 1), i }; });
    const cen = [-1, 1].map(() => { const m = ball(0.08, tissue(0x50c890)); g.add(m); return m; }), kf = tissue(0xa8e0c0, { fade: true, op: 0.85 }), pf = tissue(0x70a8a0, { fade: true, op: 0.45 }), kr = ch.map(() => [new Rod(g, kf, 0.014), new Rod(g, kf, 0.014)]), pr = Array.from({ length: 10 }, () => new Rod(g, pf, 0.009)), pr2 = Array.from({ length: 10 }, () => new Rod(g, pf, 0.009));
    const belt = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 10, 60), tissue(0xf0a040, { fade: true })); belt.rotation.y = Math.PI / 2; g.add(belt);
    const wp = V(); S.lab('Chromatin (loose DNA)', V(-0.35, -0.3, 0.5), 0.02, 0.2, [-60, 50]); S.lab('Nuclear envelope', V(0.55, 0.52, 0.1), 0.03, 0.26, [60, -30]); S.lab('Nucleolus', V(0.25, 0.2, 0.25), 0.03, 0.22, [80, 10]); S.lab('Centrosomes', () => cen[1].position, 0.04, 0.58, [44, -50]);
    S.lab('Two sister chromatids', () => ch[1].G.localToWorld(wp.set(0.06, 0.25, 0)), 0.3, 0.4, [60, 60]); S.lab('Spindle fibres', () => cen[0].position.clone().multiplyScalar(0.6).add(V(0, 0.18, 0)), 0.33, 0.58, [-60, -70]);
    S.lab('Metaphase plate (equator)', V(0, 0.95, 0), 0.46, 0.58, [40, -40]); S.lab('Kinetochore', V(0.05, 0.42, 0.28), 0.46, 0.58, [110, 40]);
    S.lab('Daughter chromosomes', () => ch[0].G.localToWorld(ch[0].b.G.position.clone()), 0.63, 0.76, [50, -80]); S.lab('Polar fibres push the poles apart', V(0, 0, 0.1), 0.64, 0.76, [-20, 130]);
    S.lab('Cleavage furrow: actin and myosin', () => V(0, belt.scale.y, 0), 0.8, 0.9, [30, -60]); S.lab('Two identical diploid cells', () => env2[1].position, 0.9, 1, [40, -110]);
    return (t) => { const co = ss(t, 0.2, 0.3), br = ss(t, 0.28, 0.34), pl = ss(t, 0.33, 0.45), an = ss(t, 0.58, 0.7), el = ss(t, 0.62, 0.76), cy = ss(t, 0.78, 0.9), te = ss(t, 0.77, 0.86), px = lerp(0.12, 1.02, ss(t, 0.2, 0.32)) + 0.42 * el + 0.25 * cy;
      sk.userData.set(lerp(1.35, 1.05, el), 0.75 * el + 0.36 * cy, lerp(1, 0.001, cy)); setOp(memM, 1); gr.set(t);
      setOp(envM, 1 - br); setOp(nlM, 1 - co); [thM, thR].forEach(m => setOp(m, 1 - co)); th.forEach(m => { m.visible = co < 0.99; });
      cen.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(s * px, lerp(0.95, 0, ss(t, 0.2, 0.32)), 0); });
      ch.forEach(({ G, a, b, i }) => { const [, , y, z] = spec[i]; G.position.lerpVectors(start[i], V(0, y, z), pl); G.rotation.z = lerp(0.6 * (i - 1.5), 0, pl); G.scale.setScalar(Math.max(0.001, co) * (1 - 0.45 * te)); G.visible = co > 0.01 && te < 0.99; const D = an * (px - 0.28) / G.scale.x; a.G.position.set(-D, 0, 0); b.G.position.set(D, 0, 0); [a, b].forEach((q, j) => { q.G.scale.x = 1; q.G.rotation.z = (j ? 1 : -1) * 0.25 * Math.sin(an * Math.PI) * (y > 0 ? 1 : -1); });
        const c = [G.position.clone().add(V(-an * (px - 0.28) - 0.02, 0, 0)), G.position.clone().add(V(an * (px - 0.28) + 0.02, 0, 0))], f = ss(t, 0.33, 0.4) * (1 - te); kr[i].forEach((r, j) => r.set(cen[j].position, c[j], 0.014 * f)); });
      const fp = ss(t, 0.28, 0.36) * (1 - te); pr.forEach((r, i) => { const a = i / 10 * 6.283, q = V(0, 0.75 * Math.cos(a), 0.75 * Math.sin(a)).multiplyScalar(1 - 0.25 * el); r.set(cen[0].position, q, 0.009 * fp); pr2[i].set(cen[1].position, q, 0.009 * fp); });
      env2.forEach((m, i) => { m.position.set((i ? 1 : -1) * (px - 0.22), 0, 0); setOp(m.material, te); m.visible = te > 0.01; }); belt.scale.set(1, 1, 1).multiplyScalar(Math.max(0.02, 1.07 * (1 - cy))); setOp(belt.material, ss(t, 0.76, 0.79) * (1 - ss(t, 0.88, 0.9))); };
  },
};
