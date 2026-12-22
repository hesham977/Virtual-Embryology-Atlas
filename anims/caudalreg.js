/* ---------- 88. Caudal regression and sirenomelia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e21';
import { skinMat, torso } from './_kit.js?v=e21';

export default {
  id: 'caudalreg', look: 'real', title: 'Caudal regression syndrome and sirenomelia', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.72,
  cam: [3.6, 0.2, 5.0, 0, -0.6, 0], view: keyCam([[0, 4.0, 0.4, 4.6, 0, -0.4, 0], [0.24, 3.2, -0.4, 4.4, 0, -1.0, 0], [0.48, 4.4, 0.2, 5.0, 0, -0.8, 0], [0.72, 0.8, 0.4, 6.4, 0, -1.4, 0], [1, 3.6, 0.4, 5.4, 0, -0.8, 0]]),
  steps: [
    [0, 'The caudal eminence', 'The lowest part of the body, including the sacrum, the lower spinal cord and much of the lower limbs and urogenital system, develops from caudal mesoderm, the remnant of the primitive streak in the tail region.'],
    [0.24, 'Caudal regression', 'If too little caudal mesoderm forms, the lower vertebrae fail to develop. The sacrum and lower lumbar vertebrae may be partly or completely absent, the buttocks are flat, and the legs are small and weak. Bladder and bowel control are affected because the sacral nerves are missing.'],
    [0.48, 'Maternal diabetes', 'Caudal regression is strongly associated with poorly controlled diabetes in the mother. Renal and anorectal anomalies often occur with it, because their tissues come from the same region.'],
    [0.72, 'Sirenomelia', 'The most severe form is sirenomelia, in which the lower limbs are fused into a single limb, the mermaid malformation. It is usually accompanied by renal agenesis and other severe anomalies, and is generally fatal. A single large umbilical artery that diverts blood away from the caudal region is often present.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const bone = M(0xeadfcf, { bump: 0.6, rough: 0.55 });
    const verts = []; for (let i = 0; i < 9; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.32 - i * 0.02, 0.32 - i * 0.02, 0.32, 24), bone); v.position.set(0, 1.8 - i * 0.42, -0.4); g.add(v); verts.push(v); }
    const pelM = M(0xeadfcf, { bump: 0.6, rough: 0.55 }), ilL = ellip(pelM, V(-0.9, -0.6, -0.1), [0.35, 0.8, 0.5]), ilR = ellip(pelM, V(0.9, -0.6, -0.1), [0.35, 0.8, 0.5]); ilL.rotation.z = -0.4; ilR.rotation.z = 0.4; g.add(ilL, ilR);
    const sk = skinMat({ c: 0xdc9e86, op: 0.35, fade: true }), TB = new THREE.Group(); TB.scale.set(1.3, 1.25, 1.3); TB.position.set(0, -0.1, -0.15); g.add(TB); const trunk = torso(TB, { mat: sk, arms: false }).mesh;
    const legM = skinMat({ c: 0xdc9e86 }), lL = new THREE.Mesh(new THREE.BufferGeometry(), legM), lR = new THREE.Mesh(new THREE.BufferGeometry(), legM); g.add(lL, lR);
    const fusedM = skinMat({ c: 0xdc9e86, fade: true }), fused = tube([V(0, -1.4, 0.1), V(0, -2.6, 0.25), V(0, -3.8, 0.3)], 0.42, fusedM, 20); g.add(fused);
    S.lab('Lumbar vertebrae', V(0.35, 1.4, -0.3), 0.0, 0.24, [44, -10]);
    S.lab('Sacrum and coccyx', V(0.3, -0.9, -0.3), 0.02, 0.24, [44, 10]);
    S.lab('Absent sacrum', V(0.3, -0.9, -0.3), 0.26, 0.72, [44, 10]);
    S.lab('Small, weak legs', V(-0.8, -2.4, 0.4), 0.28, 0.72, [-44, 10]);
    S.lab('Fused lower limbs', V(0.4, -2.6, 0.4), 0.74, 1, [44, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), reg = ss(t, 0.24, 0.36), sir = ss(t, 0.72, 0.8);
      verts.forEach((v, i) => { const k = i >= 5 ? reg : 0; v.scale.setScalar(Math.max(0.001, 1 - k)); });
      ilL.position.x = lerp(-0.9, -0.55, Math.max(reg * 0.5, sir)); ilR.position.x = lerp(0.9, 0.55, Math.max(reg * 0.5, sir));
      if (key !== last) {
        last = key; const th = 0.3 * (1 - 0.35 * reg);
        reTube(lL, [V(-0.7, -1.2, 0.0), V(-0.75, -2.4, 0.2), V(-0.7, -3.6, 0.25)], sir > 0.5 ? 0.001 : th, 16);
        reTube(lR, [V(0.7, -1.2, 0.0), V(0.75, -2.4, 0.2), V(0.7, -3.6, 0.25)], sir > 0.5 ? 0.001 : th, 16);
      }
      setOp(fusedM, sir);
    };
  },
};
