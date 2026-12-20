/* ---------- 72. Left-right asymmetry: situs inversus and heterotaxy */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e14';

export default {
  id: 'situs', look: 'real', title: 'Left-right asymmetry: situs inversus, dextrocardia and heterotaxy', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0, 0.4, 7.6, 0, 0, 0], view: keyCam([[0, -3.0, 3.2, 3.6, -3.0, 2.6, 0], [0.2, 0, 0.6, 7.8, 0, 0.2, 0], [0.4, 0.6, 0.6, 7.6, 0, 0.2, 0], [0.6, -0.6, 0.6, 7.4, 0, 0.2, 0], [0.8, 0.6, 1.0, 7.6, 0, 0.2, 0], [1, 0, 0.6, 7.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Breaking symmetry at the node', 'Left-right asymmetry is set up during gastrulation. Cilia at the primitive node beat in a rotating way that drives fluid towards the left. This switches on genes such as NODAL, LEFTY and PITX2 on the left side only, which later guide heart looping and the positions of the gut, liver and spleen.'],
    [0.2, 'Situs solitus', 'In the normal arrangement the heart points to the left, the stomach and spleen lie on the left, the liver mostly on the right, the right lung has three lobes and the left lung two.'],
    [0.4, 'Situs inversus totalis', 'If the laterality signal is reversed, all the organs form as a mirror image. Because the relationships between the organs are preserved, the heart usually works normally. About a quarter of people with situs inversus have primary ciliary dyskinesia, Kartagener syndrome, with sinusitis, bronchiectasis and infertility.'],
    [0.6, 'Heterotaxy', 'If laterality is randomised for each organ, the arrangement is neither normal nor mirrored. Patients may have two right sides, often with no spleen, or two left sides with many small spleens. Complex heart defects and intestinal malrotation are common.'],
    [0.8, 'Isolated dextrocardia', 'If only the heart is reversed while the other organs are normal, the risk of serious heart defects is high. Any mismatch in sidedness between organs should prompt a careful search for cardiac anomalies.'],
  ],
  build(S) {
    const g = S.root, D = 44, N0 = V(-3.0, 2.6, 0);
    const pit = ellip(M(0xe8c8a8, { bump: 0.4, fade: true }), N0, [0.9, 0.08, 0.7]); g.add(pit);
    const ciM = M(0xf0e8e0, { fade: true }), cil = []; for (let i = 0; i < 12; i++) { const c = tube([V(0, 0, 0), V(0, 0.35, 0)], 0.025, ciM, 6); c.position.copy(N0.clone().add(V((i % 4 - 1.5) * 0.35, 0.05, (Math.floor(i / 4) - 1) * 0.35))); g.add(c); cil.push(c); }
    const nf = new Flow(g, [N0.clone().add(V(0.8, 0.3, 0)), N0.clone().add(V(0, 0.3, 0.1)), N0.clone().add(V(-0.8, 0.3, 0))], 16, 0xbfe6ff, 0.04, 0.6);
    const torM = M(0xe3a88e, { op: 0.15, fade: true, side: THREE.DoubleSide }), tor = ellip(torM, V(0, 0, 0), [2.0, 2.6, 1.2]); g.add(tor);
    const hM = M(0x9c3438, { bump: 0.5 }), ht = ellip(hM, V(), [0.55, 0.7, 0.5]); g.add(ht);
    const apex = ellip(hM, V(), [0.3, 0.3, 0.3]); g.add(apex);
    const lu = M(0xd89494, { bump: 0.6, op: 0.75 }), lR = ellip(lu, V(), [0.7, 1.0, 0.55]), lL = ellip(lu, V(), [0.6, 0.95, 0.5]); g.add(lR, lL);
    const lvM = M(0x7a2a24, { bump: 0.6 }), lv = ellip(lvM, V(), [1.0, 0.5, 0.6]); g.add(lv);
    const st = ellip(M(0xd48474, { bump: 0.5 }), V(), [0.5, 0.36, 0.35]); g.add(st);
    const spM = M(0x6a2040, { bump: 0.5 }), sp = ellip(spM, V(), [0.22, 0.32, 0.18]); g.add(sp);
    const ssM = M(0x6a2040, { bump: 0.5, fade: true }), small = [0, 1, 2, 3].map(() => { const m = ellip(ssM, V(), [0.1, 0.1, 0.1]); g.add(m); return m; });
    S.lab('Nodal cilia drive fluid to the left', N0.clone().add(V(0, 0.4, 0)), 0.0, 0.18, [44, -20]);
    S.lab('Heart to the left', V(0.5, 0.6, 0.6), 0.2, 0.4, [44, -10]);
    S.lab('Liver on the right', V(-0.9, -0.9, 0.6), 0.2, 0.4, [-44, 10]);
    S.lab('Stomach and spleen on the left', V(1.0, -0.8, 0.5), 0.2, 0.4, [44, 10]);
    S.lab('Mirror image', V(0, 1.6, 1.0), 0.42, 0.6, [44, -20]);
    S.lab('Midline liver, polysplenia', V(0, -0.8, 0.8), 0.62, 0.8, [44, 10]);
    S.lab('Heart on the right, other organs normal', V(-0.5, 0.6, 0.6), 0.82, 1, [-44, -10]);
    return (t) => {
      const s = t * D, intro = 1 - ss(t, 0.16, 0.22);
      setOp(pit.material, intro); setOp(ciM, intro); cil.forEach((c, i) => { c.rotation.set(0.3 * Math.sin(s * 8 + i), 0, 0.5 * Math.cos(s * 8 + i)); });
      nf.update(s, win(t, 0.02, 0.18)); setOp(torM, 1 - intro);
      const inv = win(t, 0.4, 0.6), het = win(t, 0.6, 0.8), dex = ss(t, 0.8, 0.86);
      const sx = 1 - 2 * inv; // organ side factor
      const hx = (dex > 0.5 ? -1 : sx) * lerp(0.35, 0.05, het);
      ht.position.set(hx, 0.5, 0.35); ht.rotation.z = -0.5 * Math.sign(hx || 1) * (1 - het); apex.position.set(hx * 2.2, 0.15, 0.45);
      lR.position.set(-0.85 * sx, 0.9, 0); lL.position.set(0.85 * sx, 0.9, 0); lR.scale.set(0.7, 1.0, 0.55); lL.scale.set(0.6 - 0.1 * het, 0.95, 0.5);
      lv.position.set(lerp(-0.6 * sx, 0, het), -0.75, 0.2); lv.scale.set(lerp(1.0, 1.2, het), 0.5, 0.6);
      st.position.set(lerp(0.8 * sx, -0.6, het), -0.6, 0.3); sp.position.set(1.4 * sx, -0.5, -0.1); sp.visible = het < 0.5;
      small.forEach((m, i) => m.position.set(1.2 + 0.15 * (i % 2), -0.3 - i * 0.18, -0.1)); setOp(ssM, het);
    };
  },
};
