/* ---------- 137. Development of the larynx */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e29';

export default {
  id: 'larynx', look: 'real', title: 'Development of the larynx: laryngomalacia, webs and atresia', ch: 'Systemic embryology', sys: 'Respiratory system', dur: 44, poster: 0.55,
  cam: [2.6, 0.6, 5.0, 0, 0.2, 0], view: keyCam([[0, 2.6, 0.6, 5.0, 0, 0.2, 0], [0.2, 0.2, 3.6, 2.6, 0, 0.6, 0], [0.42, 2.0, 0.8, 4.0, 0, 0.4, 0], [0.62, 0.2, 3.4, 1.8, 0, 0.6, 0], [0.82, 0.2, 3.2, 2.0, 0, 0.6, 0], [1, 2.6, 0.6, 5.0, 0, 0.2, 0]]),
  steps: [
    [0, 'The laryngotracheal opening', 'The lining of the larynx comes from endoderm of the laryngotracheal tube, and its cartilages and muscles from mesenchyme of the fourth and sixth pharyngeal arches. Its opening into the pharynx begins as a slit-like laryngeal orifice.'],
    [0.2, 'Arytenoid swellings and recanalisation', 'Mesenchyme forms two arytenoid swellings that turn the slit into a T-shaped opening. The epithelium proliferates and temporarily blocks the lumen, then recanalises by week 10, leaving the laryngeal ventricles bounded by the vocal and vestibular folds.'],
    [0.42, 'Nerves', 'Muscles from the fourth arch are supplied by the superior laryngeal nerve, and those from the sixth arch by the recurrent laryngeal nerve, both branches of the vagus.'],
    [0.62, 'Laryngeal web and atresia', 'Incomplete recanalisation leaves a membrane across the glottis, a laryngeal web, causing a weak cry and noisy breathing. Complete failure, laryngeal atresia, blocks the airway; trapped lung fluid makes the lungs large and bright on prenatal ultrasound.'],
    [0.82, 'Laryngomalacia', 'In laryngomalacia, the commonest cause of noisy breathing in infants, soft supraglottic tissues collapse inward on inspiration, producing stridor that is worse when feeding or lying on the back. Most children outgrow it by about 18 months.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const phM = M(0xd8a090, { bump: 0.4, op: 0.35, fade: true, side: THREE.DoubleSide }), ph = tube([V(0, 2.0, -0.2), V(0, 1.0, -0.3), V(0, -0.2, -0.4)], 0.55, phM, 20); g.add(ph);
    const tr = tube([V(0, 0.3, 0.3), V(0, -0.8, 0.35), V(0, -2.0, 0.4)], 0.3, M(0xe0b8a8, { bump: 0.3 }), 20); g.add(tr);
    const ring = [...Array(6)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.05, 8, 24, Math.PI * 1.5), M(0xeae0d0, { rough: 0.5 })); m.rotation.x = Math.PI / 2; m.rotation.z = Math.PI * 0.75; m.position.set(0, -0.4 - i * 0.28, 0.36); g.add(m); return m; });
    const thy = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.42, 0.6, 30, 1, true, -1.2, 2.4), M(0xeae0d0, { rough: 0.5, side: THREE.DoubleSide })); thy.position.set(0, 0.6, 0.3); g.add(thy);
    const ar = [-1, 1].map(sd => { const m = ellip(M(0xd89a8a, { bump: 0.5 }), V(sd * 0.14, 0.95, 0.15), [0.1, 0.12, 0.1]); g.add(m); return m; });
    const epi = ellip(M(0xd89a8a, { bump: 0.4 }), V(0, 1.2, 0.5), [0.28, 0.08, 0.2]); g.add(epi);
    const vf = [-1, 1].map(sd => { const m = ellip(M(0xf0e0d8, { coat: 1 }), V(sd * 0.12, 0.75, 0.3), [0.1, 0.03, 0.25]); g.add(m); return m; });
    const webM = M(0xf0c8c0, { op: 0.8, fade: true, side: THREE.DoubleSide }), web = new THREE.Mesh(new THREE.CircleGeometry(0.26, 28), webM); web.rotation.x = -Math.PI / 2; web.position.set(0, 0.75, 0.3); g.add(web);
    const nM = M(0xf4e8a0, { fade: true }), sln = tube([V(-0.8, 1.8, -0.2), V(-0.6, 1.0, 0.2), V(-0.3, 0.6, 0.5)], 0.025, nM, 16), rln = tube([V(-0.6, -2.0, 0.0), V(-0.45, -0.8, 0.2), V(-0.25, 0.5, 0.25)], 0.025, nM, 16); g.add(sln, rln);
    S.lab('Laryngotracheal tube', V(0, -0.45, 0.4), 0.02, 0.2, [44, 10]);
    S.lab('Arytenoid swellings', V(0.14, 0.95, 0.3), 0.2, 0.42, [44, -10]);
    S.lab('Vocal folds', V(0.12, 0.75, 0.45), 0.3, 0.62, [44, 10]);
    S.lab('Superior laryngeal nerve (arch 4)', V(-0.6, 1.0, 0.2), 0.44, 0.62, [-44, -10]);
    S.lab('Recurrent laryngeal nerve (arch 6)', V(-0.45, -0.8, 0.2), 0.44, 0.62, [-44, 10]);
    S.lab('Laryngeal web', V(0, 0.75, 0.4), 0.64, 0.82, [44, -10]);
    S.lab('Floppy supraglottis', V(0, 1.2, 0.6), 0.84, 1, [44, -10]);
    return (t) => {
      setOp(phM, 0.3); const s = t * D, sw = ss(t, 0.18, 0.28); ar.forEach(m => m.scale.set(0.1 * (0.4 + 0.6 * sw), 0.12 * (0.4 + 0.6 * sw), 0.1));
      const occ = win(t, 0.26, 0.36) + win(t, 0.62, 0.82) * 0.7; setOp(webM, occ * 0.8); setOp(nM, win(t, 0.42, 0.62));
      const mal = win(t, 0.82, 1) * (0.5 + 0.5 * Math.sin(s * 4)); epi.scale.set(0.28 * (1 - 0.35 * mal), 0.08, 0.2); epi.position.z = 0.5 - 0.15 * mal; ar.forEach((m, i) => { m.position.x = (i ? 1 : -1) * 0.14 * (1 - 0.4 * mal); });
    };
  },
};
