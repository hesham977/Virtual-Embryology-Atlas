/* ---------- 141. Development of the liver */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e20';

export default {
  id: 'liver', look: 'real', title: 'Development of the liver: hepatic bud, sinusoids and fetal blood formation', ch: 'Systemic embryology', sys: 'Digestive system', dur: 46, poster: 0.62,
  cam: [2.2, 0.6, 5.6, 0, 0.2, 0], view: keyCam([[0, 2.2, 0.6, 5.6, 0, 0.2, 0], [0.22, 1.6, 0.6, 4.8, 0.4, 0.2, 0], [0.44, 2.6, 1.0, 5.2, 0.4, 0.2, 0], [0.66, 1.2, 0.4, 5.6, 0.4, 0, 0], [1, 2.2, 0.6, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The hepatic diverticulum', 'In the fourth week the liver begins as an outgrowth of endoderm, the hepatic diverticulum, from the ventral wall of the distal foregut. It grows into the septum transversum, a plate of mesoderm between the heart and the yolk stalk.'],
    [0.22, 'Hepatic cords and sinusoids', 'Endodermal cells form branching cords of hepatocytes. They grow among the vitelline and umbilical veins, which break up into the hepatic sinusoids. The connective tissue, Kupffer cells and haematopoietic cells come from the mesoderm of the septum transversum.'],
    [0.44, 'A blood-forming organ', 'From about week 6 the liver becomes the main site of blood cell formation in the fetus. This makes it very large: by week 10 it forms about one tenth of the body weight and helps push the midgut into the umbilical cord.'],
    [0.66, 'Bile and the gallbladder', 'A small caudal part of the diverticulum forms the gallbladder and cystic duct, and the connecting stalk becomes the bile duct. Hepatocytes begin to make bile around week 12, which colours the meconium dark green.'],
    [0.84, 'Ligaments', 'The septum transversum mesoderm between liver and ventral wall becomes the falciform ligament, and that between liver and stomach becomes the lesser omentum. The area of liver against the diaphragm stays uncovered by peritoneum as the bare area.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const gut = tube([V(-0.3, 2.2, 0), V(-0.2, 1.0, 0), V(-0.1, -0.4, 0), V(0, -2.0, 0)], 0.22, M(0xd8a088, { bump: 0.4 }), 30); g.add(gut);
    const stM = M(0xc89a70, { op: 0.35, fade: true, bump: 0.4 }), st = ellip(stM, V(0.9, 0.3, 0), [1.0, 0.7, 0.7]); g.add(st);
    const lvM = M(0x7a2a22, { bump: 0.6, coat: 0.6 }), lv = ellip(lvM, V(0.9, 0.3, 0), [0.2, 0.2, 0.2]); g.add(lv);
    const div = tube([V(-0.05, 0.3, 0), V(0.4, 0.3, 0.0)], 0.1, M(0xd8a088, { bump: 0.3 }), 8); g.add(div);
    const gbM = M(0x5a7a3a, { coat: 1, fade: true }), gb = ellip(gbM, V(0.6, -0.3, 0.35), [0.14, 0.24, 0.14]); g.add(gb);
    const N = 50, bc = new THREE.InstancedMesh(SPHs, M(0xd01a2a, { em: 0xd01a2a, emI: 0.3, fade: true }), N); g.add(bc); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const vM = M(0x5a3a7a, { bump: 0.3, fade: true }), vv = [-1, 1].map(sd => { const m = tube([V(0.9 + sd * 0.4, -1.6, 0.2), V(0.9 + sd * 0.3, -0.2, 0.3), V(0.9, 0.8, 0.1)], 0.06, vM, 20); g.add(m); return m; });
    const fl = ellip(M(0xf0e0d0, { fade: true }), V(1.4, 0.3, 0.7), [0.04, 0.6, 0.15]); g.add(fl);
    S.lab('Foregut', V(-0.2, 1.4, 0.3), 0.02, 0.22, [-44, -10]);
    S.lab('Hepatic diverticulum', V(0.3, 0.3, 0.2), 0.02, 0.22, [44, -10]);
    S.lab('Septum transversum', V(1.6, 0.6, 0.4), 0.02, 0.44, [44, -20]);
    S.lab('Vitelline and umbilical veins → sinusoids', V(1.2, -0.6, 0.4), 0.24, 0.44, [44, 10]);
    S.lab('Fetal blood formation', V(1.2, 0.5, 0.8), 0.46, 0.66, [44, -10]);
    S.lab('Gallbladder and bile duct', V(0.6, -0.3, 0.5), 0.68, 1, [-44, 10]);
    S.lab('Falciform ligament', V(1.4, 0.3, 0.8), 0.86, 1, [44, -10]);
    return (t) => {
      const gr = ss(t, 0.06, 0.6), sz = lerp(0.2, 1.0, gr); lv.scale.set(sz * 1.05, sz * 0.75, sz * 0.7);
      setOp(stM, 0.35 * (1 - ss(t, 0.4, 0.5))); setOp(vM, win(t, 0.2, 0.46)); setOp(gbM, ss(t, 0.66, 0.72)); setOp(fl.material, ss(t, 0.84, 0.9));
      const hb = win(t, 0.44, 0.7); setOp(bc.material, hb);
      for (let i = 0; i < N; i++) { sc.setScalar(0.035); bc.setMatrixAt(i, m4.compose(V(0.9 + 0.8 * Math.sin(i * 2.3) * 0.8, 0.3 + 0.5 * Math.cos(i * 1.7) * 0.8, 0.55 + 0.1 * Math.sin(i)), q, sc)); } bc.instanceMatrix.needsUpdate = true;
    };
  },
};
