/* ---------- 182. Williams syndrome and supravalvular aortic stenosis */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, ss, win, setOp } from '../anim.js?v=e18';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e18';

export default {
  id: 'williams', look: 'real', title: 'Williams syndrome and supravalvular aortic stenosis', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.55,
  cam: [2.2, 1.4, 6.6, 0.2, 0.8, 0], view: keyCam([[0, 2.2, 1.4, 6.6, 0.2, 0.8, 0], [0.24, 1.4, 2.0, 4.0, 0.15, 1.1, 0.2], [0.5, 2.6, 1.6, 4.4, 0.2, 1.0, 0], [0.74, 2.2, 1.4, 6.6, 0.2, 0.8, 0], [1, 2.2, 1.4, 6.6, 0.2, 0.8, 0]]),
  steps: [
    [0, 'Elastin in arterial walls', 'Large arteries such as the aorta need elastin in their walls to stretch and recoil. Elastin is laid down by smooth muscle cells during fetal and early postnatal life.'],
    [0.24, 'A microdeletion on chromosome 7', 'Williams syndrome is caused by a deletion of about 26 genes at 7q11.23, including the elastin gene. With only one working copy, arterial smooth muscle overgrows and the wall thickens.'],
    [0.5, 'Supravalvular aortic stenosis', 'The commonest result is a narrowing of the ascending aorta just above the aortic valve and coronary ostia, supravalvular aortic stenosis. Branch pulmonary arteries and renal arteries may also narrow, causing hypertension.'],
    [0.74, 'The rest of the syndrome', 'Children have a distinctive elfin face with a broad forehead, full cheeks and lips and a star-like pattern in the iris, mild to moderate learning disability, a very sociable and talkative personality, and episodes of high blood calcium in infancy. The deletion is confirmed by FISH or microarray.'],
  ],
  build(S) {
    const g = S.root, D = 44, H = heart4(g, { real: true }), P = H.P; H.update({});
    const F = stdFlows(g, P, { real: true });
    const wM = M(0xe8c8b8, { bump: 0.5, fade: true }), waist = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.07, 10, 30), wM); g.add(waist);
    const elM = M(0xf0e070, { em: 0xc0a030, emI: 0.3, fade: true }), el = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 6, 30), elM); g.add(m); return m; });
    S.lab('Ascending aorta', () => P.aoUp, 0.02, 0.24, [40, -20]);
    S.lab('Elastic fibres in the wall', () => P.aoUp, 0.06, 0.24, [-44, -10]);
    S.lab('Supravalvular narrowing', () => P.aoUp, 0.5, 1, [40, -20]);
    return (t) => {
      const s = t * D, st = ss(t, 0.5, 0.62), p = P.aoRoot.clone().lerp(P.aoUp, 0.55);
      waist.position.copy(p); waist.lookAt(P.aoUp); setOp(wM, st); waist.scale.setScalar(1 - 0.1 * st);
      el.forEach((m, i) => { m.position.copy(P.aoRoot.clone().lerp(P.aoUp, 0.3 + i * 0.15)); m.lookAt(P.aoUp); }); setOp(elM, win(t, 0.02, 0.5) * (1 - 0.5 * ss(t, 0.24, 0.34)));
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s * (1 - 0.3 * st), 1);
    };
  },
};
