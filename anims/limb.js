/* ---------- 21. Limb development */
import * as THREE from 'three';
import { Blobs, M, V, ellip, keyCam, lerp, mixC, setOp, ss, win, tube, reTube } from '../anim.js?v=e62';

export default {
  id: 'limb', look: 'real', title: 'Limb development: bud, AER, digits and rotation', ch: 'Systemic embryology', dur: 50, poster: 0.62,
  cam: [3.0, 0.6, 7.6, 0.9, -0.1, 0], view: keyCam([[0, 3.0, 0.6, 7.6, 0.9, -0.1, 0], [0.16, 2.6, 1.4, 6.4, 1.4, 0.6, 0], [0.4, 2.6, 0.8, 6.8, 1.6, 0.1, 0], [0.6, 2.4, 1.0, 7.2, 1.6, -0.15, 0], [0.76, 6.6, 0.8, 4.6, 1.2, -0.15, 0], [1, 4.4, 1.0, 7.6, 1.0, -0.15, 0]]),
  steps: [
    [0, 'Limb buds (end of week 4)', 'The limbs begin as small buds on the body wall: a core of lateral plate mesoderm covered by ectoderm. The upper limb buds appear first, opposite the lower cervical segments; the lower limb buds follow a few days later.'],
    [0.16, 'Apical ectodermal ridge and ZPA', 'At the tip of each bud the ectoderm thickens into the apical ectodermal ridge. Its fibroblast growth factors keep the mesoderm below it dividing, so the limb grows out from proximal to distal. A zone of polarizing activity on the posterior border secretes sonic hedgehog and sets the thumb-to-little-finger axis.'],
    [0.36, 'Hand and foot plates (week 6)', 'The distal end flattens into a hand plate, and the limb divides into segments: arm, forearm and hand. Condensations of mesenchyme form the digital rays.'],
    [0.5, 'Separating the digits (weeks 6–8)', 'Programmed cell death removes the tissue between the rays, and the fingers and toes separate. The mesenchyme condenses into hyaline cartilage models of the bones, which later ossify.'],
    [0.66, 'Rotation of the limbs (week 7)', 'The limbs rotate in opposite directions. The upper limb turns 90 degrees laterally, so the elbow points back and the thumb lies laterally. The lower limb turns about 90 degrees medially, so the knee points forward and the big toe lies medially. This explains the spiral pattern of the dermatomes.'],
    [0.84, 'Clinical correlations', 'Thalidomide between about days 24 and 36 caused amelia and phocomelia. Failure of interdigital cell death gives syndactyly; an extra ray gives polydactyly. Abnormal SHH signalling also causes polydactyly, and amniotic bands can amputate digits.'],
  ],
  build(S) {
    const g = S.root, SK = 0xf0b9a4, BUD = 0xe99a86, RAY = 0xc9667a, DARK = 0xb5576d;
    const mat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.5, bump: 0.25 }), B = new Blobs(72, mat, 3.4); g.add(B.mc);
    const aerMat = M(0x37b877, { em: 0x1d7a4c, emI: 0.6, fade: true }), zpaMat = M(0xd2479a, { em: 0x8a1f60, emI: 0.5, fade: true, op: 0.85 });
    const aer = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), aerMat); g.add(m); return m; });
    const zpa = [0, 1].map(() => { const m = ellip(zpaMat, V(), [0.14, 0.14, 0.1]); g.add(m); return m; });
    const somite = [];
    for (let i = 0; i < 9; i++) { const m = ellip(M(0xe0524c, { fade: true }), V(-0.95, 2.2 - i * 0.55, -0.25), [0.18, 0.2, 0.2]); g.add(m); somite.push(m); }
    const st = { tip: [V(), V()], plate: [V(), V()], ray: [V(), V()], elbow: [V(), V()] };
    // one limb: points along a bent axis, rotated about the limb's long axis by ang
    const limb = (L, base, len, plate, rays, web, bend, ang, dirY) => {
      const rot = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), ang), P = (x, y, z) => V(x, y, z).applyQuaternion(rot).add(base);
      const k1 = Math.min(1, len / 1.2), elbowX = 0.55 * len;
      const axis = (u) => { const x = u * len; if (x <= elbowX || bend < 0.01) return [x, 0]; const d = x - elbowX, a = bend * 0.9 * dirY; return [elbowX + d * Math.cos(a), -d * Math.sin(a)]; };
      for (let i = 0; i <= 8; i++) { const u = i / 8, [x, y] = axis(u), r = lerp(0.45, 0.3, u) * (0.6 + 0.4 * k1); B.add(P(x, y, 0), [r, r * 0.95, r * 0.75], mixC(SK, BUD, u)); }
      const [tx, ty] = axis(1), tdir = (() => { const [x0, y0] = axis(0.9); const v = V(tx - x0, ty - y0, 0).normalize(); return v; })();
      const tip = P(tx, ty, 0); st.tip[L].copy(tip);
      if (plate > 0.01) {
        const pc = V(tx + tdir.x * 0.32 * plate, ty + tdir.y * 0.32 * plate, 0);
        B.add(P(pc.x, pc.y, 0), [0.48 * plate * (1 - 0.35 * web), 0.55 * plate * (1 - 0.3 * web), 0.15], mixC(BUD, SK, web));
        st.plate[L].copy(P(pc.x, pc.y, 0.2));
        if (rays > 0.01) for (let r = 0; r < 5; r++) {
          const a = (r - 2) * 0.32, d = V(tdir.x * Math.cos(a) - tdir.y * Math.sin(a), tdir.x * Math.sin(a) + tdir.y * Math.cos(a), 0);
          for (let k = 1; k <= 4; k++) { const s = 0.18 + k * 0.17 * (0.85 + 0.3 * web) * (r === 0 ? 0.8 : 1); const q = V(pc.x + d.x * s * rays, pc.y + d.y * s * rays, 0); B.add(P(q.x, q.y, 0), [0.075 + 0.025 * web, 0.075 + 0.025 * web, 0.09 + 0.03 * web], mixC(RAY, SK, web * 0.7), 1, true, 2); }
          if (r === 2) st.ray[L].copy(P(pc.x + d.x * 0.7 * rays, pc.y + d.y * 0.7 * rays, 0.15));
        }
      }
      const [ex, ey] = axis(0.55); st.elbow[L].copy(P(ex, ey, 0.25));
      return { P, tip, tdir, axis };
    };
    S.lab('Upper limb bud', () => st.tip[0], 0.02, 0.36, [30, -26]);
    S.lab('Lower limb bud', () => st.tip[1], 0.04, 0.36, [30, 26]);
    S.lab('Somites', V(-0.95, 1.1, -0.1), 0.02, 0.2, [-34, -10]);
    S.lab('Lateral plate mesoderm core', V(0.4, 0.95, 0.4), 0.04, 0.16, [-30, -36]);
    S.lab('Apical ectodermal ridge (FGF)', () => st.tip[0].clone().add(V(0.1, 0.1, 0)), 0.17, 0.48, [30, -34]);
    S.lab('Zone of polarizing activity (SHH)', () => zpa[0].position, 0.2, 0.48, [30, 30]);
    S.lab('Hand plate', () => st.plate[0], 0.38, 0.52, [36, -30]);
    S.lab('Digital rays', () => st.ray[0], 0.42, 0.56, [36, -20]);
    S.lab('Interdigital cell death', () => st.plate[0], 0.52, 0.66, [36, -30]);
    S.lab('Foot plate', () => st.plate[1], 0.4, 0.66, [36, 20]);
    S.lab('Elbow', () => st.elbow[0], 0.56, 0.84, [-30, -30]);
    S.lab('Upper limb rotates 90° laterally', () => st.plate[0], 0.68, 0.86, [36, -30]);
    S.lab('Lower limb rotates 90° medially', () => st.plate[1], 0.7, 0.86, [36, 26]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 700);
      const len = lerp(0.25, 1.25, ss(t, 0, 0.36)), lenL = lerp(0.15, 1.2, ss(t, 0.04, 0.42)), plate = ss(t, 0.3, 0.42), plateL = ss(t, 0.34, 0.46);
      const rays = ss(t, 0.4, 0.5), raysL = ss(t, 0.44, 0.54), web = ss(t, 0.52, 0.66), webL = ss(t, 0.55, 0.68), bend = ss(t, 0.5, 0.66);
      const rotU = -(Math.PI / 2) * ss(t, 0.66, 0.8), rotL = (Math.PI / 2) * ss(t, 0.68, 0.82);
      if (key !== last) {
        last = key; B.begin();
        for (let i = 0; i < 7; i++) B.add(V(-0.35, 2.4 - i * 0.8, 0), [0.62, 0.62, 0.7], SK);
        const U = limb(0, V(-0.05, 1.05, 0.05), len, plate, rays, web, bend, rotU, 1);
        const Lw = limb(1, V(-0.05, -1.35, 0.05), lenL, plateL, raysL, webL, bend * 0.7, rotL, 1);
        B.end();
        // AER as a green rim at the distal edge, ZPA on the posterior border
        [U, Lw].forEach((l, i) => {
          const tipR = i ? plateL : plate, pts = [];
          const [tx, ty] = l.axis(1), d = l.tdir, rr = lerp(0.32, 0.6, tipR);
          for (let k = 0; k <= 12; k++) { const a = -1.1 + 2.2 * k / 12, v = V(d.x * Math.cos(a) - d.y * Math.sin(a), d.x * Math.sin(a) + d.y * Math.cos(a), 0); pts.push(l.P(tx + d.x * 0.32 * tipR + v.x * rr, ty + d.y * 0.32 * tipR + v.y * rr, 0)); }
          reTube(aer[i], pts, 0.045, 40);
          const pv = V(-d.y, d.x, 0); zpa[i].position.copy(l.P(tx - d.x * 0.15 + pv.x * -0.33, ty - d.y * 0.15 + pv.y * -0.33, 0.08));
        });
      }
      setOp(aerMat, win(t, 0.14, 0.62)); setOp(zpaMat, win(t, 0.18, 0.52) * 0.85);
      somite.forEach(m => setOp(m.material, 1 - ss(t, 0.2, 0.3)));
    };
  },
};
