/* ---------- 207. VACTERL association */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';
import { kidneyE } from './_kit.js?v=e26';

export default {
  id: 'vacterl', look: 'real', title: 'The VACTERL association', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.9,
  cam: [0.4, 0.6, 6.4, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 6.4, 0, 0.2, 0], [0.16, -1.6, 0.6, 4.6, 0, 0.2, -0.3], [0.32, 0.4, 0.6, 4.4, 0, -1.2, 0], [0.48, 0.4, 1.0, 4.4, 0, 1.0, 0], [0.64, 0.4, 0.6, 4.4, 0, -0.3, 0], [0.8, 1.6, 0.6, 4.4, 0.8, 0.6, 0], [1, 0.4, 0.6, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'An association', 'VACTERL is not a single syndrome but a non-random association of malformations, diagnosed when at least three are present. They arise from tissues forming around weeks 4 to 6, especially those derived from mesoderm, and the cause is usually unknown.'],
    [0.16, 'V: vertebral anomalies', 'Hemivertebrae, butterfly vertebrae and fused vertebrae arise from faulty segmentation of the somites and can lead to congenital scoliosis.'],
    [0.32, 'A: anal atresia', 'Anorectal malformations, from abnormal division of the cloaca by the urorectal septum, range from a low covered anus to a high fistula into the urinary tract or vagina.'],
    [0.48, 'C and TE: cardiac and tracheo-oesophageal', 'Heart defects such as ventricular septal defect, and oesophageal atresia with tracheo-oesophageal fistula from abnormal division of the foregut, are frequent components.'],
    [0.64, 'R: renal', 'Renal agenesis, dysplasia, horseshoe kidney and vesicoureteric reflux are common, so every child with one component should have a renal ultrasound.'],
    [0.8, 'L: limb', 'Limb defects are typically radial: a small or absent thumb or radius. When one VACTERL feature is found, the others are actively searched for; most children have normal intelligence.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const body = ellip(M(0xe3a88e, { bump: 0.4, op: 0.25, fade: true }), V(0, 0, 0), [1.0, 1.7, 0.55]); g.add(body);
    const hl = (m) => { m.userData.base = m.material.emissiveIntensity || 0; return m; };
    const spine = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), M(0xeadfcf, { rough: 0.5, em: 0xffd040, emI: 0 })); m.position.set(0, 1.4 - i * 0.2, -0.35); if (i === 6) m.scale.set(0.6, 1, 1); g.add(m); return m; });
    const heart = ellip(M(0x8e2430, { bump: 0.5, em: 0xffd040, emI: 0 }), V(0.1, 0.9, 0.2), [0.3, 0.3, 0.25]); g.add(heart);
    const tr = tube([V(0, 1.8, 0.1), V(0, 1.0, 0.1)], 0.07, M(0xeadfcf, { em: 0xffd040, emI: 0 }), 8), oe = tube([V(0, 1.8, -0.1), V(0, 1.4, -0.1)], 0.07, M(0xd89a8a, { em: 0xffd040, emI: 0 }), 8), fis = tube([V(0, 1.3, 0.1), V(0, 1.25, -0.05)], 0.03, M(0xd89a8a, { em: 0xffd040, emI: 0 }), 4); g.add(tr, oe, fis);
    const kid = [-1, 1].map(sd => { const m = kidneyE(M(0x8e3236, { bump: 0.5, em: 0xffd040, emI: 0 }), V(sd * 0.4, -0.3, -0.2), [0.18, 0.3, 0.15]); g.add(m); return m; }); kid[0].visible = true;
    const rec = tube([V(0, -0.6, -0.2), V(0, -1.3, -0.25)], 0.12, M(0xd8a088, { em: 0xffd040, emI: 0 }), 8); g.add(rec);
    const arm = tube([V(0.95, 1.1, 0), V(1.2, 0.2, 0.1), V(1.25, -0.6, 0.2)], 0.12, M(0xe3a88e, { bump: 0.4, em: 0xffd040, emI: 0 }), 12), hand = ellip(M(0xe3a88e, { bump: 0.4, em: 0xffd040, emI: 0 }), V(1.25, -0.8, 0.2), [0.13, 0.15, 0.06]); g.add(arm, hand);
    const groups = [spine, [rec], [heart, tr, oe, fis], kid, [arm, hand]];
    S.lab('V: hemivertebra', V(0, 0.2, -0.3), 0.16, 0.32, [-44, 0]);
    S.lab('A: anal atresia', V(0, -1.3, -0.1), 0.32, 0.48, [44, 10]);
    S.lab('C: heart defect; TE: oesophageal atresia with fistula', V(0.1, 1.2, 0.3), 0.48, 0.64, [44, -10]);
    S.lab('R: renal anomaly', V(0.4, -0.3, 0), 0.64, 0.8, [44, 10]);
    S.lab('L: radial limb defect', V(1.25, -0.8, 0.3), 0.8, 1, [44, 10]);
    return (t) => {
      setOp(body.material, 0.25); const k = Math.floor(t * 6.25) - 1;
      groups.forEach((grp, i) => grp.forEach(m => { m.material.emissiveIntensity = (i === k ? 0.5 : (t > 0.96 ? 0.3 : 0)); }));
      rec.scale.y = t > 0.32 ? 0.6 : 1; kid[1].visible = !(t > 0.64); hand.scale.set(0.13 * (t > 0.8 ? 0.7 : 1), 0.15 * (t > 0.8 ? 0.8 : 1), 0.06);
    };
  },
};
