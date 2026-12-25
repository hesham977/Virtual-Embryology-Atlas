/* ---------- 34. Transposition of the great arteries */
import * as THREE from 'three';
import { Flow, V, keyCam, lerp, ss, win } from '../anim.js?v=e25';
import { heart4, stdFlows, RED, BLUE, MIX, rbcOpts, REAL } from './_heart4.js?v=e25';

export default {
  id: 'tga', look: 'real', title: 'Transposition of the great arteries', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.5,
  cam: [0.368, 0.492, 7.544, 0, 0.4, 0], view: keyCam([[0, 0.368, 0.492, 7.544, 0, 0.4, 0], [0.18, 1.104, 1.168, 6.072, 0, 0.8, 0], [0.36, -0.92, 0.976, 6.256, 0, 0.7, 0], [0.56, 0.552, 0.584, 6.992, 0, 0.4, 0], [0.74, -0.552, 0.784, 6.256, 0, 0.6, 0], [1, 0.368, 0.492, 7.544, 0, 0.4, 0]]),
  steps: [
    [0, 'Normal: the septum spirals', 'Normally the aorticopulmonary septum spirals, so the aorta leaves the left ventricle and the pulmonary trunk leaves the right ventricle, wrapping around each other.'],
    [0.16, 'The septum fails to spiral', 'In transposition, the conotruncal septum runs straight down. The aorta now arises from the right ventricle, in front, and the pulmonary trunk from the left ventricle; the two vessels run parallel.'],
    [0.34, 'Two separate circulations', 'Deoxygenated blood goes from the right ventricle into the aorta and back to the body; oxygenated blood circles between the lungs and the left heart. Without mixing, life is impossible.'],
    [0.54, 'Survival depends on mixing', 'At birth the baby survives only through a patent foramen ovale or ASD, a patent ductus arteriosus or a VSD. Prostaglandin E1 keeps the ductus open, and a balloon atrial septostomy enlarges the atrial communication.'],
    [0.74, 'Presentation and repair', 'The newborn is deeply cyanosed within hours of birth. It is the commonest cyanotic lesion in the newborn and is more common in infants of diabetic mothers. The arterial switch operation in the first weeks moves the arteries back and reimplants the coronary arteries.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const N = stdFlows(g, P, { real: true });
    H.update({ tga: 1 }); const T = stdFlows(g, P, { real: true, tga: true });
    H.update({});
    const mix = new Flow(g, [P.la, V(0.2, 0.66, 0.25), P.asd, V(-0.4, 0.56, 0.25), P.ra], 23, 0, 0.055, 0.45, rbcOpts(REAL.mix));
    S.lab('Aorta', () => P.aoUp, 0, 1, [36, -20]);
    S.lab('Pulmonary trunk', () => P.ptUp, 0, 1, [-40, -20]);
    S.lab('Right ventricle', P.rv.clone().add(V(-0.05, -0.15, 0.2)), 0, 1, [-36, 20]);
    S.lab('Left ventricle', P.lv.clone().add(V(0.1, -0.15, 0.2)), 0, 1, [36, 20]);
    S.lab('Body circuit: blue blood stays blue', V(0.95, 0.4, -0.6), 0.36, 0.54, [36, 20]);
    S.lab('Lung circuit: red blood stays red', V(1.2, 1.4, -0.2), 0.38, 0.54, [36, -20]);
    S.lab('Foramen ovale / ASD', V(-0.05, 0.62, 0.35), 0.56, 0.74, [10, -46]);
    S.lab('Ductus arteriosus (kept open)', V(0.6, 1.45, 0.1), 0.58, 0.74, [36, -30]);
    let last = -1;
    return (t) => {
      const s = t * D, tg = ss(t, 0.16, 0.3) * (1 - ss(t, 0.86, 0.95)), mixk = win(t, 0.56, 0.9);
      const key = Math.round(t * 400);
      if (key !== last) { last = key; H.update({ tga: tg, asd: 0.6 * mixk, pda: mixk, ptCol: tg > 0.5 ? RED : BLUE, aoCol: tg > 0.5 ? BLUE : RED }); }
      const n = 1 - ss(t, 0.16, 0.22) + ss(t, 0.9, 0.95), tt = ss(t, 0.28, 0.34) * (1 - ss(t, 0.86, 0.9));
      N.sv.update(s, n); N.iv.update(s, Math.max(n, tt)); N.ar.update(s, n); T.sv.update(s, tt); T.ar.update(s, tt); mix.update(s, mixk);
    };
  },
};
