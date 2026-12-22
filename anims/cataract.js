/* ---------- 103. Lens development, congenital cataract and glaucoma */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';
import { irisSkin } from './_kit.js?v=e22';

export default {
  id: 'cataract', look: 'real', title: 'Lens development, congenital cataract and congenital glaucoma', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.62,
  cam: [3.4, 0.4, 3.4, 0, 0, 0], view: keyCam([[0, 3.6, 0.6, 3.0, 0, 0.2, 0], [0.22, 3.8, 0.2, 2.6, 0, 0, 0], [0.42, 0.6, 0.2, 4.6, 0, 0, 0], [0.62, 0.4, 0.2, 4.2, 0, 0, 0], [0.82, 0.6, 0.4, 4.8, 0, 0, 0], [1, 0.6, 0.4, 4.8, 0, 0, 0]]),
  steps: [
    [0, 'The lens placode', 'Where the optic vesicle meets the surface ectoderm, the ectoderm thickens into the lens placode, invaginates and pinches off as the lens vesicle inside the optic cup.'],
    [0.22, 'Lens fibres', 'Cells of the posterior wall of the vesicle elongate into primary lens fibres and fill the cavity. Secondary fibres are added from the equator throughout life, and the lens becomes transparent as the fibres lose their nuclei.'],
    [0.42, 'Congenital cataract', 'A lens that is opaque from birth, a congenital cataract, may be inherited or caused by infection, notably rubella in the first weeks of pregnancy, or by metabolic disorders such as galactosaemia. The red reflex is absent or white.'],
    [0.62, 'Urgent treatment', 'Because a clear image is needed for the visual pathways to develop, a dense cataract must be removed within the first weeks of life; otherwise permanent amblyopia results. Every newborn should have the red reflex checked.'],
    [0.82, 'Congenital glaucoma', 'If the drainage angle and the canal of Schlemm develop abnormally, aqueous humour cannot drain, pressure rises, and the infant eye stretches: a large, cloudy cornea, watering and light sensitivity, buphthalmos. It can follow rubella or be inherited, and needs surgery.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ect = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.6, 2.6), M(0xe8c8b0, { bump: 0.4, fade: true })); ect.position.x = 1.4; g.add(ect);
    const cupM = M(0x3a2a2a, { bump: 0.4, side: THREE.DoubleSide, fade: true }), cup = new THREE.Mesh(new THREE.SphereGeometry(1.1, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.62), cupM); cup.rotation.z = -Math.PI / 2; g.add(cup);
    const lensM = M(0xe8eef8, { op: 0.6, fade: true, rough: 0.05, coat: 1 }), lens = ellip(lensM, V(), [1, 1, 1]); g.add(lens);
    const eyeM = M(0xf6f4f0, { coat: 1, rough: 0.2, fade: true }), eye = ellip(eyeM, V(0, 0, 0), [1.2, 1.2, 1.2]); g.add(eye);
    const irisM = M(0x5a7a9a, { bump: 0.6, fade: true }), iris = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.8, 64), irisM); iris.position.set(0, 0, 1.16); g.add(iris); irisSkin(iris);
    const pupM = M(0x050505, { flat: true, fade: true }), pup = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), pupM); pup.position.set(0, 0, 1.17); g.add(pup);
    const cornM = M(0xdfe8f4, { op: 0.3, fade: true, rough: 0.05, coat: 1 }), corn = ellip(cornM, V(0, 0, 0.95), [0.9, 0.9, 0.35]); g.add(corn);
    S.lab('Surface ectoderm: lens placode', V(1.5, 0.9, 0.3), 0.0, 0.22, [44, -10]);
    S.lab('Lens vesicle in the optic cup', V(0.5, 0.4, 0.3), 0.08, 0.42, [-44, -10]);
    S.lab('White pupil: cataract', V(0, 0, 1.2), 0.46, 0.8, [44, 10]);
    S.lab('Large, cloudy cornea', V(0.5, 0.6, 1.1), 0.84, 1, [44, -10]);
    return (t) => {
      const inv = ss(t, 0.04, 0.18), fr = ss(t, 0.4, 0.46), cat = ss(t, 0.44, 0.52) * (1 - ss(t, 0.8, 0.84)), gl = ss(t, 0.84, 0.92);
      setOp(ect.material, 1 - fr); setOp(cupM, (1 - fr) * 0.55);
      lens.position.set(lerp(1.35, 0.55, inv), 0, 0); lens.scale.set(lerp(0.08, 0.32, inv), lerp(0.5, 0.42, inv), lerp(0.5, 0.42, inv)); setOp(lensM, 1 - fr);
      [eyeM, irisM, pupM, cornM].forEach(m => setOp(m, fr * (m === cornM ? 0.3 + 0.5 * gl : 1)));
      pupM.color.set(cat > 0.5 ? 0xe8e8e4 : 0x050505); eye.scale.setScalar(1.2 * (1 + 0.18 * gl)); corn.scale.set(0.9 * (1 + 0.3 * gl), 0.9 * (1 + 0.3 * gl), 0.35); corn.position.z = 0.95 + 0.2 * gl;
      cornM.color.set(gl > 0.5 ? 0xc8d4e0 : 0xdfe8f4); iris.position.z = 1.16 + 0.27 * gl; pup.position.z = 1.17 + 0.275 * gl;
    };
  },
};
