/* ---------- 187. Interrupted aortic arch */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, ss, win, setOp, tube } from '../anim.js?v=e34';

export default {
  id: 'iaa', look: 'real', title: 'Interrupted aortic arch', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [0.4, 0.8, 6.0, 0, 0.6, 0], view: keyCam([[0, 0.4, 0.8, 6.0, 0, 0.6, 0], [0.24, 0.4, 1.4, 4.6, 0.2, 1.0, 0], [0.5, 1.6, 1.0, 4.6, 0.3, 0.8, 0], [0.74, 0.4, 0.8, 6.0, 0, 0.6, 0], [1, 0.4, 0.8, 6.0, 0, 0.6, 0]]),
  steps: [
    [0, 'Building the aortic arch', 'The aortic arch forms from the aortic sac, the left fourth arch artery and the left dorsal aorta. The left subclavian artery arises from the seventh intersegmental artery, and the ductus arteriosus from the left sixth arch.'],
    [0.24, 'A gap in the arch', 'In interrupted aortic arch, a segment of the arch is missing, so the ascending aorta does not connect with the descending aorta. In type B, the commonest, the gap lies between the left common carotid and left subclavian arteries, from abnormal regression of the left fourth arch artery.'],
    [0.5, 'Duct-dependent circulation', 'The lower body is supplied entirely through the patent ductus arteriosus from the pulmonary artery. A ventricular septal defect is almost always present. When the ductus closes after birth the baby collapses with shock and absent femoral pulses.'],
    [0.74, 'Association and treatment', 'Type B interruption is strongly associated with 22q11.2 deletion, DiGeorge syndrome, because neural crest contributes to the fourth arch arteries. Prostaglandin keeps the ductus open until the arch is reconstructed surgically and the VSD closed.'],
  ],
  build(S) {
    const g = S.root, D = 44, aM = M(0xd9a99a, { bump: 0.4, coat: 0.6 });
    const asc = tube([V(-0.2, -0.6, 0.2), V(-0.15, 0.6, 0.25), V(0.0, 1.5, 0.1)], 0.18, aM, 20); g.add(asc);
    const arch1 = tube([V(0.0, 1.5, 0.1), V(0.3, 1.75, 0.0), V(0.55, 1.75, -0.1)], 0.16, aM, 20); g.add(arch1);
    const gapM = M(0xd9a99a, { bump: 0.4, coat: 0.6, fade: true }), arch2 = tube([V(0.55, 1.75, -0.1), V(0.85, 1.6, -0.25), V(1.0, 1.3, -0.35)], 0.16, gapM, 20); g.add(arch2);
    const desc = tube([V(1.0, 1.3, -0.35), V(1.05, 0.0, -0.45), V(1.05, -1.4, -0.5)], 0.16, aM, 20); g.add(desc);
    const br = (p, q) => { const m = tube([p, q], 0.07, aM, 8); g.add(m); return m; };
    br(V(0.05, 1.6, 0.1), V(-0.1, 2.5, 0.1)); br(V(0.35, 1.8, 0.0), V(0.35, 2.6, 0.0)); br(V(0.95, 1.45, -0.3), V(1.2, 2.4, -0.3));
    const pt = tube([V(0.4, -0.4, 0.5), V(0.45, 0.6, 0.55), V(0.6, 1.0, 0.3)], 0.17, M(0xc495a6, { bump: 0.4 }), 16); g.add(pt);
    const da = tube([V(0.6, 1.0, 0.3), V(0.9, 1.15, -0.1), V(1.02, 1.1, -0.38)], 0.1, M(0xc495a6, { bump: 0.4 }), 12); g.add(da);
    const f1 = new Flow(g, [V(-0.2, -0.6, 0.2), V(-0.15, 0.6, 0.25), V(0.0, 1.5, 0.1), V(0.3, 1.75, 0.0), V(0.35, 2.5, 0.0)], 20, 0, 0.05, 0.5, { mat: M(0xd01a2a, { em: 0xd01a2a, emI: 0.3 }) });
    const f2 = new Flow(g, [V(0.4, -0.4, 0.5), V(0.45, 0.6, 0.55), V(0.6, 1.0, 0.3), V(0.9, 1.15, -0.1), V(1.04, 0.6, -0.45), V(1.05, -1.4, -0.5)], 24, 0, 0.05, 0.5, { mat: M(0x6a2a4a, { em: 0x6a2a4a, emI: 0.3 }) });
    S.lab('Ascending aorta', V(-0.15, 0.6, 0.45), 0.02, 0.5, [-44, 0]);
    S.lab('Left fourth arch segment', V(0.85, 1.6, -0.1), 0.02, 0.24, [44, -10]);
    S.lab('Missing segment (type B)', V(0.8, 1.65, -0.1), 0.26, 1, [44, -10]);
    S.lab('Ductus arteriosus feeds the lower body', V(0.9, 1.15, 0.0), 0.5, 0.74, [44, 10]);
    S.lab('Pulmonary trunk', V(0.45, 0.4, 0.75), 0.5, 0.74, [44, 10]);
    return (t) => { const s = t * D, gap = ss(t, 0.24, 0.34); setOp(gapM, 1 - gap); f1.update(s, 1); f2.update(s, ss(t, 0.5, 0.56)); };
  },
};
