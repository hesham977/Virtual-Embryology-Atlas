/* ---------- 206. Cleidocranial dysplasia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e22';
import { skinMat, torso } from './_kit.js?v=e22';

export default {
  id: 'cleidocranial', look: 'real', title: 'Cleidocranial dysplasia: a defect of membrane bone', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.62,
  cam: [0.52, 0.78, 7.8, 0.0, 0.4, 0.0], view: keyCam([[0.0, 0.52, 0.78, 7.8, 0.0, 0.4, 0.0], [0.26, 0.52, 0.78, 5.46, 0.0, 0.0, 0.0], [0.5, 0.52, 3.38, 4.68, 0.0, 1.3, 0.0], [0.74, 0.52, 0.78, 4.42, 0.0, 0.9, 0.4], [1.0, 0.52, 0.78, 7.8, 0.0, 0.4, 0.0]]),
  steps: [
    [0, 'RUNX2 and bone formation', 'Osteoblasts, the bone-forming cells, require the transcription factor RUNX2. Bones formed directly in membrane, such as the skull vault and much of the clavicle, are especially dependent on it.'],
    [0.26, 'Absent clavicles', 'In cleidocranial dysplasia, caused by loss of one copy of RUNX2, the clavicles are partly or completely absent. The shoulders slope steeply and can be brought together in front of the chest.'],
    [0.5, 'The skull', 'Ossification of the skull vault is delayed: the fontanelles are large and close late, sutures are wide, there are many small extra bones in the sutures, and the forehead is broad.'],
    [0.74, 'The teeth', 'Primary teeth are retained, and permanent teeth fail to erupt, with numerous supernumerary teeth in the jaws. Stature is often short. Inheritance is autosomal dominant, and dental surgery and orthodontics are the main treatments.'],
  ],
  build(S) {
    const g = S.root, D = 42, sk = skinMat({ c: 0xe0a890, op: 0.55, fade: true });
    const TB = new THREE.Group(); TB.scale.setScalar(0.62); TB.position.y = -0.62; g.add(TB); torso(TB, { mat: sk, arms: false });
    const skM = M(0xeadfcf, { rough: 0.55, bump: 0.5 }), skull = ellip(skM, V(0, 1.3, 0), [0.55, 0.6, 0.6]); g.add(skull);
    const fM = M(0xd8b8b0, { fade: true }), font = ellip(fM, V(0, 1.88, 0.15), [0.12, 0.03, 0.15]); g.add(font);
    const clM = M(0xeadfcf, { rough: 0.55, fade: true }), cl = [-1, 1].map(sd => { const m = tube([V(sd * 0.12, 0.45, 0.35), V(sd * 0.5, 0.52, 0.3), V(sd * 0.85, 0.55, 0.0)], 0.05, clM, 16); g.add(m); return m; });
    const sh = [-1, 1].map(sd => { const m = ellip(skinMat({ c: 0xdc9e86 }), V(sd * 0.95, 0.5, 0), [0.22, 0.2, 0.22]); g.add(m); return m; });
    const tM = M(0xf4f0e4, { coat: 1, fade: true }), extra = [...Array(6)].map((_, i) => { const m = ellip(tM, V(-0.25 + i * 0.1, 1.0, 0.42), [0.035, 0.05, 0.03]); g.add(m); return m; });
    S.lab('Clavicles', V(0.5, 0.55, 0.4), 0.02, 0.26, [44, -10]);
    S.lab('Absent clavicles: shoulders meet', () => sh[1].position.clone().add(V(0.05, 0.08, 0.19)), 0.28, 0.5, [44, -10]);
    S.lab('Large, late-closing fontanelle', V(0, 1.9, 0.2), 0.52, 0.74, [44, -10]);
    S.lab('Unerupted and extra teeth', V(0.1, 1.0, 0.5), 0.76, 1, [44, 10]);
    return (t) => {
      setOp(sk, 1); const ab = ss(t, 0.26, 0.36); setOp(clM, 1 - ab); const fw = win(t, 0.3, 0.5) * (0.72 + 0.28 * Math.sin(t * D * 2));
      sh.forEach((m, i) => { const sd = i ? 1 : -1; m.position.set(sd * lerp(0.95, 0.2, fw), 0.5, lerp(0, 0.5, fw)); });
      setOp(fM, ss(t, 0.5, 0.56)); font.scale.set(0.12 * (1 + 1.2 * ss(t, 0.5, 0.6)), 0.03, 0.15 * (1 + 1.0 * ss(t, 0.5, 0.6))); setOp(tM, ss(t, 0.74, 0.8));
    };
  },
};
