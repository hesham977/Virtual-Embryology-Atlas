/* ---------- 158. Eyelids and the lacrimal gland */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e16';

export default {
  id: 'eyelids', look: 'real', title: 'Development of the eyelids and congenital ptosis', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 42, poster: 0.36,
  cam: [0.6, 0.2, 3.6, 0, 0, 0.4], view: keyCam([[0, 0.6, 0.2, 3.6, 0, 0, 0.4], [0.26, 2.0, 0.4, 2.8, 0, 0, 0.6], [0.5, 0.6, 0.2, 3.4, 0, 0, 0.4], [0.74, 0.4, 0.4, 3.2, 0, 0.1, 0.5], [1, 0.6, 0.2, 3.6, 0, 0, 0.4]]),
  steps: [
    [0, 'Folds over the eye', 'The eyelids develop in week 6 as folds of surface ectoderm with a core of mesenchyme that grow over the cornea from above and below.'],
    [0.26, 'Fused lids', 'The folds meet and adhere to each other by week 10, closing the eye and protecting the developing cornea. They remain fused until about week 26 to 28, when they separate. Eyelashes and glands develop while the lids are closed.'],
    [0.5, 'The lacrimal gland', 'The lacrimal gland forms from buds of surface ectoderm in the upper outer part of the orbit. It is small at birth and does not function fully until about 6 weeks after birth, so newborns cry without tears.'],
    [0.74, 'Congenital ptosis', 'In congenital ptosis the upper lid droops because the levator palpebrae superioris muscle develops abnormally, or, less often, because its nerve supply from the oculomotor nerve is faulty. If the lid covers the pupil, it must be corrected early to prevent amblyopia.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), M(0xe3a88e, { bump: 0.4 })); face.position.z = -0.1; g.add(face);
    const eye = ellip(M(0xf4f4f0, { coat: 1, rough: 0.2 }), V(0, 0, 0.1), [0.55, 0.38, 0.35]); g.add(eye);
    const iris = ellip(M(0x4a6a8a, { coat: 1 }), V(0, 0, 0.42), [0.17, 0.17, 0.05]); g.add(iris);
    const lidM = M(0xe0a088, { bump: 0.5 }), up = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), lidM), lo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lidM); up.scale.set(1, 0.7, 0.7); lo.scale.set(1, 0.7, 0.7); up.position.z = lo.position.z = 0.1; g.add(up, lo);
    const lgM = M(0xf0d0a0, { bump: 0.9, fade: true }), lg = ellip(lgM, V(0.75, 0.5, 0.05), [0.22, 0.14, 0.1]); g.add(lg);
    S.lab('Upper and lower lid folds', V(0.4, 0.35, 0.4), 0.02, 0.26, [44, -10]);
    S.lab('Lids fused (weeks 10 to 26)', V(0, 0, 0.5), 0.28, 0.5, [44, 10]);
    S.lab('Lacrimal gland', V(0.75, 0.5, 0.2), 0.52, 0.74, [44, -10]);
    S.lab('Drooping upper lid', V(0, 0.2, 0.5), 0.76, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.02, 0.24), cl = win(t, 0.22, 0.5), pt = ss(t, 0.74, 0.84);
      const upOpen = lerp(0.95, 0.2, gr) , u = Math.max(0, lerp(upOpen, 0, cl) - 0.35 * pt), l = lerp(lerp(0.95, 0.25, gr), 0, cl);
      up.rotation.x = -u * 1.2; lo.rotation.x = l * 1.2; setOp(lgM, ss(t, 0.5, 0.56));
    };
  },
};
