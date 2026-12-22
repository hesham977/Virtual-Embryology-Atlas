/* ---------- 209. Epidermolysis bullosa */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e22';

export default {
  id: 'eb', look: 'real', title: 'Epidermolysis bullosa: the layers that hold skin together', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [2.6, 1.0, 4.4, 0, 0, 0], view: keyCam([[0, 2.6, 1.0, 4.4, 0, 0, 0], [0.24, 2.2, 0.6, 3.2, 0, 0.3, 0], [0.5, 2.2, 0.6, 3.2, 0, 0.0, 0], [0.74, 2.2, 0.6, 3.2, 0, -0.3, 0], [1, 2.6, 1.0, 4.4, 0, 0, 0]]),
  steps: [
    [0, 'Anchoring the epidermis', 'As the epidermis forms, its basal layer is fixed to the dermis by a basement membrane zone: hemidesmosomes in the basal cells, anchoring filaments containing laminin-332, and anchoring fibrils of type VII collagen reaching into the dermis.'],
    [0.24, 'Epidermolysis bullosa simplex', 'Mutations in keratins 5 or 14 weaken the basal cells themselves, which split under friction, causing blisters within the epidermis that heal without scarring.'],
    [0.5, 'Junctional EB', 'Defects in laminin-332 or other hemidesmosome proteins cause separation within the basement membrane. Severe forms cause widespread blistering from birth, affecting the mouth and airway, and can be fatal in infancy.'],
    [0.74, 'Dystrophic EB', 'Mutations in type VII collagen cause splitting below the basement membrane. Blisters heal with scarring, fusing fingers and toes and narrowing the oesophagus, and there is a high risk of skin cancer. Care centres on gentle handling, wound dressings and nutrition; gene therapy has begun to repair wounds.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const der = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 1.6), M(0xe8c0b0, { bump: 0.9 })); der.position.y = -0.8; g.add(der);
    const epi = new THREE.Group(); g.add(epi);
    const bas = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 1.6), M(0xd89a88, { bump: 0.6 })); bas.position.y = 0.0; epi.add(bas);
    const up = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 1.6), M(0xe8b8a0, { bump: 0.6 })); up.position.y = 0.35; epi.add(up);
    const bmM = M(0xf0d040, { em: 0xc0a020, emI: 0.6 }), bm = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.04, 1.6), bmM); bm.position.y = -0.12; g.add(bm);
    const fl = [...Array(16)].map((_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.25, 4), M(0x80c0ff, { em: 0x4080c0, emI: 0.5 })); m.position.set(-1.5 + i * 0.2, -0.25, 0.3 * Math.sin(i)); g.add(m); return m; });
    const blM = M(0xf4eedd, { op: 0.75, fade: true, coat: 1 }), bl = ellip(blM, V(0, 0, 0), [0.55, 0.15, 0.45]); g.add(bl);
    S.lab('Basal keratinocytes', V(1.6, 0.0, 0.85), 0.02, 0.24, [44, 0]);
    S.lab('Basement membrane', V(1.6, -0.12, 0.85), 0.02, 1, [44, 10]);
    S.lab('Anchoring fibrils (collagen VII)', V(1.4, -0.3, 0.85), 0.02, 0.24, [44, 20]);
    S.lab('Split in the basal cells (simplex)', V(0, 0.1, 0.5), 0.26, 0.5, [44, -10]);
    S.lab('Split in the basement membrane (junctional)', V(0, -0.1, 0.5), 0.52, 0.74, [44, -10]);
    S.lab('Split below it (dystrophic)', V(0, -0.25, 0.5), 0.76, 1, [44, -10]);
    return (t) => {
      const ph = t < 0.24 ? -1 : t < 0.5 ? 0 : t < 0.74 ? 1 : 2, local = ph < 0 ? 0 : win(t, [0.24, 0.5, 0.74][ph], [0.5, 0.74, 1][ph]);
      const yb = [0.02, -0.11, -0.28][Math.max(0, ph)]; bl.position.y = yb; bl.scale.set(0.55, 0.15 * local + 0.001, 0.45); setOp(blM, 0.75 * local);
      epi.position.y = 0.2 * local * (ph >= 0 ? 1 : 0); bm.position.y = -0.12 + (ph === 2 ? 0.2 * local : 0);
    };
  },
};
