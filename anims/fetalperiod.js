/* ---------- 100. The fetal period: growth, dating and viability */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e21';
import { fetus } from './_kit.js?v=e21';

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
    const FG = new THREE.Group(); g.add(FG); const FT = fetus(FG);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.06), M(0xffd24a, { em: 0xffb000, emI: 0.5 })); g.add(bar);
    S.lab('Head about half the length', () => V(0.2, 0.62, 0.32).multiplyScalar(FG.scale.x), 0.02, 0.4, [44, -10]);
    S.lab('Crown-rump length', () => bar.position, 0.2, 0.4, [44, 0]);
    S.lab('Limbs reach proportions', () => V(0.2, -0.45, 0.3).multiplyScalar(FG.scale.x), 0.42, 0.6, [44, 10]);
    S.lab('Limit of viability', () => V(0.24, 0.05, 0.25).multiplyScalar(FG.scale.x), 0.62, 0.8, [44, -10]);
    S.lab('Fat laid down', () => V(0.22, -0.2, 0.3).multiplyScalar(FG.scale.x), 0.82, 1, [44, 0]);
    return (t) => {
      const gr = ss(t, 0.0, 0.95), fat = ss(t, 0.82, 0.95), q = (v) => Math.round(v * 20) / 20;
      FT.set({ head: q(lerp(1.3, 0.95, gr)), limbs: q(lerp(0.55, 1.15, ss(t, 0.1, 0.6))), girth: q(lerp(0.85, 1.0, gr) + 0.12 * fat), puffy: 0 });
      const sc = lerp(0.65, 1.55, gr); FG.scale.setScalar(sc); FG.position.y = 0;
      const h = 0.42 * sc, bl = 0.95 * sc, head = { position: V(0, 0.55 * sc, 0) };
      bar.position.set(0.9 * sc + 0.3, (0.97 * sc - 0.7 * sc) / 2, 0.2); bar.scale.y = 0.97 * sc + 0.7 * sc;
    };
  },
};
