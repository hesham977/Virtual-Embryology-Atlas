/* ---------- 148. Paranasal sinuses and the nasolacrimal duct */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';

export default {
  id: 'sinuses', look: 'real', title: 'Paranasal sinuses and the nasolacrimal duct', ch: 'Systemic embryology', sys: 'Head and neck', dur: 42, poster: 0.62,
  cam: [0.4, 0.2, 5.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.2, 5.4, 0, 0, 0], [0.26, 2.6, 0.2, 4.4, 0, 0, 0], [0.5, 0.4, 0.4, 5.0, 0, 0, 0], [0.74, 1.6, 0.4, 3.6, 0.5, 0.3, 0.6], [1, 0.4, 0.2, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'Outpocketings of the nasal cavity', 'The paranasal sinuses begin late in fetal life as small diverticula of the lateral nasal wall that extend into the surrounding bones: the maxilla, ethmoid, frontal and sphenoid.'],
    [0.26, 'Small at birth', 'At birth only the maxillary sinuses and ethmoidal air cells are present, and they are tiny. The frontal and sphenoid sinuses become visible on X-ray only in childhood.'],
    [0.5, 'Growth with the face', 'The sinuses enlarge greatly during childhood and especially at puberty, together with the eruption of the permanent teeth, and are largely responsible for the change in shape of the face and the adult quality of the voice.'],
    [0.74, 'The nasolacrimal duct', 'The nasolacrimal duct forms from a solid ectodermal cord buried in the groove between the lateral nasal and maxillary processes. It canalises late, and its lower end is often still closed by a thin membrane at birth, causing a watery, sticky eye that usually opens by itself in the first year.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const face = ellip(M(0xe3a88e, { bump: 0.4, op: 0.25, fade: true }), V(0, 0, 0), [1.2, 1.5, 1.1]); g.add(face);
    const nose = ellip(M(0xd89a8a, { bump: 0.4 }), V(0, -0.3, 0.6), [0.18, 0.6, 0.45]); g.add(nose);
    const sM = (c) => M(c, { op: 0.75, fade: true, coat: 1 });
    const max = [-1, 1].map(sd => { const m = ellip(sM(0x8ab8e0), V(sd * 0.48, -0.35, 0.4), [0.3, 0.32, 0.3]); g.add(m); return m; });
    const eth = [-1, 1].map(sd => { const m = ellip(sM(0xa8d0a0), V(sd * 0.18, 0.15, 0.4), [0.1, 0.2, 0.3]); g.add(m); return m; });
    const fr = [-1, 1].map(sd => { const m = ellip(sM(0xe0c070), V(sd * 0.25, 0.75, 0.75), [0.22, 0.2, 0.12]); g.add(m); return m; });
    const sph = ellip(sM(0xd0a0d0), V(0, 0.15, -0.2), [0.28, 0.2, 0.22]); g.add(sph);
    const eye = [-1, 1].map(sd => { const m = ellip(M(0xf4f4f0, { coat: 1 }), V(sd * 0.5, 0.25, 0.8), [0.2, 0.2, 0.2]); g.add(m); return m; });
    const nlM = M(0x80c0ff, { em: 0x4080c0, emI: 0.4, fade: true }), nl = tube([V(0.36, 0.2, 0.95), V(0.3, -0.1, 0.85), V(0.22, -0.55, 0.65)], 0.03, nlM, 16); g.add(nl);
    S.lab('Maxillary sinus', V(0.55, -0.35, 0.6), 0.02, 1, [44, 10]);
    S.lab('Ethmoidal air cells', V(0.2, 0.15, 0.6), 0.02, 0.74, [44, -10]);
    S.lab('Frontal sinus', V(0.3, 0.8, 0.8), 0.5, 0.74, [44, -10]);
    S.lab('Sphenoid sinus', V(0, 0.15, -0.3), 0.5, 0.74, [-44, -10]);
    S.lab('Nasolacrimal duct', V(0.3, -0.1, 0.9), 0.76, 1, [44, 0]);
    return (t) => {
      setOp(face.material, 0.22); const b = ss(t, 0.02, 0.2), gr = ss(t, 0.5, 0.7);
      max.forEach(m => m.scale.set(lerp(0.05, 0.3, b * 0.4 + 0.6 * gr), lerp(0.05, 0.32, b * 0.4 + 0.6 * gr), lerp(0.05, 0.3, b * 0.4 + 0.6 * gr)));
      eth.forEach(m => m.scale.set(0.1, 0.2, 0.3).multiplyScalar(lerp(0.15, 1, b * 0.5 + 0.5 * gr)));
      fr.forEach(m => { m.scale.set(0.22 * gr + 0.005, 0.2 * gr + 0.005, 0.12 * gr + 0.005); }); sph.scale.set(0.28 * gr + 0.005, 0.2 * gr + 0.005, 0.22 * gr + 0.005);
      setOp(nlM, ss(t, 0.74, 0.8)); face.scale.set(1.2, lerp(1.4, 1.6, gr), 1.1);
    };
  },
};
