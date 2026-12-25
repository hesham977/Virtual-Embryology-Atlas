/* ---------- 165. Endochondral ossification and osteogenesis imperfecta */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e26';
import { longBoneGeo } from './_kit.js?v=e26';

export default {
  id: 'ossification', look: 'real', title: 'Bone formation in a long bone and osteogenesis imperfecta', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.62,
  cam: [0.4, 0.2, 5.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.2, 5.4, 0, 0, 0], [0.2, 1.4, 0.2, 4.0, 0, 0, 0], [0.4, 1.6, 0.8, 3.6, 0, 1.0, 0], [0.62, 0.4, 0.2, 5.0, 0, 0, 0], [0.82, 0.4, 0.2, 5.4, 0, 0, 0], [1, 0.4, 0.2, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'A cartilage model', 'Long bones of the limbs form by endochondral ossification. Mesenchyme condenses and differentiates into chondrocytes, which make a hyaline cartilage model of the future bone in week 6.'],
    [0.2, 'The primary ossification centre', 'By week 8, the cartilage cells in the middle of the shaft enlarge and die, a collar of bone forms around the shaft, and blood vessels invade the centre bringing osteoblasts. Bone spreads from this primary centre toward both ends.'],
    [0.4, 'Secondary centres and growth plates', 'Secondary ossification centres appear in the ends of the bone, the epiphyses, mostly after birth. Between them and the shaft, a plate of cartilage, the growth plate, keeps producing cartilage that is replaced by bone, lengthening the bone until it fuses after puberty.'],
    [0.62, 'Membrane bone', 'By contrast, the flat bones of the skull vault and the clavicle form by intramembranous ossification, directly in mesenchyme without a cartilage stage.'],
    [0.82, 'Osteogenesis imperfecta', 'In osteogenesis imperfecta, mutations in the genes for type I collagen make bone matrix weak. Bones fracture easily, even before birth in severe forms, and there may be blue sclerae, hearing loss and dental problems. Bisphosphonates reduce fractures.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const cM = M(0xa8c4e4, { coat: 1, rough: 0.25, side: THREE.DoubleSide }), shaft = new THREE.Mesh(longBoneGeo(3.2, { r: 0.3, e: 1.65, cut: 1.4 }), cM); shaft.rotation.y = -0.5; g.add(shaft);
    const inM = M(0x8aa8cc, { rough: 0.6, bump: 0.8, side: THREE.DoubleSide }), inner = new THREE.Mesh(longBoneGeo(3.16, { r: 0.285, e: 1.65, cut: 1.4 }), inM); inner.rotation.y = -0.5; inner.scale.setScalar(0.985); g.add(inner);
    const bM = M(0xeadfcf, { rough: 0.55, bump: 0.6 }), bone = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.305, 1, 40, 1, true, -0.2, Math.PI * 2 - 1.4), bM); bone.material.side = THREE.DoubleSide; bone.rotation.y = -0.5; g.add(bone);
    const sec = [-1, 1].map(sd => { const m = ellip(M(0xeadfcf, { rough: 0.55, bump: 0.6 }), V(0, sd * 1.32, 0), [0.01, 0.01, 0.01]); g.add(m); return m; });
    const gp = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 40), M(0x60a8f0, { em: 0x3070c0, emI: 0.6, fade: true })); m.position.y = sd * 1.06; g.add(m); return m; });
    const vM = M(0xc0302e, { fade: true }), ves = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8), vM); ves.rotation.z = Math.PI / 2; ves.position.set(0.3, 0, 0); g.add(ves);
    const frM = M(0x302020, { fade: true }), fr = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.03, 0.7), frM); fr.rotation.z = 0.3; fr.position.y = 0.3; g.add(fr);
    S.lab('Hyaline cartilage model', V(0.3, 0.6, 0.3), 0.02, 0.2, [44, -10]);
    S.lab('Primary ossification centre', V(0.3, 0, 0.3), 0.2, 0.4, [44, 0]);
    S.lab('Blood vessel invades', V(0.6, 0, 0), 0.22, 0.4, [44, 20]);
    S.lab('Secondary centre (epiphysis)', V(0.3, 1.4, 0.3), 0.42, 0.62, [44, -10]);
    S.lab('Growth plate', V(0.33, 1.12, 0.2), 0.42, 0.82, [44, 10]);
    S.lab('Fracture in fragile bone', V(0.35, 0.3, 0.3), 0.84, 1, [44, -10]);
    return (t) => {
      const p = ss(t, 0.2, 0.5), sc = ss(t, 0.42, 0.56);
      bone.scale.set(1, Math.max(0.01, lerp(0.01, 2.2, p)), 1); bone.visible = p > 0.01; setOp(vM, win(t, 0.2, 0.42));
      sec.forEach(m => m.scale.set(0.35 * sc + 0.01, 0.26 * sc + 0.01, 0.35 * sc + 0.01)); gp.forEach(m => setOp(m.material, ss(t, 0.42, 0.48)));
      g.scale.y = 1 + 0.15 * ss(t, 0.48, 0.62); setOp(frM, ss(t, 0.84, 0.88)); bM.color.set(t > 0.82 ? 0xe8e4e0 : 0xeadfcf);
    };
  },
};
