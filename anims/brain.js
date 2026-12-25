/* ---------- 17. Brain vesicles */
import * as THREE from 'three';
import { M, V, VarTube, ball, crv, keyCam, lerp, mixC, recolor, setOp, ss, tube, win } from '../anim.js?v=e26';

export default {
  id: 'brain', look: 'real', title: 'Brain vesicles, flexures and ventricles', ch: 'Systemic embryology', dur: 46, poster: 0.56,
  cam: [0.8, 0.2, 7.0, 0, 0, 0], view: keyCam([[0, 0.8, 0.2, 7.0, 0, 0, 0], [0.2, 2.2, 0.6, 6.6, 0, 0, 0], [0.42, 0.4, 0.4, 7.0, 0, 0, 0], [0.62, -2.4, 0.8, 6.4, 0, 0, 0], [0.8, 1.6, 1.4, 6.6, 0, 0, 0], [1, 3.0, 1.0, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Three primary vesicles (week 4)', 'Once the neural tube closes, its cranial end swells into three primary brain vesicles: the prosencephalon or forebrain, the mesencephalon or midbrain and the rhombencephalon or hindbrain. Caudally the tube continues as the spinal cord.'],
    [0.2, 'Five secondary vesicles (week 5)', 'The forebrain divides into the telencephalon, with its paired cerebral vesicles, and the diencephalon, which sends out the optic vesicles. The midbrain stays undivided. The hindbrain divides into the metencephalon, the future pons and cerebellum, and the myelencephalon, the future medulla oblongata.'],
    [0.42, 'Flexures', 'The brain grows faster than the head, so it bends. The cephalic flexure at the midbrain and the cervical flexure at the junction with the spinal cord bend it forward. The pontine flexure, in the opposite direction, spreads the walls of the hindbrain and thins its roof over the fourth ventricle.'],
    [0.62, 'The ventricular system', 'The lumen of the neural tube becomes the ventricles: the lateral ventricles in the hemispheres, the third ventricle in the diencephalon, the cerebral aqueduct in the midbrain and the fourth ventricle in the hindbrain, continuous with the central canal of the cord. Choroid plexuses make the cerebrospinal fluid.'],
    [0.8, 'Growth of the cerebral hemispheres', 'The hemispheres expand enormously, first forward, then up and back, covering the diencephalon, the midbrain and finally the cerebellum. Clinical: narrowing of the cerebral aqueduct blocks the fluid and causes congenital hydrocephalus; failure of the forebrain to divide gives holoprosencephaly.'],
  ],
  build(S) {
    const g = S.root, N = 160, L = 5.6;
    const outMat = M(0xffffff, { vc: true, fade: true, sheen: 0.6 }), tb = new VarTube(N, 22, () => 0xffffff, outMat); g.add(tb.mesh);
    const inMat = M(0x58c8e8, { em: 0x2a8fb0, emI: 0.3, fade: true }), vt = new VarTube(N, 12, () => 0x58c8e8, inMat); g.add(vt.mesh);
    const curve = crv(Array.from({ length: N + 1 }, () => V()));
    const G = (s, c, w) => Math.exp(-(((s - c) / w) ** 2));
    const prim = (s) => (s < 0.32 ? 0x7b57d6 : s < 0.45 ? 0x4f8de8 : s < 0.8 ? 0x37b877 : 0xe0b54a);
    const secd = (s) => (s < 0.17 ? 0xa86ee0 : s < 0.32 ? 0x6a4fc8 : s < 0.45 ? 0x4f8de8 : s < 0.6 ? 0x6cc07a : s < 0.8 ? 0x2f9e78 : 0xe0b54a);
    const hemMat = M(0xa86ee0, { fade: true, sheen: 0.7 }), hem = [-1, 1].map(() => { const m = ball(1, hemMat); g.add(m); return m; });
    const lvMat = M(0x58c8e8, { em: 0x2a8fb0, emI: 0.3, fade: true }), lvs = [-1, 1].map(() => { const m = ball(1, lvMat); g.add(m); return m; });
    const optMat = M(0x9b7fe0, { fade: true }), opt = [-1, 1].map(() => { const m = ball(0.13, optMat); g.add(m); return m; });
    const P = (s) => curve.getPointAt(1 - s), tmp = [];
    const st = { cen: V() };
    const nrm = (s) => { const a = P(Math.max(0, s - 0.01)), b = P(Math.min(1, s + 0.01)), d = b.sub(a).normalize(); return V(-d.y, d.x, 0); };
    S.lab('Prosencephalon (forebrain)', () => P(0.14), 0.02, 0.22, [-40, -24]);
    S.lab('Mesencephalon (midbrain)', () => P(0.38), 0.03, 0.22, [36, -24]);
    S.lab('Rhombencephalon (hindbrain)', () => P(0.62), 0.04, 0.22, [36, 10]);
    S.lab('Spinal cord', () => P(0.92), 0.05, 0.62, [36, 10]);
    S.lab('Telencephalon', () => hem[1].position, 0.24, 0.62, [-40, -24]);
    S.lab('Optic vesicle', () => opt[1].position, 0.28, 0.5, [-40, 20]);
    S.lab('Diencephalon', () => P(0.25), 0.24, 0.62, [-36, 26]);
    S.lab('Mesencephalon', () => P(0.38), 0.26, 0.62, [36, -24]);
    S.lab('Metencephalon (pons, cerebellum)', () => P(0.53), 0.27, 0.62, [36, -6]);
    S.lab('Myelencephalon (medulla)', () => P(0.7), 0.28, 0.62, [36, 14]);
    S.lab('Cephalic flexure', () => P(0.36).add(nrm(0.36).multiplyScalar(-0.4)), 0.44, 0.62, [-30, -30]);
    S.lab('Pontine flexure', () => P(0.53).add(nrm(0.53).multiplyScalar(0.35)), 0.46, 0.62, [30, 30]);
    S.lab('Cervical flexure', () => P(0.8).add(nrm(0.8).multiplyScalar(-0.25)), 0.48, 0.62, [-36, 20]);
    S.lab('Lateral ventricle', () => lvs[1].position, 0.64, 0.82, [-40, -20]);
    S.lab('Third ventricle', () => P(0.25), 0.65, 0.82, [-40, 26]);
    S.lab('Cerebral aqueduct', () => P(0.39), 0.66, 0.82, [36, -24]);
    S.lab('Fourth ventricle', () => P(0.57), 0.67, 0.82, [36, 0]);
    S.lab('Central canal', () => P(0.9), 0.68, 0.82, [36, 10]);
    S.lab('Cerebral hemisphere', () => hem[1].position.clone().add(V(0, 0.3, 0.3)), 0.84, 1, [-36, -26]);
    S.lab('Cerebellum (metencephalon)', () => P(0.53), 0.86, 1, [36, -10]);
    return (t) => {
      const k2 = ss(t, 0.2, 0.34), fC = ss(t, 0.0, 0.2) * 0.5 + 0.5 * ss(t, 0.42, 0.56), fH = 0.35 + 0.65 * ss(t, 0.42, 0.58), fP = ss(t, 0.44, 0.6);
      const kap = (s) => -1.1 * fC * G(s, 0.8, 0.05) / 0.0886 + 1.0 * fP * G(s, 0.53, 0.045) / 0.0798 - 2.9 * fH * G(s, 0.36, 0.05) / 0.0886;
      // integrate the centre line from the caudal end
      let th = Math.PI / 2, x = 0, y = 0; const pts = curve.points; tmp.length = 0;
      for (let i = N; i >= 0; i--) { const s = i / N; pts[N - i].set(x, y, 0); const ds = 1 / N; th += kap(s) * ds; x += Math.cos(th) * L * ds; y += Math.sin(th) * L * ds; }
      // points stored caudal→rostral; centre them
      const c = V(); pts.forEach(p => c.add(p)); c.multiplyScalar(1 / pts.length); pts.forEach(p => p.sub(c)); st.cen.copy(c);
      curve.updateArcLengths();
      const rad = (s) => {
        const r1 = 0.15 + 0.3 * G(s, 0.15, 0.1) + 0.22 * G(s, 0.38, 0.06) + 0.24 * G(s, 0.62, 0.11);
        const r2 = 0.15 + 0.22 * G(s, 0.08, 0.06) + 0.27 * G(s, 0.25, 0.07) + 0.22 * G(s, 0.38, 0.055) + 0.28 * G(s, 0.53, 0.06) + 0.22 * G(s, 0.69, 0.08);
        const r = lerp(r1, r2, k2) * (s > 0.8 ? lerp(1, 0.85, ss(s, 0.8, 0.9)) : 1);
        return r * Math.sqrt(ss(s, 0.0, 0.04));
      };
      tb.update(curve, (u) => rad(1 - u) + 0.0005); vt.update(curve, (u) => rad(1 - u) * 0.38 + 0.0003);
      recolor(tb, (u) => mixC(prim(1 - u), secd(1 - u), k2));
      setOp(outMat, lerp(1, 0.3, win(t, 0.62, 0.82, 0.04))); setOp(inMat, win(t, 0.62, 0.84, 0.04));
      const hg = ss(t, 0.22, 0.36), hb = ss(t, 0.8, 0.98), n0 = nrm(0.08);
      hem.forEach((m, i) => { const s = i ? 1 : -1, base = P(lerp(0.08, 0.2, hb)).add(n0.clone().multiplyScalar(lerp(0, -0.35, hb))); m.position.copy(base).add(V(0, 0, s * lerp(0.22, 0.6, hb))); m.scale.set(lerp(0.3, 0.88, hb) * hg + 0.001, lerp(0.28, 0.72, hb) * hg + 0.001, lerp(0.26, 0.48, hb) * hg + 0.001); });
      setOp(hemMat, lerp(1, 0.3, win(t, 0.62, 0.82, 0.04)) * ss(t, 0.22, 0.26));
      lvs.forEach((m, i) => { m.position.copy(hem[i].position); m.scale.copy(hem[i].scale).multiplyScalar(0.55); }); setOp(lvMat, win(t, 0.62, 0.84, 0.04));
      const ok = ss(t, 0.28, 0.36) * (1 - ss(t, 0.62, 0.66)); opt.forEach((m, i) => { m.position.copy(P(0.25)).add(nrm(0.25).multiplyScalar(0.25)).add(V(0, 0, (i ? 1 : -1) * 0.32)); m.scale.setScalar(0.13 * ok + 0.001); }); setOp(optMat, ok);
    };
  },
};
