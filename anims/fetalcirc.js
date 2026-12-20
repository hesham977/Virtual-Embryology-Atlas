/* ---------- 14. Fetal circulation */
import * as THREE from 'three';
import { Flow, M, V, ball, ellip, keyCam, lerp, mixC, reTube, setOp, ss, tube } from '../anim.js?v=e14';

export default {
  id: 'fetalcirc', look: 'real', title: 'Fetal circulation and the changes at birth', ch: 'Systemic embryology', dur: 52, poster: 0.36,
  cam: [1.0, 0.2, 10.8, 0.6, -0.4, 0], view: keyCam([[0, 1.0, 0.2, 10.8, 0.6, -0.4, 0], [0.12, 1.8, -0.8, 7.2, 0.5, -1.2, 0.4], [0.28, -0.4, 1.3, 4.8, -0.1, 1.0, 0], [0.44, 1.2, 1.6, 5.0, 0.15, 1.3, -0.2], [0.58, 1.8, -1.4, 6.0, 0.6, -1.7, 0.3], [0.7, 1.0, 0.4, 10.4, 0.6, -0.4, 0], [0.86, -0.8, 0.6, 9.4, 0.3, -0.3, 0], [1, 1.0, 0.4, 10.4, 0.5, -0.4, 0]]),
  steps: [
    [0, 'Overview of the fetal circulation', 'Before birth the placenta, not the lungs, oxygenates the blood. Three shunts let blood bypass the liver and the lungs: the ductus venosus, the foramen ovale and the ductus arteriosus.'],
    [0.12, 'Umbilical vein and ductus venosus', 'Oxygen-rich blood returns from the placenta in the single umbilical vein. Much of it passes through the ductus venosus, bypassing the liver sinusoids, straight into the inferior vena cava.'],
    [0.28, 'Foramen ovale', 'In the right atrium, the stream from the inferior vena cava is guided by the edge of the septum secundum through the foramen ovale into the left atrium, then into the left ventricle and the aorta. So the best-oxygenated blood reaches the heart and brain first.'],
    [0.44, 'Ductus arteriosus', 'Poorly oxygenated blood from the superior vena cava goes to the right ventricle and the pulmonary trunk. The fluid-filled lungs have a high resistance, so most of it passes through the ductus arteriosus into the descending aorta.'],
    [0.58, 'Umbilical arteries', 'Two umbilical arteries, branches of the internal iliac arteries, carry deoxygenated blood from the fetus back to the placenta.'],
    [0.7, 'Changes at birth', 'With the first breaths the lungs expand and pulmonary resistance falls; clamping the cord stops placental flow. Left atrial pressure rises and closes the foramen ovale. Higher oxygen and falling prostaglandins constrict the ductus arteriosus within days, and the ductus venosus closes too.'],
    [0.86, 'Adult remnants', 'Umbilical vein → ligamentum teres. Ductus venosus → ligamentum venosum. Foramen ovale → fossa ovalis. Ductus arteriosus → ligamentum arteriosum. Umbilical arteries → medial umbilical ligaments distally, superior vesical arteries proximally.'],
  ],
  build(S) {
    const g = S.root, D = 52;
    const P = {
      plac: V(2.35, -2.75, 0.9), umb: V(0.25, -1.5, 1.0), lp: V(-0.45, -0.3, 0.55), ivj: V(-0.4, 0.3, 0.0), ra: V(-0.5, 1.0, 0.1), la: V(0.3, 1.2, -0.2),
      rv: V(-0.15, 0.68, 0.45), lv: V(0.35, 0.62, 0.15), ptb: V(0.2, 1.75, 0.0), dad: V(0.45, 1.5, -0.55), bif: V(0.2, -1.6, -0.45),
    };
    const RED = 0xd8434f, BLUE = 0x4f7fd8, MIX = 0x9a5fb0, GREY = 0xb9b4bd;
    const ves = [];
    const vessel = (pts, r, col, o = {}) => { const mat = M(col, { fade: true }), m = tube(pts, r, mat, 48); g.add(m); const v = { m, mat, pts, r, col, ...o, lastR: r }; ves.push(v); return v; };
    const uv = vessel([P.plac, V(1.4, -2.45, 1.3), P.umb, V(-0.15, -0.9, 0.85), P.lp], 0.075, RED, { cut: 'teres' });
    const dv = vessel([P.lp, V(-0.42, 0.05, 0.25), P.ivj], 0.06, RED, { shut: true });
    vessel([V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj], 0.08, MIX);
    vessel([P.ivj, V(-0.45, 0.75, 0.05), P.ra], 0.085, 0xc0506a);
    vessel([V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra], 0.08, BLUE);
    vessel([P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb], 0.08, BLUE);
    const da = vessel([P.ptb, V(0.38, 1.72, -0.3), P.dad], 0.07, BLUE, { shut: true });
    vessel([P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.15, 2.2, 0.0), V(0.4, 2.02, -0.45), P.dad], 0.085, RED);
    vessel([V(0.08, 2.15, 0.15), V(0.02, 2.5, 0.12), V(0.0, 2.95, 0.1)], 0.05, RED);
    vessel([P.dad, V(0.35, 0, -0.5), P.bif], 0.08, MIX);
    const uaPts = (s) => [P.bif, V(0.2 + s * 0.42, -2.1, -0.2), V(0.2 + s * 0.38, -2.0, 0.6), V(0.25 + s * 0.12, -1.6, 1.0), V(1.3, -2.6 + s * 0.08, 1.2 + s * 0.1), P.plac];
    const ua = [-1, 1].map(s => vessel(uaPts(s), 0.05, BLUE, { cut: 'mul' }));
    const pa = [[V(-0.4, 1.62, -0.1), V(-1.05, 1.3, -0.1)], [V(0.7, 1.62, -0.1), V(1.15, 1.3, -0.1)]].map(q => vessel([P.ptb, ...q], 0.03, BLUE, { grow: true }));
    const pv = [[V(-1.0, 1.05, -0.3), V(-0.3, 1.1, -0.35)], [V(1.05, 1.05, -0.3), V(0.6, 1.15, -0.3)]].map(q => vessel([...q, P.la], 0.03, RED, { grow: true }));
    const cham = [[P.ra, 0.32, 0x6a7fd8], [P.la, 0.28, 0xd8434f], [P.rv, 0.34, 0x6a7fd8], [P.lv, 0.34, 0xd8434f]].map(([p, r, c]) => { const m = ball(r, M(c, { op: 0.4, fade: true }), p); g.add(m); return m; });
    const fo = tube([P.ra, V(-0.1, 1.15, -0.05), P.la], 0.06, M(0xc0506a, { fade: true }), 20); g.add(fo);
    const liver = ellip(M(0x8c3b33, { op: 0.45, fade: true }), V(-0.65, -0.15, 0.25), [0.95, 0.55, 0.6]); g.add(liver);
    const lungMat = M(0xf0a7a0, { op: 0.45, fade: true }), lungs = [-1, 1].map(s => { const m = ellip(lungMat, V(s * 1.25, 1.15, -0.15), [0.35, 0.6, 0.35]); g.add(m); return m; });
    const plac = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 48), M(0x9b3a44, { fade: true })); plac.position.copy(P.plac).add(V(0.25, -0.1, 0)); plac.rotation.x = Math.PI / 2; plac.rotation.z = 0.5; g.add(plac);
    const body = ellip(M(0xf1c2ae, { op: 0.08, side: THREE.BackSide, fade: true }), V(0, 0.2, 0), [1.75, 3.2, 1.25]); g.add(body);
    const pre = [new Flow(g, [P.plac, V(1.4, -2.45, 1.3), P.umb, V(-0.15, -0.9, 0.85), P.lp, V(-0.42, 0.05, 0.25), P.ivj, V(-0.45, 0.75, 0.05), P.ra, V(-0.1, 1.15, -0.05), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.08, 2.15, 0.15), V(0.0, 2.95, 0.1)], 70, 0xe8404a, 0.05),
      new Flow(g, [V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(0.38, 1.72, -0.3), P.dad, V(0.35, 0, -0.5), P.bif, ...uaPts(1).slice(1)], 80, 0x5a6fe0, 0.05),
      new Flow(g, [V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj, V(-0.45, 0.75, 0.05), P.ra], 14, 0x8a5fd0, 0.045)];
    const post = [new Flow(g, [V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(-0.4, 1.62, -0.1), V(-1.05, 1.3, -0.1)], 40, 0x5a6fe0, 0.05),
      new Flow(g, [V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj, V(-0.45, 0.75, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(0.7, 1.62, -0.1), V(1.15, 1.3, -0.1)], 50, 0x5a6fe0, 0.05),
      new Flow(g, [V(-1.0, 1.05, -0.3), V(-0.3, 1.1, -0.35), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.15, 2.2, 0.0), V(0.4, 2.02, -0.45), P.dad, V(0.35, 0, -0.5), P.bif], 60, 0xe8404a, 0.05),
      new Flow(g, [V(1.05, 1.05, -0.3), V(0.6, 1.15, -0.3), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.08, 2.15, 0.15), V(0.0, 2.95, 0.1)], 40, 0xe8404a, 0.05)];
    S.lab('Placenta', () => plac.position.clone().add(V(0.4, 0.3, 0.1)), 0, 0.76, [30, -20]);
    S.lab('Umbilical vein', V(0.9, -2.15, 1.2), 0.08, 0.72, [-30, 30]);
    S.lab('Ductus venosus', V(-0.42, 0.05, 0.25), 0.1, 0.72, [-44, 10]);
    S.lab('Liver', V(-1.2, -0.3, 0.5), 0.1, 0.4, [-34, 20]);
    S.lab('Inferior vena cava', V(-0.42, -1.2, -0.05), 0.12, 0.44, [-40, 20]);
    S.lab('Right atrium', P.ra, 0.26, 0.44, [-40, -10]);
    S.lab('Foramen ovale', V(-0.1, 1.15, -0.05), 0.28, 0.72, [-10, -46]);
    S.lab('Left atrium', P.la, 0.28, 0.44, [36, -24]);
    S.lab('Left ventricle', P.lv, 0.3, 0.44, [36, 16]);
    S.lab('Aorta → head and brain', V(0.02, 2.6, 0.12), 0.32, 0.72, [30, -20]);
    S.lab('Superior vena cava', V(-0.55, 2.3, 0.02), 0.42, 0.6, [-36, -10]);
    S.lab('Right ventricle', P.rv, 0.44, 0.58, [-40, 20]);
    S.lab('Pulmonary trunk', V(0.05, 1.62, 0.45), 0.44, 0.7, [-30, -30]);
    S.lab('Ductus arteriosus', V(0.38, 1.72, -0.3), 0.44, 0.84, [40, -24]);
    S.lab('Lungs (fluid-filled)', V(1.3, 1.4, 0.0), 0.44, 0.7, [30, -10]);
    S.lab('Descending aorta', V(0.35, 0.0, -0.5), 0.46, 0.7, [36, 0]);
    S.lab('Umbilical arteries', V(0.62, -2.05, 0.4), 0.56, 0.72, [36, 20]);
    S.lab('Lungs expand', V(1.4, 1.5, 0.1), 0.72, 0.86, [30, -10]);
    S.lab('Ligamentum teres', V(-0.15, -0.9, 0.85), 0.88, 1, [-40, 20]);
    S.lab('Ligamentum venosum', V(-0.42, 0.05, 0.25), 0.88, 1, [-44, 0]);
    S.lab('Fossa ovalis', V(-0.1, 1.15, -0.05), 0.88, 1, [-10, -46]);
    S.lab('Ligamentum arteriosum', V(0.38, 1.72, -0.3), 0.88, 1, [40, -24]);
    S.lab('Medial umbilical ligaments', V(0.6, -1.95, 0.6), 0.88, 1, [36, 20]);
    return (t) => {
      const s = t * D, birth = ss(t, 0.72, 0.84), clamp = ss(t, 0.7, 0.78);
      for (const v of ves) {
        let r = v.r, c = v.col, op = 1;
        if (v.shut) { r = lerp(v.r, 0.022, birth); c = mixC(v.col, GREY, birth); }
        if (v.cut) { r = lerp(v.r, 0.022, clamp); c = mixC(v.col, GREY, clamp); }
        if (v.grow) r = lerp(v.r, 0.06, birth);
        if (Math.abs(r - v.lastR) > 0.002) { reTube(v.m, v.pts, r, 48); v.lastR = r; }
        v.mat.color.set(c); setOp(v.mat, op);
      }
      // the cord and placenta segment of the vessels fade away after clamping
      setOp(plac.material, 1 - clamp);
      setOp(fo.material, 1 - birth * 0.85); fo.scale.setScalar(1);
      lungs.forEach((m, i) => m.scale.set(lerp(0.35, 0.62, birth), lerp(0.6, 0.95, birth), lerp(0.35, 0.55, birth)));
      setOp(lungMat, lerp(0.45, 0.6, birth));
      pre.forEach(f => f.update(s, 1 - ss(t, 0.7, 0.75)));
      post.forEach(f => f.update(s, ss(t, 0.74, 0.8)));
    };
  },
};
