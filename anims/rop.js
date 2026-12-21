/* ---------- 104. Retinal vessels and retinopathy of prematurity */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e15';

export default {
  id: 'rop', look: 'real', title: 'Retinal blood vessels and retinopathy of prematurity', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.62,
  cam: [0, 0, 5.0, 0, 0, 0], view: keyCam([[0, 0, 0.2, 5.2, 0, 0, 0], [0.22, 0.4, 0.2, 4.6, 0, 0, 0], [0.42, 0.6, 0.0, 4.6, 0, 0, 0], [0.62, 1.6, 0.2, 3.6, 0.8, 0, 0], [0.82, 0, 0.2, 5.0, 0, 0, 0], [1, 0, 0.2, 5.2, 0, 0, 0]]),
  steps: [
    [0, 'Hyaloid vessels regress', 'Early in development the hyaloid artery supplies the inner eye and lens. Its distal part regresses before birth, leaving the hyaloid canal in the vitreous; the proximal part becomes the central artery of the retina.'],
    [0.22, 'Retinal vessels grow outward', 'From about week 16 retinal vessels grow from the optic disc towards the periphery, driven by vascular endothelial growth factor released by the relatively hypoxic, avascular retina. They reach the edge only near term.'],
    [0.42, 'Preterm birth interrupts growth', 'In a baby born very early, the peripheral retina is still avascular. High oxygen levels in the incubator suppress the growth factor, and the vessels stop growing.'],
    [0.62, 'Abnormal new vessels', 'As the avascular retina later becomes hypoxic, excess growth factor drives abnormal new vessels into the vitreous at the junction of vascular and avascular retina. Scarring can detach the retina and cause blindness.'],
    [0.82, 'Screening and treatment', 'Preterm infants born at low gestational age or weight are screened. Careful control of oxygen reduces the risk, and laser treatment or anti-VEGF injections stop progression.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ret = new THREE.Mesh(new THREE.CircleGeometry(2.0, 96), M(0xd8603a, { bump: 0.5 })); g.add(ret);
    const avM = M(0xe8c8b0, { op: 0.65, fade: true }), av = new THREE.Mesh(new THREE.RingGeometry(1.0, 2.0, 96), avM); av.position.z = 0.01; g.add(av);
    const disc = ellip(M(0xf4d8a0, {}), V(0, 0, 0.02), [0.22, 0.22, 0.02]); g.add(disc);
    const vM = M(0xb01020, { bump: 0.2 }), ves = []; for (let i = 0; i < 10; i++) { const a = i * 0.63 + 0.2, pts = []; for (let k = 0; k <= 8; k++) { const r = 0.2 + k * 0.23, w = 0.15 * Math.sin(k * 1.3 + i); pts.push(V(Math.cos(a + w) * r, Math.sin(a + w) * r, 0.03)); } const v = tube(pts, 0.03, vM, 40); g.add(v); ves.push(v); }
    const nvM = M(0xd01828, { bump: 0.4, fade: true }), nv = []; for (let i = 0; i < 12; i++) { const a = i * 0.52; const p = V(Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0.05); const m = ellip(nvM, p, [0.12, 0.12, 0.2]); g.add(m); nv.push(m); }
    const lzM = M(0x60ff80, { em: 0x40ff60, emI: 0.8, fade: true }), lz = []; for (let i = 0; i < 30; i++) { const a = i * 0.21; const m = ellip(lzM, V(Math.cos(a) * 1.65, Math.sin(a) * 1.65, 0.04), [0.04, 0.04, 0.02]); g.add(m); lz.push(m); }
    S.lab('Optic disc', V(0, 0.25, 0.1), 0.0, 0.22, [44, -10]);
    S.lab('Vessels grow towards the periphery', V(0.8, 0.6, 0.1), 0.22, 0.42, [44, -10]);
    S.lab('Avascular peripheral retina', V(1.5, -0.9, 0.1), 0.42, 0.62, [44, 10]);
    S.lab('Abnormal new vessels at the border', V(1.25, 0.3, 0.2), 0.64, 0.82, [44, -10]);
    S.lab('Laser to the avascular retina', V(1.65, 0.3, 0.1), 0.86, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.22, 0.4) * 0.6 + 0.4 * ss(t, 0.92, 0.99) * 0, gk = lerp(0.35, 0.6, ss(t, 0.22, 0.4));
      ves.forEach(v => v.scale.set(gk, gk, 1)); av.geometry.dispose(); av.geometry = new THREE.RingGeometry(2.0 * gk * 0.95, 2.0, 96);
      setOp(nvM, ss(t, 0.62, 0.72) * (1 - 0.8 * ss(t, 0.9, 0.98))); nv.forEach((m, i) => m.scale.set(0.12, 0.12, 0.2 + 0.2 * Math.sin(i)));
      nv.forEach((m, i) => { const a = i * 0.52; m.position.set(Math.cos(a) * 2.0 * gk * 0.98, Math.sin(a) * 2.0 * gk * 0.98, 0.05); });
      setOp(lzM, ss(t, 0.86, 0.9));
    };
  },
};
