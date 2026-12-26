/* ---------- 161. Turner syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e29';
import { face, torso, skinMat } from './_kit.js?v=e29';

export default {
  id: 'turner', look: 'real', title: 'Turner syndrome (45,X): streak gonads and lymphatic defects', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.55,
  cam: [0.4, 0.4, 6.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 5.4, 0, 1.0, 0], [0.24, 1.4, -0.6, 4.0, 0.2, -1.15, 0], [0.46, 1.2, -0.6, 4.0, 0.2, -1.15, 0], [0.52, 1.8, 1.2, 4.2, 0.2, 0.9, 0], [0.62, 1.4, 0.6, 4.4, 0.2, 0.3, 0], [0.74, 0.4, 0.4, 6.0, 0, 0.2, 0], [1, 0.4, 0.4, 6.0, 0, 0.2, 0]]),
  steps: [
    [0, 'One X chromosome', 'Turner syndrome results from complete or partial absence of the second sex chromosome, giving a karyotype of 45,X or a mosaic. It usually arises from loss of a paternal sex chromosome, and most affected conceptions miscarry.'],
    [0.24, 'Streak gonads', 'Germ cells reach the ovaries, but without two X chromosomes the oocytes degenerate rapidly, and by birth or childhood the ovaries are reduced to fibrous streaks. Puberty does not occur without hormone treatment, and almost all affected women are infertile.'],
    [0.5, 'Lymphatic and cardiovascular defects', 'Delayed opening of the jugular lymph sacs causes a cystic hygroma in the fetus, which leaves a webbed neck and a low hairline, and lymphoedema of the hands and feet at birth. Coarctation of the aorta and bicuspid aortic valve are common.'],
    [0.74, 'Other features', 'Girls have short stature, a broad chest with widely spaced nipples, a wide carrying angle at the elbow, and horseshoe kidney. Intelligence is usually normal. Growth hormone improves height, and oestrogen replacement induces puberty.'],
  ],
  build(S) {
    const g = S.root, B = new THREE.Group(); B.scale.setScalar(0.62); B.position.y = -0.55; g.add(B);
    const tr = torso(B, { op: 1 }), skM = tr.mat; skM.transparent = true; skM.needsUpdate = true;
    const F = face(B, { mat: skinMat(), neck: false }); F.G.position.y = 2.85; F.G.scale.setScalar(1.0);
    const webM = skinMat({ fade: true, side: THREE.DoubleSide }), web = [-1, 1].map(sd => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.25, -0.15, 0.62, -0.62); sh.lineTo(0, -0.62); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), webM); m.scale.x = sd; m.position.set(sd * 0.33, 2.55, -0.05); m.rotation.y = sd * 0.15; B.add(m); return m; });
    const ut = ellip(M(0xc87068, { bump: 0.5 }), V(0, -1.05, 0.15), [0.18, 0.22, 0.15]); B.add(ut);
    const ovM = M(0xe8c8b0, { bump: 0.7 }), ov = [-1, 1].map(sd => { const m = ellip(ovM, V(sd * 0.45, -1.0, 0.15), [0.15, 0.1, 0.1]); B.add(m); return m; });
    const aoM = M(0xc0302e, { bump: 0.3, fade: true }), ao = tube([V(0.05, 0.55, 0.15), V(0.15, 1.25, 0.12), V(0.42, 1.15, -0.05), V(0.42, 0.2, -0.12), V(0.4, -0.6, -0.12)], 0.08, aoM, 40); B.add(ao);
    const coM = M(0xffe060, { em: 0xffb020, emI: 1.0, fade: true }), co = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 24), coM); co.position.set(0.42, 1.0, -0.05); co.rotation.x = Math.PI / 2; B.add(co);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kid = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.11, 12, 32, Math.PI), kM); kid.rotation.z = Math.PI; kid.position.set(0, -0.25, -0.12); B.add(kid);
    const W = (o) => o.getWorldPosition(V());
    S.lab('45,X', () => F.G.localToWorld(V(0.6, 0.9, 0.3)), 0.02, 0.24, [44, -10]);
    S.lab('Streak gonads', () => W(ov[1]), 0.26, 0.5, [44, 10]);
    S.lab('Webbed neck', () => W(web[1]).add(V(0.15, -0.15, 0.05)), 0.52, 1, [44, -10]);
    S.lab('Coarctation of the aorta', () => W(co), 0.56, 0.74, [44, 10]);
    S.lab('Horseshoe kidney', () => W(kid).add(V(0, -0.15, 0.1)), 0.76, 1, [44, 10]);
    S.lab('Short stature', () => B.localToWorld(V(-0.9, -1.2, 0.3)), 0.76, 1, [-44, 10]);
    return (t) => {
      const st = ss(t, 0.24, 0.38); ov.forEach(m => m.scale.set(0.15 * (1 + 0.6 * st), 0.1 * (1 - 0.7 * st), 0.1 * (1 - 0.6 * st))); ovM.color.set(st > 0.5 ? 0xf0e8e0 : 0xe8c8b0);
      const see = win(t, 0.2, 0.96); skM.transparent = true; skM.depthWrite = see < 0.05; skM.opacity = 1 - 0.78 * see;
      setOp(webM, ss(t, 0.5, 0.58)); setOp(aoM, win(t, 0.54, 0.76)); setOp(coM, win(t, 0.56, 0.76)); setOp(kM, ss(t, 0.74, 0.8));
      B.scale.set(0.62, 0.62 * (1 - 0.12 * ss(t, 0.74, 0.84)), 0.62);
    };
  },
};
