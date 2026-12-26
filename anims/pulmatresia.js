/* ---------- 214. Pulmonary atresia with intact ventricular septum */
import * as THREE from 'three';
import { Flow, V, M, keyCam, ss, win, setOp } from '../anim.js?v=e29';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e29';

export default {
  id: 'pulmatresia', look: 'real', title: 'Pulmonary atresia with intact ventricular septum', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [0.4, 1.2, 7.0, 0, 0.5, 0], view: keyCam([[0, 0.4, 1.2, 7.0, 0, 0.5, 0], [0.24, -0.8, 1.6, 5.0, -0.3, 0.8, 0.2], [0.5, 0.6, 1.4, 5.6, 0.1, 0.8, 0], [0.74, -0.6, 0.2, 5.0, -0.4, -0.2, 0.2], [1, 0.4, 1.2, 7.0, 0, 0.5, 0]]),
  steps: [
    [0, 'No way out of the right ventricle', 'In pulmonary atresia with intact ventricular septum the pulmonary valve is a sealed membrane, and there is no ventricular septal defect. Blood entering the right ventricle has no exit except back through the tricuspid valve.'],
    [0.24, 'A small, thick right ventricle', 'Because little blood flows through it during fetal life, the right ventricle and tricuspid valve stay small and the wall becomes very thick. The degree of hypoplasia ranges from almost normal to a tiny cavity.'],
    [0.5, 'Duct-dependent lungs', 'Systemic venous blood crosses the foramen ovale to the left heart, and the lungs are supplied only through the ductus arteriosus. When the duct closes after birth the baby becomes profoundly cyanosed, so prostaglandin E1 is given to keep it open.'],
    [0.74, 'Coronary sinusoids', 'High pressure in the right ventricle can keep fetal channels open between its cavity and the coronary arteries. If the coronary circulation depends on these sinusoids, decompressing the ventricle is dangerous. Treatment ranges from opening the valve by catheter to a single-ventricle pathway.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({ ps: 1, rvh: 1, triAtresia: 0.35, pda: 1, asd: 0.7 });
    const F = stdFlows(g, P, { real: true });
    const sv2 = new Flow(g, [P.svc, V(-0.76, 1.0, -0.1), P.ra, P.tric, P.rv], 30, 0, 0.055, 0.45, rbcOpts(REAL.ven)); F.sv.update(0, 0);   // nothing passes the sealed valve
    const plM = M(0xf0e6d0, { em: 0x605040, emI: 0.2, fade: true }), plug = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), plM); g.add(plug);
    const fo = new Flow(g, [P.ra, P.asd, P.la], 12, 0, 0.055, 0.45, rbcOpts(REAL.ven));
    const pda = new Flow(g, [H.aoCurve.getPointAt(0.86), V(0.6, 1.45, 0.1), P.ptBif], 16, 0, 0.05, 0.45, rbcOpts(REAL.mix));
    const tr = new Flow(g, [P.rv, P.tric, P.ra], 10, 0, 0.05, 0.5, rbcOpts(REAL.ven));
    const sM = M(0xffd070, { em: 0xc09020, emI: 0.6, fade: true }), sins = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.06 + 0.02 * i, 0.012, 6, 16), sM); m.position.set(-0.5 + 0.15 * i, -0.75 + 0.1 * i, 0.5); g.add(m); return m; });
    S.lab('Sealed pulmonary valve', () => P.ptRoot, 0.02, 0.5, [-44, -20]);
    S.lab('Small, thick right ventricle', () => P.rv, 0.24, 0.5, [-44, 10]);
    S.lab('Right-to-left across the foramen ovale', () => P.asd, 0.5, 0.74, [-44, -20]);
    S.lab('Ductus arteriosus supplies the lungs', V(0.6, 1.45, 0.1), 0.5, 0.74, [44, -20]);
    S.lab('RV-to-coronary sinusoids', V(-0.4, -0.65, 0.5), 0.76, 1, [-44, 10]);
    return (t) => {
      const s = t * D; plug.position.copy(P.ptRoot).add(V(0, 0.08, 0.05)); plug.lookAt(P.ptUp); setOp(plM, 1);
      sv2.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1); fo.update(s, ss(t, 0.48, 0.54)); pda.update(s, ss(t, 0.5, 0.56)); tr.update(s, win(t, 0.02, 0.3));
      setOp(sM, ss(t, 0.76, 0.84)); sins.forEach((m, i) => m.scale.setScalar(1 + 0.2 * Math.sin(s * 3 + i)));
    };
  },
};
