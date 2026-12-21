/* ---------- 100. The fetal period: growth, dating and viability */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e16';

export default {
  id: 'fetalperiod', look: 'real', title: 'The fetal period: growth, dating and viability', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.6,
  cam: [0.6, 0.4, 6.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 4.6, 0, 0, 0], [0.2, 0.6, 0.4, 5.4, 0, 0, 0], [0.4, 1.0, 0.6, 6.4, 0, 0, 0], [0.6, 0.6, 0.6, 7.4, 0, 0.2, 0], [0.8, 1.4, 0.8, 8.2, 0, 0.2, 0], [1, 0.6, 0.6, 8.4, 0, 0.2, 0]]),
  steps: [
    [0, 'From embryo to fetus', 'By the end of week 8 all the major organs have begun to form, and the embryo looks recognisably human. The fetal period, from week 9 to birth, is mainly one of growth and maturation of tissues and organs.'],
    [0.2, 'Weeks 9 to 12', 'The head is still about half the crown-rump length. The intestines return from the umbilical cord around week 10, the external genitalia become distinguishable by week 12, and urine production begins. Crown-rump length on ultrasound in the first trimester dates the pregnancy most accurately.'],
    [0.4, 'Weeks 13 to 20', 'Growth is very rapid. The limbs reach their relative proportions, ossification is visible on ultrasound, and the mother feels movements, quickening, from about 16 to 20 weeks. Lanugo hair and vernix caseosa cover the skin.'],
    [0.6, 'Weeks 21 to 26', 'The fetus gains weight, the skin is wrinkled and translucent, and the lungs begin to make surfactant. From about 22 weeks some fetuses born early can survive with intensive care, but immaturity of the lungs and brain is the main limit.'],
    [0.8, 'Weeks 27 to birth', 'Fat is laid down under the skin, the eyes open, and the lungs and nervous system mature. Birth is usually at 38 weeks after fertilisation, 40 weeks after the last menstrual period, with a weight of about 3,000 to 3,400 grams.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const sk = M(0xe3a88e, { bump: 0.4, coat: 0.6 });
    const head = ellip(sk, V(), [1, 1, 1]), body = ellip(sk, V(), [1, 1, 1]); g.add(head, body);
    const limbs = [0, 1, 2, 3].map(() => { const m = tube([V(0, 0, 0), V(0, -1, 0)], 1, sk, 8); g.add(m); return m; });
    const eye = ellip(M(0x3a2018, { flat: true }), V(), [0.06, 0.06, 0.03]); g.add(eye);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.06), M(0xffd24a, { em: 0xffb000, emI: 0.5 })); g.add(bar);
    S.lab('Head about half the length', V(0, 0.9, 0.6), 0.02, 0.4, [44, -10]);
    S.lab('Crown-rump length', V(1.2, 0, 0), 0.2, 0.4, [44, 0]);
    S.lab('Limbs reach proportions', V(0.6, -1.2, 0.5), 0.42, 0.6, [44, 10]);
    S.lab('Limit of viability', V(0.8, 0.6, 0.6), 0.62, 0.8, [44, -10]);
    S.lab('Fat laid down', V(0.8, -0.2, 0.7), 0.82, 1, [44, 0]);
    return (t) => {
      const gr = ss(t, 0.0, 0.95), h = lerp(0.42, 0.9, gr), bl = lerp(0.5, 1.6, gr), fat = ss(t, 0.82, 0.95);
      head.scale.setScalar(h); head.position.set(0, bl * 0.55 + h * 0.6, 0.1);
      body.scale.set(lerp(0.36, 0.85, gr) * (1 + 0.15 * fat), bl, lerp(0.32, 0.7, gr) * (1 + 0.15 * fat)); body.position.set(0, 0, 0);
      const lw = lerp(0.07, 0.22, gr) * (1 + 0.2 * fat), ll = lerp(0.35, 1.5, ss(t, 0.1, 0.6));
      limbs.forEach((m, i) => { const arm = i < 2, sd = i % 2 ? 1 : -1; m.scale.set(lw, ll * (arm ? 0.8 : 1.0), lw); m.position.set(sd * lerp(0.35, 0.85, gr), arm ? bl * 0.35 : -bl * 0.75, 0.2); m.rotation.set(arm ? -0.6 : -1.0, 0, sd * 0.3); });
      eye.position.set(h * 0.4, head.position.y + h * 0.1, 0.1 + h * 0.88);
      bar.position.set(1.1, (head.position.y + h - bl) / 2, 0.2); bar.scale.y = head.position.y + h + bl;
    };
  },
};
