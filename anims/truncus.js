/* ---------- 111. Persistent truncus arteriosus */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e33';

export default {
  id: 'truncus', look: 'real', title: 'Persistent truncus arteriosus', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.5,
  cam: [0.6, 0.6, 7.0, 0, 0.6, 0], view: keyCam([[0, 0.6, 0.8, 7.0, 0, 0.8, 0], [0.22, 1.8, 1.4, 5.4, 0, 1.4, 0], [0.44, 0.4, 0.8, 6.4, 0, 0.8, 0], [0.64, -1.6, 0.8, 6.0, 0, 0.6, 0], [0.84, 0.6, 1.2, 6.6, 0, 0.8, 0], [1, 0.6, 0.8, 7.0, 0, 0.8, 0]]),
  steps: [
    [0, 'Dividing the outflow tract', 'Neural crest cells migrate into the truncus arteriosus and bulbus cordis and form spiral truncoconal ridges. These fuse into the aorticopulmonary septum, which divides the single outflow into the aorta and the pulmonary trunk.'],
    [0.22, 'Failure of septation', 'In persistent truncus arteriosus the ridges fail to form or fuse, usually because neural crest migration is defective. A single great artery leaves the heart, overriding both ventricles, and gives rise to the coronary, pulmonary and systemic arteries.'],
    [0.44, 'Always with a VSD', 'Because the lower end of the septum normally closes the membranous part of the interventricular septum, a ventricular septal defect is always present, and blood from both ventricles mixes in the truncus. There is a single truncal valve.'],
    [0.64, 'Clinical picture', 'Pulmonary blood flow is excessive, so the baby develops heart failure in the first weeks, with mild cyanosis. Pulmonary vascular disease develops early. It is frequently associated with the 22q11.2 deletion, DiGeorge syndrome.'],
    [0.84, 'Repair', 'Surgery in the first weeks of life separates the pulmonary arteries from the truncus, closes the VSD so the truncus carries left ventricular blood, and connects the right ventricle to the pulmonary arteries with a conduit.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const myo = M(0x8a2a30, { bump: 0.6, coat: 0.9 });
    const rv = ellip(myo, V(-0.55, -0.6, 0.3), [0.75, 0.95, 0.6]), lv = ellip(myo, V(0.55, -0.7, -0.1), [0.75, 1.05, 0.65]); g.add(rv, lv);
    const trM = M(0xd8a89a, { bump: 0.4, coat: 0.8 }), trunk = tube([V(0, 0.2, 0.1), V(0, 1.3, 0.1), V(0, 2.0, 0.0)], 0.42, trM, 24); g.add(trunk);
    const arch = tube([V(0, 1.92, 0), V(0.3, 2.6, -0.3), V(1.0, 2.6, -0.8), V(1.3, 1.6, -1.2), V(1.3, -0.6, -1.2)], 0.3, trM, 40); g.add(arch);
    g.add(ellip(trM, V(0.03, 1.97, -0.02), [0.3, 0.26, 0.3])); const pa = [tube([V(0, 1.6, -0.2), V(-0.7, 1.8, -0.5), V(-1.5, 1.6, -0.6)], 0.17, M(0xc8a0b0, { bump: 0.4 }), 16), tube([V(0, 1.6, -0.2), V(0.6, 1.6, -0.6), V(1.0, 1.3, -1.0)], 0.15, M(0xc8a0b0, { bump: 0.4 }), 16)]; pa.forEach(p => g.add(p));
    const sepM = M(0xf0d8c8, { fade: true }), ao2 = tube([V(0.15, 0.2, -0.1), V(0.2, 1.3, -0.1), V(0.16, 1.85, -0.08), V(0.02, 2.08, -0.02)], 0.28, M(0xd8a89a, { bump: 0.4, fade: true }), 20), pt2 = tube([V(-0.2, 0.2, 0.25), V(-0.25, 1.2, 0.25), V(-0.5, 1.7, -0.2)], 0.24, M(0xc8a0b0, { bump: 0.4, fade: true }), 20); g.add(ao2, pt2);
    const vsdM = M(0x1a0a0c, { flat: true, fade: true }), vsd = ellip(vsdM, V(0, -0.1, 0.25), [0.18, 0.18, 0.05]); g.add(vsd);
    const mixR = new Flow(g, [V(-0.55, -1.0, 0.5), V(-0.3, -0.2, 0.4), V(0, 0.4, 0.2), V(0, 1.4, 0.1), V(0.3, 2.5, -0.3)], 14, 0x52183c, 0.06, 0.4);
    const mixL = new Flow(g, [V(0.55, -1.0, 0.1), V(0.3, -0.2, 0.1), V(0, 0.4, 0.1), V(0, 1.5, 0.0), V(-0.8, 1.8, -0.5)], 14, 0xd01a2a, 0.06, 0.4);
    S.lab('Aorta and pulmonary trunk', V(0.3, 1.6, 0.4), 0.02, 0.22, [44, -10]);
    S.lab('Single truncus arteriosus', V(0.3, 1.3, 0.5), 0.24, 0.84, [44, -10]);
    S.lab('Pulmonary arteries from the truncus', V(-1.2, 1.7, -0.4), 0.26, 0.64, [-44, -10]);
    S.lab('Ventricular septal defect', V(0, -0.1, 0.4), 0.46, 0.84, [44, 10]);
    return (t) => {
      const s = t * D, tr = ss(t, 0.22, 0.3) * (1 - ss(t, 0.86, 0.94));
      setOp(ao2.material, 1 - tr); setOp(pt2.material, 1 - tr); trunk.visible = pa[0].visible = pa[1].visible = tr > 0.05; setOp(vsdM, ss(t, 0.44, 0.5) * (1 - ss(t, 0.86, 0.94)));
      mixR.update(s, win(t, 0.44, 0.86)); mixL.update(s, win(t, 0.44, 0.86));
    };
  },
};
