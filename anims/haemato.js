/* ---------- 116. Sites of haematopoiesis */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e25';

export default {
  id: 'haemato', look: 'real', title: 'Where blood is made: yolk sac, liver, spleen and bone marrow', ch: 'General embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.42,
  cam: [0.6, 0.4, 7.4, 0, 0, 0], view: keyCam([[0, -1.2, 0.6, 5.6, -1.6, -0.8, 0], [0.22, 0.4, 0.8, 6.4, 0, 0.6, 0], [0.42, 1.2, 0.6, 5.4, 0.6, 0.2, 0], [0.62, 0.6, 0.4, 7.4, 0, -0.4, 0], [0.82, 0.6, 0.8, 7.6, 0, 0, 0], [1, 0.6, 0.6, 7.6, 0, 0, 0]]),
  steps: [
    [0, 'Blood islands in the yolk sac', 'In week 3, blood islands form in the extraembryonic mesoderm of the yolk sac wall. Their central cells form primitive, nucleated red cells, and their outer cells form the endothelium of the first vessels.'],
    [0.22, 'Definitive stem cells', 'Definitive haematopoietic stem cells arise from the endothelium of the dorsal aorta in the aorta–gonad–mesonephros region and colonise the liver.'],
    [0.42, 'The liver', 'From about week 6 the liver becomes the main site of blood formation, which is why the fetal liver is so large; its activity peaks in the middle of pregnancy and declines before birth. The spleen contributes in the second trimester.'],
    [0.62, 'Bone marrow', 'From about month 5, haematopoiesis shifts to the bone marrow as the bones ossify, and after birth the marrow is the only normal site. In adults, active red marrow is limited to the axial skeleton and the ends of long bones.'],
    [0.82, 'Fetal haemoglobin', 'Fetal red cells carry haemoglobin F, which binds oxygen more strongly than adult haemoglobin A, helping to draw oxygen across the placenta. The switch to haemoglobin A occurs around birth. In severe anaemia, the liver and spleen can resume blood formation, extramedullary haematopoiesis.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ys = ellip(M(0xe8c878, { bump: 0.6, op: 0.75, fade: true }), V(-1.6, -1.0, 0), [0.8, 0.8, 0.8]); g.add(ys);
    const bi = new THREE.InstancedMesh(SPHs, M(0xc01020, { coat: 0.8 }), 10); g.add(bi);
    const sk = M(0xe3a88e, { op: 0.25, fade: true, side: THREE.DoubleSide }); const body = ellip(sk, V(0, 0.3, -0.2), [1.3, 2.0, 0.9]); g.add(body);
    const lvM = M(0x7a2a24, { bump: 0.6, fade: true }), lv = ellip(lvM, V(-0.3, 0.1, 0.1), [0.9, 0.55, 0.55]); g.add(lv);
    const spM = M(0x6a2040, { bump: 0.6, fade: true }), sp = ellip(spM, V(0.8, 0.3, -0.2), [0.25, 0.35, 0.2]); g.add(sp);
    const bM = M(0xeadfcf, { bump: 0.5, fade: true }), bones = [tube([V(-0.5, -1.6, 0), V(-0.6, -3.0, 0.1)], 0.16, bM, 10), tube([V(0.5, -1.6, 0), V(0.6, -3.0, 0.1)], 0.16, bM, 10), tube([V(0, 1.8, -0.6), V(0, -1.4, -0.7)], 0.14, bM, 10)]; bones.forEach(b => g.add(b));
    const marM = M(0xc02030, { em: 0x801018, emI: 0.4, fade: true }), mar = [tube([V(-0.5, -1.7, 0.02), V(-0.6, -2.9, 0.12)], 0.08, marM, 10), tube([V(0.5, -1.7, 0.02), V(0.6, -2.9, 0.12)], 0.08, marM, 10)]; mar.forEach(b => g.add(b));
    const ao = tube([V(0.1, 1.4, -0.5), V(0.1, -1.0, -0.5)], 0.1, M(0xc0394a, { bump: 0.3, fade: true }), 12); g.add(ao);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Blood islands in the yolk sac', V(-1.6, -0.4, 0.6), 0.0, 0.22, [-44, -10]);
    S.lab('Aorta–gonad–mesonephros region', V(0.1, 0.4, -0.4), 0.22, 0.42, [44, -10]);
    S.lab('Fetal liver', V(-0.3, 0.3, 0.6), 0.42, 0.62, [-44, -10]);
    S.lab('Spleen', V(0.8, 0.5, 0.0), 0.44, 0.62, [44, -10]);
    S.lab('Bone marrow', V(0.6, -2.4, 0.2), 0.64, 1, [44, 10]);
    return (t) => {
      const y = 1 - ss(t, 0.18, 0.26), lvA = win(t, 0.36, 0.7), mr = ss(t, 0.6, 0.68);
      setOp(ys.material, y); for (let i = 0; i < 10; i++) { sc.setScalar(0.09 * y); bi.setMatrixAt(i, m4.compose(V(-1.6 + 0.6 * Math.cos(i), -1.0 + 0.6 * Math.sin(i * 1.3), 0.55 * Math.sin(i)), q, sc)); } bi.instanceMatrix.needsUpdate = true;
      setOp(sk, 1 - y); setOp(lvM, (1 - y)); lv.scale.set(0.9 * (1 + 0.3 * lvA), 0.55 * (1 + 0.3 * lvA), 0.55); lvM.emissive.set(0x501008); lvM.emissiveIntensity = 0.5 * lvA;
      setOp(spM, 1 - y); setOp(bM, (1 - y) * (1 - 0.55 * mr)); setOp(marM, mr); setOp(ao.material, win(t, 0.2, 0.44));
    };
  },
};
