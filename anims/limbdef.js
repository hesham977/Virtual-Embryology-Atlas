/* ---------- 68. Limb defects */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e22';
import { skinMat } from './_kit.js?v=e22';

export default {
  id: 'limbdef', look: 'real', title: 'Limb defects: syndactyly, polydactyly, meromelia and cleft hand', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.36,
  cam: [0.4, 0.6, 6.4, 0, 0.6, 0], view: keyCam([[0, 0.4, 0.8, 6.0, 0, 1.0, 0], [0.18, 1.2, 0.8, 5.2, 0, 1.2, 0], [0.36, -1.2, 0.8, 5.2, 0, 1.2, 0], [0.54, 0.6, 0.2, 8.0, 0, -0.4, 0], [0.74, 0.4, 0.8, 5.4, 0, 1.2, 0], [1, 0.4, 0.8, 6.2, 0, 1.0, 0]]),
  steps: [
    [0, 'Separating the digits', 'In week 6 the hand is a flat plate with five condensed digital rays. Between weeks 6 and 8 the tissue between the rays dies by programmed cell death, apoptosis, so the fingers separate.'],
    [0.18, 'Syndactyly', 'If the interdigital tissue does not break down, two or more digits stay joined. Cutaneous syndactyly, joined only by skin, is the commonest form, often between the third and fourth fingers or the second and third toes. In osseous syndactyly the bones are fused too.'],
    [0.36, 'Polydactyly', 'Extra digits are common, usually on the little-finger side, postaxial, and often inherited as a dominant trait. The extra digit may be a small skin tag or a complete finger with bones. It is also part of many syndromes, such as trisomy 13.'],
    [0.54, 'Amelia and meromelia', 'Absence of a limb, amelia, or of part of it, meromelia, results from disturbance in weeks 4 to 5, when the limb buds form. In phocomelia the hand or foot is attached close to the trunk. Thalidomide, taken between about days 24 and 36 after fertilisation, caused thousands of such cases.'],
    [0.74, 'Cleft hand', 'In split hand, or ectrodactyly, the central digital ray is missing and the hand is divided into two parts. It results from a defect of the apical ectodermal ridge in the middle of the hand plate, and is often inherited.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const sk = skinMat({ c: 0xd89880 });
    const arm = new THREE.Mesh(new THREE.BufferGeometry(), sk), fore = new THREE.Mesh(new THREE.BufferGeometry(), sk); g.add(arm, fore);
    const palm = ellip(sk, V(), [0.75, 0.65, 0.22]); g.add(palm);
    const fingers = [0, 1, 2, 3, 4, 5].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), sk); g.add(m); return m; });
    const webM = skinMat({ c: 0xdc9e86, fade: true, op: 0.9 }), webs = [0, 1, 2, 3].map(() => { const w = ellip(webM, V(), [0.16, 0.5, 0.08]); g.add(w); return w; });
    const synM = skinMat({ c: 0xd89880, fade: true }), syn = ellip(synM, V(), [0.14, 0.55, 0.09]); g.add(syn);
    const trM = skinMat({ c: 0xd89880, fade: true }), trunk = ellip(trM, V(-2.2, -0.5, 0), [0.9, 2.2, 0.7]); g.add(trunk);
    S.lab('Digital rays', V(0.3, 1.6, 0.14), 0.0, 0.18, [44, -10]);
    S.lab('Interdigital cell death', V(-0.15, 1.15, 0.05), 0.02, 0.18, [-44, 0]);
    S.lab('Cutaneous syndactyly', V(0.32, 1.6, 0.2), 0.2, 0.36, [44, -10]);
    S.lab('Postaxial extra digit', V(0.82, 0.65, 0.1), 0.38, 0.54, [44, 0]);
    S.lab('Hand attached near the shoulder', V(-1.0, 0.6, 0.3), 0.58, 0.74, [44, -10]);
    S.lab('Missing central ray', V(0, 1.6, 0.2), 0.76, 1, [44, -20]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      const sep = ss(t, 0.04, 0.16), sy = win(t, 0.18, 0.36), pd = win(t, 0.36, 0.54), ph = win(t, 0.54, 0.74), cl = ss(t, 0.74, 0.8);
      const hb = V(lerp(0, -1.1, ph), lerp(0.1, 0.2, ph), 0);
      palm.position.copy(hb); palm.scale.set(0.75 * (1 - 0.25 * cl), 0.65, 0.22);
      if (key !== last) {
        last = key;
        const shoulder = V(-1.6, -2.4, 0), elbow = V(-0.8, -1.3, 0.1), wrist = V(0, -0.5, 0);
        reTube(arm, [shoulder, elbow], ph > 0.5 ? 0.001 : 0.3, 12); reTube(fore, [elbow, wrist, hb.clone().add(V(0, -0.4, 0))], ph > 0.5 ? 0.001 : 0.25, 16);
        const xs = [-0.6, -0.3, 0, 0.3, 0.58, 0.95], ls = [0.75, 1.15, 1.25, 1.15, 0.9, 0.7];
        fingers.forEach((f, i) => {
          const sx = xs[i] * lerp(1.0, 1.0, sep), base = hb.clone().add(V(sx * (i === 5 ? 0.76 : 1), i === 5 ? 0.16 : i === 4 ? 0.36 : 0.55, 0)); let len = ls[i], r = 0.11;
          if (i === 0) { reTube(f, [hb.clone().add(V(-0.6, 0.1, 0)), hb.clone().add(V(-0.95, 0.45, 0.05)), hb.clone().add(V(-1.15, 0.8, 0.05))], 0.12, 16); return; }
          if (i === 5) { len = 0.75 * pd; r = 0.1 * Math.min(1, pd * 3); }
          if (i === 2 && cl > 0.5) { len = 0.001; r = 0.001; }
          const ang = (sx * 0.25) * sep;
          reTube(f, [base, base.clone().add(V(Math.sin(ang) * len * 0.5, len * 0.5, 0.03)), base.clone().add(V(Math.sin(ang) * len, len, 0))], Math.max(r, 0.001), 16);
        });
        webs.forEach((w, i) => { const x = (xs[i] + xs[i + 1]) / 2; w.position.copy(hb.clone().add(V(x, 0.95, 0))); w.scale.set(0.16, 0.5 * (1 - sep) + 0.001, 0.08); });
        syn.position.copy(hb.clone().add(V(0.15, 1.05, 0)));
      }
      setOp(webM, 1 - sep); setOp(synM, sy); setOp(trM, ph);
    };
  },
};
