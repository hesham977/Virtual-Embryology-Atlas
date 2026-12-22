/* ---------- 152. Development of the cranial nerves */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e18';

export default {
  id: 'cranialn', look: 'real', title: 'Development of the cranial nerves and their ganglia', ch: 'Systemic embryology', sys: 'Nervous system', dur: 46, poster: 0.62,
  cam: [4.6, 0.6, 2.0, 0, 0, 0], view: keyCam([[0, 4.6, 0.6, 2.0, 0, 0, 0], [0.22, 4.0, 0.4, 1.0, 0, 0.6, 0], [0.44, 4.2, 0.2, 1.6, 0, -0.4, 0], [0.66, 4.0, 0.6, 2.4, 0, 0, 0], [1, 4.6, 0.6, 2.0, 0, 0, 0]]),
  steps: [
    [0, 'Twelve pairs', 'Cranial nerves appear during weeks 5 and 6. All except the olfactory and optic nerves arise from the brainstem. The olfactory nerve grows from the olfactory placode and the optic nerve is a tract of the brain grown out with the optic cup.'],
    [0.22, 'Somatic efferent nerves', 'The oculomotor, trochlear, abducent and hypoglossal nerves supply muscles derived from the head somitomeres and occipital somites: the extraocular muscles and the tongue.'],
    [0.44, 'Pharyngeal arch nerves', 'The trigeminal, facial, glossopharyngeal and vagus nerves supply the first, second, third and fourth to sixth arches respectively, carrying motor fibres to arch muscles and sensory fibres from the arch tissues.'],
    [0.66, 'Sensory ganglia', 'Their sensory ganglia come partly from neural crest and partly from ectodermal placodes, thickenings of the surface ectoderm. Placodes give the sensory neurons of the vestibulocochlear nerve and many of those of the trigeminal, facial, glossopharyngeal and vagus ganglia.'],
    [0.84, 'Parasympathetic ganglia', 'Neural crest cells also form the parasympathetic ganglia of the head: ciliary, pterygopalatine, submandibular and otic, which relay fibres from the oculomotor, facial and glossopharyngeal nerves.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const br = ellip(M(0xe8c0b0, { bump: 0.4, op: 0.85, fade: true }), V(-0.3, 0.8, 0), [1.1, 0.8, 0.7]); g.add(br);
    const bs = ellip(M(0xe8c0b0, { bump: 0.4 }), V(-0.6, -0.3, 0), [0.3, 0.9, 0.3]); g.add(bs);
    const nv = (pts, c) => { const m = M(c, { em: c, emI: 0.3, fade: true }); const tb = tube(pts, 0.035, m, 20); g.add(tb); return m; };
    const so = [nv([V(-0.4, 0.3, 0.15), V(0.4, 0.5, 0.3), V(1.0, 0.6, 0.35)], 0x80d0ff), nv([V(-0.5, 0.2, 0.0), V(0.4, 0.4, 0.4), V(1.0, 0.55, 0.45)], 0x80d0ff), nv([V(-0.55, 0.0, 0.1), V(0.4, 0.3, 0.25), V(1.0, 0.5, 0.2)], 0x80d0ff), nv([V(-0.65, -0.9, 0.1), V(0.2, -0.9, 0.2), V(0.9, -0.6, 0.2)], 0x80d0ff)];
    const arch = [[0.0, 0xffb060], [-0.3, 0xff9070], [-0.55, 0xff7090], [-0.8, 0xd070ff]].map(([y, c], i) => nv([V(-0.55, y + 0.1, 0.15), V(0.2, y - 0.1 - i * 0.05, 0.3), V(0.8, y - 0.3 - i * 0.1, 0.25)], c));
    const gaM = M(0xf4e060, { em: 0xf4c040, emI: 0.5, fade: true }), ga = [0.0, -0.3, -0.55, -0.8].map(y => { const m = ellip(gaM, V(-0.2, y + 0.02, 0.22), [0.08, 0.06, 0.06]); g.add(m); return m; });
    const plM = M(0xffffff, { em: 0xffffff, emI: 0.3, fade: true }), pl = [0.1, -0.2, -0.45, -0.7].map(y => { const m = ellip(plM, V(0.6, y, 0.6), [0.12, 0.04, 0.02]); g.add(m); return m; });
    const paM = M(0x80ffa0, { em: 0x40c060, emI: 0.4, fade: true }), pa = [[0.7, 0.55, 0.4], [0.6, -0.05, 0.4], [0.6, -0.45, 0.35], [0.55, -0.2, 0.45]].map(([x, y, z]) => { const m = ellip(paM, V(x, y, z), [0.05, 0.05, 0.05]); g.add(m); return m; });
    S.lab('Brainstem', V(-0.6, -0.3, 0.3), 0.02, 0.22, [-44, 10]);
    S.lab('III, IV, VI to the eye muscles', V(1.0, 0.6, 0.4), 0.22, 0.44, [44, -10]);
    S.lab('XII to the tongue', V(0.9, -0.6, 0.2), 0.24, 0.44, [44, 10]);
    S.lab('V, VII, IX, X: pharyngeal arch nerves', V(0.8, -0.3, 0.3), 0.46, 0.66, [44, 0]);
    S.lab('Placodes', V(0.6, -0.2, 0.6), 0.66, 0.84, [44, 10]);
    S.lab('Sensory ganglia', V(-0.2, 0.0, 0.3), 0.66, 0.84, [-44, -10]);
    S.lab('Parasympathetic ganglia', V(0.6, -0.05, 0.45), 0.86, 1, [44, -10]);
    return (t) => {
      setOp(br.material, 0.85); so.forEach(m => setOp(m, ss(t, 0.2, 0.26) * (1 - 0.6 * ss(t, 0.44, 0.48))));
      arch.forEach(m => setOp(m, ss(t, 0.42, 0.48))); setOp(gaM, ss(t, 0.64, 0.7)); setOp(plM, win(t, 0.64, 0.84)); setOp(paM, ss(t, 0.84, 0.88));
    };
  },
};
