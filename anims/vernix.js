/* ---------- 288. Fetal skin: periderm, lanugo and vernix caseosa */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e17';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e17';

export default {
  id: 'vernix', look: 'real', title: 'Fetal skin: periderm, lanugo and vernix caseosa', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.6,
  cam: [2.6, 1.0, 3.6, 0, 0.2, 0], view: keyCam([[0, 2.6, 1.0, 3.6, 0, 0.2, 0], [0.24, 2.0, 0.8, 2.6, 0, 0.3, 0], [0.5, 2.4, 1.4, 3.0, 0, 0.3, 0], [0.74, 2.6, 1.0, 3.4, 0, 0.2, 0], [1, 2.6, 1.0, 3.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The periderm', 'Early fetal skin has a single basal layer covered by a flat protective layer, the periderm. Periderm cells are continually shed into the amniotic fluid and are replaced as the epidermis stratifies.'],
    [0.24, 'Lanugo', 'From about 12 weeks, the first hairs grow: fine, soft, unpigmented lanugo, most abundant by 20 weeks. Much of it is shed before birth and swallowed, becoming part of meconium. Preterm babies are often still covered in lanugo.'],
    [0.5, 'Vernix caseosa', 'From about 18 weeks, sebaceous gland secretions mix with shed periderm and epidermal cells to form vernix caseosa, a greasy white coating. It waterproofs the skin against the amniotic fluid, helps the barrier mature, and contains antimicrobial peptides.'],
    [0.74, 'Signs of maturity', 'By term the vernix is usually confined to skin creases, and a post-term baby has little vernix and dry, peeling skin. Babies with abundant lanugo are likely preterm. Vernix need not be washed off after birth, as it helps protect and moisturise the newborn skin.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bs = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 2, 30, 1, 20), M(0xe8b8a8, { bump: 0.6 })); bs.position.y = -0.3; g.add(bs);
    const ep = new THREE.Mesh(new THREE.BoxGeometry(3, 0.12, 2), skinMat({ c: 0xf0c8b8 })); ep.position.y = 0.02; g.add(ep);
    const pdM = M(0xf8e8e0, { op: 0.8, fade: true, bump: 0.3 }), pd = new THREE.Mesh(new THREE.BoxGeometry(3, 0.04, 2), pdM); pd.position.y = 0.1; g.add(pd);
    const sh = dots(g, 40, M(0xf8e8e0, { fade: true }), (i, t) => { const u = ((i / 40) + t * 2) % 1; return [V(-1.4 + 2.8 * R(i), 0.12 + 1.2 * u, -0.9 + 1.8 * R(i + 4)), [0.06, 0.01, 0.05].map(v => v * win(t, 0.0, 0.3))]; });
    const hM = M(0xf8f0e8, { rough: 0.5 }), hairs = [...Array(90)].map((_, i) => { const x = -1.4 + 2.8 * R(i + 10), z = -0.9 + 1.8 * R(i + 20); const m = tube([V(x, 0.08, z), V(x + 0.05, 0.25, z + 0.03), V(x + 0.15, 0.36, z + 0.05)], 0.008, hM, 6); g.add(m); return m; });
    const sg = [...Array(8)].map((_, i) => { const m = ellip(M(0xf0e090, { bump: 0.5 }), V(-1.2 + 0.35 * i, -0.2, 0.3 * Math.sin(i)), [0.07, 0.09, 0.07]); g.add(m); return m; });
    const vxM = M(0xfaf6ea, { bump: 1.2, rough: 0.8, op: 0.92, fade: true }), vx = new THREE.Mesh(new THREE.BoxGeometry(3, 0.16, 2, 30, 1, 20), vxM); vx.position.y = 0.2; g.add(vx);
    S.lab('Periderm shed into the amniotic fluid', V(-0.8, 0.5, 0.4), 0.02, 0.24, [-44, -10]);
    S.lab('Lanugo hairs', V(0.6, 0.3, 0.6), 0.24, 0.5, [44, -10]);
    S.lab('Sebaceous glands', () => sg[5].position, 0.46, 0.74, [44, 10]);
    S.lab('Vernix caseosa coats the skin', V(0.2, 0.28, 0.9), 0.52, 0.8, [44, -10]);
    S.lab('By term: vernix in creases, lanugo shed', V(0.2, 0.28, 0.9), 0.8, 1, [44, -10]);
    return (t) => { sh.set(t); setOp(pdM, 0.8 * (1 - ss(t, 0.3, 0.46))); const l = ss(t, 0.22, 0.34) * (1 - ss(t, 0.78, 0.92)); hairs.forEach((m, i) => m.visible = l > (i % 10) / 10); setOp(vxM, 0.92 * ss(t, 0.5, 0.62) * (1 - 0.75 * ss(t, 0.78, 0.9))); };
  },
};
