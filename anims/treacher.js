/* ---------- 106. First arch syndromes: Treacher Collins and Pierre Robin */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e16';

export default {
  id: 'treacher', look: 'real', title: 'First arch syndromes: Treacher Collins syndrome and Robin sequence', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.5,
  cam: [3.0, 0.2, 4.4, 0, 0, 0], view: keyCam([[0, 3.2, 0.4, 4.2, 0, 0, 0], [0.22, 4.4, 0.0, 2.0, 0, -0.2, 0], [0.44, 3.0, 0.2, 4.4, 0, 0, 0], [0.66, 1.6, 0.0, 4.6, 0, -0.4, 0], [0.84, 4.2, -0.4, 2.6, 0, -0.6, 0], [1, 3.2, 0.4, 4.2, 0, 0, 0]]),
  steps: [
    [0, 'The first pharyngeal arch', 'The first arch, filled with neural crest mesenchyme, forms the maxilla, zygomatic bone, mandible, malleus and incus, and the muscles of mastication supplied by the mandibular nerve. Its maxillary and mandibular prominences shape the middle and lower face.'],
    [0.22, 'Treacher Collins syndrome', 'In mandibulofacial dysostosis, usually caused by mutations in TCOF1, too few neural crest cells survive to populate the first arch. The zygomatic bones and mandible are underdeveloped, and the eyes slant downward with notches in the lower lids.'],
    [0.44, 'Ears and hearing', 'The external ears are small or malformed and the middle ear ossicles abnormal, so conductive hearing loss is common. Intelligence is normal; hearing aids and staged reconstruction are needed.'],
    [0.66, 'Robin sequence', 'In the Robin sequence a small mandible, micrognathia, holds the tongue back and up, so it prevents the palatine shelves from meeting: a U-shaped cleft palate results. The displaced tongue, glossoptosis, can obstruct the airway.'],
    [0.84, 'Care of the airway', 'Babies are nursed prone or with an airway in the nose; some need mandibular distraction or a tracheostomy. The mandible often grows considerably in the first years of life.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const sk = M(0xe3a88e, { bump: 0.4 });
    const head = ellip(sk, V(0, 0.6, -0.3), [1.2, 1.4, 1.3]); g.add(head);
    const zyM = M(0xe3a88e, { bump: 0.4 }), zyL = ellip(zyM, V(-0.75, 0.25, 0.5), [0.35, 0.22, 0.3]), zyR = ellip(zyM, V(0.75, 0.25, 0.5), [0.35, 0.22, 0.3]); g.add(zyL, zyR);
    const md = ellip(sk, V(0, -0.85, 0.25), [0.75, 0.42, 0.65]); g.add(md);
    const nose = ellip(sk, V(0, 0.2, 1.0), [0.2, 0.3, 0.22]); g.add(nose);
    const eM = M(0xf6f4f0, { coat: 1 }), eL = ellip(eM, V(-0.42, 0.6, 0.92), [0.18, 0.09, 0.05]), eR = ellip(eM, V(0.42, 0.6, 0.92), [0.18, 0.09, 0.05]); g.add(eL, eR);
    const earM = M(0xd8957c, { bump: 0.5 }), ear = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 12, 40, Math.PI * 1.6), earM); ear.position.set(1.2, 0.4, -0.3); ear.rotation.set(0, Math.PI / 2, Math.PI * 0.6); g.add(ear);
    const tgM = M(0xc8606a, { bump: 0.6, fade: true }), tg = ellip(tgM, V(0, -0.35, 0.4), [0.35, 0.22, 0.45]); g.add(tg);
    const archM = M(0xf0c080, { op: 0.55, fade: true }), arch = ellip(archM, V(0, -0.4, 0.5), [1.0, 0.9, 0.6]); g.add(arch);
    S.lab('First arch territory', V(0.9, -0.4, 0.7), 0.02, 0.22, [44, 10]);
    S.lab('Underdeveloped zygomatic bones', V(0.75, 0.25, 0.8), 0.24, 0.44, [44, -10]);
    S.lab('Downslanting eyes', V(0.42, 0.6, 1.0), 0.26, 0.44, [44, -20]);
    S.lab('Small, malformed ear', V(1.25, 0.4, -0.2), 0.46, 0.66, [44, -10]);
    S.lab('Micrognathia', V(0, -1.1, 0.7), 0.68, 1, [44, 10]);
    S.lab('Tongue pushed back: airway obstruction', V(0, -0.35, 0.3), 0.7, 1, [-44, -10]);
    return (t) => {
      const tc = ss(t, 0.22, 0.32), rb = ss(t, 0.66, 0.76);
      setOp(archM, 1 - ss(t, 0.16, 0.22));
      const zs = 1 - 0.6 * tc; zyL.scale.set(0.35 * zs, 0.22 * zs, 0.3 * zs); zyR.scale.set(0.35 * zs, 0.22 * zs, 0.3 * zs);
      eL.rotation.z = -0.35 * tc; eR.rotation.z = 0.35 * tc;
      const ms = 1 - 0.35 * Math.max(tc * 0.6, rb); md.scale.set(0.75 * ms, 0.42 * ms, 0.65 * ms); md.position.z = 0.25 - 0.3 * rb;
      ear.scale.setScalar(1 - 0.5 * ss(t, 0.44, 0.52)); setOp(tgM, rb); tg.position.set(0, -0.3 + 0.15 * rb, 0.4 - 0.35 * rb);
    };
  },
};
