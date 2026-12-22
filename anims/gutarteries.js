/* ---------- 263. Blood supply of the foregut, midgut and hindgut */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';

export default {
  id: 'gutarteries', look: 'real', title: 'Blood supply of the foregut, midgut and hindgut', ch: 'Systemic embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [0.6, 0.4, 7.2, 0, 0, 0], view: keyCam([[0, 0.6, 0.4, 7.2, 0, 0, 0], [0.24, 1.6, 1.4, 4.6, 0.3, 1.0, 0], [0.5, 1.6, 0.0, 4.6, 0.3, -0.4, 0], [0.74, 1.6, -1.2, 4.6, 0.3, -1.6, 0], [1, 0.6, 0.4, 7.2, 0, 0, 0]]),
  steps: [
    [0, 'Vitelline arteries to three trunks', 'The paired dorsal aortae fuse, and the many vitelline arteries that supplied the yolk sac reduce to three unpaired branches running in the dorsal mesentery: the coeliac trunk, the superior mesenteric artery and the inferior mesenteric artery.'],
    [0.24, 'Foregut: coeliac trunk', 'The coeliac trunk supplies the foregut: the abdominal oesophagus, stomach, duodenum as far as the major papilla, liver, pancreas, gallbladder and, though not gut, the spleen.'],
    [0.5, 'Midgut: superior mesenteric artery', 'The superior mesenteric artery runs in the axis of the midgut loop and supplies everything from the major papilla to two thirds of the way along the transverse colon. Midgut volvulus around this artery can cut off the blood supply to the whole segment.'],
    [0.74, 'Hindgut and referred pain', 'The inferior mesenteric artery supplies the hindgut, from the distal transverse colon to the upper anal canal. Each gut region shares its visceral sensory nerves with particular spinal segments, so pain is felt in the midline: foregut pain in the epigastrium, midgut pain around the umbilicus and hindgut pain in the suprapubic region.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const aM = M(0xc02030, { bump: 0.3 }), ao = tube([V(0, 2.6, -0.6), V(0, -2.6, -0.6)], 0.14, aM, 20); g.add(ao);
    const cols = [0x40a0ff, 0xffb030, 0x60d070], fore = M(cols[0], { bump: 0.6, fade: true }), mid = M(cols[1], { bump: 0.6, fade: true }), hind = M(cols[2], { bump: 0.6, fade: true });
    const oes = tube([V(0, 2.6, 0.2), V(0, 2.0, 0.3)], 0.12, fore, 8), st = ellip(fore, V(0.2, 1.5, 0.4), [0.35, 0.5, 0.3]), duo = tube([V(0.2, 1.0, 0.4), V(-0.4, 0.8, 0.45), V(-0.45, 0.4, 0.45)], 0.12, fore, 16), lv = ellip(fore, V(-0.6, 1.8, 0.5), [0.5, 0.35, 0.3]);
    const loop = tube([V(-0.45, 0.4, 0.45), V(-0.6, -0.2, 0.6), V(0.4, -0.6, 0.7), V(0.6, 0.0, 0.6), V(0.0, -0.9, 0.7), V(-0.6, -1.0, 0.55), V(-0.9, -0.5, 0.5), V(-0.9, 0.5, 0.45), V(0.0, 0.7, 0.55)], 0.12, mid, 80);
    const hg = tube([V(0.0, 0.7, 0.55), V(0.9, 0.6, 0.45), V(0.95, -1.0, 0.4), V(0.4, -1.8, 0.35), V(0.1, -2.5, 0.3)], 0.12, hind, 40); g.add(oes, st, duo, lv, loop, hg);
    const br = (y, to, mat) => { const m = tube([V(0, y, -0.5), V(0, y, 0.0), to], 0.05, aM, 16); g.add(m); return m; };
    const ct = br(1.5, V(0.1, 1.5, 0.3), aM), sma = br(0.6, V(0.1, -0.3, 0.6), aM), ima = br(-1.0, V(0.6, -1.4, 0.35), aM);
    S.lab('Coeliac trunk: foregut', V(0.1, 1.5, 0.0), 0.24, 0.5, [44, -10]);
    S.lab('Superior mesenteric artery: midgut', V(0.1, 0.4, 0.2), 0.5, 0.74, [44, 10]);
    S.lab('Inferior mesenteric artery: hindgut', V(0.3, -1.2, 0.1), 0.74, 1, [44, 10]);
    S.lab('Epigastric pain', V(0.2, 1.5, 0.7), 0.3, 0.5, [-44, -10]);
    S.lab('Periumbilical pain', V(0, -0.3, 0.8), 0.55, 0.74, [-44, 10]);
    S.lab('Suprapubic pain', V(0.3, -2.0, 0.5), 0.78, 1, [-44, 10]);
    return (t) => { const f = 0.25 + 0.75 * win(t, 0.22, 0.5, 0.04), m = 0.25 + 0.75 * win(t, 0.48, 0.74, 0.04), h = 0.25 + 0.75 * win(t, 0.72, 0.98, 0.04), all = 1 - ss(t, 0.02, 0.2); setOp(fore, Math.max(f, all)); setOp(mid, Math.max(m, all)); setOp(hind, Math.max(h, all)); };
  },
};
