/* ---------- 289. Fingerprints: development of the epidermal ridges */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'dermatoglyphics', look: 'real', title: 'Fingerprints: development of the epidermal ridges', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 3.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 3.2, 0, 0, 0], [0.24, 0.3, 0.4, 2.2, 0, 0.1, 0], [0.5, 1.6, 0.4, 2.2, 0.3, 0, 0], [0.74, 0.4, 0.6, 3.0, 0, 0, 0], [1, 0.4, 0.6, 3.2, 0, 0, 0]]),
  steps: [
    [0, 'Volar pads', 'From the sixth week, rounded swellings of mesenchyme called volar pads appear on the palms, soles and fingertips. They are most prominent around the tenth week and then regress as the hand grows.'],
    [0.24, 'Ridges form under the epidermis', 'Between 10 and 16 weeks the basal layer of the epidermis folds down into the dermis in parallel lines, the primary ridges, starting at the centre of the pad and spreading outward. Sweat glands later open along the crests of the ridges.'],
    [0.5, 'Pad shape sets the pattern', 'The shape and height of the pads when the ridges form decide the pattern: a high, symmetric pad gives a whorl, a lower or asymmetric pad gives a loop, and a flat pad gives an arch. Genes and the intrauterine environment both contribute, so even identical twins have different fingerprints. The pattern is fixed by about 17 weeks and lasts for life.'],
    [0.74, 'Ridges as a clinical marker', 'Because the ridges record events in early pregnancy, unusual patterns accompany chromosomal disorders: Down syndrome shows many ulnar loops, a single palmar crease and a distally placed triradius; trisomy 18 shows many arches. Absent ridges, adermatoglyphia, is a rare inherited trait. Dermatoglyphics are now rarely used for diagnosis.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const fg = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.6, 16, 40), skinMat()); fg.position.y = -0.5; g.add(fg);
    const padM = skinMat({ c: 0xe8a890 }), pad = ellip(padM, V(0, 0.45, 0.35), [0.42, 0.45, 0.28]); g.add(pad);
    const rM = M(0xa86a5a, { bump: 0.3 });
    const loops = [...Array(11)].map((_, i) => { const r = 0.04 + i * 0.035; const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.007, 6, 48), rM); m.position.set(0, 0.45, 0.64); g.add(m); m.userData.r = r; return m; });
    S.lab('Volar pad on the fingertip', () => pad.position, 0.02, 0.24, [44, -10]);
    S.lab('Primary ridges spread from the pad centre', V(0.1, 0.5, 0.66), 0.24, 0.5, [44, -10]);
    S.lab('High pad: whorl; low pad: loop; flat: arch', V(0.2, 0.4, 0.66), 0.5, 0.74, [44, 10]);
    S.lab('Fixed by about 17 weeks, for life', V(0, 0.2, 0.66), 0.76, 1, [-44, 10]);
    return (t) => {
      const pr = ss(t, 0.0, 0.16) * (1 - 0.6 * ss(t, 0.5, 0.66)), spread = ss(t, 0.24, 0.48), loop = ss(t, 0.5, 0.62) * (1 - ss(t, 0.62, 0.74) * 0);
      pad.scale.set(0.42, 0.45, 0.12 + 0.22 * pr); loops.forEach((m, i) => { const vis = spread * 11 > i; m.visible = vis; m.scale.set(1 + 0.6 * loop * (i / 10), 1 + 0.25 * loop * (i / 10), 1); m.position.set(-0.08 * loop * (i / 10), 0.45, 0.47 + 0.12 * pr + 0.06); });
    };
  },
};
