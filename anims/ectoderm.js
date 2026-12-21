/* ---------- 208. Ectodermal dysplasia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'ectoderm', look: 'real', title: 'Ectodermal dysplasia: hair, teeth, nails and sweat glands', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [0.4, 0.4, 5.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.4, 5.0, 0, 0.2, 0], [0.24, 0.4, 0.6, 3.6, 0, 0.8, 0], [0.5, 0.4, 0.2, 3.4, 0, 0.0, 0.3], [0.74, 1.8, 0.2, 3.2, 0.8, -0.8, 0.2], [1, 0.4, 0.4, 5.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Appendages of the ectoderm', 'Hair follicles, teeth, nails and sweat glands all begin as placodes of surface ectoderm that interact with the underlying mesenchyme. The ectodysplasin pathway, EDA and its receptor EDAR, is one of the signals needed to form these placodes.'],
    [0.24, 'Sparse hair', 'In ectodermal dysplasias two or more of these structures develop abnormally. In the commonest, X-linked hypohidrotic ectodermal dysplasia from EDA mutations, scalp hair, eyebrows and lashes are sparse and fine.'],
    [0.5, 'Missing and pointed teeth', 'Many teeth are missing and those present are often small and conical. Dentures or implants are needed early to allow chewing and normal facial growth.'],
    [0.74, 'Few sweat glands', 'Absent or reduced sweat glands prevent sweating, so infants can develop dangerous high fevers in hot weather or with illness, and must be kept cool. Nails may be thin, and the skin dry. A replacement protein given to the fetus in the womb has restored sweating in a few affected boys.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = M(0xe3a88e, { bump: 0.4 });
    const head = ellip(sk, V(0, 0.4, 0), [0.75, 0.9, 0.8]); g.add(head);
    const hair = [...Array(60)].map((_, i) => { const a = (i / 60) * Math.PI * 2, b = 0.25 + 0.55 * ((i * 0.37) % 1); const p = V(Math.cos(a) * Math.sin(b) * 0.75, 0.4 + Math.cos(b) * 0.9, Math.sin(a) * Math.sin(b) * 0.8); const m = tube([p, p.clone().multiplyScalar(1.08).add(V(0, 0.08, 0))], 0.012, M(0x3a2414, {}), 3); g.add(m); return m; });
    const mouth = ellip(M(0x903040, {}), V(0, -0.05, 0.72), [0.25, 0.08, 0.05]); g.add(mouth);
    const teeth = [...Array(6)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.03), M(0xf4f0e4, { coat: 1 })); m.position.set(-0.15 + i * 0.06, 0.0, 0.76); g.add(m); return m; });
    const skin = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.25, 0.6), M(0xe3a88e, { bump: 0.6 })); skin.position.set(0.8, -1.2, 0); g.add(skin);
    const swM = M(0x9ac8f0, { fade: true }), sw = [...Array(6)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusKnotGeometry(0.04, 0.012, 30, 6), swM); m.position.set(0.45 + i * 0.14, -1.35, 0.1); g.add(m); return m; });
    S.lab('Scalp hair', V(0.4, 1.1, 0.4), 0.02, 0.24, [44, -10]);
    S.lab('Sparse, fine hair', V(0.4, 1.1, 0.4), 0.26, 0.5, [44, -10]);
    S.lab('Few, conical teeth', V(0.1, 0.0, 0.8), 0.52, 0.74, [44, 10]);
    S.lab('Sweat glands absent', V(0.8, -1.2, 0.35), 0.76, 1, [44, 10]);
    return (t) => {
      const sp = ss(t, 0.24, 0.34); hair.forEach((m, i) => m.visible = (i % 4 === 0) || sp < 0.5);
      const tt = ss(t, 0.5, 0.58); teeth.forEach((m, i) => { m.visible = !(tt > 0.5 && (i === 1 || i === 4 || i === 5)); m.scale.set(1 - 0.3 * tt, 1, 1); });
      setOp(swM, ss(t, 0.02, 0.08) * (1 - ss(t, 0.76, 0.84)));
    };
  },
};
