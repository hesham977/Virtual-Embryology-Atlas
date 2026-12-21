/* ---------- 62. Neural tube defects: spina bifida and anencephaly */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e15';

export default {
  id: 'ntd', look: 'real', title: 'Neural tube defects: spina bifida and anencephaly', ch: 'Clinical embryology', sys: 'Nervous system', dur: 48, poster: 0.56,
  cam: [4.6, 0.6, 3.6, 0, 0, 0.4], view: keyCam([[0, 4.8, 1.0, 3.6, 0, 0.2, 0.4], [0.16, 3.6, 0.6, 4.4, 0, 0, 0.6], [0.32, 4.4, 0.4, 3.2, 0, 0, 0.8], [0.48, 3.8, 0.8, 4.2, 0, 0, 0.8], [0.64, 4.6, 0.2, 3.0, 0, 0, 0.8], [0.8, 2.4, 1.6, 4.6, 0, 0, 0.8], [1, 4.8, 0.8, 3.6, 0, 0.1, 0.4]]),
  steps: [
    [0, 'Closure of the neural tube', 'The neural folds fuse into the neural tube during week 4. The cranial neuropore closes around day 25 and the caudal neuropore around day 28. The vertebral arches later form around the cord from sclerotome. Failure of closure, or of the arches, gives neural tube defects.'],
    [0.16, 'Spina bifida occulta', 'Here only the vertebral arches fail to fuse, usually at L5 or S1. The cord and skin are normal; the site may be marked by a tuft of hair, a dimple or a birthmark. It is common, found in up to about 10 percent of people, and usually harmless.'],
    [0.32, 'Meningocele', 'In spina bifida cystica a sac protrudes through the defect in the arches. In a meningocele the sac contains only meninges and cerebrospinal fluid; the spinal cord stays in its normal position, so neurological function is often preserved.'],
    [0.48, 'Myelomeningocele', 'When the spinal cord or nerve roots are carried into the sac, the result is a myelomeningocele, the commonest severe form. There is weakness and loss of sensation below the lesion, with bladder and bowel dysfunction, and it is usually associated with hydrocephalus and the Chiari II malformation.'],
    [0.64, 'Myeloschisis', 'If the caudal neural tube fails to close at all, the neural tissue lies open on the surface as a flat plate: myeloschisis, or rachischisis. Failure of the cranial neuropore to close produces anencephaly, which is fatal.'],
    [0.8, 'Detection and prevention', 'Open defects raise alpha-fetoprotein in amniotic fluid and maternal serum, and are seen on ultrasound. Folic acid, 400 micrograms daily from before conception, prevents up to about 70 percent of neural tube defects. Valproate and maternal diabetes increase the risk.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const boneM = M(0xeadfcf, { bump: 0.6, rough: 0.6 }), defM = M(0xeadfcf, { bump: 0.6, rough: 0.6, fade: true });
    const ys = [1.5, 0.5, -0.5, -1.5], arches = [];
    ys.forEach((y, i) => {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.65, 28), boneM); body.position.set(0, y, -0.9); g.add(body);
      const m = i === 2 ? defM : boneM;
      const aL = tube([V(-0.45, y, -0.45), V(-0.5, y, 0.15), V(-0.15, y, 0.55)], 0.1, m, 16), aR = tube([V(0.45, y, -0.45), V(0.5, y, 0.15), V(0.15, y, 0.55)], 0.1, m, 16);
      const sp = tube([V(0, y, 0.55), V(0, y - 0.15, 1.0)], 0.1, m, 10); g.add(aL, aR, sp); if (i === 2) arches.push(aL, aR, sp);
    });
    const duraM = M(0xd8c8e0, { op: 0.35, fade: true }), dura = tube([V(0, 2.2, 0.05), V(0, -2.2, 0.05)], 0.36, duraM, 20); g.add(dura);
    const cordM = M(0xf0e0c8, { bump: 0.3 }), cord = new THREE.Mesh(new THREE.BufferGeometry(), cordM); g.add(cord);
    const skinM = M(0xe3a88e, { bump: 0.4, op: 0.55, fade: true, side: THREE.DoubleSide }), skin = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5, 1, 1), skinM); skin.position.set(0, 0, 1.25); g.add(skin);
    const sacM = M(0xd8c8e0, { op: 0.55, fade: true, rough: 0.2, coat: 1 }), sac = ellip(sacM, V(0, -0.5, 1.5), [0.7, 0.65, 0.6]); g.add(sac);
    const plM = M(0xb83a4a, { bump: 0.8, coat: 1, fade: true }), plate = ellip(plM, V(0, -0.5, 1.28), [0.45, 0.8, 0.05]); g.add(plate);
    const hairM = M(0x3a2418, { fade: true, flat: true }), hairs = []; for (let i = 0; i < 9; i++) { const h = tube([V(-0.2 + i * 0.05, -0.5, 1.26), V(-0.25 + i * 0.06, -0.3, 1.55), V(-0.3 + i * 0.07, -0.1, 1.6)], 0.012, hairM, 8); g.add(h); hairs.push(h); }
    S.lab('Vertebral body', V(0.5, 1.5, -0.9), 0.0, 0.16, [40, -10]);
    S.lab('Vertebral arch', V(0.5, 0.5, 0.2), 0.0, 0.16, [40, 0]);
    S.lab('Spinal cord in the meninges', V(0, 1.0, 0.3), 0.0, 0.16, [-44, -10]);
    S.lab('Unfused arch', V(0.5, -0.5, 0.2), 0.18, 0.32, [44, 0]);
    S.lab('Tuft of hair over the defect', V(0, -0.2, 1.6), 0.2, 0.32, [-44, -10]);
    S.lab('Sac of meninges and CSF', V(0.6, -0.5, 1.7), 0.34, 0.48, [44, -10]);
    S.lab('Cord and roots in the sac', V(0, -0.5, 1.5), 0.5, 0.64, [-44, 10]);
    S.lab('Open neural plate on the surface', V(0, -0.5, 1.32), 0.66, 0.8, [44, 0]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      const occ = win(t, 0.16, 0.32), mc = win(t, 0.32, 0.48), mmc = win(t, 0.48, 0.64), ms = win(t, 0.64, 0.8), late = ss(t, 0.8, 0.84);
      const defect = Math.max(occ, mc, mmc, ms, late * 0.0);
      setOp(defM, 1 - ss(t, 0.16, 0.2) * (t < 0.8 ? 1 : 1 - ss(t, 0.8, 0.84)));
      if (key !== last) {
        last = key;
        const bulge = mmc * 1.3, open = ms;
        reTube(cord, [V(0, 2.2, 0.05), V(0, 0.6, 0.05), V(0, -0.1, 0.05 + 0.6 * bulge + 1.1 * open), V(0, -0.5, 0.05 + 1.3 * bulge + 1.2 * open), V(0, -0.9, 0.05 + 0.6 * bulge + 1.1 * open), V(0, -1.6, 0.05), V(0, -2.2, 0.05)], 0.16 * (1 - 0.6 * open), 60);
      }
      const sacK = Math.max(mc, mmc); sac.scale.set(0.7 * sacK + 0.001, 0.65 * sacK + 0.001, 0.6 * sacK + 0.001); setOp(sacM, sacK);
      setOp(plM, ms); setOp(hairM, occ); setOp(skinM, 1 - 0.6 * ms);
    };
  },
};
