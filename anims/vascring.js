/* ---------- 112. Aortic arch anomalies: vascular rings */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e25';

export default {
  id: 'vascring', look: 'real', title: 'Aortic arch anomalies: double aortic arch, right arch and aberrant subclavian artery', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.42,
  cam: [0.4, 5.0, 3.6, 0, 0.8, 0], view: keyCam([[0, 0.4, 5.0, 3.6, 0, 0.8, 0], [0.22, 0.3, 5.6, 1.6, 0, 0.9, 0], [0.42, -1.4, 5.0, 2.6, 0, 0.9, 0], [0.62, 1.2, 4.6, -2.4, 0, 0.9, 0], [0.82, 2.4, 4.2, -2.0, 0, 0.9, 0], [1, 0.4, 5.0, 3.6, 0, 0.8, 0]]),
  steps: [
    [0, 'A symmetrical start', 'The arch arteries begin as a symmetrical system: paired dorsal aortae connected to the aortic sac by arches 3, 4 and 6. Normally the right dorsal aorta regresses below the right subclavian artery, leaving a single left aortic arch.'],
    [0.22, 'Double aortic arch', 'If the right dorsal aorta persists, both arches remain, forming a complete vascular ring around the trachea and oesophagus. Infants have stridor, wheezing and difficulty swallowing, and the smaller arch is divided surgically.'],
    [0.42, 'Right aortic arch', 'If the left dorsal aorta regresses instead, the arch passes to the right of the trachea and oesophagus. With a left ductus arteriosus it can also form a ring; a right arch is common in tetralogy of Fallot.'],
    [0.62, 'Aberrant right subclavian artery', 'If the right fourth arch and the right dorsal aorta above the seventh intersegmental artery regress, the right subclavian arises as the last branch of the arch and crosses behind the oesophagus to the right.'],
    [0.82, 'Dysphagia lusoria', 'This retro-oesophageal artery is present in about 1 percent of people and usually causes no symptoms, but it can compress the oesophagus and cause difficulty swallowing. It is also important because the recurrent laryngeal nerve on that side does not loop under it.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const tra = tube([V(0, 2.6, 0.35), V(0, -1.2, 0.35)], 0.22, M(0xe4c8b4, { bump: 0.5 }), 20); g.add(tra);
    const oes = tube([V(0, 2.6, -0.2), V(0, -1.8, -0.2)], 0.2, M(0xd58a7c, { bump: 0.4 }), 20); g.add(oes);
    const aM = M(0xd8a89a, { bump: 0.4, coat: 0.8 });
    const asc = tube([V(0.1, -0.8, 1.0), V(0.1, 0.4, 0.9), V(0, 1.0, 0.75)], 0.24, aM, 20); g.add(asc);
    const lM = M(0xd8a89a, { bump: 0.4, coat: 0.8, fade: true }), larch = tube([V(0, 1.0, 0.75), V(0.6, 1.15, 0.3), V(0.55, 1.0, -0.4), V(0.3, 0.4, -0.55)], 0.2, lM, 30); g.add(larch);
    const rM = M(0xd8a89a, { bump: 0.4, coat: 0.8, fade: true }), rarch = tube([V(0, 1.0, 0.75), V(-0.6, 1.15, 0.3), V(-0.55, 1.0, -0.4), V(-0.3, 0.4, -0.55)], 0.18, rM, 30); g.add(rarch);
    const desc = tube([V(0.3, 0.4, -0.55), V(0.15, -0.6, -0.55), V(0.1, -1.8, -0.5)], 0.2, aM, 20); g.add(desc);
    const dsR = tube([V(-0.3, 0.4, -0.55), V(-0.15, -0.6, -0.55), V(0.1, -1.8, -0.5)], 0.2, aM, 20); g.add(dsR);
    const brM = M(0xd8a89a, { bump: 0.4, fade: true }), rsub = tube([V(-0.15, 1.1, 0.7), V(-0.8, 1.6, 0.5), V(-1.6, 1.8, 0.3)], 0.1, brM, 16), lsub = tube([V(0.5, 1.15, 0.0), V(1.1, 1.6, 0.0), V(1.7, 1.8, 0.0)], 0.1, aM, 16); g.add(rsub, lsub);
    const abM = M(0xd8a89a, { bump: 0.4, fade: true }), ab = tube([V(0.45, 0.7, -0.5), V(0, 0.9, -0.55), V(-0.6, 1.3, -0.3), V(-1.6, 1.8, 0.2)], 0.1, abM, 24); g.add(ab);
    S.lab('Trachea', V(0, 2.2, 0.55), 0.0, 1, [-44, -10]);
    S.lab('Oesophagus', V(0.1, 2.45, -0.36), 0.0, 1, [-44, 10]);
    S.lab('Left aortic arch', V(0.65, 1.2, 0.2), 0.02, 0.22, [44, -10]);
    S.lab('Complete ring around trachea and oesophagus', V(-0.6, 1.2, 0.2), 0.24, 0.42, [-44, -10]);
    S.lab('Arch to the right', V(-0.65, 1.2, 0.2), 0.44, 0.62, [-44, -10]);
    S.lab('Right subclavian behind the oesophagus', V(-0.4, 1.0, -0.5), 0.64, 1, [-44, 10]);
    return (t) => {
      const dbl = win(t, 0.22, 0.42), rt = win(t, 0.42, 0.62), ab1 = ss(t, 0.62, 0.68);
      setOp(lM, 1 - rt); setOp(rM, Math.max(dbl, rt)); desc.visible = rt < 0.5; dsR.visible = rt > 0.5;
      setOp(brM, 1 - ab1); setOp(abM, ab1);
    };
  },
};
