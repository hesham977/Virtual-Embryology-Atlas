/* ---------- 223. Processus vaginalis, hydrocele and inguinal hernia */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e29';
import { skinMat } from './_kit.js?v=e29';

export default {
  id: 'hydrocele', look: 'real', title: 'Processus vaginalis: hydrocele and inguinal hernia', ch: 'Clinical embryology', sys: 'Genital system', dur: 46, poster: 0.62,
  cam: [4.14, -0.23, 5.98, 0.0, -1.0, 0.0], view: keyCam([[0.0, 4.14, -0.23, 5.98, 0.0, -1.0, 0.0], [0.24, 3.68, -0.92, 5.06, 0.0, -1.6, 0.0], [0.5, 4.14, -1.15, 5.29, 0.0, -1.8, 0.0], [0.74, 3.91, -0.46, 5.29, 0.0, -1.2, 0.0], [1.0, 4.14, -0.23, 5.98, 0.0, -1.0, 0.0]]),
  steps: [
    [0, 'A pouch of peritoneum', 'Before the testis descends, a finger of peritoneum, the processus vaginalis, pushes through the abdominal wall along the gubernaculum, creating the inguinal canal. In the female it forms too, as the canal of Nuck.'],
    [0.24, 'The testis follows', 'From the seventh month the testis slides down behind the processus into the scrotum. Shortly before or after birth the part of the processus above the testis normally closes into a fibrous cord, leaving only the tunica vaginalis around the testis.'],
    [0.5, 'A patent processus', 'If the processus stays open, peritoneal fluid can flow into it: a communicating hydrocele, which gets bigger during the day and smaller overnight. If a closed segment traps fluid along the cord, it is a hydrocele of the cord. Most hydroceles in infants close by the age of one to two.'],
    [0.74, 'Indirect inguinal hernia', 'A wider opening lets bowel or omentum enter: an indirect inguinal hernia, emerging lateral to the inferior epigastric vessels. It is commoner in boys and in preterm babies. Because it can become incarcerated, an infant hernia is repaired promptly by ligating the sac at the deep ring.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const AW = new THREE.Group(); AW.position.set(0, 0.6, 0); AW.rotation.z = 0.25; g.add(AW); const awM = M(0xc89080, { op: 0.3, fade: true });
    [[0xe6b096, -0.16, 0.05, 0.55], [0xd8b48a, -0.08, 0.07, 0.6], [0xa83a40, 0.01, 0.09, 0.55], [0x9a3a44, 0.1, 0.07, 0.55], [0xf0e4d4, 0.17, 0.03, 0.5]].forEach(([c, x, w, op]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 3.0, 2.4), M(c, { bump: 0.7, op, fade: true, rough: 0.7 })); m.position.x = x; AW.add(m); });
    const scM = skinMat({ c: 0xd8a088, bump: 0.5, op: 0.5, fade: true }), scr = ellip(scM, V(0.9, -2.6, 0), [0.8, 0.8, 0.75]); g.add(scr);
    const pvM = M(0xf0d8d0, { op: 0.55, fade: true, side: THREE.DoubleSide }), pv = tube([V(-0.6, 0.6, 0), V(0.1, -0.2, 0), V(0.6, -1.3, 0), V(0.9, -2.3, 0)], 0.2, pvM, 30); g.add(pv);
    const tsM = M(0xe8d8c8, { bump: 0.5 }), ts = ellip(tsM, V(-0.9, 0.9, -0.2), [0.28, 0.38, 0.25]); g.add(ts);
    const gbM = M(0xd8b890, { bump: 0.4 }), gb = tube([V(-0.9, 0.6, -0.2), V(0.2, -0.6, -0.25), V(0.9, -2.6, -0.25)], 0.06, gbM, 20); g.add(gb);
    const flM = M(0x8cc8ff, { op: 0.6, fade: true }), fl = tube([V(-0.4, 0.4, 0), V(0.1, -0.2, 0), V(0.6, -1.3, 0), V(0.9, -2.3, 0)], 0.17, flM, 30); g.add(fl);
    const bwM = M(0xd8908a, { bump: 0.5 }), bw = tube([V(-1.4, 1.4, 0.1), V(-0.6, 0.6, 0.05), V(0.1, -0.2, 0.0), V(0.5, -1.0, 0.0), V(0.1, -0.4, 0.15), V(-0.5, 0.7, 0.2), V(-1.4, 1.6, 0.3)], 0.13, bwM, 60); g.add(bw);
    S.lab('Processus vaginalis', V(0.1, -0.2, 0.2), 0.02, 0.3, [44, -10]);
    S.lab('Gubernaculum', V(0.2, -0.6, -0.25), 0.02, 0.24, [-44, 10]);
    S.lab('Processus closes above the testis', V(0.2, -0.6, 0.2), 0.36, 0.5, [44, -10]);
    S.lab('Patent processus: fluid flows down (hydrocele)', V(0.6, -1.3, 0.2), 0.52, 0.74, [44, -10]);
    S.lab('Bowel in the sac: indirect inguinal hernia', V(0.2, -0.4, 0.2), 0.76, 1, [44, -10]);
    return (t) => {
      const ds = ss(t, 0.24, 0.42), cl = ss(t, 0.36, 0.48) * (1 - ss(t, 0.5, 0.56));
      ts.position.set(lerp(-0.9, 0.9, ds), lerp(0.9, -2.6, ds), -0.2); gb.scale.set(1, 1, 1);
      setOp(pvM, 0.55 * (1 - 0.8 * cl)); pv.scale.x = 1;  setOp(scM, 0.5 * ss(t, 0.15, 0.3));
      setOp(flM, 0.6 * win(t, 0.52, 0.76)); bw.visible = t > 0.74; bw.scale.setScalar(1); bw.position.set(0, 0, 0);
      bw.geometry.setDrawRange(0, Math.floor(bw.geometry.index.count * ss(t, 0.76, 0.88) / 6) * 6);
    };
  },
};
