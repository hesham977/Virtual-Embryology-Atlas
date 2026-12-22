/* ---------- 219. Laryngeal web and atresia */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e20';

export default {
  id: 'laryngweb', look: 'real', title: 'Laryngeal web and laryngeal atresia', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.55,
  cam: [3.64, 1.3, 5.98, 0.0, 0.3, 0.0], view: keyCam([[0.0, 3.64, 1.3, 5.98, 0.0, 0.3, 0.0], [0.24, 0.26, 4.42, 3.38, 0.0, 0.3, 0.0], [0.5, 0.13, 4.68, 3.12, 0.0, 0.3, 0.0], [0.74, 3.64, 0.78, 5.72, 0.0, 0.0, 0.0], [1.0, 3.64, 1.3, 5.98, 0.0, 0.3, 0.0]]),
  steps: [
    [0, 'The laryngeal lumen closes', 'The larynx forms at the top of the respiratory diverticulum, from endoderm surrounded by mesenchyme of the fourth and sixth pharyngeal arches. Around the seventh week its epithelium proliferates so much that the lumen is temporarily blocked.'],
    [0.24, 'Recanalisation', 'By about the tenth week the epithelial plug breaks down and the lumen reopens. Folds of tissue left at the sides form the laryngeal ventricles, with the vestibular folds above and the vocal folds below.'],
    [0.5, 'A laryngeal web', 'If recanalisation is incomplete, a membrane remains joining the vocal folds, usually at the front. A web causes a weak or hoarse cry and stridor from birth, depending on how much of the airway it closes. Webs are associated with 22q11 deletion.'],
    [0.74, 'Laryngeal atresia', 'Complete failure leaves the larynx closed. Fluid secreted by the fetal lungs cannot escape, so the lungs become large and bright on ultrasound, the diaphragm flattens and hydrops may follow: congenital high airway obstruction syndrome. Survival needs an airway established during a planned delivery while the baby is still on placental support.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const lxM = M(0xe8c8b8, { bump: 0.5, op: 0.45, fade: true, side: THREE.DoubleSide }), lx = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.45, 2.2, 40, 1, true), lxM); lx.position.y = 0.3; g.add(lx);
    const cart = M(0xd8c8b0, { bump: 0.5, op: 0.7, fade: true }), thy = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.7, 30, 1, true, -1.2, 2.4), cart); thy.position.set(0, 0.5, 0); thy.material.side = THREE.DoubleSide; g.add(thy);
    const plM = M(0xf0c8b0, { bump: 0.4 }), plug = ellip(plM, V(0, 0.3, 0), [0.48, 0.8, 0.48]); g.add(plug);
    const vfM = M(0xf4e8dc, { bump: 0.3 }), vf = [-1, 1].map(s => { const m = ellip(vfM, V(s * 0.3, 0.1, 0), [0.18, 0.06, 0.42]); g.add(m); return m; });
    const wbM = M(0xf8d8d0, { op: 0.8, fade: true, side: THREE.DoubleSide }), web = new THREE.Mesh(new THREE.CircleGeometry(0.42, 30, Math.PI * 0.15, Math.PI * 0.7), wbM); web.rotation.x = -Math.PI / 2; web.position.y = 0.1; g.add(web);
    const lgM = M(0xd8909a, { bump: 0.6 }), lungs = [-1, 1].map(s => { const m = ellip(lgM, V(s * 1.1, -2.1, 0), [0.7, 0.9, 0.6]); g.add(m); return m; });
    const tr = tube([V(0, -0.8, 0), V(0, -1.3, 0)], 0.3, M(0xe8d0c0, { bump: 0.3 }), 8); g.add(tr);
    const air = new Flow(g, [V(0, -1.3, 0), V(0, 0.3, 0), V(0, 1.6, 0)], 14, 0xbfe6ff, 0.05, 0.7);
    S.lab('Epithelial plug closes the lumen', () => plug.position, 0.04, 0.26, [44, -20]);
    S.lab('Vocal folds', () => vf[0].position, 0.28, 0.5, [-44, 10]);
    S.lab('Anterior web between the vocal folds', () => web.position.clone().add(V(0, 0, 0.25)), 0.52, 0.74, [44, -10]);
    S.lab('Large, fluid-filled lungs (CHAOS)', () => lungs[1].position, 0.76, 1, [44, 10]);
    return (t) => {
      const s = t * D, op = ss(t, 0.0, 0.12) * (1 - ss(t, 0.24, 0.4)) + ss(t, 0.74, 0.82), atr = ss(t, 0.74, 0.84);
      plug.visible = op > 0.01; plug.scale.set(0.48 * op, 0.8 * op, 0.48 * op);
      vf.forEach(m => m.visible = op < 0.6); setOp(wbM, 0.8 * win(t, 0.5, 0.76)); setOp(lxM, 0.45);
      lungs.forEach(m => m.scale.set(0.7, 0.9, 0.6).multiplyScalar(1 + 0.4 * atr));
      air.update(s, win(t, 0.3, 0.74) * (1 - 0.6 * win(t, 0.5, 0.76)));
    };
  },
};
