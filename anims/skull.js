/* ---------- 144. Development of the skull */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e29';

export default {
  id: 'skull', look: 'real', title: 'Development of the skull: neurocranium and viscerocranium', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.8,
  cam: [4.32, 1.35, 5.94, 0, 0.3, 0], view: keyCam([[0.0, 4.32, 1.35, 5.94, 0.0, 0.3, 0.0], [0.22, 3.51, -1.62, 4.86, 0.0, -0.3, 0.0], [0.44, 0.81, 6.21, 1.62, 0.0, 0.6, 0.0], [0.66, 0.54, 0.27, 6.75, 0.0, -0.2, 0.0], [1, 3.2, 1.0, 4.4, 0, 0.3, 0]]),
  steps: [
    [0, 'Two parts of the skull', 'The skull develops in two parts: the neurocranium, which encloses the brain, and the viscerocranium, the skeleton of the face. Its mesenchyme comes from neural crest cells in front and paraxial mesoderm behind.'],
    [0.22, 'The cartilaginous base', 'The base of the skull forms first in cartilage, the chondrocranium, from several pairs of cartilages around the notochord, pituitary and sense organs. It is later replaced by bone through endochondral ossification, forming the occipital, sphenoid and ethmoid bones and the petrous temporal bone.'],
    [0.44, 'The membranous vault', 'The flat bones of the vault, the frontal and parietal bones and the squamous parts of the occipital and temporal bones, ossify directly in membrane from spicules radiating out from centres. At birth they are separated by fibrous sutures and fontanelles, which let the head mould during delivery and the brain grow.'],
    [0.66, 'The viscerocranium', 'The face forms from the first two pharyngeal arches. The maxilla, zygomatic and squamous temporal bones and the mandible form in membrane around arch cartilages, while the cartilages themselves contribute to the ear ossicles and the styloid process.'],
    [0.84, 'Growth after birth', 'At birth the face is small compared with the vault. It enlarges with the growth of the paranasal sinuses and the eruption of the teeth. The posterior fontanelle closes by about 3 months and the anterior fontanelle by about 18 months.'],
  ],
  build(S) {
    const g = S.root, D = 44, bone = (c = 0xd8cbb4) => M(c, { rough: 0.55, bump: 0.5, fade: true });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.25, 32), bone(0x9ab8d8)); base.position.y = -0.4; g.add(base);
    base.scale.set(0.88, 1, 1.0);
    // vault plates: two frontals, two parietals, occipital squama, with open sutures between them
    const plate = (p0, pl, t0, tl) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24, Math.PI * p0, Math.PI * pl, Math.PI * t0, Math.PI * tl), M(0xd8cbb4, { rough: 0.55, bump: 0.5, fade: true, side: THREE.DoubleSide })); m.position.y = -0.25; g.add(m); return m; };
    const vault = [plate(0.04, 0.44, 0.06, 0.45), plate(0.52, 0.44, 0.06, 0.45), plate(1.03, 0.45, 0.03, 0.4), plate(1.52, 0.45, 0.03, 0.4), plate(1.08, 0.84, 0.45, 0.1)];
    const face = new THREE.Group(), faM = bone(); face.position.set(0, -0.6, 0.72); g.add(face);
    face.add(ellip(faM, V(0, -0.12, 0.42), [0.36, 0.26, 0.24]), ellip(faM, V(0, 0.14, 0.52), [0.1, 0.18, 0.1]), ...[-1, 1].map(sd => ellip(faM, V(sd * 0.45, 0.02, 0.32), [0.2, 0.15, 0.16])));
    const mdM = bone(), mand = tube([V(-0.62, 0.1, -0.5), V(-0.64, -0.4, -0.35), V(-0.4, -0.6, 0.25), V(0, -0.64, 0.5), V(0.4, -0.6, 0.25), V(0.64, -0.4, -0.35), V(0.62, 0.1, -0.5)], 0.09, mdM, 60); face.add(mand);
    const fM = M(0xd8b8b0, { op: 0.8, fade: true }), font = ellip(fM, V(0, 0.98, 0.1), [0.24, 0.05, 0.3]); g.add(font);
    S.lab('Neurocranium: around the brain', V(0.7, 0.5, 0.5), 0.02, 0.18, [44, -10]);
    S.lab('Viscerocranium: the face', V(0.3, -0.72, 1.15), 0.04, 0.18, [44, 10]);
    S.lab('Chondrocranium (skull base)', V(0.9, -0.4, 0.3), 0.22, 0.44, [44, 10]);
    S.lab('Membrane bones of the vault', V(0.6, 0.55, 0.45), 0.44, 0.66, [44, -10]);
    S.lab('Anterior fontanelle', V(0, 1.02, 0.1), 0.48, 1, [-44, -10]);
    S.lab('Viscerocranium: face and jaws', V(0.3, -0.7, 1.15), 0.66, 0.84, [44, 10]);
    return (t) => {
      const all = 1 - ss(t, 0.16, 0.22); setOp(base.material, Math.max(ss(t, 0.18, 0.26), all)); base.material.color.set(t > 0.36 || t < 0.02 ? 0xd8cbb4 : 0x9ab8d8);
      const v = ss(t, 0.42, 0.56); vault.forEach(m => { setOp(m.material, Math.max(v, all)); m.scale.set(1.05, 1.2, 1.25); });
      const f = ss(t, 0.62, 0.74) * (1 + 0.25 * ss(t, 0.84, 0.94)); face.scale.setScalar(Math.max(all, 0.8 * f) + 0.01); setOp(faM, Math.max(ss(t, 0.62, 0.68), all)); setOp(mdM, Math.max(ss(t, 0.64, 0.7), all));
      setOp(fM, ss(t, 0.46, 0.52) * (1 - ss(t, 0.9, 0.98)) * 0.8);
    };
  },
};
