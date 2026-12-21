/* ---------- 12. Outflow tract and ventricles */
import * as THREE from 'three';
import { M, V, VarTube, crv, ellip, keyCam, lerp, mixC, ribbonGeom, setOp, ss } from '../anim.js?v=e15';

export default {
  id: 'outflow', look: 'real', title: 'Heart: the spiral aorticopulmonary septum and the ventricular septum', ch: 'Systemic embryology', dur: 46, poster: 0.62,
  cam: [1.6, 0.8, 8.4, 0, 0.1, 0], view: keyCam([[0, 1.6, 0.8, 8.4, 0, 0.1, 0], [0.16, 2.8, 1.8, 7.0, 0, 0.7, 0], [0.34, -2.2, 1.4, 7.4, 0, 0.6, 0], [0.5, 1.8, 0.4, 8.2, 0, 0.0, 0], [0.7, -0.8, -0.2, 7.4, 0, -0.9, 0], [0.86, 1.0, 0.4, 8.8, 0, -0.1, 0], [1, 2.2, 0.6, 8.6, 0, 0.0, 0]]),
  steps: [
    [0, 'Outflow of the looped heart (week 5)', 'Blood leaves the primitive ventricle through a single outflow tract: the conus cordis below and the truncus arteriosus above. Below it, the ventricle is beginning to divide into right and left chambers.'],
    [0.14, 'Truncal and conal swellings', 'Neural crest cells migrate into the outflow tract and form paired swellings on its walls. The swellings are arranged in a spiral, turning about 180 degrees along the truncus.'],
    [0.34, 'The spiral aorticopulmonary septum', 'The swellings grow toward each other and fuse into the aorticopulmonary septum. Because it spirals, the aorta and the pulmonary trunk twist around each other, as they still do in the adult.'],
    [0.52, 'Muscular interventricular septum', 'The muscular interventricular septum rises from the floor of the ventricle as the two chambers enlarge. Above its free edge the interventricular foramen still connects them.'],
    [0.7, 'Closing the interventricular foramen (week 7)', 'Tissue from the endocardial cushions and the conal ridges closes the foramen and forms the membranous septum. The right ventricle now opens into the pulmonary trunk and the left ventricle into the aorta.'],
    [0.84, 'Clinical correlations', 'Faulty neural crest migration or septation gives the conotruncal defects: persistent truncus arteriosus; transposition of the great arteries when the septum fails to spiral; tetralogy of Fallot when it is displaced forward. A membranous ventricular septal defect is the commonest congenital heart defect.'],
  ],
  build(S) {
    const g = S.root, Y0 = -0.55, Y1 = 2.3;
    const axis = (u) => V(0.08 * Math.sin(u * 3), lerp(Y0, Y1, u), 0.15 * (1 - u));
    const NA = 70, ta = new VarTube(NA, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.6 })), tp = new VarTube(NA, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.6 }));
    g.add(ta.mesh, tp.mesh);
    const ca = crv(Array.from({ length: NA + 1 }, () => V())), cp = crv(Array.from({ length: NA + 1 }, () => V()));
    const sep = new THREE.Mesh(new THREE.BufferGeometry(), M(0xf4d6a6, { side: THREE.DoubleSide, fade: true })); g.add(sep);
    const vclip = [new THREE.Plane(V(0, 0, -1), 0.3)];   // front wall of the ventricles cut away
    const lvMat = M(0xd06070, { clip: vclip }), rvMat = M(0xd06070, { clip: vclip }), inMat = M(0x8e2f3c, { clip: vclip, side: THREE.BackSide, rough: 0.7 });
    const lv = ellip(lvMat, V(0.62, -1.6, -0.05), [0.85, 1.15, 0.85]), rv = ellip(rvMat, V(-0.62, -1.6, 0.05), [0.85, 1.12, 0.85]); g.add(lv, rv);
    for (const [x, z] of [[0.62, -0.05], [-0.62, 0.05]]) g.add(ellip(inMat, V(x, -1.6, z), [0.78, 1.06, 0.78]));
    const ivs = ellip(M(0xb83a48, { clip: vclip }), V(0, -2.2, 0), [0.1, 0.1, 0.62]); g.add(ivs);
    const mem = ellip(M(0xf4d6a6), V(0, -0.82, 0.05), [0.08, 0.2, 0.3]); g.add(mem);
    const red = 0xd8434f, blue = 0x4f7fd8, tru = 0xc8607a;
    const st = { k: 0, d: 0 };
    S.lab('Truncus arteriosus', () => axis(0.72).add(V(0.38, 0, 0)), 0, 0.34, [30, -20]);
    S.lab('Conus cordis', () => axis(0.12).add(V(0.38, 0, 0)), 0, 0.34, [30, 20]);
    S.lab('Primitive ventricle', V(0.9, -2.2, 0.5), 0, 0.2, [30, 20]);
    S.lab('Truncal and conal swellings', () => axis(0.5).add(V(-Math.sin(Math.PI * 0.5), 0, Math.cos(Math.PI * 0.5)).multiplyScalar(0.36)), 0.15, 0.36, [-40, -20]);
    S.lab('Aorticopulmonary septum', () => axis(0.3).add(V(-Math.sin(Math.PI * 0.3), 0, Math.cos(Math.PI * 0.3)).multiplyScalar(0.2)), 0.32, 0.5, [-40, 20]);
    S.lab('Aorta', () => ca.getPointAt(0.85), 0.42, 1, [30, -24]);
    S.lab('Pulmonary trunk', () => cp.getPointAt(0.85), 0.42, 1, [-30, -24]);
    S.lab('Left ventricle', V(1.1, -1.9, 0.3), 0.5, 1, [30, 20]);
    S.lab('Right ventricle', V(-1.1, -1.9, 0.5), 0.5, 1, [-30, 20]);
    S.lab('Muscular interventricular septum', V(0, -2.0, 0.55), 0.54, 0.86, [30, 34]);
    S.lab('Interventricular foramen', V(0, -0.85, 0.45), 0.56, 0.72, [-40, 30]);
    S.lab('Membranous septum', V(0, -0.82, 0.45), 0.74, 1, [-40, 30]);
    return (t) => {
      const k = ss(t, 0.14, 0.36), d = ss(t, 0.36, 0.52); st.k = k; st.d = d;
      const r = lerp(0.4, 0.24, d), off = lerp(0, 0.25, d);
      for (let i = 0; i <= NA; i++) {
        const u = i / NA, ph = Math.PI * u, o = V(Math.cos(ph), 0, Math.sin(ph)).multiplyScalar(off), a = axis(u);
        ca.points[i].copy(a).add(o); cp.points[i].copy(a).sub(o);
      }
      ca.updateArcLengths(); cp.updateArcLengths();
      const flare = (u) => 1 + 0.18 * ss(u, 0.0, 0.0001) * (1 - ss(u, 0, 0.12));
      ta.update(ca, (u) => r * flare(u)); tp.update(cp, (u) => r * flare(u));
      ta.mesh.material.color.set(mixC(tru, red, d)); tp.mesh.material.color.set(mixC(tru, blue, d));
      // spiral ridges grow inward from the wall and meet in the middle
      sep.visible = k > 0.01 && d < 0.99;
      if (sep.visible) {
        const A = [], B = [], A2 = [], B2 = [], R = 0.39;
        for (let i = 0; i <= 50; i++) { const u = i / 50, ph = Math.PI * u, a = axis(u), p = V(-Math.sin(ph), 0, Math.cos(ph)); A.push(a.clone().addScaledVector(p, R)); B.push(a.clone().addScaledVector(p, R * (1 - k))); A2.push(a.clone().addScaledVector(p, -R)); B2.push(a.clone().addScaledVector(p, -R * (1 - k))); }
        const g1 = ribbonGeom(A, B), g2 = ribbonGeom(A2, B2), pos = new Float32Array(g1.attributes.position.count * 6);
        pos.set(g1.attributes.position.array); pos.set(g2.attributes.position.array, g1.attributes.position.array.length);
        sep.geometry.dispose(); const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.computeVertexNormals(); sep.geometry = G; g1.dispose(); g2.dispose();
        setOp(sep.material, 1 - ss(t, 0.48, 0.54));
      }
      const v = ss(t, 0.5, 0.62); lvMat.color.set(mixC(0xd06070, 0xd8434f, v)); rvMat.color.set(mixC(0xd06070, 0x5b7fd8, v));
      const h = lerp(0.05, 1.55, ss(t, 0.5, 0.66)); ivs.scale.set(0.11, h / 2 + 0.05, 0.66); ivs.position.set(0, -2.6 + h / 2, 0);
      mem.visible = t > 0.7; mem.scale.set(0.08, 0.2 * ss(t, 0.7, 0.82) + 0.001, 0.3 * ss(t, 0.7, 0.82) + 0.001);
    };
  },
};
