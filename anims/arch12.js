/* ---------- 333. The aortic arches: how they appear, and the fate of the first and second */
import { V, ss, lerp, tissue, win, tube, ellip } from '../anim.js?v=e54';
import { holdCam, matte } from './_repro.js?v=e54';
import { dots, R } from './_kit.js?v=e54';
import { Vess, archDefs, INI, RED, PNK } from './_vess.js?v=e54';

export default {
  id: 'arch12', look: 'real', title: 'The aortic arches: order of appearance, and arches 1 and 2', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 78, poster: 0.5,
  cam: [0, 0, 7, 0, 0, 0], view: holdCam([[0, 2.0, 0.6, 7.4, 0, -0.1, 0], [0.22, 2.6, 0.6, 7.0, 0, 0.1, 0], [0.46, 2.2, 0.8, 7.0, 0, 0.2, 0], [0.68, 2.0, 1.4, 5.2, 0, 1.2, 0], [0.86, 2.4, 0.5, 7.2, 0, -0.1, 0], [1, 2.4, 0.5, 7.2, 0, -0.1, 0]]),
  steps: [
    [0, 'From the aortic sac to the dorsal aortae', 'Seen from in front, the heart sends its blood into the aortic sac. From the sac an artery runs through each pharyngeal arch, around the side of the pharynx, to the dorsal aorta of the same side. These arteries are the aortic arches, also called pharyngeal arch arteries.'],
    [0.22, 'They appear in order', 'The arteries appear one after the other, from the head end downward, between the fourth and the sixth week. The first pair comes with the first arch, then the second, third, fourth and sixth. The fifth is missing or exists only for a very short time.'],
    [0.46, 'Never all at once', 'They are never all complete at the same moment. When the sixth pair is forming, the first two have already almost disappeared. So by about day twenty-nine the third, fourth and sixth are the large ones, and only these three pairs build the great arteries of the adult.'],
    [0.68, 'What is left of arches 1 and 2', 'Small pieces remain. From the first arch artery comes a part of the maxillary artery. From the second come the hyoid artery and the stapedial artery, which passes through the ring of the developing stapes and then normally disappears. If it stays, it can cause a pulsating sound in the ear.'],
    [0.86, 'The wall needs the neural crest', 'The inner lining of these arteries comes from mesoderm. The smooth muscle of the wall comes from neural crest cells, which enter the arches from the hindbrain. If they are too few, the third, fourth and sixth arteries are remodelled wrongly, and the great arteries become abnormal.'],
  ],
  build(S) {
    const g = S.root, D = 78, A = new Vess(g, archDefs()), ph = tube([V(0, 2.3, 0.1), V(0, 1.0, 0.1), V(0, -0.2, 0.05), V(0, -2.2, -0.1)], 0.3, tissue(0xe8b840, { op: 0.35, fade: true }), 40); g.add(ph); const ht = ellip(tissue(0xa83440), V(0, -1.75, 0.75), [0.5, 0.42, 0.4]); g.add(ht);
    const T = { a1: 0.24, a2: 0.28, a3: 0.33, a4: 0.37, p: 0.42, q: 0.42, g: 0.5 }, nm = (n) => n.replace(/[RL]$/, '');
    const cr = dots(g, 150, tissue(0x40d088, { em: 0x189050, emI: 0.5 }), (i, t) => { const n = ['a3', 'a4', 'p'][i % 3] + (i % 2 ? 'R' : 'L'), c = A.at(n, 0.05 + 0.9 * R(i))(), a = R(i + 4) * 6.28; return [c.add(V(0.02, 0.12 * Math.sin(a), 0.12 * Math.cos(a))), 0.035 * ss(t, 0.87 + 0.04 * R(i + 8), 0.9 + 0.04 * R(i + 8))]; });
    const rm = [[-1, 1.75, PNK], [1, 1.75, PNK], [-1, 1.28, 0x60c8d8], [1, 1.28, 0x60c8d8]].map(([s, y, c]) => { const m = tube([V(s * 0.75, y, 0.52), V(s * 0.92, y + 0.02, 0.3), V(s * 1.0, y + 0.01, 0.1)], 0.07, tissue(c), 16); g.add(m); return m; }), st = [-1, 1].map(s => { const m = tube(Array.from({ length: 24 }, (_, i) => V(s * 0.95, 1.29 + 0.15 * Math.sin(i / 23 * 6.283), 0.22 + 0.15 * Math.cos(i / 23 * 6.283))), 0.03, matte(0xf4ecd8), 40); m.rotation.y = 0; g.add(m); return m; });
    S.lab('Heart', V(0.3, -1.8, 1.1), 0.03, 0.46, [90, 10]); S.lab('Aortic sac', A.at('asc', 0.8, [0.15, 0, 0.1]), 0.03, 0.46, [110, -10]); S.lab('Dorsal aorta', V(0.75, -0.6, -0.4), 0.04, 0.46, [90, 0]); S.lab('Pharynx', V(0, 2.0, 0.35), 0.04, 0.22, [-120, -10]);
    [['Arch 1', 'a1R'], ['Arch 2', 'a2R'], ['Arch 3', 'a3R'], ['Arch 4', 'a4R'], ['Arch 6', 'pR']].forEach(([n, k], i) => S.lab(n, A.at(k, 0.55, [-0.05, 0, 0.05]), [0.26, 0.3, 0.35, 0.39, 0.45][i], i < 2 ? 0.52 : 0.68, [-70, 0]));
    S.lab('Arches 1 and 2 regress', V(0.95, 1.5, 0.2), 0.52, 0.68, [70, -20]); S.lab('Arch 1: part of the maxillary artery', V(0.95, 1.77, 0.25), 0.72, 0.86, [70, -20]); S.lab('Arch 2: hyoid and stapedial arteries', V(0.95, 1.28, 0.3), 0.72, 0.86, [70, 50]); S.lab('Ring of the stapes', V(-0.95, 1.4, 0.3), 0.73, 0.86, [-70, 40]); S.lab('Neural crest cells in the walls', V(-0.95, 0.3, 0.2), 0.9, 1, [-80, 0]); S.lab('Arches 3, 4 and 6', V(0.98, 0.3, 0.1), 0.9, 1, [80, 0]);
    return (t) => { const rg = ss(t, 0.48, 0.58); A.set(0, (n) => { const b = nm(n); const gr = T[b] ? ss(t, T[b], T[b] + 0.05) : b === 'pt' ? 0 : 1; const gone = b === 'a1' || b === 'a2' ? 1 - rg : 1; return { gr: b === 'a1' && t < 0.22 ? ss(t, 0.02, 0.1) : gr, op: gone, r: b === 'a3' || b === 'a4' || b === 'p' ? lerp(0.8, 1.15, rg) : 1 }; }); const k = ss(t, 0.69, 0.73) * (1 - ss(t, 0.85, 0.87)); rm.forEach(m => { m.visible = k > 0.3; }); st.forEach(m => { m.visible = k > 0.3; }); cr.set(t); ht.scale.set(0.5, 0.42, 0.4).multiplyScalar(1 + 0.05 * Math.max(0, Math.sin(t * D * 5)) ** 3); };
  },
};
