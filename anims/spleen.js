/* ---------- 118. Development of the spleen: accessory spleens and asplenia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, SPHs } from '../anim.js?v=e34';
import { mirrored, stomachGeo, kidneyGeo, spleenGeo } from './_kit.js?v=e34';

export default {
  id: 'spleen', look: 'real', title: 'Development of the spleen: accessory spleens and asplenia', ch: 'Clinical embryology', sys: 'Digestive system', dur: 40, poster: 0.62,
  cam: [2.4, 0.8, 5.4, 0.8, 0.2, 0], view: keyCam([[0, 2.0, 1.0, 5.2, 0.8, 0.2, 0], [0.26, 2.6, 0.6, 4.6, 1.0, 0.2, 0], [0.5, 2.8, 0.4, 4.4, 1.2, 0.0, 0], [0.74, 1.6, 0.8, 5.4, 0.6, 0.2, 0], [1, 2.0, 1.0, 5.2, 0.8, 0.2, 0]]),
  steps: [
    [0, 'Mesenchyme in the dorsal mesogastrium', 'The spleen develops in week 5 from mesenchymal cells between the layers of the dorsal mesogastrium. It is mesodermal, not endodermal, and starts as several small masses that fuse, which explains the notches on its upper border.'],
    [0.26, 'Moving to the left', 'As the stomach rotates, the spleen is carried to the left upper abdomen. The part of the mesogastrium between it and the kidney fuses with the posterior wall to form the splenorenal ligament, and the part between it and the stomach becomes the gastrosplenic ligament.'],
    [0.5, 'Accessory spleens', 'If some of the masses fail to fuse, small accessory spleens, splenunculi, remain, most often near the hilum or in the gastrosplenic ligament. They occur in about 1 in 10 people, and after splenectomy for blood disorders they can enlarge and cause relapse.'],
    [0.74, 'Asplenia and polysplenia', 'Absence of the spleen occurs with right isomerism and complex heart defects, and multiple small spleens with left isomerism. Children without a functioning spleen are at high risk of overwhelming infection by encapsulated bacteria and need vaccination and antibiotic prophylaxis.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 40;
    const st = new THREE.Mesh(stomachGeo(1.1), M(0xd48474, { bump: 0.6, coat: 0.6 })); st.position.set(0.1, 0.3, 0.3); g.add(st);
    const kd = new THREE.Mesh(kidneyGeo(-1, 0.75), M(0x8e3236, { bump: 0.5, coat: 0.8 })); kd.position.set(-1.75, -0.7, -0.9); kd.rotation.z = -0.2; g.add(kd);
    const spM = M(0x6a2040, { bump: 0.6, coat: 0.8, fade: true }), sp = new THREE.Mesh(spleenGeo(1), spM); sp.rotation.y = -0.6; g.add(sp);
    const N = 6, bits = new THREE.InstancedMesh(SPHs, M(0x6a2040, { bump: 0.6, coat: 0.8, fade: true }), N); g.add(bits);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Mesenchymal masses fuse', () => sp.position, 0.02, 0.26, [-44, -10]);
    S.lab('Spleen in the left upper abdomen', () => sp.position, 0.28, 0.5, [-44, -10]);
    S.lab('Accessory spleen', () => sp.position.clone().add(V(0.4, -0.45, 0.3)), 0.52, 0.74, [-44, 10]);
    S.lab('Many small spleens: polysplenia', () => sp.position, 0.76, 1, [-44, -10]);
    return (t) => {
      const fu = ss(t, 0.06, 0.2), mv = ss(t, 0.26, 0.42), acc = win(t, 0.5, 0.74), poly = ss(t, 0.76, 0.84);
      const c = V(lerp(-1.3, -2.0, mv), lerp(0.8, 0.5, mv), lerp(-0.5, -0.3, mv));
      sp.position.copy(c); sp.scale.setScalar(Math.max(0.001, fu * 0.78)); setOp(spM, fu * (1 - poly));
      setOp(bits.material, 1); for (let i = 0; i < N; i++) { const pre = 1 - fu; const a = i * 1.05; let p = c.clone().add(V(0.2 * Math.cos(a), 0.3 * Math.sin(a), 0.1 * Math.sin(a * 2))), s = 0.12 * pre; if (i === 0 && acc > 0) { p = c.clone().add(V(0.4, -0.45, 0.25)); s = 0.09 * acc; } if (poly > 0) { p = c.clone().add(V(0.25 * Math.cos(a), 0.45 * Math.sin(a), 0.15 * Math.cos(a))); s = 0.13 * poly; } sc.setScalar(s); bits.setMatrixAt(i, m4.compose(p, q, sc)); } bits.instanceMatrix.needsUpdate = true;
    };
  },
};
