/* ---------- 173. Parturition */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e22';
import { fetus as fetusKit } from './_kit.js?v=e22';

export default {
  id: 'parturition', look: 'real', title: 'Parturition: the onset and stages of labour', ch: 'General embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.5,
  cam: [5.4, 0.3, 5.4, 0.0, -0.2, 0.0], view: keyCam([[0.0, 5.4, 0.3, 5.4, 0.0, -0.2, 0.0], [0.22, 4.8, 0.9, 4.5, 0.0, 0.2, 0.0], [0.44, 5.1, -0.6, 4.5, 0.0, -0.8, 0.0], [0.66, 5.4, -0.9, 5.1, 0.0, -1.0, 0.0], [0.84, 5.4, 0.3, 5.4, 0.0, -0.2, 0.0], [1.0, 5.4, 0.3, 5.4, 0.0, -0.2, 0.0]]),
  steps: [
    [0, 'At term', 'At about 38 weeks after fertilisation, the fetus usually lies head down in the uterus, surrounded by amniotic fluid, with the placenta attached to the uterine wall.'],
    [0.22, 'What starts labour', 'The signals that start labour are not fully understood. The maturing fetal adrenal increases cortisol, which drives the placenta to make more oestrogen relative to progesterone. This increases oxytocin receptors and prostaglandins in the uterus, and contractions become regular.'],
    [0.44, 'First stage: dilatation', 'Regular contractions shorten and open the cervix until it is fully dilated at about 10 centimetres. This is the longest stage, often many hours in a first labour. The membranes usually rupture during this stage.'],
    [0.66, 'Second stage: expulsion', 'From full dilatation, contractions and maternal effort push the fetus down the birth canal. The head rotates and flexes to fit the pelvis, and the baby is born.'],
    [0.84, 'Third and fourth stages', 'In the third stage the placenta separates from the uterine wall and is delivered with the membranes; contraction of the uterine muscle then compresses the spiral arteries and limits bleeding. Failure of this contraction is the main cause of postpartum haemorrhage.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const utM = M(0xc87068, { bump: 0.6, op: 0.45, fade: true, side: THREE.DoubleSide }), ut = ellip(utM, V(0, 0.4, 0), [1.2, 1.6, 1.1]); g.add(ut);
    const cx = tube([V(0, -1.15, 0), V(0, -1.7, 0)], 0.22, M(0xd08070, { bump: 0.5 }), 8); g.add(cx);
    const fetus = new THREE.Group(); g.add(fetus);
    const FI = new THREE.Group(); FI.rotation.z = Math.PI; FI.scale.setScalar(1.05); FI.position.y = 0.05; fetus.add(FI); fetusKit(FI);
    const plM = M(0x8e3046, { bump: 0.9, fade: true }), pl = ellip(plM, V(0.95, 1.2, 0), [0.15, 0.55, 0.55]); g.add(pl);
    const afM = M(0x9ac8f0, { op: 0.25, fade: true }), af = ellip(afM, V(0, 0.4, 0), [1.08, 1.48, 1.0]); g.add(af);
    S.lab('Uterus', V(1.1, 0.0, 0.5), 0.02, 0.44, [44, 10]);
    S.lab('Placenta', V(1.05, 1.2, 0.3), 0.02, 0.22, [44, -10]);
    S.lab('Cervix', V(0.2, -1.4, 0.2), 0.02, 0.48, [44, 10]);
    S.lab('Oxytocin and prostaglandins: contractions', V(1.1, 0.8, 0.4), 0.24, 0.44, [44, -10]);
    S.lab('Cervix dilates', V(0.62, -1.42, 0.2), 0.5, 0.66, [44, 10]);
    S.lab('Placenta separates', () => pl.position, 0.86, 1, [44, -10]);
    return (t) => {
      const s = t * D, con = ss(t, 0.22, 0.3) * (0.5 + 0.5 * Math.sin(s * 2.5)), dil = ss(t, 0.44, 0.62), exp = ss(t, 0.66, 0.82), sep = ss(t, 0.84, 0.92);
      ut.scale.set(1.2 * (1 - 0.06 * con), 1.6 * (1 - 0.05 * con) * (1 - 0.35 * exp), 1.1 * (1 - 0.06 * con)); ut.position.y = 0.4 - 0.2 * exp; setOp(utM, 1);
      cx.position.y = -1.425 * 0.6 * dil; cx.scale.set(1 + 2.2 * dil, 1 - 0.6 * dil, 1 + 2.2 * dil);
      fetus.position.y = lerp(0, -0.4, dil) - 2.4 * exp; setOp(afM, 1 * (1 - ss(t, 0.5, 0.58)));
      pl.position.set(lerp(0.95, 0.4, sep), lerp(1.2, -1.2, ss(t, 0.9, 0.98)), 0); setOp(plM, 1);
    };
  },
};
