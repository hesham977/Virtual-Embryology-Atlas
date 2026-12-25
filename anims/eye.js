/* ---------- 18. Eye */
import * as THREE from 'three';
import { $, C, M, V, ball, cl, ellip, keyCam, lerp, mixC, reTube, setOp, ss, win } from '../anim.js?v=e25';

export default {
  id: 'eye', look: 'real', title: 'Eye development: optic cup and lens', ch: 'Systemic embryology', dur: 48, poster: 0.62,
  cam: [2.6, 1.4, 4.8, 0.3, 0, 0], view: keyCam([[0, 0.8, 1.2, 5.6, -0.3, 0, 0], [0.16, 2.6, 1.2, 4.6, 0.6, 0, 0], [0.28, 1.6, 2.2, 4.6, 0.4, 0, 0], [0.44, 0.4, 0.8, 4.8, 0.3, 0, 0], [0.56, 1.6, -3.4, 2.8, 0.2, -0.1, 0], [0.7, 4.0, 0.6, 3.4, 0.3, 0, 0], [0.84, 4.6, 1.2, 2.6, 0.6, 0, 0], [1, 3.6, 1.6, 4.2, 0.3, 0, 0]]),
  steps: [
    [0, 'Optic vesicle (week 4)', 'The eye begins as a groove in the forebrain. It bulges out as the optic vesicle, joined to the diencephalon by the optic stalk, and grows until it touches the surface ectoderm.'],
    [0.16, 'Lens placode', 'Contact with the optic vesicle induces the surface ectoderm to thicken into the lens placode.'],
    [0.28, 'Optic cup and lens vesicle (week 5)', 'The lens placode sinks in, forming the lens pit and then the lens vesicle, which separates from the surface. At the same time the optic vesicle folds in on itself and becomes a two-layered optic cup.'],
    [0.44, 'Two layers of the retina', 'The thin outer layer of the cup becomes the pigment layer of the retina. The thick inner layer becomes the neural retina, with rods, cones and ganglion cells. The space between them disappears, but it stays a weak plane: retinal detachment happens here.'],
    [0.56, 'Choroid fissure and hyaloid artery', 'A groove on the underside of the cup and stalk, the choroid fissure, carries the hyaloid artery into the eye. Its lips fuse in week 7. If they fail to close, a coloboma results, usually a notch in the lower part of the iris.'],
    [0.7, 'Lens fibres, iris and ciliary body', 'Cells of the back wall of the lens vesicle elongate into primary lens fibres and fill the vesicle. The rim of the optic cup forms the epithelium of the iris and ciliary body. The hyaloid artery leaves the central artery of the retina, and ganglion cell axons turn the stalk into the optic nerve.'],
    [0.84, 'Cornea and eyelids', 'Surface ectoderm and neural crest mesenchyme form the cornea. The eyelids grow over the eye, fuse at about week 10 and reopen around week 26. Clinical: rubella in early pregnancy causes congenital cataract.'],
  ],
  build(S) {
    const g = S.root, R = 0.62, BASE = -0.85, STALK_R = 0.2, ALPHA = 2.25, TH = 0.07, TH2 = 0.15, ECX = 1.24;
    const di = ball(1.35, M(0xd8b4c4, { op: 0.3, fade: true, bump: 0.8, coat: 0.6 }), V(-2.1, 0, 0)); g.add(di);
    const ecMat = M(0xe6bca6, { op: 0.6, side: THREE.DoubleSide, fade: true, bump: 0.8 }), ecto = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.2, 2.6), ecMat); ecto.position.x = ECX; g.add(ecto);
    const E = new THREE.Group(); E.position.set(BASE, 0, 0); E.rotation.z = -Math.PI / 2; g.add(E);
    const outMat = M(0x6b4a3a, { side: THREE.DoubleSide, rough: 0.6 }), inMat = M(0xb898c8, { side: THREE.DoubleSide, bump: 0.6 });
    const outer = new THREE.Mesh(new THREE.BufferGeometry(), outMat), inner = new THREE.Mesh(new THREE.BufferGeometry(), inMat); E.add(outer, inner);
    const lensMat = M(0x7fc4ea, { sheen: 0.8 }), lens = ball(1, lensMat); g.add(lens);
    const cav = ball(1, M(0x2b4a66, { op: 0.6, fade: true })); g.add(cav);
    const hyaMat = M(C.blood, { fade: true }), hya = new THREE.Mesh(new THREE.BufferGeometry(), hyaMat); g.add(hya);
    const rimMat = M(0x4a2e22, { fade: true }), rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 48), rimMat); rim.rotation.y = Math.PI / 2; g.add(rim);
    const corMat = M(0xbfe8ff, { op: 0.6, fade: true }), cornea = ellip(corMat, V(ECX + 0.06, 0, 0), [0.07, 0.62, 0.62]); g.add(cornea);
    const lidMat = M(0xf1c2ae, { fade: true }), lids = [-1, 1].map(s => { const m = ellip(lidMat, V(), [0.12, 0.54, 0.78]); g.add(m); return { m, s }; });
    const st = { c: 1, rimY: 0, rimR: 0.5 };
    const prof = (k, stalk) => {
      const c = stalk + R * Math.cos(Math.asin(STALK_R / R)), out = [], inn = [];
      st.c = c;
      const f0 = Math.asin(STALK_R / R), yr = c - R * Math.cos(ALPHA), rr = R * Math.sin(ALPHA); st.rimY = yr; st.rimR = rr;
      // outer (pigment) layer: stalk wall then sphere to the rim; then back along the inner face
      const A = [], B = [];
      for (let i = 0; i <= 6; i++) { const y = (i / 6) * (c - R * Math.cos(f0)); A.push([STALK_R, y]); B.push([STALK_R - 0.06, y]); }
      for (let i = 1; i <= 24; i++) { const f = lerp(f0, ALPHA, i / 24); A.push([R * Math.sin(f), c - R * Math.cos(f)]); B.push([(R - TH) * Math.sin(f), c - (R - TH) * Math.cos(f)]); }
      for (const p of A) out.push(new THREE.Vector2(p[0], p[1]));
      for (const p of B.reverse()) out.push(new THREE.Vector2(Math.max(0.001, p[0]), p[1]));
      out.push(out[0].clone());
      // inner (neural) layer: a cap across the rim that turns from convex to concave
      const hV = c + R - yr, hC = (c - R + TH + 0.03) - yr, h = lerp(hV, hC, k), dir = -cl(h / 0.3, -1, 1), th2 = lerp(TH, TH2, k);
      const U = [], W = [];
      for (let i = 0; i <= 24; i++) { const q = i / 24, r = rr * (1 - q), y = yr + h * (1 - (1 - q) ** 2); U.push(new THREE.Vector2(Math.max(0.001, r), y)); W.push(new THREE.Vector2(Math.max(0.001, r), y + dir * th2)); }
      for (const p of W.reverse()) U.push(p); U.push(U[0].clone());
      return { out, inn: U };
    };
    S.lab('Diencephalon (forebrain)', V(-2.0, 0.9, 0.9), 0, 0.3, [-30, -26]);
    S.lab('Optic vesicle', () => V(BASE + st.c, 0.4, 0.4), 0.02, 0.28, [30, -30]);
    S.lab('Optic stalk', () => V(BASE + 0.25, 0.2, 0.1), 0.04, 0.7, [-36, -30]);
    S.lab('Surface ectoderm', V(ECX, 1.3, 0.9), 0.04, 0.3, [30, -20]);
    S.lab('Lens placode', () => lens.position.clone().add(V(0, 0.35, 0.2)), 0.16, 0.3, [30, -30]);
    S.lab('Lens vesicle', () => lens.position.clone().add(V(0, 0.25, 0.25)), 0.32, 0.7, [30, -34]);
    S.lab('Optic cup', () => V(BASE + st.c - 0.2, -0.45, 0.4), 0.3, 0.44, [-36, 30]);
    S.lab('Pigment layer (outer)', () => V(BASE + st.c - R * 0.6, R * 0.8, 0), 0.44, 0.7, [-36, -30]);
    S.lab('Neural retina (inner)', () => V(BASE + st.c + 0.05, R * 0.4, 0.3), 0.44, 0.7, [24, -40]);
    S.lab('Intraretinal space', () => V(BASE + st.c - R * 0.45, 0.2, 0.42), 0.46, 0.56, [-40, 20]);
    S.lab('Choroid fissure', () => V(BASE + st.c - 0.1, -R, 0), 0.56, 0.7, [-36, 30]);
    S.lab('Hyaloid artery', () => V(BASE + 0.6, -0.08, 0), 0.56, 0.72, [30, 34]);
    S.lab('Lens fibres', () => lens.position, 0.72, 0.86, [30, -30]);
    S.lab('Iris and ciliary body (rim of cup)', () => V(BASE + st.rimY, st.rimR, 0), 0.72, 0.9, [30, -26]);
    S.lab('Optic nerve', () => V(BASE + 0.25, 0.2, 0.1), 0.74, 0.9, [-36, -30]);
    S.lab('Cornea', V(ECX + 0.1, 0.3, 0.45), 0.85, 0.92, [30, -20]);
    S.lab('Eyelids (fused)', V(ECX + 0.3, 0.05, 0.6), 0.9, 1, [30, 20]);
    let lastKey = '';
    return (t) => {
      const ev = ss(t, 0.0, 0.16), stalk = lerp(0.05, 0.85, ev), k = ss(t, 0.3, 0.46), gap = 0.75 * ss(t, 0.3, 0.4) * (1 - ss(t, 0.6, 0.7));
      const key = `${stalk.toFixed(3)}|${k.toFixed(3)}|${gap.toFixed(3)}`;
      if (key !== lastKey) {
        lastKey = key;
        const { out, inn } = prof(k, stalk), ps = Math.PI / 2 + gap / 2, pl = Math.PI * 2 - gap;
        outer.geometry.dispose(); outer.geometry = new THREE.LatheGeometry(out, 72, ps, pl);
        inner.geometry.dispose(); inner.geometry = new THREE.LatheGeometry(inn, 72, ps, pl);
      }
      // lens: placode → pit → vesicle → fibres
      const pl0 = ss(t, 0.16, 0.24), ves = ss(t, 0.3, 0.44), lx = lerp(ECX - 0.03, BASE + st.rimY - 0.1, ves);
      lens.visible = t > 0.15;
      lens.position.set(lx, 0, 0); lens.scale.set(lerp(0.05, 0.36, ves) * pl0 + 0.001, lerp(0.42, 0.36, ves) * pl0 + 0.001, lerp(0.42, 0.36, ves) * pl0 + 0.001);
      lensMat.color.set(mixC(0x7fc4ea, 0xe4f4ff, ss(t, 0.72, 0.84)));
      const cv = ves * (1 - ss(t, 0.72, 0.84)); cav.position.set(lx + 0.06, 0, 0); cav.scale.setScalar(0.26 * cv + 0.001); setOp(cav.material, cv);
      hya.visible = t > 0.5 && t < 0.86;
      if (hya.visible) reTube(hya, [V(BASE - 0.1, -0.1, 0), V(BASE + 0.5, -0.12, 0), V(BASE + st.c - 0.1, -0.12, 0), V(lx - 0.4, -0.05, 0)], 0.035, 24);
      setOp(hyaMat, win(t, 0.5, 0.86));
      rim.position.set(BASE + st.rimY, 0, 0); rim.scale.set(st.rimR, st.rimR, st.rimR); setOp(rimMat, ss(t, 0.72, 0.8));
      setOp(ecMat, lerp(0.55, 0.25, ss(t, 0.7, 0.8))); setOp(corMat, ss(t, 0.84, 0.9));
      const lf = ss(t, 0.88, 0.95); lids.forEach(({ m, s }) => { m.position.set(ECX + 0.16, s * lerp(1.0, 0.3, lf), 0); setOp(m.material, ss(t, 0.84, 0.88)); });
      outMat.color.set(mixC(0xb898c8, 0x6b4a3a, ss(t, 0.36, 0.5)));
    };
  },
};
