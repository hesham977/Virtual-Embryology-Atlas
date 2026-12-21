/* ---------- 278. Germinal matrix and intraventricular haemorrhage in preterm babies */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'ivh', look: 'real', title: 'Germinal matrix and intraventricular haemorrhage in preterm babies', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.6,
  cam: [0.4, 0.8, 5.4, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.8, 5.4, 0, 0.2, 0], [0.24, 1.4, 0.8, 3.4, 0.4, 0.2, 0.2], [0.5, 0.4, 0.8, 4.2, 0, 0.2, 0], [0.74, 0.4, 1.2, 4.8, 0, 0.2, 0], [1, 0.4, 0.8, 5.4, 0, 0.2, 0]]),
  steps: [
    [0, 'The germinal matrix', 'Beside the lateral ventricles, over the head of the caudate nucleus, lies the germinal matrix, a region full of dividing neural and glial precursors. It is most prominent between about 24 and 32 weeks and disappears by term.'],
    [0.24, 'Fragile vessels', 'The germinal matrix is supplied by a dense network of thin-walled immature vessels with little supporting tissue. Preterm babies also cannot keep cerebral blood flow steady when blood pressure changes, so surges and dips in flow, for example with ventilation or infection, stress these vessels.'],
    [0.5, 'Haemorrhage into the ventricles', 'Bleeding starts in the germinal matrix, grade 1, and can rupture into the lateral ventricle, grade 2, distend it, grade 3, or extend into the surrounding white matter as a venous infarction. Most bleeds happen in the first three days of life.'],
    [0.74, 'Consequences and prevention', 'Blood can block the flow of cerebrospinal fluid and cause post-haemorrhagic hydrocephalus. Large bleeds and white matter infarction lead to cerebral palsy and learning difficulties. Antenatal corticosteroids, delivery in a specialist centre, delayed cord clamping and gentle handling reduce the risk. Cranial ultrasound through the fontanelle detects it.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const brM = M(0xf4dcd4, { bump: 0.8, op: 0.16, fade: true, em: 0x402828, emI: 0.25 }), br = ellip(brM, V(0, 0.4, 0), [1.6, 1.3, 1.8]); g.add(br);
    const vM = M(0x7ab8f0, { op: 0.65, fade: true }), lv = [-1, 1].map(s => { const m = tube([V(s * 0.45, 0.9, 1.0), V(s * 0.6, 1.2, 0.2), V(s * 0.55, 0.95, -0.8)], 0.16, vM, 30); g.add(m); return m; });
    const gmM = M(0xa070d0, { bump: 0.8, em: 0x502080, emI: 0.25, fade: true }), gm = [-1, 1].map(s => { const m = ellip(gmM, V(s * 0.38, 0.88, 0.5), [0.12, 0.14, 0.3]); g.add(m); return m; });
    const vs = dots(g, 40, M(0xd02030, { em: 0x801010, emI: 0.3 }), (i, t) => { const s = i % 2 ? 1 : -1; return [V(s * (0.38 + 0.08 * (R(i) - 0.5)), 0.88 + 0.12 * (R(i + 3) - 0.5), 0.5 + 0.5 * (R(i + 6) - 0.5)), 0.022 * ss(t, 0.24, 0.3)]; });
    const bM = M(0x8a0a18, { bump: 0.5, fade: true }), bl = ellip(bM, V(0.4, 0.9, 0.5), [0.08, 0.08, 0.1]); g.add(bl);
    const ivM = M(0x8a0a18, { fade: true }), iv = tube([V(0.45, 0.9, 1.0), V(0.6, 1.2, 0.2), V(0.55, 0.95, -0.8)], 0.13, ivM, 30); g.add(iv);
    const ifM = M(0x5a0a18, { bump: 0.8, fade: true }), inf = ellip(ifM, V(0.85, 1.25, 0.2), [0.25, 0.2, 0.35]); g.add(inf);
    S.lab('Germinal matrix beside the lateral ventricle', () => gm[1].position, 0.02, 0.24, [44, -10]);
    S.lab('Thin-walled, fragile vessels', () => gm[0].position, 0.24, 0.5, [-44, -10]);
    S.lab('Bleed ruptures into the ventricle', V(0.6, 1.2, 0.2), 0.5, 0.74, [44, -10]);
    S.lab('Venous infarction of white matter', () => inf.position, 0.62, 0.8, [44, 10]);
    S.lab('Post-haemorrhagic hydrocephalus', () => lv[0].position.clone().add(V(-0.6, 1.2, 0.2)), 0.78, 1, [-44, -10]);
    return (t) => {
      vs.set(t); setOp(brM, 0.16); setOp(vM, 0.65); setOp(gmM, 1 - 0.5 * ss(t, 0.8, 0.9)); const b = ss(t, 0.46, 0.56); setOp(bM, b); bl.scale.setScalar(0.1 + 1.6 * b * 0.1);
      setOp(ivM, 0.85 * ss(t, 0.52, 0.62)); setOp(ifM, ss(t, 0.62, 0.7)); const h = ss(t, 0.78, 0.9); lv.forEach((m, i) => m.scale.set(1 + 0.6 * h, 1 + 0.6 * h, 1)); iv.scale.set(1 + 0.6 * h, 1 + 0.6 * h, 1);
    };
  },
};
