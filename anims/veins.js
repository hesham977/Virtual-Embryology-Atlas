/* ---------- 38. Venous system */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, mixC, setOp, ss, tube, reTube } from '../anim.js?v=e20';

export default {
  id: 'veins', look: 'real', title: 'Venous system: vitelline, umbilical and cardinal veins', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 52, poster: 0.86,
  cam: [1.6, 0.6, 10.2, 0, 0.5, 0], view: keyCam([[0, 1.6, 0.6, 10.2, 0, 0.5, 0], [0.14, 1.0, 0.4, 6.6, 0, 0.2, 0.2], [0.3, -1.0, 0.6, 6.6, 0, 0.3, 0.2], [0.46, 1.6, 1.6, 7.6, 0, 1.8, 0], [0.62, -1.8, 0.0, 7.4, 0, -0.6, 0], [0.8, 2.0, 0.6, 10.0, 0, 0.4, 0], [1, 1.4, 0.6, 10.2, 0, 0.5, 0]]),
  steps: [
    [0, 'Three pairs of veins (week 5)', 'Three paired veins drain into the horns of the sinus venosus: the vitelline veins from the yolk sac, the umbilical veins from the placenta, and the cardinal veins from the body of the embryo.'],
    [0.14, 'Vitelline veins: liver and portal system', 'As the liver grows into the septum transversum, the vitelline veins break up into the liver sinusoids. Around the duodenum their anastomoses form the portal vein. The upper part of the right vitelline vein becomes the hepatic part of the inferior vena cava.'],
    [0.3, 'Umbilical veins and the ductus venosus', 'The right umbilical vein and the upper part of the left disappear. The left umbilical vein alone carries placental blood to the liver, and the ductus venosus forms a bypass through it to the inferior vena cava.'],
    [0.46, 'Cardinal veins: the superior vena cava', 'An anastomosis between the anterior cardinal veins becomes the left brachiocephalic vein, shifting blood to the right. The right anterior and common cardinal veins form the superior vena cava; the left side shrinks to the oblique vein of the left atrium and the coronary sinus.'],
    [0.62, 'Sub- and supracardinal veins: the IVC', 'Two new pairs of veins form. The inferior vena cava is assembled from four segments: hepatic, from the right vitelline vein; prerenal, from the right subcardinal; renal, from the sub-supracardinal anastomosis; postrenal, from the right supracardinal. The supracardinals also give the azygos and hemiazygos veins; the subcardinal anastomosis gives the left renal vein.'],
    [0.82, 'Clinical correlations', 'A persistent left superior vena cava drains into the right atrium through an enlarged coronary sinus. A double inferior vena cava below the kidneys reflects a persistent left supracardinal vein. If the prerenal segment fails, blood from the lower body returns through an enlarged azygos vein.'],
  ],
  build(S) {
    const g = S.root, VIT = 0xf2be45, UMB = 0x9b6fd0, CAR = 0x4f7fd8, SUB = 0x37b877, SUP = 0xe08a3a, IVC = 0x2f5fbf, POR = 0xd9803a, GREY = 0xb9b4bd;
    const segs = [];
    const seg = (pts, r, c0, fate = {}) => { const mat = M(c0, { fade: true }), m = tube(pts, r, mat, 40); g.add(m); const s = { m, mat, pts, r, c0, ...fate }; segs.push(s); return s; };
    const heart = ellip(M(0xd8434f, { op: 0.6, fade: true }), V(0, 2.25, -0.1), [0.7, 0.45, 0.5]); g.add(heart);
    const liverMat = M(0x8c3b33, { op: 0.35, fade: true }), liver = ellip(liverMat, V(0, 0.75, 0.15), [1.1, 0.55, 0.55]); g.add(liver);
    const gut = tube([V(0, 0.2, -0.05), V(0.15, -0.3, 0.0), V(-0.1, -0.8, 0.05), V(0, -1.4, 0.1)], 0.16, M(C_GUT, { op: 0.5, fade: true }), 30); g.add(gut);
    const kid = [-1, 1].map(s => { const m = ellip(M(0xb5576d, { op: 0.55, fade: true }), V(s * 0.85, -0.6, -0.35), [0.22, 0.38, 0.2]); g.add(m); return m; });
    const sv = seg([V(-0.75, 1.65, 0), V(0, 1.75, 0), V(0.75, 1.65, 0)], 0.16, CAR, { leftHorn: true });
    // vitelline veins (through the liver, spiralling around the duodenum below it)
    const vitR = seg([V(-0.25, -1.6, 0.35), V(-0.3, -0.5, 0.25), V(-0.3, 0.4, 0.2)], 0.07, VIT, { to: POR, at: 0.16 });
    const vitL = seg([V(0.25, -1.6, 0.35), V(0.3, -0.5, 0.25), V(0.3, 0.4, 0.2)], 0.07, VIT, { reg: [0.18, 0.28] });
    const vitRup = seg([V(-0.3, 1.0, 0.15), V(-0.35, 1.35, 0.05), V(-0.45, 1.62, 0)], 0.09, VIT, { to: IVC, at: 0.18 });
    const vitLup = seg([V(0.3, 1.0, 0.15), V(0.35, 1.35, 0.05), V(0.45, 1.62, 0)], 0.08, VIT, { reg: [0.2, 0.3] });
    const portal = seg([V(-0.3, -0.6, 0.25), V(0.25, -0.25, 0.3), V(-0.2, 0.1, 0.25), V(0.0, 0.45, 0.2)], 0.075, POR, { grow: [0.16, 0.26] });
    // umbilical veins
    const umbR = seg([V(-0.1, -1.4, 0.85), V(-0.75, -0.4, 0.5), V(-0.8, 0.8, 0.2), V(-0.7, 1.62, 0)], 0.08, UMB, { reg: [0.3, 0.4] });
    const umbL = seg([V(0.1, -1.4, 0.85), V(0.75, -0.4, 0.5), V(0.8, 0.5, 0.3)], 0.09, UMB, { to: UMB, at: 0.3 });
    const umbLup = seg([V(0.8, 0.5, 0.3), V(0.8, 1.1, 0.15), V(0.7, 1.62, 0)], 0.08, UMB, { reg: [0.32, 0.4] });
    const umbLiv = seg([V(0.8, 0.5, 0.3), V(0.45, 0.7, 0.3), V(0.1, 0.8, 0.25)], 0.08, UMB, { grow: [0.32, 0.4] });
    const dv = seg([V(0.1, 0.8, 0.25), V(-0.15, 1.0, 0.2), V(-0.32, 1.1, 0.12)], 0.06, UMB, { grow: [0.34, 0.44] });
    // cardinal veins
    const acR = seg([V(-0.75, 3.3, -0.2), V(-0.78, 2.5, -0.15), V(-0.75, 1.75, -0.05)], 0.1, CAR, { to: IVC, at: 0.48 });
    const acL = seg([V(0.75, 3.3, -0.2), V(0.78, 2.9, -0.15)], 0.1, CAR, {});
    const acLlow = seg([V(0.78, 2.9, -0.15), V(0.78, 2.4, -0.12), V(0.75, 1.75, -0.05)], 0.1, CAR, { reg: [0.5, 0.6] });
    const brach = seg([V(0.78, 2.9, -0.15), V(0, 2.95, 0.0), V(-0.75, 2.7, -0.12)], 0.09, CAR, { grow: [0.46, 0.54] });
    const pcR = seg([V(-0.95, -2.6, -0.4), V(-0.95, -0.5, -0.45), V(-0.85, 1.0, -0.3), V(-0.75, 1.68, -0.05)], 0.07, CAR, { reg: [0.66, 0.76] });
    const pcL = seg([V(0.95, -2.6, -0.4), V(0.95, -0.5, -0.45), V(0.85, 1.0, -0.3), V(0.75, 1.68, -0.05)], 0.07, CAR, { reg: [0.6, 0.7] });
    // subcardinal and supracardinal systems
    const subR = seg([V(-0.4, -1.0, -0.15), V(-0.38, -0.2, -0.1), V(-0.32, 0.6, 0.0), V(-0.3, 1.0, 0.1)], 0.09, SUB, { grow: [0.6, 0.66], to: IVC, at: 0.72 });
    const subL = seg([V(0.4, -1.0, -0.15), V(0.38, -0.2, -0.1), V(0.35, 0.3, -0.05)], 0.07, SUB, { grow: [0.6, 0.66], reg: [0.74, 0.8] });
    const lrv = seg([V(0.85, -0.6, -0.3), V(0.4, -0.65, -0.15), V(-0.38, -0.65, -0.12)], 0.07, SUB, { grow: [0.64, 0.7], to: CAR, at: 0.74 });
    const supR = seg([V(-0.42, -2.6, -0.35), V(-0.42, -1.0, -0.2), V(-0.4, -0.7, -0.14)], 0.09, SUP, { grow: [0.62, 0.68], to: IVC, at: 0.72 });
    const supL = seg([V(0.42, -2.6, -0.35), V(0.42, -1.0, -0.2), V(0.4, -0.7, -0.14)], 0.07, SUP, { grow: [0.62, 0.68], reg: [0.76, 0.82] });
    const azy = seg([V(-0.55, -0.6, -0.5), V(-0.6, 1.0, -0.55), V(-0.65, 2.3, -0.4), V(-0.75, 2.5, -0.15)], 0.05, SUP, { grow: [0.64, 0.72] });
    const hazy = seg([V(0.55, -0.6, -0.5), V(0.55, 0.8, -0.55), V(-0.5, 1.3, -0.55)], 0.04, SUP, { grow: [0.66, 0.74] });
    const lsvcMat = M(CAR, { fade: true }), lsvc = tube([V(0.75, 3.3, -0.2), V(0.78, 2.4, -0.12), V(0.6, 1.7, -0.2), V(0.1, 1.6, -0.3), V(-0.45, 1.7, -0.15)], 0.1, lsvcMat, 40); g.add(lsvc);
    S.lab('Sinus venosus (horns)', V(0.6, 1.7, 0.15), 0, 0.14, [36, -10]);
    S.lab('Vitelline veins', V(0.3, -1.0, 0.3), 0.02, 0.16, [36, 10]);
    S.lab('Umbilical veins', V(-0.75, -0.4, 0.5), 0.03, 0.3, [-40, 10]);
    S.lab('Anterior cardinal vein', V(-0.78, 2.9, -0.15), 0.04, 0.46, [-40, -10]);
    S.lab('Posterior cardinal vein', V(0.95, -1.2, -0.42), 0.05, 0.62, [36, 10]);
    S.lab('Liver sinusoids', V(0.6, 0.85, 0.5), 0.16, 0.3, [36, -20]);
    S.lab('Portal vein', V(0.25, -0.25, 0.35), 0.18, 1, [36, 10]);
    S.lab('Hepatic part of the IVC', V(-0.35, 1.35, 0.1), 0.2, 1, [-40, -10]);
    S.lab('Left umbilical vein', V(0.75, -0.4, 0.5), 0.32, 0.46, [36, 10]);
    S.lab('Ductus venosus', V(-0.15, 1.0, 0.25), 0.36, 0.62, [-30, -30]);
    S.lab('Left brachiocephalic vein', V(0, 2.95, 0.05), 0.48, 1, [0, -30]);
    S.lab('Superior vena cava', V(-0.78, 2.3, -0.1), 0.5, 1, [-40, 0]);
    S.lab('Coronary sinus', V(0.55, 1.68, 0.1), 0.56, 0.8, [36, -20]);
    S.lab('Subcardinal veins', V(-0.38, -0.2, -0.05), 0.62, 0.72, [-40, 10]);
    S.lab('Supracardinal veins', V(0.42, -1.8, -0.3), 0.63, 0.74, [36, 10]);
    S.lab('Left renal vein', V(0.4, -0.65, -0.1), 0.66, 1, [36, -10]);
    S.lab('Inferior vena cava', V(-0.4, -1.5, -0.25), 0.74, 1, [-40, 10]);
    S.lab('Azygos vein', V(-0.6, 1.0, -0.55), 0.7, 0.82, [-40, -10]);
    S.lab('Persistent left SVC', V(0.78, 2.4, -0.12), 0.86, 1, [40, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      for (const s of segs) {
        let k = 1, c = s.c0;
        if (s.grow) k *= ss(t, s.grow[0], s.grow[1]);
        if (s.reg) k *= 1 - ss(t, s.reg[0], s.reg[1]);
        if (s.to !== undefined) c = mixC(s.c0, s.to, ss(t, s.at, s.at + 0.08));
        if (s.leftHorn) { const lh = ss(t, 0.5, 0.62); s.mat.color.set(mixC(CAR, IVC, lh)); }
        else s.mat.color.set(c);
        setOp(s.mat, k); s.m.visible = k > 0.01;
        if (s.grow && key !== last) { const r = s.r * Math.max(0.05, k); if (Math.abs(r - (s.lastR || 0)) > 0.003) { reTube(s.m, s.pts, r, 40); s.lastR = r; } }
      }
      last = key;
      setOp(liverMat, 0.35 * ss(t, 0.12, 0.2)); setOp(lsvcMat, ss(t, 0.86, 0.92)); lsvc.visible = t > 0.85;
      kid.forEach(m => setOp(m.material, 0.55 * ss(t, 0.6, 0.66)));
    };
  },
};
const C_GUT = 0xf2be45;
