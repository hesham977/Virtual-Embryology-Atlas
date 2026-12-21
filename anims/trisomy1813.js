/* ---------- 179. Edwards and Patau syndromes */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e15';

export default {
  id: 'trisomy1813', look: 'real', title: 'Edwards syndrome (trisomy 18) and Patau syndrome (trisomy 13)', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 6.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.4, 6.0, 0, 0.2, 0], [0.26, -1.0, 0.4, 4.6, -1.2, 0.2, 0], [0.52, 1.0, 0.4, 4.6, 1.2, 0.2, 0], [0.78, 0.4, 0.4, 6.0, 0, 0.2, 0], [1, 0.4, 0.4, 6.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Severe autosomal trisomies', 'Apart from trisomy 21, only trisomies of chromosomes 18 and 13 are regularly seen in live-born babies. Both are usually caused by maternal non-disjunction, become more frequent with maternal age, and most affected pregnancies end in miscarriage.'],
    [0.26, 'Edwards syndrome (trisomy 18)', 'Babies are small, with a small jaw, prominent occiput, low-set ears, clenched fists with the index finger overlapping the middle finger, and rocker-bottom feet. Heart defects, especially ventricular septal defect, and kidney and gut malformations are common.'],
    [0.52, 'Patau syndrome (trisomy 13)', 'Trisomy 13 affects forebrain and midline face development: holoprosencephaly, small eyes or cyclopia, cleft lip and palate, scalp defects, postaxial polydactyly, heart defects and polycystic kidneys.'],
    [0.78, 'Outlook', 'Most infants with either trisomy die within the first year, although some, especially with mosaicism, survive longer with severe disability. Prenatal screening by cell-free DNA or ultrasound findings is followed by diagnostic testing, and families are supported with counselling and palliative or active care.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = (c = 0xe3a88e) => M(c, { bump: 0.4 });
    const L = new THREE.Group(); L.position.x = -1.2; g.add(L); const R = new THREE.Group(); R.position.x = 1.2; g.add(R);
    const hL = ellip(sk(), V(0, 0.5, -0.05), [0.55, 0.6, 0.62]), jL = ellip(sk(), V(0, 0.05, 0.25), [0.28, 0.15, 0.2]); L.add(hL, jL);
    const fist = ellip(sk(), V(0.25, -0.9, 0.3), [0.2, 0.16, 0.14]), idx = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.18, 4, 8), sk()); idx.position.set(0.25, -0.78, 0.45); idx.rotation.z = 0.8; L.add(fist, idx);
    const hR = ellip(sk(), V(0, 0.5, 0), [0.55, 0.62, 0.55]); R.add(hR);
    const cleft = ellip(M(0xa04848, {}), V(0.08, 0.15, 0.52), [0.04, 0.1, 0.03]); R.add(cleft);
    const eyes = [-1, 1].map(sd => { const m = ellip(M(0x302020, {}), V(sd * 0.12, 0.55, 0.52), [0.035, 0.025, 0.02]); R.add(m); return m; });
    const hand = ellip(sk(), V(0.2, -0.9, 0.3), [0.16, 0.2, 0.08]); R.add(hand);
    const fg = [...Array(6)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 4, 8), sk()); m.position.set(0.1 + i * 0.045, -0.65, 0.3); R.add(m); return m; });
    S.lab('Trisomy 18: small jaw, prominent occiput', V(-1.2, 0.05, 0.5), 0.26, 0.52, [-44, 10]);
    S.lab('Overlapping fingers', V(-0.95, -0.8, 0.5), 0.3, 0.52, [-44, 10]);
    S.lab('Trisomy 13: close-set eyes, cleft lip', V(1.25, 0.2, 0.6), 0.52, 0.78, [44, -10]);
    S.lab('Extra little finger (postaxial polydactyly)', V(1.55, -0.65, 0.35), 0.54, 0.78, [44, 10]);
    return (t) => {
      L.scale.setScalar(1 + 0.05 * win(t, 0.26, 0.52)); R.scale.setScalar(1 + 0.05 * win(t, 0.52, 0.78));
    };
  },
};
