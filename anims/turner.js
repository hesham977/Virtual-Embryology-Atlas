/* ---------- 161. Turner syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';

export default {
  id: 'turner', look: 'real', title: 'Turner syndrome (45,X): streak gonads and lymphatic defects', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.55,
  cam: [0.4, 0.4, 6.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.4, 6.0, 0, 0.2, 0], [0.24, 1.6, 0.2, 4.4, 0.6, -0.6, 0], [0.5, 1.8, 1.0, 4.6, 0, 1.1, 0], [0.74, 0.4, 0.4, 6.0, 0, 0.2, 0], [1, 0.4, 0.4, 6.0, 0, 0.2, 0]]),
  steps: [
    [0, 'One X chromosome', 'Turner syndrome results from complete or partial absence of the second sex chromosome, giving a karyotype of 45,X or a mosaic. It usually arises from loss of a paternal sex chromosome, and most affected conceptions miscarry.'],
    [0.24, 'Streak gonads', 'Germ cells reach the ovaries, but without two X chromosomes the oocytes degenerate rapidly, and by birth or childhood the ovaries are reduced to fibrous streaks. Puberty does not occur without hormone treatment, and almost all affected women are infertile.'],
    [0.5, 'Lymphatic and cardiovascular defects', 'Delayed opening of the jugular lymph sacs causes a cystic hygroma in the fetus, which leaves a webbed neck and a low hairline, and lymphoedema of the hands and feet at birth. Coarctation of the aorta and bicuspid aortic valve are common.'],
    [0.74, 'Other features', 'Girls have short stature, a broad chest with widely spaced nipples, a wide carrying angle at the elbow, and horseshoe kidney. Intelligence is usually normal. Growth hormone improves height, and oestrogen replacement induces puberty.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = M(0xe3a88e, { bump: 0.4 });
    const body = ellip(M(0xe3a88e, { bump: 0.4, fade: true }), V(0, 0, 0), [0.75, 1.1, 0.45]); g.add(body);
    const head = ellip(sk, V(0, 1.75, 0), [0.45, 0.52, 0.45]); g.add(head);
    const neck = tube([V(0, 1.0, 0), V(0, 1.35, 0)], 0.18, sk, 6); g.add(neck);
    const webM = M(0xe3a88e, { bump: 0.4, fade: true, side: THREE.DoubleSide }), web = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V(sd * 0.15, 1.45, 0), V(sd * 0.55, 1.0, 0), V(sd * 0.15, 1.0, 0)]), webM); m.geometry.setIndex([0, 1, 2]); m.geometry.computeVertexNormals(); g.add(m); return m; });
    const ut = ellip(M(0xc87068, { bump: 0.5 }), V(0, -0.65, 0.2), [0.18, 0.22, 0.15]); g.add(ut);
    const ovM = M(0xe8c8b0, { bump: 0.7 }), ov = [-1, 1].map(sd => { const m = ellip(ovM, V(sd * 0.45, -0.55, 0.2), [0.15, 0.1, 0.1]); g.add(m); return m; });
    const ao = tube([V(0.1, 0.4, 0.2), V(0.25, 0.75, 0.15), V(0.4, 0.6, 0.0), V(0.4, -0.3, -0.05)], 0.06, M(0xc0302e, { bump: 0.3, fade: true }), 30); g.add(ao);
    const kid = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 10, 30, Math.PI), M(0x8e3236, { bump: 0.5, fade: true })); kid.rotation.z = Math.PI; kid.position.set(0, -0.2, -0.1); g.add(kid);
    S.lab('45,X', V(0, 1.75, 0.45), 0.02, 0.24, [44, -10]);
    S.lab('Streak gonads', V(0.45, -0.55, 0.35), 0.26, 0.5, [44, 10]);
    S.lab('Webbed neck', V(0.4, 1.15, 0.1), 0.52, 1, [44, -10]);
    S.lab('Coarctation of the aorta', V(0.4, 0.62, 0.1), 0.56, 0.74, [44, 10]);
    S.lab('Horseshoe kidney', V(0, -0.2, 0.2), 0.76, 1, [44, 10]);
    S.lab('Short stature', V(-0.6, -0.8, 0.3), 0.76, 1, [-44, 10]);
    return (t) => {
      const st = ss(t, 0.24, 0.38); ov.forEach(m => m.scale.set(0.15 * (1 + 0.6 * st), 0.1 * (1 - 0.7 * st), 0.1 * (1 - 0.6 * st))); ovM.color.set(st > 0.5 ? 0xf0e8e0 : 0xe8c8b0);
      setOp(body.material, 1 - 0.65 * win(t, 0.2, 0.76)); setOp(webM, ss(t, 0.5, 0.58)); setOp(ao.material, win(t, 0.54, 0.76)); setOp(kid.material, ss(t, 0.74, 0.8));
      g.scale.y = 1 - 0.12 * ss(t, 0.74, 0.84);
    };
  },
};
