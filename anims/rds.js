/* ---------- 218. Surfactant and respiratory distress syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';
import { R, dots } from './_kit.js?v=e16';

export default {
  id: 'rds', look: 'real', title: 'Surfactant and neonatal respiratory distress syndrome', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 46, poster: 0.3,
  cam: [0.6, 0.8, 5.6, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.8, 5.6, 0, 0.2, 0], [0.24, 1.6, 0.4, 3.0, 0.6, 0.4, 0.2], [0.5, 0.4, 0.8, 5.0, 0, 0.2, 0], [0.74, -0.8, 1.2, 5.4, 0, 0.2, 0], [1, 0.6, 0.8, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Surface tension in the alveoli', 'Each alveolus is lined by a thin film of fluid. Surface tension in this film pulls the alveolus inward, and it pulls hardest on the smallest alveoli, which tend to collapse at the end of each breath.'],
    [0.24, 'Type II pneumocytes make surfactant', 'Surfactant, a mixture of phospholipids and proteins stored in lamellar bodies of type II pneumocytes, lowers this surface tension. Production starts around 24 weeks and becomes adequate at about 34 to 36 weeks; cortisol speeds it up, and maternal diabetes delays it.'],
    [0.5, 'Without enough surfactant', 'In a preterm baby alveoli collapse with each breath, so every breath needs great effort. Damaged alveoli leak protein that forms hyaline membranes. Within hours of birth the baby has fast breathing, grunting, recession and cyanosis; the chest X-ray shows a ground-glass pattern with air bronchograms.'],
    [0.74, 'Prevention and treatment', 'Corticosteroids given to the mother before an expected preterm birth speed up lung maturation. Affected babies receive continuous positive airway pressure and surfactant instilled into the trachea. Long-term ventilation can lead to bronchopulmonary dysplasia.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const brM = M(0xe8c0b8, { bump: 0.3 }), br = tube([V(0, 2.6, 0), V(0, 1.4, 0), V(0, 0.9, 0)], 0.12, brM, 10); g.add(br);
    const C = [V(-0.75, 0.2, 0), V(0.75, 0.2, 0), V(0, -0.35, 0.4), V(0, 0.35, -0.6), V(-0.4, -0.6, -0.4), V(0.5, -0.55, -0.3), V(0, 0.95, 0.5)];
    const rad = [0.55, 0.5, 0.48, 0.45, 0.32, 0.34, 0.36];
    const aM = M(0xe8a0a4, { bump: 0.4, op: 0.75, fade: true, side: THREE.DoubleSide }), al = C.map((p, i) => { const m = ellip(aM, p, [rad[i], rad[i], rad[i]]); g.add(m); return m; });
    const sM = M(0xf8f0a0, { em: 0xd0c040, emI: 0.6 }), N = 90;
    const sf = dots(g, N, sM, (i, t) => { const j = i % C.length, a = R(i) * 6.28, b = (R(i + 50) - 0.5) * 3.0, r = al[j].scale.x * 1.01; return [C[j].clone().add(V(r * Math.cos(a) * Math.cos(b), r * Math.sin(b), r * Math.sin(a) * Math.cos(b))), 0.025 * ss(t, 0.26 + 0.002 * i, 0.36 + 0.002 * i) * (1 - ss(t, 0.48, 0.52)) + 0.025 * ss(t, 0.82, 0.9)]; });
    const t2 = ellip(M(0xd07860, { bump: 0.5 }), V(-0.45, 0.65, 0.3), [0.12, 0.1, 0.1]); g.add(t2);
    const hmM = M(0xf0e8f8, { op: 0.6, fade: true, side: THREE.DoubleSide }), hm = ellip(hmM, V(0.75, 0.2, 0), [0.2, 0.2, 0.2]); g.add(hm);
    S.lab('Alveolus lined by fluid', () => al[1].position, 0.02, 0.24, [44, -20]);
    S.lab('Type II pneumocyte', () => t2.position, 0.24, 0.5, [-44, -20]);
    S.lab('Surfactant film', () => al[0].position, 0.3, 0.5, [-44, 10]);
    S.lab('Small alveoli collapse', () => al[4].position, 0.52, 0.74, [-44, 10]);
    S.lab('Hyaline membrane', () => hm.position, 0.56, 0.74, [44, -10]);
    S.lab('Surfactant given into the trachea', V(0, 1.6, 0), 0.78, 1, [44, -10]);
    return (t) => {
      const s = t * D, br_ = 0.5 + 0.5 * Math.sin(s * 1.6), noS = ss(t, 0.5, 0.56) * (1 - ss(t, 0.8, 0.88));
      al.forEach((m, i) => { const small = rad[i] < 0.4, col = noS * (small ? 0.75 : 0.35) * (1 - br_); const r = rad[i] * (0.85 + 0.15 * br_) * (1 - col); m.scale.setScalar(Math.max(0.04, r)); });
      setOp(aM, 0.75); sf.set(t); setOp(hmM, 0.6 * noS); hm.scale.setScalar(al[1].scale.x * 0.95);
    };
  },
};
