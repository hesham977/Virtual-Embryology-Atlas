/* ---------- 73. Pharyngeal pouch derivatives and DiGeorge syndrome */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e13';

export default {
  id: 'digeorge', look: 'real', title: 'Pharyngeal pouches, thymus and parathyroids: DiGeorge syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 46, poster: 0.36,
  cam: [0.4, 0.6, 7.6, 0, 0, 0], view: keyCam([[0, 0.4, 1.0, 7.0, 0, 0.8, 0], [0.2, 2.0, 0.6, 6.4, 0, 0.2, 0], [0.38, 0.4, 0.2, 7.8, 0, -0.6, 0], [0.56, -1.4, 0.6, 7.4, 0, -0.4, 0], [0.76, 0.8, 0.4, 7.8, 0, -0.6, 0], [1, 0.4, 0.8, 7.6, 0, 0.0, 0]]),
  steps: [
    [0, 'Four pharyngeal pouches', 'The endoderm of the pharynx forms four pairs of pouches between the pharyngeal arches. The first pouch forms the tympanic cavity and auditory tube; the second gives the lining of the palatine tonsil.'],
    [0.2, 'Third and fourth pouches', 'The third pouch has a dorsal part that becomes the inferior parathyroid gland and a ventral part that becomes the thymus. The fourth pouch gives the superior parathyroid gland, and the ultimopharyngeal body contributes the C cells of the thyroid.'],
    [0.38, 'Migration', 'The thymus migrates down into the superior mediastinum, pulling the inferior parathyroid with it, so that the third-pouch gland ends up below the fourth-pouch gland. This explains why the parathyroids are named in the reverse order of their pouches, and why they can be found ectopically, even in the thymus.'],
    [0.56, 'DiGeorge syndrome', 'In the 22q11.2 deletion syndrome the third and fourth pouches develop poorly, together with neural crest derivatives. The thymus may be absent or small, causing T-cell deficiency and infections, and the parathyroids are absent, causing hypocalcaemia and tetany in the newborn.'],
    [0.76, 'Heart and face', 'Because neural crest cells are also affected, conotruncal heart defects are common: interrupted aortic arch, truncus arteriosus and tetralogy of Fallot. The face shows small jaw, low-set ears and a short philtrum, and cleft palate and learning difficulties are frequent.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ph = tube([V(0, 2.4, -0.2), V(0, 0.8, -0.2), V(0, -0.6, -0.25)], 0.55, M(0xe2b48c, { bump: 0.4, op: 0.75 }), 30); g.add(ph);
    const pM = M(0xe2b48c, { bump: 0.4 }), pouches = []; [2.0, 1.4, 0.8, 0.25].forEach((y, i) => { [-1, 1].forEach(sd => { const p = ellip(pM, V(sd * 0.75, y, -0.2), [0.35, 0.16, 0.22]); g.add(p); pouches.push(p); }); });
    const thM = M(0xe8d2b8, { bump: 0.7, fade: true }), thyM = M(0xb03a3a, { bump: 0.6 });
    const thy = [ellip(thyM, V(-0.45, -0.9, 0.35), [0.28, 0.5, 0.25]), ellip(thyM, V(0.45, -0.9, 0.35), [0.28, 0.5, 0.25])]; thy.forEach(m => g.add(m));
    const thymus = [ellip(thM, V(), [0.3, 0.6, 0.25]), ellip(thM, V(), [0.3, 0.6, 0.25])]; thymus.forEach(m => g.add(m));
    const iM = M(0xe6b23a, { bump: 0.4, fade: true }), sM = M(0xd89a3a, { bump: 0.4, fade: true });
    const inf = [ellip(iM, V(), [0.1, 0.1, 0.1]), ellip(iM, V(), [0.1, 0.1, 0.1])], sup = [ellip(sM, V(), [0.1, 0.1, 0.1]), ellip(sM, V(), [0.1, 0.1, 0.1])]; [...inf, ...sup].forEach(m => g.add(m));
    const htM = M(0x9c3438, { bump: 0.5, fade: true }), ht = ellip(htM, V(0, -3.2, 0.3), [0.7, 0.75, 0.6]); g.add(ht);
    S.lab('Pouch 1: middle ear', V(-0.9, 2.0, 0), 0.02, 0.2, [-44, -10]);
    S.lab('Pouch 2: palatine tonsil', V(-0.9, 1.4, 0), 0.02, 0.2, [-44, 0]);
    S.lab('Pouch 3: thymus and inferior parathyroid', V(-0.9, 0.8, 0), 0.2, 0.38, [-44, 0]);
    S.lab('Pouch 4: superior parathyroid', V(-0.9, 0.25, 0), 0.2, 0.38, [-44, 10]);
    S.lab('Thyroid', V(0.5, -0.8, 0.6), 0.3, 0.56, [44, -10]);
    S.lab('Thymus descends to the mediastinum', V(0.4, -2.4, 0.5), 0.4, 0.56, [44, 10]);
    S.lab('Inferior parathyroid ends lowest', V(-0.55, -1.35, 0.2), 0.44, 0.56, [-44, 10]);
    S.lab('Absent thymus and parathyroids', V(0, -1.6, 0.5), 0.6, 0.76, [44, 0]);
    S.lab('Conotruncal heart defect', V(0.5, -3.2, 0.7), 0.78, 1, [44, 0]);
    return (t) => {
      const mig = ss(t, 0.38, 0.52), dg = ss(t, 0.56, 0.62), sh = ss(t, 0.2, 0.26);
      [-1, 1].forEach((sd, i) => {
        const p3 = V(sd * 0.95, 0.8, -0.1), p4 = V(sd * 0.95, 0.25, -0.1);
        thymus[i].position.copy(p3.clone().lerp(V(sd * 0.3, -2.3, 0.4), mig)); thymus[i].scale.set(0.3 * sh, lerp(0.3, 0.7, mig) * sh, 0.25 * sh);
        inf[i].position.copy(p3.clone().add(V(0, 0.1, -0.2)).lerp(V(sd * 0.48, -1.3, 0.12), mig));
        sup[i].position.copy(p4.clone().lerp(V(sd * 0.48, -0.55, 0.12), mig));
      });
      setOp(thM, sh * (1 - 0.85 * dg)); setOp(iM, sh * (1 - dg)); setOp(sM, sh * (1 - dg)); setOp(htM, ss(t, 0.76, 0.8));
    };
  },
};
