/* ---------- 325. The head fold moves the heart (median section, head end toward the viewer's left) */
import * as THREE from 'three';
import { V, ss, lerp } from '../anim.js?v=e37';
import { matte, holdCam } from './_repro.js?v=e37';

export default {
  id: 'headfoldheart', look: 'real', title: 'The head fold carries the heart into the thorax', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 80, poster: 0.62,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.3, 0.7, 6.8, 0, 0, 0], [0.22, 0.3, 0.5, 6.8, 0, -0.2, 0], [0.48, 0.2, 0.3, 5.8, -0.2, -0.4, 0], [0.7, -0.2, 0.2, 5.4, -0.3, -0.5, 0], [0.86, 0.3, 0.4, 6.4, 0, -0.35, 0], [1, 0.3, 0.4, 6.4, 0, -0.35, 0]]),
  steps: [
    [0, 'Before folding', 'This is a median section of the embryo in the third week, with the head end on the left. Read the order from the brain toward the edge of the disc: first the oropharyngeal membrane, then the heart with the pericardial cavity above it, and last the septum transversum. So at this time the heart lies in front of the mouth.'],
    [0.22, 'The brain grows forward', 'The brain now grows much faster than the parts around it. It rises, grows forward over the oropharyngeal membrane, and overhangs the heart. The front edge of the disc bends downward and swings under the head like a hinge, by about one hundred and eighty degrees.'],
    [0.48, 'After folding: the order is reversed', 'After folding the heart lies ventral to the foregut, behind the mouth instead of in front of it. The septum transversum, which was the most cranial part, is now caudal to the heart. The pericardial cavity, which was dorsal to the heart, now lies ventral to it.'],
    [0.7, 'The foregut is formed', 'The same movement takes part of the yolk sac into the embryo as the foregut. It ends blindly at the oropharyngeal membrane, which breaks down at about day twenty-six and joins the mouth to the foregut. The heart sits between the foregut and the front wall of the body.'],
    [0.86, 'What this explains', 'The septum transversum begins opposite the neck, so its muscle takes the phrenic nerve from the third, fourth and fifth cervical segments and carries it down with the heart. This is why pain from the diaphragm is felt at the shoulder. If the front body wall does not close over the heart, the result is ectopia cordis.'],
  ],
  build(S) {
    const g = S.root, D = 80, Z = 0.5, X0 = 0.15, LA = 1.35; let f = 0;
    // the disc is bent like a strip: everything cranial to X0 follows an arc and then runs straight again under the head
    const map = (u, v, w) => { if (u >= X0) return [u, v, w]; const s = X0 - u, th = Math.PI * f, a = Math.min(1, s / LA) * th, rest = Math.max(0, s - LA); let x, y; if (th < 0.02) { x = X0 - s; y = 0; return [x, y + v, w]; } const r = LA / th; x = X0 - r * Math.sin(a) - rest * Math.cos(a); y = -r * (1 - Math.cos(a)) - rest * Math.sin(a); return [x - v * Math.sin(a), y + v * Math.cos(a), w]; };
    const at = (u, v, z = Z) => () => { const p = map(u, v, z); return V(p[0], p[1], p[2]); };
    // a band between two height curves, built from quads so that it can be bent
    const N = 96, grid = (a, b, lo, hi, z, n) => { const F = (q, u) => (typeof q === 'function' ? q(u) : q), pos = [], P = (u, v, w) => map(u, v, w), quad = (A, B, C, E) => pos.push(...A, ...B, ...C, ...A, ...C, ...E), z1 = Z + z; for (let i = 0; i < n; i++) { const u0 = lerp(a, b, i / n), u1 = lerp(a, b, (i + 1) / n), l0 = F(lo, u0), l1 = F(lo, u1), h0 = F(hi, u0), h1 = F(hi, u1); quad(P(u0, l0, z1), P(u1, l1, z1), P(u1, h1, z1), P(u0, h0, z1)); quad(P(u0, h0, z1), P(u1, h1, z1), P(u1, h1, -Z), P(u0, h0, -Z)); quad(P(u0, l0, -Z), P(u1, l1, -Z), P(u1, l1, z1), P(u0, l0, z1)); if (i === 0) quad(P(u0, l0, -Z), P(u0, l0, z1), P(u0, h0, z1), P(u0, h0, -Z)); if (i === n - 1) quad(P(u1, l1, z1), P(u1, l1, -Z), P(u1, h1, -Z), P(u1, h1, z1)); } const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.computeVertexNormals(); return g2; };
    const lens = (cx, cy, rx, ry, k) => (u) => cy + k * ry * Math.sqrt(Math.max(0, 1 - ((u - cx) / rx) ** 2));
    const br = (u) => 0.18 + (0.2 + 0.32 * f) * ss(u, -1.25, -0.75) * (1 - 0.55 * ss(u, 0.0, 1.0)) * (1 + 0.12 * Math.sin(u * 7) * f);
    const el = (c, cx, cy, rx, ry, z) => [matte(c), cx - rx, cx + rx, lens(cx, cy, rx, ry, -1), lens(cx, cy, rx, ry, 1), z, 60];
    const P = [[matte(0xe09a90), -2.75, 2.4, -0.16, 0.12], [matte(0x8a68d8), -1.2, 2.4, 0.1, br], [matte(0x6a9ae8), -2.75, -1.28, 0.12, 0.19], [matte(0xe8b840), -2.75, 2.4, -0.23, -0.15], [matte(0xd050a0), -0.95, 2.4, -0.13, -0.05, 0.02], [matte(0xf4e4b0), -1.29, -1.17, -0.2, 0.19, 0.02, 6], el(0x4a2030, -1.75, 0.045, 0.4, 0.085, 0.02), el(0xc83440, -1.75, -0.065, 0.34, 0.085, 0.05), el(0x7a1820, -1.75, -0.065, 0.25, 0.035, 0.07), [matte(0x60b890), -2.62, -2.24, -0.14, 0.11, 0.04, 14]].map(([m, a, b, lo, hi, z = 0, n = N]) => { const me = new THREE.Mesh(new THREE.BufferGeometry(), m); g.add(me); return { me, set: () => { me.geometry.dispose(); me.geometry = grid(a, b, lo, hi, z, n); } }; });
    const phM = matte(0xf8e070), ph = new THREE.Mesh(new THREE.BufferGeometry(), phM); g.add(ph); let k0 = -1;
    S.lab('Brain', at(0.1, 0.35), 0.03, 0.86, [30, -70]); S.lab('Oropharyngeal membrane', at(-1.23, 0.0), 0.03, 0.22, [-40, -110]); S.lab('Oropharyngeal membrane', at(-1.23, 0.0), 0.24, 0.86, [-90, 40]); S.lab('Heart', at(-1.75, -0.08), 0.03, 1, [-20, 100]); S.lab('Pericardial cavity', at(-1.95, 0.05), 0.04, 0.22, [-60, -60]); S.lab('Pericardial cavity', at(-1.95, 0.05), 0.24, 0.7, [60, 100]); S.lab('Septum transversum', at(-2.43, 0), 0.04, 1, [30, 70]); S.lab('Notochord', at(1.2, -0.09), 0.05, 0.22, [30, 70]); S.lab('Endoderm', at(1.9, -0.19), 0.05, 0.22, [40, 40]);
    S.lab('Head fold: a turn of 180°', at(-0.55, 0.5), 0.28, 0.48, [-120, -40]); S.lab('Foregut', V(0.35, -0.43, Z), 0.54, 0.86, [190, 0]); S.lab('Front wall of the body', at(-1.95, 0.17), 0.74, 0.86, [60, 90]);
    S.lab('Phrenic nerve: C3, C4, C5', V(0.9, -0.05, Z + 0.05), 0.9, 1, [70, 60]);
    return (t) => { f = ss(t, 0.22, 0.46); if (Math.abs(f - k0) > 0.0015) { k0 = f; P.forEach(o => o.set()); } const p = ss(t, 0.87, 0.92); ph.visible = p > 0.01; if (ph.visible) { const e = at(-2.43, 0.0, Z + 0.06)(), c = new THREE.CatmullRomCurve3([V(1.0, 0.1, Z + 0.06), V(0.85, -0.3, Z + 0.07), V(0.55, -0.7, Z + 0.07), e]); ph.geometry.dispose(); ph.geometry = new THREE.TubeGeometry(c, 40, 0.03, 10); ph.geometry.setDrawRange(0, Math.floor(40 * p) * 60); } };
  },
};
