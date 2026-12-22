/* ---------- 56. Cystic kidney diseases */
import * as THREE from 'three';
import { M, V, ellip, keyCam, setOp, ss, win, SPHs } from '../anim.js?v=e18';
import { kidneyE } from './_kit.js?v=e18';

export default {
  id: 'pkd', look: 'real', title: 'Cystic kidneys: polycystic and multicystic dysplastic kidney', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.5,
  cam: [0.4, 0.4, 6.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 6.8, 0, 0, 0], [0.2, 2.0, 0.4, 5.6, 0, 0, 0], [0.4, -1.4, 0.8, 6.0, 0, 0, 0], [0.62, 1.6, 0.6, 5.8, 0, 0, 0], [0.82, -0.6, 1.0, 6.2, 0, 0, 0], [1, 0.4, 0.6, 6.8, 0, 0, 0]]),
  steps: [
    [0, 'The normal kidney', 'Each nephron forms from the metanephric blastema and joins a collecting duct from the ureteric bud. If the junctions or the tubules develop abnormally, fluid-filled cysts can form.'],
    [0.2, 'Autosomal recessive polycystic kidney disease', 'In the recessive form, small cysts develop from the collecting ducts, giving both kidneys a spongy texture with cysts arranged radially. The kidneys are greatly enlarged at birth, and the poor urine output can cause oligohydramnios and pulmonary hypoplasia. It is associated with congenital hepatic fibrosis.'],
    [0.4, 'Autosomal dominant polycystic kidney disease', 'The dominant form is much more common, about 1 in 500 to 1,000 people. Cysts arise from all parts of the nephron and enlarge slowly, so symptoms usually begin in adult life, with hypertension, pain and renal failure. Cerebral berry aneurysms and liver cysts can occur.'],
    [0.62, 'Multicystic dysplastic kidney', 'Here the interaction between the ureteric bud and the blastema fails. The kidney becomes a cluster of cysts of different sizes, like a bunch of grapes, with no normal tissue and no function. It is usually unilateral, and the other kidney enlarges to compensate.'],
    [0.82, 'Telling them apart', 'Recessive disease presents in the newborn with two large, uniformly spongy kidneys; dominant disease in adults with two enlarged kidneys full of large cysts; multicystic dysplasia as a single non-functioning cystic mass.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kM = M(0x8e3236, { bump: 0.5, coat: 0.9, fade: true }), kL = kidneyE(kM, V(-1.15, 0, 0), [0.62, 1.05, 0.45]), kR = kidneyE(kM, V(1.15, 0, 0), [0.62, 1.05, 0.45]); g.add(kL, kR);
    const cyM = M(0xe8d4b6, { rough: 0.15, coat: 1, op: 0.78, fade: true }), N = 140, cy = new THREE.InstancedMesh(SPHs, cyM, N); g.add(cy);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const pts = Array.from({ length: N }, (_, i) => { const side = i % 2 ? 1 : -1, th = rnd(i, 1) * Math.PI * 2, ph = Math.acos(2 * rnd(i, 2) - 1), r = 0.55 + 0.45 * rnd(i, 3); return { side, d: V(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)), r, s: rnd(i, 4) }; });
    const ureM = M(0xe0bf9c, { bump: 0.3, fade: true }), ure = ellip(ureM, V(1.05, -1.0, 0.1), [0.06, 0.4, 0.06]); g.add(ure);
    S.lab('Kidney', V(-1.6, 0.8, 0.3), 0, 0.2, [-40, -10]);
    S.lab('Small radial cysts from collecting ducts', V(1.6, 0.6, 0.4), 0.22, 0.4, [40, -10]);
    S.lab('Both kidneys enlarged at birth', V(-1.7, 0.9, 0.4), 0.22, 0.4, [-44, -20]);
    S.lab('Large cysts of varied size', V(1.6, 0.5, 0.5), 0.42, 0.62, [40, -10]);
    S.lab('Cluster of cysts, no normal tissue', V(1.7, 0.4, 0.6), 0.64, 0.82, [40, -10]);
    S.lab('Other kidney enlarges', V(-1.8, 0.8, 0.4), 0.66, 0.82, [-44, -20]);
    return (t) => {
      const AR = win(t, 0.2, 0.4), AD = win(t, 0.4, 0.62), MC = win(t, 0.62, 0.82);
      const sz = 1 + 0.4 * AR + 0.55 * AD;
      kL.scale.set(0.62 * sz * (1 + 0.15 * MC), 1.05 * sz * (1 + 0.15 * MC), 0.45 * sz); kR.scale.set(0.62 * sz, 1.05 * sz, 0.45 * sz);
      kR.visible = MC < 0.5; setOp(kM, 1);
      pts.forEach((p, i) => {
        const k = p.side < 0 ? kL : kR; let r = 0;
        if (AR > 0.01) r = 0.07 * AR * (0.7 + 0.6 * p.s);
        if (AD > 0.01) r = (p.s > 0.45 ? 0.12 + 0.28 * p.s : 0.05) * AD;
        if (MC > 0.01 && p.side > 0) r = (0.18 + 0.22 * p.s) * MC;
        if (MC > 0.01 && p.side < 0) r = 0;
        const pos = V(p.d.x * k.scale.x * p.r, p.d.y * k.scale.y * p.r, p.d.z * k.scale.z * p.r).add(k.position);
        if (MC > 0.01 && p.side > 0) pos.copy(V(1.15 + p.d.x * 0.7 * p.r, p.d.y * 1.0 * p.r, p.d.z * 0.6 * p.r));
        sc.set(r, r * (AR > 0.5 ? 1.8 : 1), r); q.setFromUnitVectors(V(0, 1, 0), AR > 0.5 ? p.d : V(0, 1, 0)); cy.setMatrixAt(i, m4.compose(pos, q, sc));
      });
      cy.instanceMatrix.needsUpdate = true; setOp(cyM, ss(t, 0.2, 0.26)); setOp(ureM, MC);
    };
  },
};
