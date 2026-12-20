/* ---------- 58. Urachal anomalies */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, setOp, ss, win, tube } from '../anim.js?v=e12';

export default {
  id: 'urachus', look: 'real', title: 'Allantois and urachal anomalies', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.46,
  cam: [5.2, 0.6, 3.4, 0, 0.4, 0], view: keyCam([[0, 5.4, 0.8, 3.6, 0, 0.6, 0], [0.2, 4.6, 0.6, 2.6, 0, 1.0, 0.4], [0.38, 4.0, 1.2, 3.4, 0, 1.0, 0.4], [0.56, 4.4, 0.6, 2.8, 0, 0.8, 0.4], [0.74, 4.0, 0.0, 3.2, 0, 0.2, 0.4], [1, 5.4, 0.8, 3.6, 0, 0.6, 0]]),
  steps: [
    [0, 'Allantois and urachus', 'The allantois extends from the cloaca into the umbilical cord. As the bladder enlarges, the allantois becomes a thick fibrous cord, the urachus, running from the apex of the bladder to the umbilicus. In the adult it is the median umbilical ligament.'],
    [0.2, 'Patent urachus', 'If the whole lumen stays open, urine leaks from the umbilicus, especially when the bladder outlet is obstructed. This urachal fistula is seen in newborns as a wet umbilicus.'],
    [0.38, 'Urachal cyst', 'If only a middle part of the lumen persists, the epithelium secretes fluid into an enclosed cyst. It may go unnoticed until it becomes infected and presents as a painful lower abdominal mass.'],
    [0.56, 'Urachal sinus', 'If the lumen persists only at the umbilical end, a blind sinus opens at the umbilicus and may discharge.'],
    [0.74, 'Urachal diverticulum', 'If the lumen persists only at the bladder end, a diverticulum projects from the apex of the bladder. Urachal remnants are the site of rare urachal carcinomas in adults, so symptomatic remnants are usually excised.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.6), M(0xe3a88e, { bump: 0.45, op: 0.35, fade: true, side: THREE.DoubleSide })); wall.position.set(0, 0.6, 0.85); g.add(wall);
    const umb = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 10, 30), M(0xc88f78, { bump: 0.4 })); umb.position.set(0, 2.6, 0.88); g.add(umb);
    const bl = ellip(M(0xd69a8c, { bump: 0.4 }), V(0, -0.8, 0.2), [0.85, 0.7, 0.65]); g.add(bl);
    const pub = tube([V(-1.0, -1.7, 0.4), V(0, -1.85, 0.75), V(1.0, -1.7, 0.4)], 0.14, M(0xeadfcf, { bump: 0.6, rough: 0.6 }), 20); g.add(pub);
    const P = [V(0, -0.15, 0.45), V(0, 0.8, 0.7), V(0, 1.8, 0.78), V(0, 2.55, 0.84)];
    const cord = tube(P, 0.05, M(0xd9cbb8, { bump: 0.3 }), 30); g.add(cord);
    const lumM = M(0xe9b4a0, { bump: 0.3, op: 0.85, fade: true }), lum = tube(P, 0.11, lumM, 30); g.add(lum);
    const cyM = M(0xf0dcc0, { rough: 0.15, coat: 1, op: 0.85, fade: true }), cyst = ellip(cyM, V(0, 1.1, 0.74), [0.3, 0.42, 0.3]); g.add(cyst);
    const sinM = M(0xe9b4a0, { bump: 0.3, fade: true }), sinus = tube([V(0, 1.7, 0.77), V(0, 2.2, 0.82), V(0, 2.6, 0.86)], 0.11, sinM, 16); g.add(sinus);
    const divM = M(0xd69a8c, { bump: 0.4, fade: true }), div = tube([V(0, -0.2, 0.45), V(0, 0.2, 0.55), V(0, 0.45, 0.62)], 0.2, divM, 16), divC = ellip(divM, V(0, 0.45, 0.62), [0.2, 0.2, 0.2]); g.add(div, divC);
    const leak = new Flow(g, [V(0, -0.6, 0.3), ...P, V(0, 2.7, 1.3)], 20, 0xf4e7a6, 0.05, 0.5);
    const dis = new Flow(g, [V(0, 1.8, 0.78), V(0, 2.55, 0.84), V(0, 2.7, 1.3)], 10, 0xe8e0b0, 0.045, 0.4);
    S.lab('Bladder', V(0.7, -0.8, 0.7), 0, 1, [40, 10]);
    S.lab('Umbilicus', V(0, 2.7, 1.0), 0, 1, [40, -10]);
    S.lab('Urachus: median umbilical ligament', V(0, 1.1, 0.8), 0.02, 0.2, [40, -10]);
    S.lab('Patent urachus: urine at the umbilicus', V(0, 1.4, 0.85), 0.22, 0.38, [40, -10]);
    S.lab('Urachal cyst', V(0.3, 1.1, 0.8), 0.4, 0.56, [40, 0]);
    S.lab('Urachal sinus', V(0, 2.1, 0.9), 0.58, 0.74, [40, 10]);
    S.lab('Urachal diverticulum', V(0.2, 0.4, 0.75), 0.76, 1, [40, 10]);
    return (t) => {
      const s = t * D;
      setOp(lumM, win(t, 0.2, 0.38)); setOp(cyM, win(t, 0.38, 0.56)); setOp(sinM, win(t, 0.56, 0.74)); setOp(divM, ss(t, 0.74, 0.8));
      leak.update(s, win(t, 0.24, 0.38)); dis.update(s, win(t, 0.6, 0.74));
    };
  },
};
