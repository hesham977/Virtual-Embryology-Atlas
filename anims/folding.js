/* ---------- 5. Embryonic folding */
import * as THREE from 'three';
import { C, M, RoundedBox, Slab, V, ball, cl, lerp, setOp, ss, stripLoop, tube } from '../anim.js?v=e16';

export default {
  id: 'folding', look: 'real', title: 'Week 4: folding of the embryo', ch: 'General embryology', dur: 46, poster: 0.42,
  cam: [5.4, 0.2, 0.9, 0, -0.45, 0], view: (t) => t < 0.56 ? [5.6, 0.25, lerp(1.1, 0.5, t), 0, -0.45, 0] : [lerp(1.6, 0.9, ss(t, 0.56, 0.7)), lerp(0.6, 0.4, t), 4.8, 0, -0.6, 0],
  steps: [
    [0, 'Before folding: a flat trilaminar disc (day 21)', 'Midline (sagittal) section. The disc lies between the amniotic cavity above and the yolk sac below. The heart tube and septum transversum lie cranial to the oropharyngeal membrane; the connecting stalk is attached at the caudal end.'],
    [0.08, 'Head fold', 'The neural tube and brain grow fast and the head end bulges and bends ventrally. The heart and septum transversum swing round to lie ventral to the foregut, in the future thorax; the oropharyngeal membrane comes to face ventrally.'],
    [0.22, 'Tail fold', 'The caudal end folds ventrally too. The connecting stalk and the allantois move to the ventral surface, and the cloacal membrane faces ventrally.'],
    [0.34, 'Gut tube: foregut, midgut and hindgut', 'Folding takes part of the yolk sac into the embryo as the gut tube. The foregut and hindgut end blindly at the oropharyngeal and cloacal membranes; the midgut stays open to the yolk sac through the narrowing vitelline (omphaloenteric) duct.'],
    [0.46, 'The amnion surrounds the embryo', 'The amniotic cavity expands and the amnion meets around the connecting stalk and the vitelline duct, forming the umbilical cord. The embryo now floats in amniotic fluid.'],
    [0.56, 'Lateral folding (transverse section)', 'Seen in cross-section: the lateral plate mesoderm has split into a somatic layer (with ectoderm, the body wall) and a splanchnic layer (with endoderm, the gut wall). Between them lies the intraembryonic coelom.'],
    [0.7, 'Lateral body folds meet', 'The two lateral body walls fold ventrally and meet in the midline. The endoderm is pinched into a gut tube suspended by the dorsal mesentery, and the coelom becomes the peritoneal cavity.'],
    [0.88, 'Result: a C-shaped tubular embryo', 'By the end of week 4 the embryo is a C-shaped cylinder: ectoderm outside, endoderm gut tube inside, mesoderm between. Failure of the ventral body wall to close causes gastroschisis or ectopia cordis.'],
  ],
  build(S) {
    const g = S.root;
    // --- sagittal (phase A): layers along a folding centre line in the y-z plane, extruded along x (cut at x = 0)
    const A = new THREE.Group(); g.add(A);
    const mp = (u, v, w) => [w, v, u];       // u = z (cranio-caudal), v = y (dorsal), w = x (lateral)
    const mats = { ecto: M(C.ecto, { fade: true }), neuro: M(C.neuro, { fade: true }), noto: M(C.noto, { fade: true }), endo: M(C.endo, { fade: true }), meso: M(C.meso, { fade: true }) };
    const lay = { ecto: new Slab(mats.ecto), neuro: new Slab(mats.neuro), noto: new Slab(mats.noto), endo: new Slab(mats.endo), meso: new Slab(mats.meso) };
    for (const k in lay) A.add(lay[k].mesh);
    const amMat = M(C.amnion, { op: 0.5, side: THREE.DoubleSide, fade: true }), amn = new Slab(amMat); A.add(amn.mesh);
    const ysMat = M(C.yolk, { op: 0.8, side: THREE.DoubleSide, fade: true }), ysS = new Slab(ysMat); A.add(ysS.mesh);
    const heart = ball(1, M(C.heart, { fade: true })); heart.scale.set(0.3, 0.22, 0.28); A.add(heart);
    const sept = ball(1, M(0xc77b52, { fade: true })); sept.scale.set(0.2, 0.12, 0.3); A.add(sept);
    const stalk = new Slab(M(0xe58d86, { fade: true })); A.add(stalk.mesh);
    const allMat = M(C.endo, { fade: true }), allan = new Slab(allMat); A.add(allan.mesh);
    // centre line of the folding disc: curvature concentrated at the two ends
    const NS = 90;
    const centre = (t) => {
      const hf = ss(t, 0.06, 0.36), tf = ss(t, 0.18, 0.42), pts = new Array(NS + 1);
      const ds = 3.6 / NS, mid = NS / 2;
      pts[mid] = [0, 0, 0];
      for (const dir of [1, -1]) {
        let x = 0, y = 0, ang = 0;
        for (let i = 1; i <= mid; i++) {
          const s = i / mid;                       // 0 centre .. 1 end
          const fold = dir < 0 ? hf * 4.6 * ss(s, 0.42, 1.0) : tf * 3.2 * ss(s, 0.55, 1.0);
          const k = (fold * 2.6 + 0.12 * (hf + tf)) * (s > 0.3 ? 1 : 0);
          ang += k * ds * 0.42;
          x += dir * Math.cos(ang) * ds; y -= Math.sin(ang) * ds;
          pts[mid + dir * i] = [x, y, ang];
        }
      }
      return pts;
    };
    const off = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * d, p[1] + dx / L * d]; });
    const seg = (pts, a, b) => pts.slice(Math.round(a * NS), Math.round(b * NS) + 1);
    const at = (pts, f, d = 0) => { const i = cl(Math.round(f * NS), 0, NS); const o = off(pts, d)[i]; return o; };
    const W0 = -0.9, W1 = 0;
    // --- transverse (phase B)
    const Bg = new THREE.Group(); g.add(Bg);
    const bwE = new Slab(M(C.ecto, { side: THREE.DoubleSide })), bwM = new Slab(M(C.meso, { side: THREE.DoubleSide })), gutE = new Slab(M(C.endo, { side: THREE.DoubleSide })), gutM = new Slab(M(0xd9675d, { side: THREE.DoubleSide }));
    const amB = new Slab(M(C.amnion, { op: 0.5, side: THREE.DoubleSide }));
    for (const s of [bwE, bwM, gutE, gutM, amB]) Bg.add(s.mesh);
    const nt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.1, 16, 40), M(C.neuro)); nt.position.set(0, 0.55, 0); nt.scale.z = 6; Bg.add(nt);
    const nc = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 20).rotateX(Math.PI / 2), M(C.noto)); nc.position.set(0, 0.13, 0); Bg.add(nc);
    const somB = []; for (const x of [-0.6, 0.6]) { const m = new THREE.Mesh(new RoundedBox(0.55, 0.5, 1.2, 0.14), M(0xe66a5e)); m.position.set(x, 0.42, 0); Bg.add(m); somB.push(m); }
    const ao = []; for (const x of [-0.2, 0.2]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 16).rotateX(Math.PI / 2), M(C.blood)); m.position.set(x, -0.04, 0); Bg.add(m); ao.push(m); }
    const ysB = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), M(C.yolk, { op: 0.75, side: THREE.DoubleSide, fade: true })); Bg.add(ysB);
    const st = { pts: null };
    S.lab('Amniotic cavity', () => V(0, 0.75, 0), 0, 0.5, [26, -26]);
    S.lab('Ectoderm', () => { const p = at(st.pts, 0.62, 0.2); return V(0, p[1], p[0]); }, 0, 0.12, [26, -26]);
    S.lab('Neural tube', () => { const p = at(st.pts, 0.42, 0.11); return V(0, p[1], p[0]); }, 0.02, 0.52, [-10, -40]);
    S.lab('Notochord', () => { const p = at(st.pts, 0.55, -0.01); return V(0, p[1], p[0]); }, 0.02, 0.2, [30, 30]);
    S.lab('Endoderm', () => { const p = at(st.pts, 0.65, -0.12); return V(0, p[1], p[0]); }, 0.0, 0.3, [30, 30]);
    S.lab('Yolk sac', () => V(0, -1.05 - 0.6 * lerp(0.72, 0.42, ss(S.t, 0.2, 0.52)), 0.0), 0, 0.52, [30, 20]);
    S.lab('Heart', () => heart.getWorldPosition(V()), 0, 0.52, [-34, 20]);
    S.lab('Septum transversum', () => sept.getWorldPosition(V()), 0.04, 0.5, [-40, 34]);
    S.lab('Oropharyngeal membrane', () => { const p = at(st.pts, 0.04, -0.02); return V(0, p[1], p[0]); }, 0.12, 0.5, [-30, 36]);
    S.lab('Cloacal membrane', () => { const p = at(st.pts, 0.97, -0.02); return V(0, p[1], p[0]); }, 0.24, 0.5, [30, 34]);
    S.lab('Foregut', () => { const p = at(st.pts, 0.2, -0.12); return V(0, p[1], p[0]); }, 0.3, 0.52, [-30, -30]);
    S.lab('Midgut', () => { const p = at(st.pts, 0.5, -0.12); return V(0, p[1] - 0.1, p[0]); }, 0.34, 0.52, [30, 40]);
    S.lab('Hindgut', () => { const p = at(st.pts, 0.88, -0.12); return V(0, p[1], p[0]); }, 0.34, 0.52, [30, -30]);
    S.lab('Connecting stalk', () => { const p = at(st.pts, 1, -0.1); return V(0, p[1] - 0.15, p[0] + 0.1); }, 0.0, 0.52, [30, 20]);
    S.lab('Allantois', () => { const p = at(st.pts, 0.94, -0.3); return V(0, p[1], p[0]); }, 0.26, 0.52, [32, 30]);
    S.lab('Neural tube', () => nt.getWorldPosition(V()).add(V(0.25, 0.1, 0.6)), 0.6, 1, [30, -26]);
    S.lab('Somite', () => somB[1].getWorldPosition(V()).add(V(0.25, 0, 0.6)), 0.6, 1, [34, -6]);
    S.lab('Dorsal aorta', () => ao[1].getWorldPosition(V()).add(V(0, 0, 0.6)), 0.6, 1, [44, 14]);
    S.lab('Somatic mesoderm', () => V(-1.3 + 0.6 * ss(S.t, 0.66, 0.9), -0.4, 0.6), 0.58, 1, [-30, -20]);
    S.lab('Splanchnic mesoderm', () => V(-0.55, -0.45 - 0.1 * ss(S.t, 0.66, 0.9), 0.6), 0.6, 1, [-26, 40]);
    S.lab('Intraembryonic coelom', () => V(0.75 - 0.2 * ss(S.t, 0.66, 0.9), -0.6, 0.6), 0.6, 1, [30, 30]);
    S.lab('Gut tube', () => V(0, -0.45 - 0.33 * ss(S.t, 0.66, 0.88), 0.6), 0.78, 1, [30, 40]);
    S.lab('Dorsal mesentery', () => V(0, -0.15, 0.6), 0.82, 1, [36, 6]);
    S.lab('Amnion', () => V(-1.1, 1.1, 0.6), 0.6, 1, [-26, -24]);
    return (t) => {
      const aK = 1 - ss(t, 0.52, 0.58), bK = ss(t, 0.56, 0.62);
      A.visible = aK > 0.01; Bg.visible = bK > 0.01;
      for (const k in mats) setOp(mats[k], aK); setOp(amMat, aK); setOp(ysMat, aK); setOp(heart.material, aK); setOp(sept.material, aK); setOp(stalk.mesh.material, aK); setOp(allMat, aK);
      if (A.visible) {
        const pts = centre(t); st.pts = pts; const P = pts.map(p => [p[0], p[1]]);
        lay.ecto.set(stripLoop(off(P, 0.2), 0, -0.06), W0, W1, mp);
        lay.neuro.set(stripLoop(seg(off(P, 0.11), 0.12, 0.86), 0.07, -0.07), W0 * 0.3, W1, mp);
        lay.noto.set(stripLoop(seg(off(P, -0.01), 0.16, 0.84), 0.03, -0.03), W0 * 0.15, W1, mp);
        lay.meso.set(stripLoop(seg(off(P, 0.04), 0.0, 1.0), 0.02, -0.02), W0, W0 * 0.45, mp);
        lay.endo.set(stripLoop(off(P, -0.12), 0, -0.06), W0, W1, mp);
        // heart and septum: just beyond the cranial end, ventral to it
        const h0 = P[0], h1 = P[3], dx = h0[0] - h1[0], dy = h0[1] - h1[1], L = Math.hypot(dx, dy);
        const hx = h0[0] + dx / L * 0.32 - dy / L * -0.0, hy = h0[1] + dy / L * 0.32;
        const nx = -dy / L, ny = dx / L;
        heart.position.set(-0.3, hy - ny * 0.3 * (1 - 0.0), hx - nx * 0.3); sept.position.set(-0.3, hy - ny * 0.05 - 0.1 * ss(t, 0.1, 0.35), hx + dx / L * 0.25);
        // yolk sac hangs from the midgut and its neck narrows
        const n = ss(t, 0.28, 0.5), gl = at(pts, 0.38 + 0.09 * n, -0.15), gr = at(pts, 0.62 - 0.09 * n, -0.15), cy = -1.05 - 0.1 * n;
        const R = lerp(0.72, 0.42, ss(t, 0.2, 0.52)), arc = [];
        arc.push(gl); const a0 = Math.atan2(gl[1] - cy, gl[0]), a1 = Math.atan2(gr[1] - cy, gr[0]) - Math.PI * 2;
        const neck = lerp(0.45, 0.08, n);
        arc.push([-neck - 0.05, cy + R * 0.95]);
        for (let i = 0; i <= 40; i++) { const a = lerp(Math.PI / 2 + 0.35, Math.PI / 2 - 0.35 - Math.PI * 2 + 0.7, i / 40) ; arc.push([Math.cos(a) * R, cy + Math.sin(a) * R * 0.9]); }
        arc.push([neck + 0.05, cy + R * 0.95]); arc.push(gr);
        ysS.set(stripLoop(arc, 0, -0.05), W0, W1, mp);
        // amnion: from the ectoderm edges round the dorsal side, wrapping ventrally as the embryo folds
        const eL = at(pts, 0, 0.2), eR = at(pts, 1, 0.2), top = 0.85 + 0.35 * ss(t, 0.3, 0.52), am = [];
        const wrap = ss(t, 0.3, 0.52);
        const p0 = [eL[0] - 0.05, eL[1]], p3 = [eR[0] + 0.05, eR[1]];
        const pts2 = [[p0[0] - 0.25 - 0.45 * wrap, p0[1] - 0.15 * wrap], [-1.3 - 0.3 * wrap, top], [1.3 + 0.3 * wrap, top], [p3[0] + 0.25 + 0.45 * wrap, p3[1] - 0.15 * wrap]];
        const bz = (u) => { const a = (1 - u) ** 3, b = 3 * u * (1 - u) ** 2, c = 3 * u * u * (1 - u), d = u ** 3; return [a * p0[0] + b * pts2[0][0] + c * pts2[1][0] + d * pts2[1][0], a * p0[1] + b * pts2[0][1] + c * pts2[1][1] + d * pts2[1][1]]; };
        const bz2 = (u) => { const a = (1 - u) ** 3, b = 3 * u * (1 - u) ** 2, c = 3 * u * u * (1 - u), d = u ** 3; return [a * pts2[1][0] + b * pts2[2][0] + c * pts2[3][0] + d * p3[0], a * pts2[1][1] + b * pts2[2][1] + c * pts2[3][1] + d * p3[1]]; };
        for (let i = 0; i <= 30; i++) am.push(bz(i / 30)); for (let i = 1; i <= 30; i++) am.push(bz2(i / 30));
        amn.set(stripLoop(am, 0, -0.04), W0, W1, mp);
        // connecting stalk and allantois at the caudal end
        const c0 = at(pts, 1, 0), c1 = at(pts, 0.93, -0.12), sp = [];
        const sEnd = [lerp(2.2, 0.55, ss(t, 0.2, 0.5)), lerp(0.6, -1.4, ss(t, 0.2, 0.5))];
        for (let i = 0; i <= 20; i++) { const u = i / 20; sp.push([lerp(c0[0], sEnd[0], u) + Math.sin(u * Math.PI) * 0.2, lerp(c0[1], sEnd[1], u)]); }
        stalk.set(stripLoop(sp, 0.13, -0.13), W0 * 0.7, W1, mp);
        const ap = []; for (let i = 0; i <= 14; i++) { const u = i / 14; ap.push([lerp(c1[0], sEnd[0] * 0.8 + c1[0] * 0.2, u), lerp(c1[1], sEnd[1] * 0.7 + c1[1] * 0.3, u)]); }
        allan.set(stripLoop(ap, 0.035, -0.035), W0 * 0.3, W1 + 0.01, mp);
      }
      if (Bg.visible) {
        const f = ss(t, 0.64, 0.9);
        const roll = (Lc, y0, phi, n = 60) => { const p = []; for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1; if (phi < 1e-3) p.push([s * Lc / 2, y0]); else { const R = Lc / phi, a = s * phi / 2; p.push([R * Math.sin(a), y0 - R * (1 - Math.cos(a))]); } } return p; };
        const phiB = 2 * Math.PI * 0.97 * f, phiG = 2 * Math.PI * 0.96 * ss(t, 0.66, 0.88);
        const wall = roll(5.2, 0.12, phiB), gut = roll(2.0, -0.12, phiG);
        bwE.set(stripLoop(wall, 0.06, 0), -0.6, 0.6); bwM.set(stripLoop(wall, 0, -0.14), -0.6, 0.6);
        gutE.set(stripLoop(gut, 0.06, 0), -0.6, 0.6); gutM.set(stripLoop(gut, -0.0, -0.13), -0.6, 0.6);
        // amnion from the edges of the body wall, round the dorsal side
        const eL = wall[0], eR = wall[wall.length - 1], am = [];
        const Ra = 1.55 + 0.15 * f, cy = lerp(0.2, -0.55, f);
        const aL = Math.atan2(eL[1] - cy, eL[0]), aR = Math.atan2(eR[1] - cy, eR[0]);
        let a0 = aR, a1 = aL; if (a1 < a0) a1 += Math.PI * 2;
        am.push(eR); for (let i = 0; i <= 50; i++) { const a = lerp(a0, a1, i / 50); am.push([Math.cos(a) * Ra, cy + Math.sin(a) * Ra]); } am.push(eL);
        amB.set(stripLoop(am, 0.03, -0.03), -0.6, 0.6);
        ysB.position.set(0, lerp(-1.9, -2.7, f), 0); ysB.scale.setScalar(lerp(1.0, 0.55, f)); setOp(ysB.material, 1 - ss(t, 0.82, 0.92));
      }
    };
  },
};
