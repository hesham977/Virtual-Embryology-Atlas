/* ---------- 51. Infantile hypertrophic pyloric stenosis */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e34';
import { mirrored } from './_kit.js?v=e34';

export default {
  id: 'pyloric', look: 'real', title: 'Infantile hypertrophic pyloric stenosis', ch: 'Clinical embryology', sys: 'Digestive system', dur: 42, poster: 0.5,
  cam: [-0.6, 0.8, 7.4, -0.2, 0, 0], view: keyCam([[0, -0.4, 1.0, 7.8, 0, 0.1, 0], [0.2, -2.2, 0.6, 5.0, -0.7, -0.1, 0], [0.4, -0.4, 1.4, 6.8, 0.2, 0.2, 0], [0.6, -2.6, 0.4, 4.4, -0.7, -0.1, 0], [0.8, -1.6, 1.8, 4.6, -0.7, 0.0, 0], [1, -0.4, 0.8, 7.6, -0.1, 0, 0]]),
  steps: [
    [0, 'The normal pylorus', 'The pylorus is the outlet of the stomach. A ring of circular smooth muscle, the pyloric sphincter, controls the passage of food into the duodenum.'],
    [0.2, 'Hypertrophy of the muscle', 'In pyloric stenosis the circular and, to a lesser degree, the longitudinal muscle thicken markedly, narrowing and lengthening the pyloric canal. The thickened pylorus can be felt as a firm, olive-shaped mass in the upper abdomen.'],
    [0.4, 'Projectile vomiting', 'Symptoms usually start between about 3 and 6 weeks after birth. Strong peristaltic waves cannot push the milk through, and the baby vomits forcefully. Because the block is above the duodenum, the vomit contains no bile.'],
    [0.6, 'Who is affected', 'It affects about 1 in 150 boys and 1 in 750 girls, and is often familial. Repeated vomiting causes dehydration and a hypochloraemic, hypokalaemic metabolic alkalosis. Ultrasound confirms a thick, long pyloric muscle.'],
    [0.8, 'Pyloromyotomy', 'After the fluids and salts are corrected, the thickened muscle is split lengthwise down to the mucosa, leaving the mucosa intact, so that it bulges and the canal opens. Babies usually feed normally within a day.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 42;
    const stM = M(0xd48474, { bump: 0.5, op: 0.6, fade: true }), st = ellip(stM, V(-1.2, 0.3, 0), [1.5, 1.0, 0.85]); st.rotation.z = -0.35; g.add(st);
    const es = tube([V(-1.8, 2.6, 0), V(-1.7, 1.6, 0), V(-1.6, 1.1, 0)], 0.18, M(0xd58a7c, { bump: 0.4 }), 20); g.add(es);
    const mucM = M(0xe9a59a, { bump: 0.4 }), muc = tube([V(0.1, -0.15, 0), V(0.7, -0.25, 0), V(1.3, -0.35, 0)], 0.12, mucM, 30); g.add(muc);
    const muscM = M(0xc8705e, { bump: 0.6, op: 0.85, fade: true }), musc = tube([V(0.1, -0.15, 0), V(0.7, -0.25, 0), V(1.3, -0.35, 0)], 1, muscM, 30); g.add(musc);
    const duo = tube([V(1.3, -0.35, 0), V(1.9, -0.6, 0), V(2.2, -1.5, 0.1), V(2.0, -2.4, 0.2)], 0.22, M(0xd48474, { bump: 0.5 }), 30); g.add(duo);
    const wave = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.09, 12, 40), M(0xb86058, { fade: true })); wave.rotation.y = Math.PI / 2; g.add(wave);
    const cutM = M(0x3a1418, { fade: true, flat: true }), cut = ellip(cutM, V(0.7, 0.18, 0.05), [0.65, 0.05, 0.08]); g.add(cut);
    const bulM = M(0xf0b8a8, { fade: true }), bul = ellip(bulM, V(0.7, 0.16, 0.05), [0.55, 0.08, 0.09]); g.add(bul);
    const milk = new Flow(g, [V(-1.8, 2.8, 0), V(-1.6, 1.2, 0), V(-1.2, 0.2, 0.2), V(-0.3, -0.1, 0.2), V(0.1, -0.15, 0)], 20, 0xf6efe2, 0.06, 0.5);
    const vom = new Flow(g, [V(-0.2, -0.1, 0.2), V(-1.0, 0.4, 0.3), V(-1.6, 1.2, 0), V(-1.8, 2.6, 0), V(-1.9, 3.6, 0)], 22, 0xf6efe2, 0.07, 1.1);
    const pass = new Flow(g, [V(-0.6, 0.0, 0.1), V(0.1, -0.15, 0), V(1.3, -0.35, 0), V(2.1, -1.0, 0.1), V(2.0, -2.4, 0.2)], 16, 0xf6efe2, 0.05, 0.5);
    S.lab('Stomach', V(-1.8, 0.9, 0.8), 0, 1, [-40, -10]);
    S.lab('Pyloric sphincter', V(0.7, 0.1, 0.2), 0.02, 0.2, [30, -40]);
    S.lab('Duodenum', V(2.2, -1.5, 0.3), 0, 1, [40, 10]);
    S.lab('Thick circular muscle: the "olive"', V(0.7, 0.4, 0.3), 0.22, 0.4, [30, -40]);
    S.lab('Narrow, long pyloric canal', V(1.2, -0.3, 0.3), 0.26, 0.4, [40, 20]);
    S.lab('Visible peristalsis', V(-1.0, 0.3, 0.9), 0.42, 0.58, [-40, 20]);
    S.lab('Projectile, non-bilious vomiting', V(-1.8, 2.4, 0.1), 0.44, 0.6, [-44, -10]);
    S.lab('Muscle split down to the mucosa', V(0.7, 0.2, 0.2), 0.82, 1, [30, -40]);
    return (t) => {
      const s = t * D, hyp = ss(t, 0.2, 0.32) * (1 - 0.35 * ss(t, 0.82, 0.9)), my = ss(t, 0.8, 0.86);
      musc.scale.set(1 + 0.25 * hyp, 0.24 + 0.32 * hyp, 0.24 + 0.32 * hyp); musc.position.set(0, 0, 0);
      const k = ((s * 0.35) % 1); wave.position.set(lerp(-2.2, -0.2, k), lerp(0.75, -0.1, k), 0); wave.scale.setScalar(lerp(1.0, 0.45, k));
      setOp(wave.material, win(t, 0.42, 0.62) * Math.sin(k * Math.PI)); setOp(cutM, my); setOp(bulM, my);
      milk.update(s, win(t, 0.36, 0.62)); vom.update(s, win(t, 0.46, 0.62)); pass.update(s, win(t, 0.02, 0.2) + win(t, 0.88, 1.01));
    };
  },
};
