/* ---------- 106. First arch syndromes: Treacher Collins and Pierre Robin */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e16';
import { face } from './_kit.js?v=e16';

export default {
  id: 'treacher', look: 'real', title: 'First arch syndromes: Treacher Collins syndrome and Robin sequence', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.5,
  cam: [1.6, 0.3, 5.6, 0, 0.1, 0], view: keyCam([[0, 1.6, 0.3, 5.8, 0, 0.1, 0], [0.22, 2.0, 0.4, 4.2, 0, 0.3, 0], [0.44, 3.2, 0.3, 4.2, 0, 0.2, 0], [0.66, 2.8, -0.4, 4.6, 0, -0.4, 0], [0.84, 3.6, -0.6, 3.6, 0, -0.5, 0], [1, 1.6, 0.3, 5.8, 0, 0.1, 0]]),
  steps: [
    [0, 'The first pharyngeal arch', 'The first arch, filled with neural crest mesenchyme, forms the maxilla, zygomatic bone, mandible, malleus and incus, and the muscles of mastication supplied by the mandibular nerve. Its maxillary and mandibular prominences shape the middle and lower face.'],
    [0.22, 'Treacher Collins syndrome', 'In mandibulofacial dysostosis, usually caused by mutations in TCOF1, too few neural crest cells survive to populate the first arch. The zygomatic bones and mandible are underdeveloped, and the eyes slant downward with notches in the lower lids.'],
    [0.44, 'Ears and hearing', 'The external ears are small or malformed and the middle ear ossicles abnormal, so conductive hearing loss is common. Intelligence is normal; hearing aids and staged reconstruction are needed.'],
    [0.66, 'Robin sequence', 'In the Robin sequence a small mandible, micrognathia, holds the tongue back and up, so it prevents the palatine shelves from meeting: a U-shaped cleft palate results. The displaced tongue, glossoptosis, can obstruct the airway.'],
    [0.84, 'Care of the airway', 'Babies are nursed prone or with an airway in the nose; some need mandibular distraction or a tracheostomy. The mandible often grows considerably in the first years of life.'],
  ],
  build(S) {
    const g = S.root;
    const F = face(g, {}); F.G.scale.setScalar(1.45); F.G.position.y = 0.1;
    const W = (o) => o.getWorldPosition(V()), L = (v) => F.G.localToWorld(F.surf(v));
    const archM = M(0xf0c080, { op: 0.45, fade: true, em: 0xa06020, emI: 0.3 }), arch = ellip(archM, V(0, -0.45, 0.55), [1.05, 0.7, 0.75]); g.add(arch);
    const tgM = M(0xc8606a, { bump: 0.4, fade: true }), tg = ellip(tgM, V(0, -0.5, 1.1), [0.16, 0.06, 0.14]); g.add(tg);
    S.lab('First arch territory', () => L(V(0.6, -0.5, 0.7)), 0.02, 0.22, [44, 10]);
    S.lab('Underdeveloped zygomatic bones', () => L(V(0.62, 0.08, 0.78)), 0.24, 0.44, [44, -10]);
    S.lab('Downslanting eyes', () => W(F.eyes[1]), 0.26, 0.44, [44, -20]);
    S.lab('Small, malformed ear', () => W(F.ears[1]), 0.46, 0.66, [44, -10]);
    S.lab('Micrognathia', () => W(F.chin), 0.68, 1, [44, 10]);
    S.lab('Tongue pushed back: airway obstruction', () => tg.position, 0.7, 1, [-44, -10]);
    let lk = '';
    return (t) => {
      const tc = ss(t, 0.22, 0.32), rb = ss(t, 0.66, 0.76);
      setOp(archM, 0.45 * (1 - ss(t, 0.16, 0.22)));
      const jw = 1 - 0.18 * tc - 0.17 * rb, zg = 1 - 1.1 * tc, key = jw.toFixed(2) + zg.toFixed(2);
      if (key !== lk) { lk = key; F.set({ jawL: jw, jawR: jw, zyg: zg }); }
      F.eyes.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * 0.28 * tc; });
      F.ears.forEach(e => e.scale.setScalar(1 - 0.55 * ss(t, 0.44, 0.52)));
      setOp(tgM, rb); tg.position.set(0, -0.48 + 0.08 * rb, lerp(1.1, 0.7, rb));
      F.G.rotation.y = lerp(0, 0.6, ss(t, 0.4, 0.5)) * (1 - ss(t, 0.62, 0.7));
    };
  },
};
