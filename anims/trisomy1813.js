/* ---------- 179. Edwards and Patau syndromes */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e25';
import { face, skinMat } from './_kit.js?v=e25';

export default {
  id: 'trisomy1813', look: 'real', title: 'Edwards syndrome (trisomy 18) and Patau syndrome (trisomy 13)', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [0.4, 0.05, 6.0, 0.0, -0.15, 0.0], view: keyCam([[0.0, 0.4, 0.05, 6.0, 0.0, -0.15, 0.0], [0.26, -1.0, 0.05, 4.6, -1.2, -0.15, 0.0], [0.52, 1.0, 0.05, 4.6, 1.2, -0.15, 0.0], [0.78, 0.4, 0.05, 6.0, 0.0, -0.15, 0.0], [1.0, 0.4, 0.05, 6.0, 0.0, -0.15, 0.0]]),
  steps: [
    [0, 'Severe autosomal trisomies', 'Apart from trisomy 21, only trisomies of chromosomes 18 and 13 are regularly seen in live-born babies. Both are usually caused by maternal non-disjunction, become more frequent with maternal age, and most affected pregnancies end in miscarriage.'],
    [0.26, 'Edwards syndrome (trisomy 18)', 'Babies are small, with a small jaw, prominent occiput, low-set ears, clenched fists with the index finger overlapping the middle finger, and rocker-bottom feet. Heart defects, especially ventricular septal defect, and kidney and gut malformations are common.'],
    [0.52, 'Patau syndrome (trisomy 13)', 'Trisomy 13 affects forebrain and midline face development: holoprosencephaly, small eyes or cyclopia, cleft lip and palate, scalp defects, postaxial polydactyly, heart defects and polycystic kidneys.'],
    [0.78, 'Outlook', 'Most infants with either trisomy die within the first year, although some, especially with mosaicism, survive longer with severe disability. Prenatal screening by cell-free DNA or ultrasound findings is followed by diagnostic testing, and families are supported with counselling and palliative or active care.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const L = new THREE.Group(); L.position.set(-1.25, 0.1, 0); L.scale.setScalar(0.78); g.add(L); const Rg = new THREE.Group(); Rg.position.set(1.25, 0.1, 0); Rg.scale.setScalar(0.78); g.add(Rg);
    const A = face(L, { occiput: 1, jawL: 0.72, jawR: 0.72, eyeGap: 0.3 }), B = face(Rg, { eyeGap: 0.2 });
    A.ears.forEach(e => { e.position.y -= 0.18; e.scale.setScalar(0.85); }); A.mouth.scale.setScalar(0.75);
    B.eyes.forEach(e => { e.scale.setScalar(0.7); e.position.z += 0.02; });
    const clM = M(0x7a2a34, {}), cleft = ellip(clM, V(0, 0.02, 0.02), [0.025, 0.07, 0.03]); cleft.position.copy(B.mouth.position).add(V(-0.04, 0.05, 0.02)); Rg.add(cleft);
    const scM = M(0xa04848, { bump: 0.3 }), scalp = ellip(scM, V(0, 1.12, -0.2), [0.14, 0.04, 0.12]); Rg.add(scalp);
    const sk = skinMat();
    const hand = (grp, x, poly, clench) => { const H = new THREE.Group(); H.position.set(x, -1.75, 0.35); grp.add(H); const palm = ellip(sk, V(), [0.2, 0.24, 0.09]); H.add(palm); const n = poly ? 6 : 5;
      for (let i = 0; i < n; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, i === 0 ? 0.12 : 0.2, 4, 8), sk); const thumb = i === 0; f.position.set(thumb ? -0.22 : -0.13 + (i - 1) * 0.075, thumb ? -0.02 : 0.32, 0); f.rotation.z = thumb ? 0.9 : 0; if (clench && !thumb) { f.rotation.x = -1.3; f.position.y = 0.2; f.position.z = 0.12; } H.add(f); }
      if (clench) { const ix = H.children[2], lt = H.children[5]; ix.rotation.set(-0.6, 0, -0.5); ix.position.set(-0.02, 0.26, 0.16); lt.rotation.set(-0.6, 0, 0.5); lt.position.set(0.12, 0.26, 0.16); }
      return H; };
    const hL = hand(g, -1.05, false, true), hR = hand(g, 1.45, true, false);
    S.lab('Trisomy 18 (Edwards)', V(-1.25, 1.2, 0), 0.04, 0.26, [-44, -10]);
    S.lab('Trisomy 13 (Patau)', V(1.25, 1.2, 0), 0.04, 0.26, [44, -10]);
    S.lab('Small jaw, prominent occiput, low-set ears', () => A.chin.position.clone().multiplyScalar(0.78).add(L.position), 0.26, 0.52, [-44, 10]);
    S.lab('Clenched hand, index over middle finger', () => hL.position, 0.3, 0.52, [-44, 10]);
    S.lab('Close-set small eyes, cleft lip', () => B.mouth.position.clone().multiplyScalar(0.78).add(Rg.position), 0.52, 0.78, [44, -10]);
    S.lab('Scalp defect (cutis aplasia)', V(1.25, 1.0, -0.15), 0.56, 0.78, [44, -20]);
    S.lab('Extra little finger (postaxial polydactyly)', () => hR.position.clone().add(V(0.25, 0.3, 0)), 0.56, 0.78, [44, 10]);
    return (t) => { L.scale.setScalar(0.78 * (1 + 0.04 * win(t, 0.26, 0.52))); Rg.scale.setScalar(0.78 * (1 + 0.04 * win(t, 0.52, 0.78))); };
  },
};
