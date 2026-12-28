/* ---------- 334. The third aortic arch: the carotid arteries */
import { V, ss, lerp, tissue, tube } from '../anim.js?v=e60';
import { holdCam } from './_repro.js?v=e60';
import { Vess, archDefs, INI, PNK } from './_vess.js?v=e60';
const HI = { c: 0xe04a88, a3: 0xf07ab8, dh: 0xb868d8, ec: 0x60b8d8 };

export default {
  id: 'arch3', look: 'real', title: 'The third aortic arch: the carotid arteries', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 76, poster: 0.66,
  cam: [0, 0, 7, 0, 0, 0], view: holdCam([[0, 2.0, 0.8, 6.8, 0, 0.3, 0], [0.22, -2.8, 0.6, 6.0, 0, 0.5, 0], [0.42, 1.2, 0.6, 7.2, 0, 0.3, 0], [0.64, 1.0, 1.0, 5.4, 0, 1.1, 0], [0.84, 0.4, 0.8, 5.8, 0, 1.0, 0], [1, 0.4, 0.8, 5.8, 0, 1.0, 0]]),
  steps: [
    [0, 'The third pair', 'The third aortic arches are shown in pink. Like the others, each runs from the ventral side, near the aortic sac, to the dorsal aorta. Unlike most of the others they develop almost in the same way on the right and on the left.'],
    [0.22, 'A piece of the dorsal aorta disappears', 'Between the third and the fourth arch lies a short part of the dorsal aorta, the carotid duct. It closes and disappears. From now on blood that enters the third arch can go only upward, to the head.'],
    [0.42, 'The heart moves down', 'The neck grows longer, and the heart sinks from the neck into the thorax. The arteries to the head are pulled out into long vessels. This is why the common carotid arteries are so long in the adult.'],
    [0.64, 'What the pieces become', 'The third arch and the ventral piece below it form the common carotid artery and the first part of the internal carotid artery. The rest of the internal carotid comes from the cranial part of the dorsal aorta. The external carotid artery grows as a new branch from the third arch.'],
    [0.84, 'Points to remember', 'The third arch is the carotid arch, so its nerve, the glossopharyngeal, supplies the carotid sinus and carotid body at the beginning of the internal carotid artery. If the carotid duct persists and the fourth arch is lost, the result is a cervical aortic arch, high in the neck. This is very rare.'],
  ],
  build(S) {
    const g = S.root, A = new Vess(g, archDefs()), tr = tube([V(0, 1.6, -0.1), V(0, 0.4, -0.12), V(0, -0.3, -0.15), V(0, -1.6, -0.2)], 0.17, tissue(0xc8d4e0, { op: 0.3, fade: true }), 30); g.add(tr);
    const cs = [-1, 1].map(s => { const m = tube([V(s * 0.6, 1.62, 0.12), V(s * 0.62, 1.7, 0.1), V(s * 0.63, 1.78, 0.06)], 0.115, tissue(0xf8e070, { op: 0.75, fade: true }), 8); g.add(m); const n = tube([V(s * 1.0, 2.45, -0.2), V(s * 0.95, 2.1, 0), V(s * 0.72, 1.78, 0.08)], 0.025, tissue(0xf8e070), 20); g.add(n); return [m, n]; });
    S.lab('Third arch', A.at('a3L', 0.5, [0.05, 0, 0.05]), 0.03, 0.42, [80, -10]); S.lab('Fourth arch', A.at('a4L', 0.5, [0.05, 0, 0.05]), 0.04, 0.22, [80, 10]); S.lab('Dorsal aorta', V(-0.72, 1.4, -0.45), 0.05, 0.42, [-90, -20]); S.lab('Carotid duct disappears', V(-0.72, 0.48, -0.5), 0.25, 0.42, [-90, 40]); S.lab('Heart sinks into the thorax', V(0, -1.2, 0.4), 0.47, 0.64, [110, 30]); S.lab('Arch of the aorta', V(0.55, 0.2, 0.1), 0.52, 0.64, [110, 10]);
    S.lab('Common carotid artery', A.at('cL', 0.5, [0.05, 0, 0.05]), 0.55, 1, [90, 30]); S.lab('First part of the internal carotid', A.at('a3L', 0.6, [0.05, 0, 0]), 0.67, 0.84, [90, 20]); S.lab('Internal carotid: from the dorsal aorta', A.at('dhL', 0.6, [0.05, 0, 0]), 0.67, 0.84, [80, -20]); S.lab('External carotid: a new branch', A.at('ecR', 0.7, [0, 0, 0.05]), 0.68, 0.84, [-110, -20]);
    S.lab('Carotid sinus and body', V(-0.66, 1.7, 0.12), 0.88, 1, [-90, 20]); S.lab('Glossopharyngeal nerve (IX)', V(-0.98, 2.25, -0.1), 0.88, 1, [-70, -20]);
    return (t) => { const k = ss(t, 0.42, 0.56), dc = ss(t, 0.26, 0.34), up = ss(t, 0.0, 0.05); A.set(k, (n) => { const b = n.replace(/[RL]$/, ''), old = b === 'a1' || b === 'a2'; if (old) return { op: 0 }; if (b === 'dc') return { op: 1 - dc, r: 1 - 0.7 * dc, k: 0, keep: true, col: 0xf0c040 }; if (b === 'ec') return { op: ss(t, 0.5, 0.58), col: HI.ec }; if (HI[b]) return { op: 1, col: t < 0.62 && b !== 'a3' ? INI : HI[b] }; return { op: lerp(0.75, 0.4, up), col: b === 'pt' || b === 'p' || b === 'g' ? 0x9090b8 : INI }; }); cs.forEach(o => o.forEach(m => { m.visible = t > 0.85; })); };
  },
};
