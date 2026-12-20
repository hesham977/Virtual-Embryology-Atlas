/* ---------- 131. Bicuspid aortic valve and aortic stenosis */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e14';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e14';

export default {
  id: 'bicuspid', look: 'real', title: 'Bicuspid aortic valve and congenital aortic stenosis', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.5,
  cam: [2.2, 1.2, 6.8, 0.2, 0.6, 0], view: keyCam([[0, 2.2, 1.2, 6.8, 0.2, 0.6, 0], [0.22, 1.2, 2.6, 3.6, 0.15, 0.9, 0.25], [0.44, 0.6, 3.0, 2.6, 0.15, 0.85, 0.25], [0.66, 2.6, 1.0, 5.2, 0.4, 0.2, 0], [1, 2.2, 1.2, 6.8, 0.2, 0.6, 0]]),
  steps: [
    [0, 'Forming the semilunar valves', 'The aortic and pulmonary valves develop from swellings of endocardial cushion tissue at the root of each great artery. Each valve normally forms three cusps, which are hollowed out and thinned on their upper surfaces.'],
    [0.22, 'A valve with two cusps', 'In a bicuspid aortic valve two of the three cusps fail to separate, so the valve has two cusps, often with a ridge, or raphe, where they should have divided. It is the commonest congenital heart anomaly, in about 1 to 2 percent of people, and more frequent in males.'],
    [0.44, 'Aortic stenosis', 'A bicuspid valve opens less widely and its cusps thicken and calcify early, narrowing the outlet. In critical neonatal aortic stenosis the opening is tiny from birth, and the left ventricle cannot sustain the circulation without the ductus arteriosus.'],
    [0.66, 'Effects', 'The left ventricle hypertrophies to push blood through the narrow valve, and the jet dilates the ascending aorta beyond it. Patients may develop breathlessness, angina or fainting on exertion, and there is a harsh ejection murmur.'],
    [0.84, 'Associations and treatment', 'Bicuspid aortic valve is associated with coarctation of the aorta and Turner syndrome. Treatment is balloon valvotomy in infants and, later in life, surgical or transcatheter valve replacement.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P;
    H.update({});
    const F = stdFlows(g, P, { real: true });
    const vM = M(0xf2e6d8, { coat: 1, rough: 0.3 }), cusps = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 10, i * 2.094, 2.0, 0, Math.PI / 2), vM); m.position.copy(P.aoRoot).add(V(0, 0.08, 0)); m.rotation.x = Math.PI; g.add(m); return m; });
    const dilM = M(REAL.ao, { op: 0.9, fade: true, bump: 0.3 }), dil = ellip(dilM, V().copy(P.aoUp).add(V(0, 0.05, 0)), [0.27, 0.3, 0.27]); g.add(dil);
    const jet = new Flow(g, [P.lv, P.lvOut, P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05)], 30, 0, 0.05, 0.9, rbcOpts(REAL.art));
    S.lab('Aortic valve', () => P.aoRoot, 0.02, 0.44, [40, -20]);
    S.lab('Two cusps fused', () => P.aoRoot, 0.24, 0.44, [-40, -20]);
    S.lab('Narrowed, thickened valve', () => P.aoRoot, 0.46, 0.66, [40, -20]);
    S.lab('Post-stenotic dilatation', () => P.aoUp, 0.68, 1, [40, -10]);
    S.lab('Hypertrophied left ventricle', () => P.lv, 0.68, 1, [40, 20]);
    return (t) => {
      const s = t * D, bi = ss(t, 0.22, 0.32), st = ss(t, 0.44, 0.54), open = 0.5 + 0.5 * Math.sin(s * 5);
      cusps.forEach((c, i) => { c.visible = !(i === 2 && bi > 0.5); c.scale.setScalar(1 + (i < 2 ? 0.3 * bi : 0)); c.rotation.z = (1 - st * 0.7) * open * 0.5 * (i % 2 ? 1 : -1); });
      vM.color.set(st > 0.5 ? 0xd8ccb0 : 0xf2e6d8); setOp(dilM, ss(t, 0.66, 0.74) * 0.9);
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1 - st * 0.6); jet.update(s * (1 + st), st);
    };
  },
};
