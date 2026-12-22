/* ---------- 135. The cardiac conduction system */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, crv } from '../anim.js?v=e20';
import { heart4, REAL } from './_heart4.js?v=e20';

export default {
  id: 'conduction', look: 'real', title: 'Development of the conduction system and congenital heart block', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.5,
  cam: [0.6, 0.6, 6.6, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.6, 6.6, 0, 0.2, 0], [0.22, -1.6, 1.2, 5.4, -0.4, 0.6, 0.2], [0.44, 0.2, 0.4, 5.2, 0, -0.2, 0.2], [0.68, 1.4, 0.6, 6.0, 0, 0, 0], [1, 0.6, 0.6, 6.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The first heartbeat', 'The tubular heart starts to beat around day 22. At first the pacemaker lies in the caudal part of the tube; it shifts to the sinus venosus, which becomes incorporated into the right atrium as the sinoatrial node.'],
    [0.22, 'The sinoatrial node', 'The sinoatrial node lies near the entry of the superior vena cava into the right atrium. Its cells depolarise spontaneously and set the heart rate.'],
    [0.44, 'Atrioventricular node and bundle', 'The atrioventricular node and the bundle of His develop from cells around the atrioventricular canal. Because the fibrous skeleton insulates atria from ventricles, the bundle is normally the only electrical path between them, dividing into right and left bundle branches and Purkinje fibres.'],
    [0.68, 'Congenital heart block', 'If the bundle is damaged or misplaced, impulses fail to reach the ventricles, which beat slowly at their own escape rate. Congenital complete heart block is strongly associated with maternal anti-Ro and anti-La antibodies in lupus, which cross the placenta and injure the fetal conducting tissue.'],
    [0.86, 'Accessory pathways', 'Sometimes a strand of muscle crosses the fibrous ring, forming an accessory pathway, as in Wolff-Parkinson-White syndrome, which can cause rapid re-entrant tachycardias.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({});
    const gl = (c) => M(c, { em: c, emI: 0.8, fade: true });
    const sa = ellip(gl(0xffd060), V(-0.72, 1.0, 0.35), [0.1, 0.07, 0.07]), av = ellip(gl(0xffd060), V(-0.12, 0.2, 0.35), [0.09, 0.06, 0.06]); g.add(sa, av);
    const pM = gl(0xffe080), path = [V(-0.12, 0.2, 0.35), V(0.02, -0.05, 0.38), V(0.05, -0.4, 0.38)], bun = tube(path, 0.025, pM, 16); g.add(bun);
    const rb = tube([V(0.05, -0.4, 0.38), V(-0.25, -0.9, 0.4), V(-0.5, -1.15, 0.35)], 0.02, pM, 20), lb = tube([V(0.05, -0.4, 0.38), V(0.35, -0.9, 0.4), V(0.65, -1.3, 0.3)], 0.02, pM, 20); g.add(rb, lb);
    const apM = gl(0xff8060), ap = tube([V(0.55, 0.55, 0.4), V(0.62, 0.2, 0.45), V(0.6, -0.1, 0.42)], 0.025, apM, 12); g.add(ap);
    const pulse = ellip(gl(0xffffff), V(), [0.06, 0.06, 0.06]); g.add(pulse);
    const route = crv([V(-0.72, 1.0, 0.35), V(-0.45, 0.6, 0.4), V(-0.12, 0.2, 0.35), V(0.02, -0.05, 0.38), V(0.05, -0.4, 0.38), V(0.35, -0.9, 0.4), V(0.65, -1.3, 0.3)]);
    S.lab('Sinoatrial node', V(-0.72, 1.0, 0.4), 0.02, 0.44, [-44, -10]);
    S.lab('Atrioventricular node', V(-0.12, 0.2, 0.4), 0.44, 0.86, [-44, 10]);
    S.lab('Bundle branches', V(0.35, -0.9, 0.45), 0.46, 0.68, [44, 10]);
    S.lab('Block: impulse stops at the AV node', V(-0.12, 0.2, 0.4), 0.7, 0.86, [44, -20]);
    S.lab('Accessory pathway', V(0.62, 0.2, 0.5), 0.88, 1, [44, -10]);
    return (t) => {
      const s = t * D, ph = (s * 0.7) % 1, blk = win(t, 0.68, 0.86);
      setOp(sa.material, ss(t, 0.18, 0.24)); setOp(av.material, ss(t, 0.4, 0.46)); setOp(pM, ss(t, 0.44, 0.5)); setOp(apM, ss(t, 0.86, 0.9));
      const lim = blk > 0.5 ? 0.38 : 1; const u = Math.min(ph, lim); pulse.position.copy(route.getPointAt(u)); pulse.visible = t > 0.2 && ph < lim + 0.02;
    };
  },
};
