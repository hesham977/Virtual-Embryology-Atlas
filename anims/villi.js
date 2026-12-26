/* ---------- 304. Primary, secondary and tertiary chorionic villi (cut-away) */
import * as THREE from 'three';
import { V, keyCam, ss, setOp, lerp, tube, Flow, tissue, RBC, M } from '../anim.js?v=e33';
import { grow, dots, R } from './_kit.js?v=e33';

export default {
  id: 'villi', look: 'real', title: 'Chorionic villi: primary, secondary and tertiary', ch: 'General embryology', sys: 'Placenta and membranes', dur: 80, poster: 0.68,
  cam: [0, 0.2, 6, 0, 0, 0], view: keyCam([[0, 1.2, 0.5, 6.4, 0, 0, 0], [0.2, 0.3, 0.1, 5.4, 0, -0.1, 0], [0.4, -0.5, 0.1, 5.2, 0, -0.1, 0], [0.6, 0.3, 0.1, 5.0, 0, -0.1, 0], [0.8, 1.0, 0.2, 5.8, 0, -0.1, 0], [1, 0.4, 0.2, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Primary villus', 'At the end of the second week, columns of cytotrophoblast push out into the syncytiotrophoblast. A villus with a core of cytotrophoblast covered by syncytiotrophoblast is a primary villus. Around it, maternal blood already fills the lacunae, which will become the intervillous space.'],
    [0.2, 'Secondary villus', 'Early in the third week, extraembryonic mesoderm from the chorionic plate grows into the centre of the column. The villus now has three layers: a mesodermal core, a layer of cytotrophoblast and an outer layer of syncytiotrophoblast. This is a secondary villus.'],
    [0.4, 'Tertiary villus', 'By the end of the third week, capillaries form inside the mesodermal core. The presence of fetal vessels makes it a tertiary, or definitive, villus. These vessels join those of the chorionic plate and connecting stalk, so when the heart starts to beat, embryonic blood reaches the villi.'],
    [0.6, 'Exchange with maternal blood', 'Fetal blood flows inside the capillaries, while maternal blood bathes the outside of the villus. The two streams normally do not mix. Oxygen and nutrients cross from mother to fetus, and carbon dioxide and urea cross back, through the syncytiotrophoblast, cytotrophoblast, connective tissue and capillary endothelium.'],
    [0.8, 'Anchoring and the mature villus', 'At its tip the cytotrophoblast breaks through the syncytium and joins its neighbours as the cytotrophoblastic shell, which anchors the villus to the decidua. Later in pregnancy most of the cytotrophoblast layer becomes thin and discontinuous, and the capillaries move close to the surface, so the barrier becomes thinner.'],
  ],
  build(S) {
    const g = S.root, D = 80, cut = 2.1, synM = tissue(0xb8503c, { side: THREE.DoubleSide }), cytM = tissue(0xe0a468, { side: THREE.DoubleSide, coat: 0.4, coatR: 0.5 }), mesM = tissue(0xe88a98, { side: THREE.DoubleSide });
    [cytM, mesM].forEach(m => { m.userData.skin = true; });
    // villus hanging from the chorionic plate (y = 1.5) to the decidua (y = -1.7)
    const pf = (r, y0, y1, rt) => { const P = []; for (let i = 0; i <= 50; i++) { const u = i / 50, y = lerp(y0, y1, u); P.push(new THREE.Vector2(Math.max(0.001, r(u) * (rt ? Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.88) / 0.12) ** 2)) : 1)), y)); } return P; };
    const shell = (mat, ri, ro, y0, y1, rt) => { const a = pf(ro, y0, y1, rt), b = pf(ri, y0, y1 + (rt ? 0.12 : 0), rt).reverse(), m = new THREE.Mesh(new THREE.LatheGeometry([...a, ...b], 56, cut / 2, Math.PI * 2 - cut), mat), cp = new THREE.Group(); [1, -1].forEach(s => { const sh = new THREE.Shape([...a, ...b]), f = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat); f.rotation.y = s > 0 ? cut / 2 - Math.PI / 2 : -cut / 2 - Math.PI / 2; cp.add(f); }); const G = new THREE.Group(); G.add(m, cp); g.add(G); return G; };
    const w = (u) => 0.72 + 0.28 * Math.exp(-u * 14) + 0.05 * Math.sin(u * 14);
    const syn = shell(synM, (u) => w(u) - 0.13, w, 1.5, -1.45, false);
    let cyt = null, cytT = null, mes = null, key = '';
    const plate = (r, h, y, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1), m); o.position.y = y; g.add(o); return o; };
    plate(2.0, 0.12, 1.42, synM); plate(2.0, 0.14, 1.55, cytM); plate(2.0, 0.26, 1.75, mesM); plate(1.9, 0.16, -1.52, cytM); plate(2.0, 0.4, -1.82, tissue(0xc86a78));
    const vM = tissue(0xc02a34, { fade: true }), vB = tissue(0x4a62b8, { fade: true });
    const art = tube([V(-0.5, 1.75, 0.1), V(-0.2, 1.4, 0.1), V(-0.2, 0.3, 0.12), V(-0.22, -0.7, 0.12), V(0, -1.0, 0.14)], 0.075, vB, 60), ven = tube([V(0.5, 1.75, 0.1), V(0.2, 1.4, 0.1), V(0.2, 0.3, 0.12), V(0.22, -0.7, 0.12), V(0, -1.0, 0.14)], 0.075, vM, 60), lp = [0.8, 0.3, -0.2, -0.6].map((y, i) => { const m = tube([V(-0.2, y, 0.12), V(-0.05, y - 0.12, 0.3), V(0.08, y - 0.1, 0.28), V(0.2, y, 0.12)], 0.045, i % 2 ? vM : vB, 20); g.add(m); return m; }); g.add(art, ven);
    const rm = (c) => ({ geo: RBC, mat: M(c, { rough: 0.35, coat: 0.8, coatR: 0.2, flat: true }) }), fa = new Flow(g, [V(-0.5, 1.75, 0.22), V(-0.2, 1.4, 0.22), V(-0.2, 0.3, 0.24), V(-0.22, -0.7, 0.24), V(0, -1.0, 0.26), V(0.22, -0.7, 0.24), V(0.2, 0.3, 0.24), V(0.2, 1.4, 0.22), V(0.5, 1.75, 0.22)], 46, 0, 0.045, 0.45, rm(0x8a1c3c));
    const mb = [-1, 1].map(s => new Flow(g, [V(s * 1.5, -1.6, 0.4), V(s * 1.5, -0.6, 0.5), V(s * 1.15, 0.5, 0.5), V(s * 1.45, 1.1, 0.3), V(s * 1.8, 0.2, 0.1), V(s * 1.75, -1.6, 0)], 46, 0, 0.06, 0.5, rm(0xd01a2a)));
    const o2 = dots(g, 36, M(0x9ad8ff, { em: 0x4a90d0, emI: 0.7 }), (i, t) => { const s = i % 2 ? 1 : -1, u = ((i / 36) + t * 9) % 1; return [V(s * lerp(1.15, 0.2, u), -0.9 + 1.9 * R(i), 0.35), 0.03 * ss(t, 0.6, 0.64) * (1 - ss(t, 0.79, 0.81)) * Math.sin(u * Math.PI)]; });
    S.lab('Syncytiotrophoblast', V(0.62, 0.3, 0.38), 0.02, 0.4, [70, -20]); S.lab('Cytotrophoblast core', V(0, 0, 0.1), 0.02, 0.2, [-110, -30]); S.lab('Maternal blood', V(1.5, -0.4, 0.5), 0.04, 1, [40, 20]); S.lab('Chorionic plate', V(-1.6, 1.7, 0.9), 0.04, 0.4, [-20, -30]); S.lab('Decidua', V(-1.5, -1.8, 1.2), 0.04, 1, [-20, 30]);
    S.lab('Extraembryonic mesoderm core', V(0, 0.4, 0.08), 0.24, 0.4, [-120, -30]); S.lab('Cytotrophoblast layer', V(-0.44, -0.3, 0.24), 0.26, 0.6, [-70, 30]);
    S.lab('Fetal capillaries', V(0.08, 0.2, 0.32), 0.46, 0.8, [120, -30]); S.lab('Oxygen and nutrients', V(-0.95, 0.1, 0.4), 0.63, 0.8, [-50, -30]);
    S.lab('Cytotrophoblastic shell', V(1.4, -1.5, 1.25), 0.83, 1, [40, 30]); S.lab('Thinner barrier', V(-0.5, 0.3, 0.3), 0.86, 1, [-90, -30]);
    return (t) => { const s = t * D, me = ss(t, 0.2, 0.32), th = ss(t, 0.84, 0.93), k = [me, th].map(v => v.toFixed(2)).join(); if (k !== key) { key = k; [cyt, mes].forEach(o => { if (o) { g.remove(o); o.traverse(x => x.geometry && x.geometry.dispose()); } });
        const ci = (u) => Math.max(0.0, w(u) - 0.13), ct = lerp(0.14, 0.05, th), yb = lerp(1.42, -0.95, me), inC = (u) => { const y = lerp(1.5, -1.45, u); return me > 0.01 && y > yb ? Math.max(0.0, ci(u) - ct) * Math.min(1, Math.sqrt((y - yb) / 0.25)) : 0.0; };
        cyt = shell(cytM, inC, ci, 1.5, -1.45, false); mes = me > 0.03 ? shell(mesM, () => 0.0, (u) => { const uu = (1.5 - lerp(1.5, yb, u)) / 2.95; return Math.max(0.001, (ci(uu) - ct) * Math.min(1, Math.sqrt((lerp(1.5, yb, u) - yb) / 0.25)) - 0.004); }, 1.5, yb, false) : null; }
      const v = ss(t, 0.4, 0.52); setOp(vM, v > 0.01 ? 1 : 0); setOp(vB, v > 0.01 ? 1 : 0); grow(art, v); grow(ven, v); lp.forEach((m, i) => { grow(m, ss(t, 0.46 + i * 0.015, 0.54 + i * 0.015)); m.position.z = 0.12 * th; m.scale.x = 1 + 0.8 * th; }); fa.update(s, ss(t, 0.54, 0.58)); mb.forEach(m => m.update(s, 1)); o2.set(t); };
  },
};
