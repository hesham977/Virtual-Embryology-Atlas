/* ---------- 67. Uterine anomalies */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e25';

export default {
  id: 'uterus', look: 'real', title: 'Uterine anomalies: didelphys, bicornuate, septate and unicornuate uterus', ch: 'Clinical embryology', sys: 'Genital system', dur: 48, poster: 0.48,
  cam: [0.4, 0.4, 6.8, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0.2, 0], [0.2, 1.2, 0.4, 6.4, 0, 0, 0], [0.36, -1.0, 0.6, 6.6, 0, 0, 0], [0.52, 0.6, 1.2, 6.2, 0, 0.2, 0], [0.68, 0.2, 0.4, 5.6, 0, 0.2, 0], [0.84, -1.2, 0.6, 6.4, 0, 0.2, 0], [1, 0.4, 0.6, 7.0, 0, 0.2, 0]]),
  steps: [
    [0, 'Fusion of the paramesonephric ducts', 'The uterus forms from the caudal parts of the two paramesonephric ducts, which meet in the midline and fuse into the uterovaginal primordium. Their cranial parts stay separate as the uterine tubes. The septum between the fused ducts is then resorbed, giving a single cavity.'],
    [0.2, 'Uterus didelphys', 'If the caudal parts fail to fuse at all, there are two separate uteri, each with its own cervix, often with a double or septate vagina.'],
    [0.36, 'Bicornuate uterus', 'If fusion is incomplete only in the upper part, the uterus has two horns joined to a single cervix, with an indented fundus. It can be associated with miscarriage, malpresentation and preterm birth.'],
    [0.52, 'Septate uterus', 'If the ducts fuse but the septum between them is not resorbed, the outer contour is normal but a septum divides the cavity. It is the commonest of these anomalies and is linked to recurrent miscarriage; the septum can be removed hysteroscopically.'],
    [0.68, 'Unicornuate uterus', 'If one paramesonephric duct fails to develop, the uterus has a single horn and one tube, sometimes with a small rudimentary horn on the other side. Renal anomalies on the same side are common, because the ducts and the kidneys develop close together.'],
    [0.84, 'Vaginal agenesis', 'If the paramesonephric ducts fail more completely, the uterus and upper vagina may be absent, the Mayer–Rokitansky–Küster–Hauser syndrome. The ovaries are normal, so puberty occurs but there is primary amenorrhoea.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const uM = M(0xc87068, { bump: 0.5, coat: 0.9 }), hL = ellip(uM, V(), [0.48, 0.9, 0.42]), hR = ellip(uM, V(), [0.48, 0.9, 0.42]); g.add(hL, hR);
    const cvM = M(0xd89088, { bump: 0.4 }), cvL = ellip(cvM, V(), [0.22, 0.3, 0.22]), cvR = ellip(cvM, V(), [0.22, 0.3, 0.22]); g.add(cvL, cvR);
    const vgM = M(0xd8a090, { bump: 0.5 }), vgL = new THREE.Mesh(new THREE.BufferGeometry(), vgM), vgR = new THREE.Mesh(new THREE.BufferGeometry(), vgM); g.add(vgL, vgR);
    const tbM = M(0xd88a7a, { bump: 0.4 }), tbL = new THREE.Mesh(new THREE.BufferGeometry(), tbM), tbR = new THREE.Mesh(new THREE.BufferGeometry(), tbM); g.add(tbL, tbR);
    const ovM = M(0xe8c8b0, { bump: 0.7 }), ovL = ellip(ovM, V(-1.9, 0.9, 0), [0.28, 0.18, 0.18]), ovR = ellip(ovM, V(1.9, 0.9, 0), [0.28, 0.18, 0.18]); g.add(ovL, ovR);
    const sepM = M(0xd88078, { bump: 0.4, fade: true }), sep = ellip(sepM, V(0, 0.4, 0.3), [0.05, 0.75, 0.1]); g.add(sep);
    const cavM = M(0x5a1a22, { flat: true, fade: true }), cav = ellip(cavM, V(0, 0.45, 0.44), [0.45, 0.65, 0.04]); g.add(cav);
    S.lab('Paramesonephric ducts', V(-0.6, 0.6, 0.4), 0.0, 0.1, [-44, -10]);
    S.lab('Uterine tube', V(1.2, 1.25, 0.06), 0.08, 1, [44, -10]);
    S.lab('Ovary', V(-1.9, 0.9, 0.2), 0.08, 1, [-44, -10]);
    S.lab('Single cavity after septum resorption', V(0, 0.45, 0.5), 0.12, 0.2, [44, 20]);
    S.lab('Two uteri, two cervices', V(0.75, 0.3, 0.45), 0.22, 0.36, [44, 10]);
    S.lab('Two horns, one cervix', V(0.5, 0.6, 0.45), 0.38, 0.52, [44, -10]);
    S.lab('Septum divides the cavity', V(0, 0.4, 0.55), 0.54, 0.68, [44, 10]);
    S.lab('Single horn', V(0.4, 0.4, 0.45), 0.7, 0.84, [44, 10]);
    S.lab('Rudimentary horn', V(-0.75, 0.6, 0.2), 0.72, 0.84, [-44, -10]);
    S.lab('Absent uterus and upper vagina', V(0, 0.2, 0.3), 0.86, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      const fuse = ss(t, 0.02, 0.12), di = win(t, 0.2, 0.36), bc = win(t, 0.36, 0.52), sp = win(t, 0.52, 0.68), un = win(t, 0.68, 0.84), mr = ss(t, 0.84, 0.88);
      const xh = lerp(0.75, 0.24, fuse) + 0.5 * di + 0.2 * bc;
      const tilt = 0.35 * bc;
      hL.position.set(-xh, 0.4 + 0.1 * bc, 0); hR.position.set(xh, 0.4 + 0.1 * bc, 0); hL.rotation.z = tilt; hR.rotation.z = -tilt;
      hL.scale.set(0.48 * (1 - 0.55 * un), 0.9 * (1 - 0.6 * un), 0.42 * (1 - 0.5 * un)); hR.scale.set(0.48, 0.9, 0.42);
      if (un > 0.5) hL.position.set(-0.85, 0.65, 0);
      const vis = 1 - mr; [hL, hR, cvL, cvR, vgL, vgR, sep, cav].forEach(m => m.visible = vis > 0.05 || m === vgL || m === vgR);
      const cvx = di > 0.5 ? xh : 0; cvL.position.set(-cvx, -0.55, 0); cvR.position.set(cvx, -0.55, 0); cvL.visible = di > 0.5 && vis > 0.05;
      if (key !== last) {
        last = key;
        const vx = di > 0.5 ? xh * 0.8 : 0, vtop = mr > 0.5 ? -1.4 : -0.75;
        reTube(vgL, [V(-vx, vtop, 0), V(-vx, -1.5, 0.05), V(-vx, -2.2, 0.1)], 0.2, 20); reTube(vgR, [V(vx, vtop, 0), V(vx, -1.5, 0.05), V(vx, -2.2, 0.1)], 0.2, 20); vgL.visible = di > 0.5;
        const tb = (sd, h) => [h.position.clone().add(V(sd * 0.3, 0.6, 0)), V(sd * 1.2, 1.25, 0), V(sd * 1.75, 1.15, 0.05), V(sd * 1.95, 0.75, 0.1)];
        reTube(tbL, tb(-1, hL), un > 0.5 ? 0.001 : 0.07, 30); reTube(tbR, tb(1, hR), 0.07, 30);
      }
      if (t > 0.2) { sep.position.set(0, 0.47, 0.47); sep.scale.set(0.05, 0.62, 0.06); } else { sep.position.set(0, 0.4, 0.3); sep.scale.set(0.05, 0.75, 0.1); }
      setOp(sepM, (1 - ss(t, 0.1, 0.16)) * (t < 0.2 ? 1 : 0) + sp); setOp(cavM, win(t, 0.12, 0.2) + sp * 0.8);
      [hL, hR].forEach(h => h.visible = vis > 0.05);
    };
  },
};
