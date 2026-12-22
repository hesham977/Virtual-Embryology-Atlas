/* ---------- 282. Persistent fetal vasculature (hyaloid system) */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e17';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e17';

export default {
  id: 'pfv', look: 'real', title: 'Persistent fetal vasculature (hyaloid system)', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.6,
  cam: [2.8, 0.6, 3.0, 0, 0, 0], view: keyCam([[0, 2.8, 0.6, 3.0, 0, 0, 0], [0.24, 2.4, 0.4, 2.4, 0, 0, 0.3], [0.5, 2.8, 0.6, 2.8, 0, 0, 0], [0.74, 0.4, 0.4, 3.2, 0, 0, 0.4], [1, 2.8, 0.6, 3.0, 0, 0, 0]]),
  steps: [
    [0, 'The hyaloid artery', 'The hyaloid artery enters the eye through the optic fissure and runs forward through the vitreous to the back of the lens, where it branches into a network, the tunica vasculosa lentis. With the pupillary membrane in front, these vessels feed the growing lens.'],
    [0.24, 'Normal regression', 'From the third month the hyaloid vessels stop carrying blood and regress by apoptosis, guided by macrophages. By birth the artery has disappeared, leaving an empty channel through the vitreous, Cloquet canal; its stump at the optic disc forms part of the central retinal artery.'],
    [0.5, 'Persistence', 'In persistent fetal vasculature the hyaloid system fails to regress. A fibrovascular stalk runs from the optic disc to a white plaque on the back of the lens. Contraction of this tissue can drag the ciliary processes centrally and the retina forward.'],
    [0.74, 'Leukocoria in a small eye', 'It is usually one-sided, in a small eye, and presents with a white pupillary reflex, leukocoria, cataract or squint. It must be distinguished from retinoblastoma, the most important cause of leukocoria. Treatment involves removing the lens and the fibrovascular tissue, and treating the amblyopia that follows.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const glM = M(0xf2ece4, { bump: 0.3, op: 0.35, fade: true, side: THREE.DoubleSide }), gl = new THREE.Mesh(new THREE.SphereGeometry(1.3, 48, 32), glM); g.add(gl);
    const rM = M(0xd88a7a, { bump: 0.6, side: THREE.DoubleSide }), ret = new THREE.Mesh(new THREE.SphereGeometry(1.26, 48, 32, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), rM); ret.rotation.x = Math.PI / 2; g.add(ret);
    const lensM = M(0xe8f0ff, { op: 0.75, fade: true, coat: 1, rough: 0.1 }), lens = ellip(lensM, V(0, 0, 0.8), [0.45, 0.45, 0.28]); g.add(lens);
    const on = tube([V(0, 0, -1.25), V(0, 0, -2.0)], 0.2, M(0xf0e8d8, { bump: 0.3 }), 8); g.add(on);
    const haM = M(0xd02030, { em: 0x801010, emI: 0.3, fade: true }), ha = tube([V(0, 0, -1.25), V(0, 0.05, -0.2), V(0, 0, 0.5)], 0.035, haM, 30); g.add(ha);
    const tvl = [...Array(10)].map((_, i) => { const a = i * 0.628, m = tube([V(0, 0, 0.52), V(0.2 * Math.cos(a), 0.2 * Math.sin(a), 0.56), V(0.38 * Math.cos(a), 0.38 * Math.sin(a), 0.68)], 0.012, haM, 10); g.add(m); return m; });
    const ccM = M(0xffffff, { op: 0.2, fade: true }), cc = tube([V(0, 0, -1.2), V(0, 0, 0.5)], 0.07, ccM, 10); g.add(cc);
    const stM = M(0xf4f0e8, { bump: 0.6, fade: true }), stalk = tube([V(0, 0, -1.25), V(0, 0.02, -0.2), V(0, 0, 0.52)], 0.07, stM, 20); g.add(stalk);
    const plM = M(0xf8f8f4, { bump: 0.4, fade: true }), plaque = ellip(plM, V(0, 0, 0.55), [0.3, 0.3, 0.05]); g.add(plaque);
    S.lab('Hyaloid artery through the vitreous', V(0, 0.05, -0.4), 0.02, 0.24, [44, -10]);
    S.lab('Tunica vasculosa lentis', V(0.38, 0, 0.66), 0.04, 0.24, [44, 10]);
    S.lab('Regresses: Cloquet canal remains', V(0, 0, -0.4), 0.26, 0.5, [44, -10]);
    S.lab('Persistent fibrovascular stalk', V(0, 0.02, -0.3), 0.52, 0.74, [44, -10]);
    S.lab('Retrolental plaque: leukocoria', () => plaque.position, 0.6, 1, [44, 10]);
    return (t) => {
      const rg = ss(t, 0.26, 0.42) * (1 - ss(t, 0.48, 0.54)); setOp(haM, 1 - rg); setOp(ccM, 0.2 * win(t, 0.3, 0.5)); setOp(stM, ss(t, 0.5, 0.6)); setOp(plM, ss(t, 0.56, 0.64)); setOp(glM, 0.35); setOp(lensM, 0.75);
      lensM.color.set(t > 0.6 ? 0xf4f4f0 : 0xe8f0ff);
    };
  },
};
