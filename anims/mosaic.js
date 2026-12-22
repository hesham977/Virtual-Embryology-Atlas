/* ---------- 298. Mosaicism: two cell lines in one person */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';

export default {
  id: 'mosaic', look: 'real', title: 'Mosaicism: two cell lines in one person', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.6,
  cam: [0.54, 1.89, 7.56, 0.0, 0.6, 0.0], view: keyCam([[0.0, 0.54, 1.89, 7.56, 0.0, 0.6, 0.0], [0.24, 0.54, 1.62, 5.4, -0.6, 1.2, 0.0], [0.5, 0.54, 1.89, 7.02, 0.0, 0.6, 0.0], [0.74, 2.16, 1.89, 6.21, 1.0, 0.2, 0.0], [1.0, 0.54, 1.89, 7.56, 0.0, 0.6, 0.0]]),
  steps: [
    [0, 'An error after fertilisation', 'Mosaicism means a person has two or more genetically different cell lines derived from a single zygote. It arises when a mitotic error, such as non-disjunction, anaphase lag or a new mutation, occurs in one cell after fertilisation; all its descendants carry the change.'],
    [0.24, 'Timing decides the extent', 'An error in the first few cleavage divisions affects a large proportion of the body, while a late error affects only a small patch or a single tissue. Mosaic trisomy 21 and mosaic Turner syndrome, 45,X/46,XX, are generally milder than the complete forms because some cells are normal.'],
    [0.5, 'Confined placental mosaicism', 'Because the trophoblast and inner cell mass separate early, an abnormal cell line may be confined to the placenta while the fetus is normal, or the reverse. This is why an abnormal chorionic villus sample sometimes needs confirmation by amniocentesis.'],
    [0.74, 'Segmental and gonadal mosaicism', 'Mosaic mutations cause patchy disorders such as segmental neurofibromatosis, McCune-Albright syndrome and Proteus syndrome, often following the lines of Blaschko. A parent with gonadal mosaicism, carrying a mutation only in some eggs or sperm, can have more than one affected child although tests on the parent\'s blood are normal.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const tree = []; const add = (p, lvl, bad) => { const m = ellip(M(bad ? 0xff8060 : 0x90c0f0, { bump: 0.4, em: bad ? 0x802010 : 0x204060, emI: 0.2 }), p, [0.12, 0.12, 0.12]); m.userData = { lvl }; g.add(m); tree.push(m); return m; };
    const lines = []; const link = (a, b) => { const m = tube([a, b], 0.012, M(0xf0e6d6, { fade: true }), 2); m.userData.lvl = 0; g.add(m); lines.push([m, b]); };
    const build = (p, lvl, bad) => { add(p, lvl, bad); if (lvl >= 4) return; const w = 1.6 / Math.pow(2, lvl); [-1, 1].forEach((s, k) => { const q = V(p.x + s * w, p.y - 0.65, 0); link(p, q); lines[lines.length - 1][0].userData.lvl = lvl + 1; build(q, lvl + 1, bad || (lvl === 1 && s === 1 && p.x < 0)); }); };
    build(V(0, 1.8, 0), 0, false);
    const tg = ellip(M(0xff8060, { em: 0xff4020, emI: 0.6, fade: true }), V(-1.2, 0.825, 0.02), [0.09, 0.09, 0.06]); g.add(tg);
    S.lab('Zygote', V(0, 1.8, 0), 0.02, 0.24, [44, -10]);
    S.lab('Error in one early division', () => tg.position, 0.2, 0.5, [-44, -10]);
    S.lab('Its descendants form an abnormal cell line', V(-0.6, -0.8, 0.1), 0.3, 0.74, [-44, 10]);
    S.lab('Normal cell lines', V(1.0, -0.8, 0.1), 0.3, 0.74, [44, 10]);
    S.lab('Patchy or gonadal mosaicism', V(1.4, -0.8, 0.1), 0.76, 1, [44, 10]);
    return (t) => { const lv = 4.4 * ss(t, 0.02, 0.4); tree.forEach(m => m.visible = m.userData.lvl <= lv); lines.forEach(([m]) => { m.visible = m.userData.lvl <= lv; setOp(m.material, 1); }); setOp(tg.material, win(t, 0.18, 0.5)); };
  },
};
