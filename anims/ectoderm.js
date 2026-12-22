/* ---------- 208. Ectodermal dysplasia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e20';
import { R, face, skinMat } from './_kit.js?v=e20';

export default {
  id: 'ectoderm', look: 'real', title: 'Ectodermal dysplasia: hair, teeth, nails and sweat glands', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [0.8, 0.2, 6.2, 0.9, 0.0, 0], view: keyCam([[0, 0.8, 0.2, 6.2, 0.9, 0.0, 0], [0.24, 0.4, 0.9, 3.4, 0, 0.6, 0], [0.5, 0.3, 0.0, 2.6, 0, -0.1, 0], [0.74, 2.6, 0.4, 3.0, 1.9, -0.5, 0], [1, 0.8, 0.2, 6.2, 0.9, 0.0, 0]]),
  steps: [
    [0, 'Appendages of the ectoderm', 'Hair follicles, teeth, nails and sweat glands all begin as placodes of surface ectoderm that interact with the underlying mesenchyme. The ectodysplasin pathway, EDA and its receptor EDAR, is one of the signals needed to form these placodes.'],
    [0.24, 'Sparse hair', 'In ectodermal dysplasias two or more of these structures develop abnormally. In the commonest, X-linked hypohidrotic ectodermal dysplasia from EDA mutations, scalp hair, eyebrows and lashes are sparse and fine.'],
    [0.5, 'Missing and pointed teeth', 'Many teeth are missing and those present are often small and conical. Dentures or implants are needed early to allow chewing and normal facial growth.'],
    [0.74, 'Few sweat glands', 'Absent or reduced sweat glands prevent sweating, so infants can develop dangerous high fevers in hot weather or with illness, and must be kept cool. Nails may be thin, and the skin dry. A replacement protein given to the fetus in the womb has restored sweating in a few affected boys.'],
  ],
  build(S) {
    const g = S.root, D = 44, F = face(g);
    const hM = M(0x3a2414, { rough: 0.7 }), hair = [];
    for (let i = 0; i < 260; i++) { const a = R(i) * 6.28, b = 0.15 + 0.95 * R(i + 300); const d = V(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)); if (d.z > 0.55 && d.y < 0.75) continue; const p = F.surf(d), n = d.clone().normalize(); const m = tube([p, p.clone().add(n.multiplyScalar(0.07)).add(V(0, 0.01, -0.03))], 0.008, hM, 2); g.add(m); hair.push(m); }
    const tM = M(0xf4f0e4, { coat: 1, rough: 0.2 }), teeth = [...Array(8)].map((_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.05, 6), tM); m.rotation.x = Math.PI; m.position.copy(F.mouth.position).add(V(-0.1 + i * 0.028, -0.005, 0.02)); g.add(m); return m; });
    F.mouth.children[1].position.y = -0.045;
    const B = new THREE.Group(); B.position.set(1.9, -0.6, 0); g.add(B);
    const ep = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), skinMat()); ep.position.y = 0.32; B.add(ep);
    const dmM = M(0xf0c8b8, { bump: 0.4, op: 0.55, fade: true }), dm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6, 0.8), dmM); B.add(dm);
    const fM = M(0x8a5a40, { bump: 0.3, fade: true }), fol = [-0.35, 0.05, 0.4].map(x => { const m = tube([V(x, 0.36, 0.1), V(x + 0.04, 0.05, 0.1), V(x + 0.06, -0.18, 0.1)], 0.035, fM, 10); B.add(m); return m; });
    const swM = M(0x9ac8f0, { em: 0x3070b0, emI: 0.3, fade: true }), sw = [-0.15, 0.25].map(x => { const c = new THREE.Mesh(new THREE.TorusKnotGeometry(0.06, 0.018, 48, 6, 2, 5), swM); c.position.set(x, -0.18, 0.1); B.add(c); const d = tube([V(x, -0.12, 0.1), V(x + 0.02, 0.1, 0.1), V(x, 0.36, 0.1)], 0.012, swM, 10); B.add(d); return [c, d]; }).flat();
    S.lab('Ectoderm forms hair, teeth enamel, nails and sweat glands', V(0.5, 0.9, 0.4), 0.02, 0.24, [44, -10]);
    S.lab('Sparse, fine hair', V(0.4, 0.95, 0.4), 0.26, 0.5, [44, -10]);
    S.lab('Few, conical teeth', () => F.mouth.position, 0.52, 0.74, [44, 10]);
    S.lab('Skin: hair follicles and sweat glands', V(1.9, 0.0, 0.4), 0.06, 0.74, [44, -10]);
    S.lab('Sweat glands absent: overheating', V(2.05, -0.2, 0.4), 0.76, 1, [44, 10]);
    return (t) => {
      const sp = ss(t, 0.24, 0.34); hair.forEach((m, i) => { m.visible = (i % 4 === 0) || sp < 0.5; m.scale.setScalar(1); });
      const tt = ss(t, 0.5, 0.58); teeth.forEach((m, i) => { m.visible = !(tt > 0.5 && [0, 2, 3, 5, 7].includes(i)); m.scale.set(1, 1 + 0.3 * tt, 1); });
      setOp(dmM, 0.55); setOp(fM, 1 - 0.6 * sp); setOp(swM, 1 - ss(t, 0.76, 0.84));
    };
  },
};
