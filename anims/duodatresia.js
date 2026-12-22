/* ---------- 49. Duodenal atresia and recanalization */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube, SPHs } from '../anim.js?v=e22';

export default {
  id: 'duodatresia', look: 'real', title: 'Duodenal atresia and recanalization of the gut', ch: 'Clinical embryology', sys: 'Digestive system', dur: 46, poster: 0.62,
  cam: [0.8, 1.2, 6.4, 0, 0, 0], view: keyCam([[0, 1.0, 1.6, 6.6, 0, 0, 0], [0.18, -1.4, 1.2, 5.6, 0, 0, 0], [0.36, 1.6, 1.0, 6.0, 0.5, 0, 0], [0.5, 1.0, 0.9, 6.0, 0.5, 0, 0], [0.56, 0.4, -3.2, 7.6, 0, -4.6, 0], [0.74, -1.6, -3.6, 7.0, 0, -4.7, 0], [0.88, 1.6, -3.4, 7.2, 0, -4.6, 0], [1, 0.4, -3.2, 7.8, 0, -4.6, 0]]),
  steps: [
    [0, 'The solid stage', 'During weeks 5 and 6 the epithelium of the duodenum proliferates so fast that it fills and blocks the lumen. Other parts of the gut pass through a similar solid stage.'],
    [0.18, 'Recanalization', 'Vacuoles then appear among the epithelial cells, enlarge and merge, and by the end of the embryonic period, about week 8, the lumen is open again.'],
    [0.36, 'Atresia and stenosis', 'If recanalization fails over a short segment, a membrane or a solid plug blocks the duodenum: duodenal atresia. Partial recanalization leaves a narrowing, or stenosis. Most atresias lie just beyond the opening of the bile duct.'],
    [0.54, 'The double bubble', 'Above the block the stomach and the first part of the duodenum fill with fluid and gas. On X-ray or prenatal ultrasound they appear as two bubbles, with little or no gas beyond. Because the fetus cannot pass swallowed fluid down the gut, polyhydramnios is common.'],
    [0.72, 'Clinical picture', 'Vomiting starts within hours of birth and is usually bile-stained, because the block is below the ampulla. About 30 percent of affected babies have Down syndrome, and annular pancreas, malrotation and heart defects can coexist.'],
    [0.88, 'Treatment', 'After fluids and electrolytes are corrected, the obstruction is bypassed surgically by joining the duodenum above the block to the bowel below it, a duodenoduodenostomy.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    // longitudinal view of the duodenal tube (upper scene)
    const wallM = M(0xd98676, { op: 0.32, fade: true, bump: 0.5, side: THREE.DoubleSide }), wall = tube([V(-2.8, 0, 0), V(0, 0, 0), V(2.8, 0, 0)], 0.62, wallM, 40); g.add(wall);
    const mucM = M(0xe9b39c, { bump: 0.5, fade: true }), core = tube([V(-2.8, 0, 0), V(0, 0, 0), V(2.8, 0, 0)], 0.4, mucM, 40); g.add(core);
    const plugM = M(0xe9b39c, { bump: 0.5, fade: true }), plug = ellip(plugM, V(0.6, 0, 0), [0.3, 0.42, 0.42]); g.add(plug);
    const linM = M(0xe9b39c, { op: 0.55, fade: true, bump: 0.5, side: THREE.DoubleSide }), lining = tube([V(-2.8, 0, 0), V(0, 0, 0), V(2.8, 0, 0)], 0.42, linM, 40); g.add(lining);
    const vacM = M(0xfff4ea, { rough: 0.15, coat: 1, fade: true }), N = 46, vac = new THREE.InstancedMesh(SPHs, vacM, N); g.add(vac);
    const vp = Array.from({ length: N }, (_, i) => ({ p: V(-2.6 + (i / N) * 5.2, Math.sin(i * 2.7) * 0.18, Math.cos(i * 1.9) * 0.18), d: (i % 7) * 0.012 }));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    // abdominal view (lower scene)
    const O = V(0, -4.6, 0);
    const stM = M(0xd48474, { op: 0.55, fade: true, bump: 0.5 }), st = ellip(stM, O.clone().add(V(0.9, 0.7, 0)), [1.0, 0.7, 0.6]); st.rotation.z = -0.5; g.add(st);
    const duoM = M(0xd48474, { op: 0.55, fade: true, bump: 0.5 }), duo = tube([O.clone().add(V(0.0, 0.5, 0.1)), O.clone().add(V(-0.6, 0.5, 0.1)), O.clone().add(V(-1.05, -0.1, 0.1)), O.clone().add(V(-1.0, -0.6, 0.1))], 0.38, duoM, 40); g.add(duo);
    const atM = M(0xb86a5c, { bump: 0.5 }), atr = ellip(atM, O.clone().add(V(-1.0, -0.75, 0.1)), [0.2, 0.12, 0.2]); g.add(atr);
    const distM = M(0xd48474, { bump: 0.5 }), dist = tube([O.clone().add(V(-0.95, -0.95, 0.1)), O.clone().add(V(-0.5, -1.4, 0.1)), O.clone().add(V(0.3, -1.3, 0.1)), O.clone().add(V(0.8, -0.9, 0.0))], 0.1, distM, 30); g.add(dist);
    const cpts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = i * 0.62, r = 0.42 + 0.18 * Math.sin(i * 0.31); cpts.push(O.clone().add(V(0.45 + r * Math.cos(a) + 0.15 * Math.sin(i * 0.23), -1.25 - u * 1.1 + 0.15 * Math.sin(a * 1.37), 0.1 + 0.45 * r * Math.sin(a)))); }
    const coils = tube(cpts, 0.085, distM, 500); g.add(coils);
    const panM = M(0xe2bc8c, { bump: 0.6 }), pan = ellip(panM, O.clone().add(V(-0.3, -0.35, -0.3)), [0.55, 0.3, 0.25]); g.add(pan);
    const bdM = M(0x7f9a3c, { bump: 0.3 }), bd = tube([O.clone().add(V(-0.9, 1.6, -0.2)), O.clone().add(V(-1.1, 0.6, -0.1)), O.clone().add(V(-1.05, -0.25, 0.05))], 0.06, bdM, 20); g.add(bd);
    const gasM = M(0x101014, { op: 0.75, fade: true, rough: 0.1, coat: 1 }), gas1 = ellip(gasM, O.clone().add(V(1.0, 0.85, 0.05)), [0.7, 0.42, 0.4]), gas2 = ellip(gasM, O.clone().add(V(-0.75, 0.25, 0.12)), [0.34, 0.3, 0.3]); g.add(gas1, gas2);
    S.lab('Duodenal wall', V(-1.8, 0.6, 0.2), 0, 0.18, [-40, -20]);
    S.lab('Epithelium fills the lumen', V(-0.6, 0.35, 0.2), 0.02, 0.18, [40, -20]);
    S.lab('Vacuoles', V(-1.2, 0.1, 0.3), 0.2, 0.34, [-40, 20]);
    S.lab('Lumen restored', V(-1.6, 0.0, 0.3), 0.3, 0.36, [-40, 20]);
    S.lab('Solid plug: atresia', V(0.6, 0.3, 0.3), 0.38, 0.52, [40, -20]);
    S.lab('Stomach', O.clone().add(V(1.4, 1.0, 0.4)), 0.54, 1, [40, -10]);
    S.lab('Dilated duodenum', O.clone().add(V(-0.9, 0.4, 0.4)), 0.54, 0.72, [-44, -10]);
    S.lab('Double bubble', O.clone().add(V(0.2, 0.6, 0.5)), 0.58, 0.72, [40, -30]);
    S.lab('Atresia below the ampulla', O.clone().add(V(-1.0, -0.75, 0.3)), 0.6, 1, [-44, 10]);
    S.lab('Bile duct: bilious vomiting', O.clone().add(V(-1.1, 0.6, -0.05)), 0.72, 1, [-44, -20]);
    S.lab('Collapsed bowel beyond', O.clone().add(V(0.6, -1.5, 0.3)), 0.74, 1, [40, 20]);
    return (t) => {
      const fill = ss(t, 0.02, 0.14), rec = ss(t, 0.2, 0.34), lower = ss(t, 0.5, 0.56);
      core.scale.set(1, lerp(0.35, 1, fill), lerp(0.35, 1, fill)); setOp(mucM, (1 - 0.6 * ss(t, 0.18, 0.22)) * (1 - ss(t, 0.3, 0.36)) * (1 - lower));
      setOp(linM, ss(t, 0.3, 0.36) * (1 - lower)); setOp(plugM, ss(t, 0.36, 0.4) * (1 - lower)); setOp(wallM, 1 - lower);
      vp.forEach((v, i) => { const k = ss(t, 0.18 + v.d, 0.3 + v.d) * (1 - ss(t, 0.3, 0.36)); const r = 0.05 + 0.25 * k; sc.setScalar(k > 0.01 ? r : 0); vac.setMatrixAt(i, m4.compose(v.p, q, sc)); });
      vac.instanceMatrix.needsUpdate = true; setOp(vacM, (1 - lower) * win(t, 0.18, 0.36));
      const low = ss(t, 0.52, 0.56); [stM, duoM].forEach(m => setOp(m, low)); setOp(gasM, ss(t, 0.58, 0.64));
      [atr, dist, coils, pan, bd].forEach(m => { m.visible = low > 0.02; });
    };
  },
};
