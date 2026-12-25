/* ---------- 190. The thoracic duct and congenital chylothorax */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';
import { mirrored } from './_kit.js?v=e26';

export default {
  id: 'thoracicduct', look: 'real', title: 'Development of the thoracic duct and congenital chylothorax', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [-0.4, 0.4, 6.4, 0, 0.2, 0], view: keyCam([[0, -0.4, 0.4, 6.4, 0, 0.2, 0], [0.24, -0.4, 0.4, 5.6, 0, 0.2, 0], [0.5, -2.0, 0.6, 5.0, 0, 0.4, 0], [0.74, 1.6, 0.4, 5.0, 0.4, 0.2, 0], [1, -0.4, 0.4, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Paired lymph channels', 'From week 6 the lymph sacs are linked by lymphatic channels. Two thoracic ducts form, one on each side, connecting the cisterna chyli in the abdomen to the jugular lymph sacs in the neck, with an anastomosis between them.'],
    [0.24, 'An asymmetric adult duct', 'The adult thoracic duct is assembled from the lower part of the right duct, the cross anastomosis and the upper part of the left duct, so it crosses from right to left and opens into the junction of the left internal jugular and subclavian veins. The right lymphatic duct is derived from the upper right duct.'],
    [0.5, 'Variations', 'Because of this complex origin, double ducts, right-sided termination and other variations are common, which matters in thoracic and neck surgery.'],
    [0.74, 'Congenital chylothorax', 'If a lymphatic channel is malformed or leaks, chyle, milky lymph rich in fat, collects in the pleural cavity, congenital chylothorax. It is the commonest cause of pleural effusion in newborns and can compress the lungs; it is often associated with Turner or Noonan syndrome and with fetal hydrops. Treatment includes drainage, a diet of medium-chain fats and octreotide.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 44;
    const cc = ellip(M(0xf0e8c0, { coat: 1, bump: 0.3 }), V(0.05, -1.6, 0), [0.15, 0.3, 0.12]); g.add(cc);
    const lM = M(0xf0e0a0, { em: 0xa09040, emI: 0.3, fade: true }), rM = M(0xf0e0a0, { em: 0xa09040, emI: 0.3, fade: true }), xM = M(0xf0e0a0, { em: 0xa09040, emI: 0.3, fade: true });
    const rLow = tube([V(0.05, -1.3, 0), V(0.2, -0.4, 0), V(0.2, 0.3, 0)], 0.04, M(0xf0e0a0, { em: 0xa09040, emI: 0.3 }), 16), rUp = tube([V(0.2, 0.3, 0), V(0.25, 1.2, 0), V(0.5, 1.8, 0.1)], 0.04, rM, 16), lLow = tube([V(0.05, -1.3, 0), V(-0.15, -0.4, 0), V(-0.2, 0.3, 0)], 0.04, lM, 16), lUp = tube([V(-0.2, 0.3, 0), V(-0.3, 1.2, 0), V(-0.6, 1.85, 0.1)], 0.04, M(0xf0e0a0, { em: 0xa09040, emI: 0.3 }), 16), cross = tube([V(0.2, 0.3, 0), V(-0.2, 0.35, 0)], 0.04, M(0xf0e0a0, { em: 0xa09040, emI: 0.3 }), 8); g.add(rLow, rUp, lLow, lUp, cross);
    const vein = (sd) => { const m = tube([V(sd * 1.2, 1.9, 0.1), V(sd * 0.55, 1.85, 0.1), V(sd * 0.3, 1.2, 0.1)], 0.1, M(0x7a5a8c, { bump: 0.3 }), 12); g.add(m); };
    vein(-1); vein(1);
    const ao = tube([V(-0.05, 1.0, -0.3), V(-0.05, -1.6, -0.3)], 0.14, M(0xc0302e, { bump: 0.3 }), 8); g.add(ao);
    const chM = M(0xf4f0e4, { op: 0.75, fade: true, coat: 1 }), ch = ellip(chM, V(-1.1, -0.3, 0.2), [0.5, 0.9, 0.4]); g.add(ch);
    const lgM = M(0xd89aa0, { bump: 0.9, op: 0.6, fade: true }), lung = ellip(lgM, V(-1.1, 0.4, 0), [0.6, 1.0, 0.5]); g.add(lung);
    S.lab('Cisterna chyli', V(0.2, -1.6, 0.1), 0.02, 0.5, [44, 10]);
    S.lab('Right and left thoracic ducts', V(0.25, 0.8, 0.1), 0.02, 0.24, [44, -10]);
    S.lab('Adult thoracic duct crosses to the left', V(-0.3, 1.2, 0.1), 0.26, 0.74, [-44, -10]);
    S.lab('Opens at the left venous angle', V(-0.6, 1.85, 0.2), 0.28, 0.5, [-44, -20]);
    S.lab('Chylothorax compresses the lung', V(-1.1, -0.3, 0.6), 0.76, 1, [-44, 10]);
    return (t) => {
      const ad = ss(t, 0.24, 0.36); setOp(rM, 1 - 0.85 * ad); setOp(lM, 1 - 0.85 * ad);
      setOp(chM, 0.75 * ss(t, 0.76, 0.84)); setOp(lgM, 1 * ss(t, 0.74, 0.78)); lung.scale.set(0.6 * (1 - 0.35 * ss(t, 0.78, 0.9)), 1.0 * (1 - 0.2 * ss(t, 0.78, 0.9)), 0.5); lung.position.y = 0.4 + 0.3 * ss(t, 0.78, 0.9); ch.visible = t > 0.74;
    };
  },
};
