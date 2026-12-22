/* ---------- 215. Congenital aortic stenosis */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e21';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e21';

export default {
  id: 'aortsten', look: 'real', title: 'Congenital aortic stenosis', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [1.4, 1.0, 6.8, 0.2, 0.5, 0], view: keyCam([[0, 1.4, 1.0, 6.8, 0.2, 0.5, 0], [0.24, 1.6, 1.4, 4.2, 0.25, 0.8, 0.2], [0.5, 2.2, 0.4, 5.0, 0.4, 0.0, 0], [0.74, 1.4, 1.0, 6.4, 0.2, 0.5, 0], [1, 1.4, 1.0, 6.8, 0.2, 0.5, 0]]),
  steps: [
    [0, 'Three levels of obstruction', 'Obstruction to left ventricular outflow can lie at the valve, below it as a fibromuscular ridge or membrane, or above it as a narrowing of the ascending aorta. Valvar stenosis is the most common.'],
    [0.24, 'A thick, fused valve', 'In valvar stenosis the cusps formed from the outflow cushions are thick and partly fused, often into a bicuspid or unicuspid valve. The opening is small, and blood is forced through it as a fast jet.'],
    [0.5, 'The ventricle adapts', 'The left ventricle has to generate high pressure, so its wall thickens. Critical stenosis in a newborn leaves the ventricle unable to cope; the systemic circulation then depends on the ductus arteriosus, and the infant may present in shock when it closes.'],
    [0.74, 'Findings and treatment', 'Older children may have no symptoms, or chest pain, fainting and breathlessness on exertion. There is an ejection systolic murmur at the upper right sternal edge, radiating to the neck. Echocardiography measures the gradient; treatment is balloon valvotomy or surgery, and many need valve replacement later.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({});
    const F = stdFlows(g, P, { real: true });
    const vM = M(0xf0e2c8, { bump: 0.4, fade: true }), ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.06, 10, 30), vM); g.add(ring);
    const jet = new Flow(g, [P.lv, P.lvOut, P.aoRoot, P.aoUp], 24, 0, 0.04, 1.6, rbcOpts(REAL.art));
    const lvhM = M(0x7e1f26, { bump: 0.6, op: 0.85, fade: true }), lvh = ellip(lvhM, V(0.95, -0.55, 0.2), [0.18, 0.6, 0.35]); g.add(lvh);
    S.lab('Thick, fused aortic valve', () => P.aoRoot, 0.24, 0.74, [44, -20]);
    S.lab('Fast jet into the aorta', () => P.aoUp, 0.3, 0.5, [-44, -20]);
    S.lab('Left ventricular hypertrophy', () => lvh.position, 0.5, 0.74, [44, 10]);
    S.lab('Balloon valvotomy widens the opening', () => P.aoRoot, 0.76, 1, [44, -20]);
    return (t) => {
      const s = t * D, st = ss(t, 0.24, 0.34) * (1 - 0.5 * ss(t, 0.8, 0.9));
      ring.position.copy(P.aoRoot).lerp(P.aoUp, 0.12); ring.lookAt(P.aoUp); setOp(vM, ss(t, 0.0, 0.08)); ring.scale.set(1, 1, 1 + st); ring.geometry.parameters;
      const r = lerp(0.15, 0.09, st); ring.scale.set(r / 0.15, r / 0.15, 1 + 2 * st);
      setOp(lvhM, 0.85 * ss(t, 0.5, 0.6));
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1 - st); jet.update(s, st);
    };
  },
};
