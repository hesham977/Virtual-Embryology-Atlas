/* ---------- 144. Development of the skull */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e17';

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
    const vault = []; [[0.5, 0.5, 0.9], [-0.55, 0.55, 0.0], [0.55, 0.55, 0.0], [0, 0.3, -1.1]].forEach(([x, y, z], i) => { const m = ellip(bone(), V(x * 0.95, y + 0.45, z * 0.75), [0.75, 0.8, 0.75]); m.userData.i = i; g.add(m); vault.push(m); });
    const face = ellip(bone(0xd8cbb4), V(0, -0.8, 1.0), [0.6, 0.55, 0.4]); g.add(face);
    const mand = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 10, 30, Math.PI), bone()); mand.rotation.x = Math.PI / 2; mand.rotation.z = Math.PI; mand.position.set(0, -1.35, 0.6); g.add(mand);
    const fM = M(0xd8b8b0, { op: 0.8, fade: true }), font = ellip(fM, V(0, 1.25, 0.35), [0.25, 0.05, 0.3]); g.add(font);
    S.lab('Chondrocranium (skull base)', V(0.9, -0.4, 0.3), 0.22, 0.44, [44, 10]);
    S.lab('Membrane bones of the vault', V(0.6, 0.9, 0.5), 0.44, 0.66, [44, -10]);
    S.lab('Anterior fontanelle', V(0, 1.3, 0.4), 0.48, 1, [-44, -10]);
    S.lab('Viscerocranium: face and jaws', V(0.4, -1.0, 1.2), 0.66, 0.84, [44, 10]);
    return (t) => {
      setOp(base.material, ss(t, 0.18, 0.26)); base.material.color.set(t > 0.36 ? 0xd8cbb4 : 0x9ab8d8);
      const v = ss(t, 0.42, 0.56); vault.forEach(m => { setOp(m.material, v); m.scale.set(lerp(0.3, 0.55, v), lerp(0.3, 0.6, v), lerp(0.3, 0.55, v)); });
      const f = ss(t, 0.62, 0.74) * (1 + 0.25 * ss(t, 0.84, 0.94)); face.scale.set(0.6 * f + 0.01, 0.55 * f + 0.01, 0.4 * f + 0.01); setOp(face.material, ss(t, 0.62, 0.68)); setOp(mand.material, ss(t, 0.64, 0.7));
      setOp(fM, ss(t, 0.46, 0.52) * (1 - ss(t, 0.9, 0.98)) * 0.8);
    };
  },
};
