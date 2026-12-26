/* ---------- 126. Prune belly syndrome */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e33';
import { kidneyE } from './_kit.js?v=e33';

export default {
  id: 'prunebelly', look: 'real', title: 'Prune belly syndrome: abdominal wall muscles and the urinary tract', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.62,
  cam: [0.6, 0.4, 6.8, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 7.0, 0, 0, 0], [0.24, 1.6, 0.4, 6.0, 0, 0, 0], [0.48, 0.4, 0.4, 6.4, 0, -0.4, 0], [0.72, -1.4, 0.6, 6.2, 0, 0, 0], [1, 0.6, 0.6, 7.0, 0, 0, 0]]),
  steps: [
    [0, 'Muscles of the abdominal wall', 'The muscles of the anterior abdominal wall develop from the hypaxial parts of the myotomes, which grow round into the body wall and split into the external oblique, internal oblique and transversus layers, with the rectus abdominis in front.'],
    [0.24, 'Deficient muscles', 'In prune belly syndrome, almost always in boys, the abdominal wall muscles are partly or completely absent, so the thin skin is wrinkled like a prune and the bowel loops can be seen through it.'],
    [0.48, 'The triad', 'The full syndrome combines deficient abdominal muscles, a greatly dilated urinary tract with a large bladder and tortuous ureters, and bilateral undescended testes.'],
    [0.72, 'Cause and outlook', 'One theory is that early urethral obstruction distends the bladder and stretches the abdominal wall; another is a primary defect of mesoderm. Oligohydramnios and pulmonary hypoplasia can result. Outlook depends on kidney function; surgery addresses the urinary tract, the testes and the abdominal wall.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const wallM = M(0xe3a88e, { bump: 0.5, op: 0.85, fade: true, side: THREE.DoubleSide }), wall = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.6, 40, 40), wallM); wall.position.z = 1.0; g.add(wall);
    const base = wall.geometry.attributes.position.array.slice();
    const muM = M(0xb04a4e, { bump: 0.6, fade: true }), rect = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.0, 0.15), muM); m.position.set(sd * 0.45, 0, 0.88); g.add(m); return m; }), obl = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.6, 0.12), muM); m.position.set(sd * 1.25, 0, 0.75); m.rotation.z = sd * 0.4; g.add(m); return m; });
    const blM = M(0xd69a8c, { bump: 0.4 }), bl = ellip(blM, V(0, -1.0, 0.1), [0.6, 0.5, 0.5]); g.add(bl);
    const urM = M(0xe0bf9c, { bump: 0.3 }), urs = [-1, 1].map(sd => { const p = []; for (let i = 0; i <= 20; i++) { const u = i / 20; p.push(V(sd * (0.4 + 0.6 * u + 0.25 * Math.sin(u * 12)), -0.8 + u * 2.4, -0.3)); } const m = tube(p, 0.06, urM, 60); g.add(m); return m; });
    const kid = [-1, 1].map(sd => { const m = kidneyE(M(0x8e3236, { bump: 0.5 }), V(sd * 1.1, 1.7, -0.5), [0.35, 0.6, 0.3]); g.add(m); return m; });
    const tes = [-1, 1].map(sd => { const m = ellip(M(0xe8d8cc, { coat: 1 }), V(sd * 0.9, -0.3, -0.2), [0.15, 0.22, 0.13]); g.add(m); return m; });
    S.lab('Rectus abdominis', V(0.45, 0.8, 1.0), 0.0, 0.24, [44, -10]);
    S.lab('Oblique muscles', V(1.3, -0.4, 0.9), 0.02, 0.24, [44, 10]);
    S.lab('Thin, wrinkled skin', V(0.8, 0.4, 1.1), 0.26, 0.48, [44, -10]);
    S.lab('Large bladder, tortuous ureters', V(0.8, -0.9, 0.4), 0.5, 1, [44, 10]);
    S.lab('Undescended testes', V(-0.9, -0.3, 0.0), 0.54, 1, [-44, 10]);
    let lastW = -1;
    return (t) => {
      const pb = ss(t, 0.24, 0.36), dil = ss(t, 0.48, 0.6);
      setOp(muM, 1 - pb); setOp(wallM, lerp(0.85, 0.35, pb));
      const w = Math.round(pb * 20); if (w !== lastW) { lastW = w; const p = wall.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; p.setZ(i, 0.05 * pb * Math.sin(x * 9 + Math.sin(y * 7) * 2) * Math.sin(y * 11)); } p.needsUpdate = true; wall.geometry.computeVertexNormals(); }
      bl.scale.set(0.6 * (1 + 0.6 * dil), 0.5 * (1 + 0.6 * dil), 0.5 * (1 + 0.5 * dil)); urs.forEach(u => u.scale.set(1, 1, 1 + 0 * dil)); urM.emissiveIntensity = 0;
      urs.forEach(u => { u.scale.x = 1 + 0.2 * dil; });
    };
  },
};
