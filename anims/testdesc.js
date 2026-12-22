/* ---------- 59. Descent of the testis, cryptorchidism, hydrocele and indirect hernia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube, crv } from '../anim.js?v=e22';
import { kidneyE } from './_kit.js?v=e22';

export default {
  id: 'testdesc', look: 'real', title: 'Descent of the testis: cryptorchidism, hydrocele and indirect inguinal hernia', ch: 'Clinical embryology', sys: 'Genital system', dur: 48, poster: 0.3,
  cam: [4.6, 0.4, 4.6, 0.4, 0, 0], view: keyCam([[0, 4.8, 1.0, 4.8, 0.5, 0.8, 0], [0.16, 5.2, 0.4, 4.2, 0.5, 0.0, 0], [0.3, 4.6, -0.6, 3.6, 0.5, -1.2, 0.2], [0.42, 5.0, -1.2, 4.6, 0.5, -1.9, 0.3], [0.5, 5.4, -0.2, 5.0, 0.5, -1.3, 0], [0.64, 4.0, -1.2, 3.4, 0.5, -1.8, 0.4], [0.82, 4.2, -1.0, 3.6, 0.5, -1.6, 0.4], [1, 5.6, 0.2, 5.6, 0.5, -1.2, 0]]),
  steps: [
    [0, 'The testis starts high', 'The testis develops on the posterior abdominal wall near the mesonephros. A ligament, the gubernaculum, runs from its lower pole to the labioscrotal swellings.'],
    [0.16, 'Transabdominal descent', 'Between about weeks 8 and 15 the gubernaculum anchors the testis near the future deep inguinal ring while the body grows, so the testis comes to lie low in the abdomen. A peritoneal pouch, the processus vaginalis, pushes ahead into the scrotum, carrying layers of the abdominal wall that form the inguinal canal.'],
    [0.3, 'Through the inguinal canal', 'The testis passes through the inguinal canal around weeks 26 to 28 and usually reaches the scrotum by about week 32, behind the processus vaginalis. The upper part of the processus then closes; the lower part remains as the tunica vaginalis around the testis.'],
    [0.46, 'Cryptorchidism', 'An undescended testis may stop in the abdomen or in the inguinal canal. It occurs in about 30 percent of preterm and 3 to 4 percent of term boys; many descend in the first months. A testis that remains undescended is at risk of infertility and malignancy, and is brought down surgically, ideally in the first year or so of life.'],
    [0.64, 'Hydrocele', 'If part of the processus vaginalis stays open, peritoneal fluid can collect around the testis or along the cord, forming a hydrocele. A communicating hydrocele, still open to the peritoneal cavity, swells during the day and shrinks overnight; a non-communicating one is sealed off. It transilluminates and often resolves in infancy.'],
    [0.82, 'Indirect inguinal hernia', 'If the whole processus remains patent, a loop of intestine can enter it through the deep inguinal ring and descend into the scrotum: a congenital indirect inguinal hernia. It is common in boys and in preterm babies and needs repair because of the risk of strangulation.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const path = crv([V(0.6, 2.0, -0.7), V(0.65, 0.6, -0.5), V(0.75, -0.9, -0.05), V(0.7, -1.6, 0.4), V(0.55, -2.3, 0.7), V(0.45, -3.0, 0.75)]);
    const kid = kidneyE(M(0x8e3236, { bump: 0.5 }), V(0.75, 2.6, -0.9), [0.38, 0.6, 0.3]); g.add(kid);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.2), M(0xb04a4e, { bump: 0.5, op: 0.28, fade: true, side: THREE.DoubleSide })); wall.position.set(0.3, 0.4, 0.15); g.add(wall);
    const canM = M(0xe0c0a8, { op: 0.35, fade: true, side: THREE.DoubleSide }), can = tube([V(0.78, -0.85, -0.05), V(0.75, -1.3, 0.2), V(0.62, -1.75, 0.5)], 0.22, canM, 20); g.add(can);
    const scr = ellip(M(0xd89a84, { bump: 0.7, op: 0.38, fade: true, side: THREE.DoubleSide }), V(0.45, -3.0, 0.75), [0.6, 0.62, 0.55]); g.add(scr);
    const tM = M(0xe8d8cc, { bump: 0.3, coat: 1, rough: 0.25 }), tes = ellip(tM, V(), [0.26, 0.36, 0.22]); g.add(tes);
    const gubM = M(0xd2b090, { bump: 0.3, fade: true }), gub = new THREE.Mesh(new THREE.BufferGeometry(), gubM); g.add(gub);
    const pvM = M(0xf2dcc8, { op: 0.45, fade: true, side: THREE.DoubleSide }), pv = new THREE.Mesh(new THREE.BufferGeometry(), pvM); g.add(pv);
    const tvM = M(0xf2dcc8, { op: 0.45, fade: true, side: THREE.DoubleSide }), tv = ellip(tvM, V(0.45, -3.0, 0.75), [0.36, 0.46, 0.32]); g.add(tv);
    const hyM = M(0xcfe4f0, { op: 0.55, fade: true, rough: 0.1, coat: 1 }), hy = ellip(hyM, V(0.45, -2.85, 0.75), [0.48, 0.62, 0.44]); g.add(hy);
    const bwM = M(0xd88a7a, { bump: 0.5, fade: true }), bw = new THREE.Mesh(new THREE.BufferGeometry(), bwM); g.add(bw);
    S.lab('Kidney', V(0.75, 2.9, -0.6), 0, 0.3, [40, -10]);
    S.lab('Testis', () => tes.position, 0.0, 0.46, [40, 0]);
    S.lab('Gubernaculum', () => tes.position.clone().lerp(V(0.55, -2.4, 0.7), 0.5), 0.02, 0.3, [44, 0]);
    S.lab('Processus vaginalis', V(0.6, -1.9, 0.75), 0.18, 0.3, [44, 0]);
    S.lab('Inguinal canal', V(0.75, -1.3, 0.45), 0.2, 0.46, [-44, 0]);
    S.lab('Tunica vaginalis', V(0.8, -3.0, 0.9), 0.36, 0.46, [44, 10]);
    S.lab('Undescended testis', () => tes.position, 0.48, 0.64, [44, -10]);
    S.lab('Empty scrotum', V(0.45, -3.2, 1.2), 0.5, 0.64, [44, 10]);
    S.lab('Hydrocele: fluid around the testis', V(0.9, -2.7, 0.95), 0.66, 0.82, [44, -10]);
    S.lab('Bowel in a patent processus', V(0.7, -1.9, 0.75), 0.84, 1, [44, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      let u = lerp(0, 0.4, ss(t, 0.16, 0.28)) + lerp(0, 0.6, ss(t, 0.3, 0.42));
      if (t > 0.46 && t < 0.64) u = lerp(1, 0.5, ss(t, 0.46, 0.52) * (1 - ss(t, 0.6, 0.64)));
      const tp = path.getPointAt(Math.min(u, 1)); tes.position.copy(tp);
      const pvOpen = t < 0.38 ? ss(t, 0.16, 0.26) : t > 0.82 ? ss(t, 0.82, 0.86) : t > 0.64 ? 0.6 : 0;
      if (key !== last) {
        last = key;
        const gl = path.getPointAt(Math.min(u, 1)); reTube(gub, [gl, V(0.55, -2.4, 0.7), V(0.45, -3.3, 0.75)], 0.07 * (1 - ss(t, 0.36, 0.44)) + 0.005, 20);
        reTube(pv, [V(0.75, -0.9, -0.05), V(0.72, -1.4, 0.3), V(0.6, -2.0, 0.6), V(0.5, -2.6, 0.72)], 0.16 * pvOpen + 0.002, 30);
        const h = ss(t, 0.84, 0.94); reTube(bw, [V(-0.4, 0.2, -0.3), V(0.6, -0.6, -0.2), V(0.75, -0.9, -0.05), V(0.7, lerp(-1.0, -1.6, h), lerp(0, 0.4, h)), V(0.55, lerp(-1.0, -2.3, h), lerp(0, 0.7, h)), V(0.3, lerp(-0.8, -1.9, h), 0.5), V(-0.5, -0.5, 0.1)], 0.13, 60);
      }
      setOp(gubM, 1 - ss(t, 0.4, 0.46)); setOp(pvM, pvOpen > 0.01 ? 1 : 0); setOp(tvM, ss(t, 0.38, 0.44) * (t > 0.46 && t < 0.64 ? 0 : 1));
      setOp(hyM, win(t, 0.66, 0.82)); setOp(bwM, ss(t, 0.82, 0.86)); setOp(canM, ss(t, 0.18, 0.26));
    };
  },
};
