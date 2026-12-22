/* ---------- 183. Trabeculation, compaction and left ventricular noncompaction */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e22';

export default {
  id: 'lvnc', look: 'real', title: 'Trabeculation and compaction of the ventricular wall', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [0.4, 0.6, 4.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 4.6, 0, 0, 0], [0.24, 1.2, 0.6, 3.6, 0, 0, 0], [0.5, 0.4, 0.6, 4.2, 0, 0, 0], [0.74, -1.2, 0.6, 3.8, 0, 0, 0], [1, 0.4, 0.6, 4.6, 0, 0, 0]]),
  steps: [
    [0, 'A spongy early wall', 'In the early ventricles, before coronary vessels exist, the myocardium forms a thin compact outer layer and a thick inner meshwork of trabeculae. Blood flowing between the trabeculae nourishes the muscle directly.'],
    [0.24, 'Compaction', 'From about week 8, as coronary arteries grow in, the trabecular layer compacts from the outside inward and from base to apex. The compact layer thickens, and the remaining trabeculae become the trabeculae carneae and papillary muscles.'],
    [0.5, 'Left ventricular noncompaction', 'If compaction stops early, the left ventricle keeps a thick spongy layer of prominent trabeculae with deep recesses and only a thin compact layer, called left ventricular noncompaction. It is often genetic and may occur with other heart defects.'],
    [0.74, 'Consequences', 'Some people have no symptoms, but others develop heart failure, arrhythmias, or clots forming in the recesses that can embolise. It is diagnosed by echocardiography or cardiac MRI, by measuring the ratio of noncompacted to compacted layers.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const outerM = M(0x8e2430, { bump: 0.6, coat: 0.6, side: THREE.DoubleSide }), outer = new THREE.Mesh(new THREE.SphereGeometry(1.2, 40, 20, Math.PI, Math.PI, 0, Math.PI), outerM); outer.scale.set(0.85, 1.25, 0.85); g.add(outer);
    const trM = M(0xa83a46, { bump: 0.8 }), tr = [...Array(70)].map((_, i) => { const a = Math.PI * (0.05 + 0.9 * ((i * 0.618) % 1)), y = -1.2 + (i / 70) * 2.3; const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.4, 6), trM); const r = 0.95 * Math.sqrt(Math.max(0.05, 1 - (y / 1.45) ** 2)); m.position.set(Math.cos(a) * r * 0.85, y, -Math.sin(a) * r * 0.85); m.lookAt(0, y, 0); m.rotateX(Math.PI / 2); g.add(m); m.userData = { a, y, r }; return m; });
    S.lab('Compact layer', V(0.95, 0.3, 0.2), 0.02, 1, [44, -10]);
    S.lab('Trabeculae', V(0.5, -0.2, 0.5), 0.02, 0.24, [44, 10]);
    S.lab('Thin compact layer, deep recesses', V(0.5, -0.2, 0.5), 0.52, 1, [44, 10]);
    return (t) => {
      const c = ss(t, 0.24, 0.44) * (1 - ss(t, 0.5, 0.6)); outer.scale.set(0.85 * (1 + 0.08 * c), 1.25, 0.85 * (1 + 0.08 * c));
      tr.forEach(m => { const L = lerp(1, 0.25, c) * (1 + 0.3 * ss(t, 0.5, 0.6)); m.scale.set(1, L, 1); const rr = m.userData.r * (1 - 0.15 * (1 - c)); m.position.set(Math.cos(m.userData.a) * rr * 0.85, m.userData.y, -Math.sin(m.userData.a) * rr * 0.85); });
    };
  },
};
