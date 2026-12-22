/* ---------- 223. Conjoined twins */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e18';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'conjoined', look: 'real', title: 'Conjoined twins: incomplete splitting of one embryo', ch: 'Clinical embryology', sys: 'Placenta and twins', dur: 46, poster: 0.62,
  cam: [-4.6, 2.6, 3.2, -4.6, 0, 0], view: keyCam([[0, -4.6, 2.6, 3.2, -4.6, 0, 0], [0.22, -4.4, 2.2, 2.6, -4.6, 0, 0], [0.42, -4.2, 1.4, 3.4, -4.6, 0.2, 0], [0.5, 3.2, 1.6, 6.4, 0, 0.7, 0], [0.62, 3.6, 1.2, 5.6, 0, 0.6, 0], [0.74, 3.0, 0.4, 5.8, 0, 0.3, 0], [0.86, 2.4, 1.4, 6.8, 0, 0.7, 0], [1, 2.0, 1.4, 7.4, 0, 0.7, 0]]),
  steps: [
    [0, 'Splitting too late', 'Monozygotic twins form when one early embryo divides. The later the split, the more the twins share: a split after about day 13, once the embryonic disc and primitive streak are forming, is incomplete, and the twins remain joined. Conjoined twins occur in roughly 1 in 50,000 to 100,000 pregnancies, more often in girls.'],
    [0.24, 'Two axes in one disc', 'Two primitive streaks, and so two body axes, develop within a single embryonic disc and partly overlap. Wherever the two axes meet, tissues are shared. The twins always share one chorion and one amnion, and they are always the same sex.'],
    [0.5, 'Named by where they join', 'Conjoined twins are named by the site of union, ending in pagus, meaning fixed. Thoracopagus twins are joined at the chest and often share a heart; omphalopagus twins at the abdomen, often sharing a liver; others are joined at the pelvis, the sacrum or the head. Joining at the chest and abdomen together is the most common form.'],
    [0.76, 'Diagnosis and separation', 'Ultrasound in the first trimester shows a single amniotic sac with fetuses that stay fixed face to face and share a skin contour. Outcome depends on which organs are shared, above all the heart. Separation is planned with CT, MRI and 3D printed models, and is most often possible when the heart is not shared.'],
  ],
  build(S) {
    const g = S.root;
    // ---- the disc with two streaks ----
    const DG = new THREE.Group(); DG.position.set(-4.6, 0, 0); g.add(DG);
    const ep = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.14, 64), M(0x6aa0d8, { bump: 0.5, fade: true })); ep.scale.z = 0.72; ep.position.y = 0.07; DG.add(ep);
    const hy = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.1, 64), M(0xf0d070, { bump: 0.5, fade: true })); hy.scale.z = 0.72; hy.position.y = -0.06; DG.add(hy);
    const amM = M(0xbfe0f4, { op: 0.18, fade: true, side: THREE.DoubleSide }), am = new THREE.Mesh(new THREE.SphereGeometry(1.45, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), amM); am.scale.set(1, 0.6, 0.75); am.position.y = 0.12;
    const stM = M(0x3a5a9a, { bump: 0.4, em: 0x203060, emI: 0.3 }), nM = M(0x8adcf0, { em: 0x3aa0c0, emI: 0.5 });
    const streaks = [-1, 1].map(s => { const m = tube([V(0, 0.16, 0.8), V(s * 0.12, 0.16, 0.35), V(s * 0.42, 0.16, -0.05)], 0.07, stM, 30); DG.add(m); return m; });
    const nodes = [-1, 1].map(s => { const m = ellip(stM, V(s * 0.42, 0.18, -0.05), [0.12, 0.08, 0.12]); DG.add(m); return m; });
    const notos = [-1, 1].map(s => { const m = tube([V(s * 0.42, 0.17, -0.1), V(s * 0.5, 0.17, -0.55), V(s * 0.52, 0.17, -0.85)], 0.045, nM, 24); DG.add(m); return m; });
    const heads = [-1, 1].map(s => { const m = ellip(M(0x7ab0e8, { bump: 0.4, fade: true }), V(s * 0.55, 0.2, -0.7), [0.32, 0.1, 0.28]); DG.add(m); return m; });
    const shared = ellip(M(0xffd060, { em: 0xffa020, emI: 0.7, op: 0.6, fade: true }), V(0, 0.2, 0.45), [0.32, 0.06, 0.34]); DG.add(shared);
    // ---- the twins ----
    const T = new THREE.Group(); T.scale.setScalar(0.62); g.add(T);
    const sk = skinMat({ c: 0xeab49a }), tw = [-1, 1].map(s => { const G = new THREE.Group(); G.position.x = s * 1.12; G.rotation.y = -s * Math.PI / 2; T.add(G); const tr = torso(G, { mat: sk }); const f = face(G, { mat: sk, neck: false }); f.G.position.y = 2.95; f.G.scale.setScalar(1.15); return { G, tr, f }; });
    const brM = skinMat({ c: 0xeab49a }), br = ellip(brM, V(0, 0.9, 0), [0.75, 0.62, 0.52]); T.add(br);
    const hM = M(0xb0202c, { coat: 0.6, bump: 0.3, em: 0x600010, emI: 0.4, fade: true }), hrt = ellip(hM, V(0, 0.95, 0.0), [0.34, 0.4, 0.3]); T.add(hrt);
    const lM = M(0x8a3a2a, { bump: 0.8, fade: true }), liv = ellip(lM, V(0, 0.0, 0.0), [0.5, 0.3, 0.32]); T.add(liv);
    const glow = ellip(M(0xffd060, { em: 0xffa020, emI: 1, op: 0.35, fade: true }), V(0, 0.9, 0), [0.8, 0.7, 0.6]); T.add(glow);
    const cutM = M(0x40c0ff, { em: 0x20a0ff, emI: 1.4, fade: true }), cut = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 8, 60), cutM); cut.rotation.y = Math.PI / 2; T.add(cut);
    const usM = M(0x9fe0ff, { op: 1, fade: true, em: 0x4ab0e0, emI: 0.6, side: THREE.DoubleSide }), us = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.6, 40, 1, true, -0.6, 1.2), usM); us.position.set(0, 2.4, 1.4); us.rotation.x = -0.5; g.add(us);
    const sc = { y: 0.9 };
    S.lab('One embryonic disc, two primitive streaks', V(-4.6, 0.2, 0.75), 0.02, 0.24, [44, 10]);
    S.lab('Two notochords, two body axes', V(-4.08, 0.18, -0.6), 0.28, 0.48, [44, -10]);
    S.lab('Tissue where the axes meet is shared', V(-4.6, 0.25, 0.45), 0.3, 0.48, [-44, 10]);
    S.lab('Thoracopagus: shared heart', () => hrt.getWorldPosition(V()), 0.52, 0.64, [44, -10]);
    S.lab('Omphalopagus: shared liver', () => liv.getWorldPosition(V()), 0.65, 0.76, [44, 10]);
    S.lab('One amnion, one chorion, same sex', () => tw[0].f.G.getWorldPosition(V()).add(V(0, 0.4, 0)), 0.52, 0.64, [-44, -10]);
    S.lab('Planned separation where no heart is shared', () => cut.getWorldPosition(V()).add(V(0, 0.3, 0.3)), 0.84, 1, [44, -10]);
    return (t) => {
      const dsc = 1 - ss(t, 0.46, 0.5); DG.visible = dsc > 0.01;
      const sp = ss(t, 0.06, 0.26); streaks.forEach(m => { m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * sp / 3) * 3); });
      nodes.forEach(n => { const k = ss(t, 0.2, 0.26) + 0.001; n.scale.set(0.12 * k, 0.08 * k, 0.12 * k); });
      const nt = ss(t, 0.26, 0.38); notos.forEach(m => m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * nt / 3) * 3));
      heads.forEach(h => { h.scale.set(0.32 * ss(t, 0.32, 0.44) + 0.001, 0.1, 0.28); });
      setOp(shared.material, 0.6 * win(t, 0.3, 0.48)); setOp(amM, 0.18);
      T.visible = t > 0.46;
      const om = ss(t, 0.62, 0.68); sc.y = lerp(0.95, -0.05, om);
      br.position.y = sc.y; glow.position.y = sc.y; cut.position.y = sc.y; br.scale.set(0.75, lerp(0.62, 0.5, om), 0.52);
      setOp(hM, 1 - om); setOp(lM, om * (1 - ss(t, 0.88, 0.94))); setOp(glow.material, 0.35 * win(t, 0.5, 0.84) * (0.6 + 0.4 * Math.sin(t * 200)));
      setOp(usM, 0.25 * win(t, 0.76, 0.86, 0.02));
      const sep = ss(t, 0.88, 0.97); setOp(cutM, win(t, 0.82, 1, 0.02));
      tw.forEach((w, i) => { w.G.position.x = (i ? 1 : -1) * (1.12 + 0.55 * sep); });
      br.scale.x = 0.75 * (1 - 0.95 * sep) + 0.001; setOp(brM, 1 - sep);
    };
  },
};
