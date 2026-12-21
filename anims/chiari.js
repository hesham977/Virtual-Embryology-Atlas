/* ---------- 155. Chiari malformations */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e16';

export default {
  id: 'chiari', look: 'real', title: 'Chiari malformations: hindbrain herniation through the foramen magnum', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.55,
  cam: [4.4, 0.0, 0.6, 0, -0.4, 0], view: keyCam([[0, 4.4, 0.0, 0.6, 0, -0.4, 0], [0.24, 3.6, -0.6, 0.4, 0, -0.9, -0.4], [0.5, 3.6, -0.8, 0.4, 0, -1.1, -0.4], [0.74, 4.0, -1.4, 0.6, 0, -1.6, -0.3], [1, 4.4, 0.0, 0.6, 0, -0.4, 0]]),
  steps: [
    [0, 'The posterior cranial fossa', 'The cerebellum and brainstem lie in the posterior cranial fossa, above the foramen magnum. The size of this fossa depends partly on the occipital bone, formed from the occipital sclerotomes, and partly on distension of the fluid-filled neural tube.'],
    [0.24, 'Chiari type I', 'In type I the cerebellar tonsils extend more than about 5 millimetres below the foramen magnum, often because the posterior fossa is small. It may cause no symptoms or present in adolescence or adult life with headache on coughing, neck pain or a syrinx in the spinal cord.'],
    [0.5, 'Chiari type II', 'Type II is found in almost all children with open myelomeningocele. Leakage of fluid through the open spinal defect fails to distend the brain vesicles, so the posterior fossa stays small and the vermis, fourth ventricle and medulla are drawn down through the foramen magnum.'],
    [0.74, 'Consequences', 'Blocked fluid flow causes hydrocephalus, and compression of the lower brainstem can cause stridor, apnoea and swallowing difficulty. Fetal repair of the spinal defect reduces hindbrain herniation and the need for a shunt.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const skull = new THREE.Mesh(new THREE.SphereGeometry(1.6, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.82), M(0xd8cbb4, { rough: 0.6, op: 0.35, fade: true, side: THREE.DoubleSide })); skull.position.y = 0.3; g.add(skull);
    const fmM = M(0xf0e0a0, { em: 0xc0a040, emI: 0.5 }), fm = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 8, 30), fmM); fm.rotation.x = Math.PI / 2; fm.position.set(0, -1.15, -0.4); g.add(fm);
    const cer = ellip(M(0xe0b0a8, { bump: 1.0 }), V(0, -0.65, -0.75), [0.7, 0.42, 0.45]); g.add(cer);
    const ton = ellip(M(0xd8a0a0, { bump: 0.8 }), V(), [0.2, 0.25, 0.18]); g.add(ton);
    const bsM = M(0xe8c0b0, { bump: 0.3 }), bs = new THREE.Mesh(new THREE.BufferGeometry(), bsM); g.add(bs);
    const cer2 = ellip(M(0xe8c0b0, { bump: 0.5, op: 0.8, fade: true }), V(0, 0.6, 0.2), [1.2, 0.8, 1.1]); g.add(cer2);
    const syrM = M(0x80b0e0, { em: 0x4080c0, emI: 0.4, fade: true }), syr = ellip(syrM, V(0, -2.2, -0.35), [0.06, 0.4, 0.06]); g.add(syr);
    S.lab('Foramen magnum', V(0.35, -1.15, -0.4), 0.02, 1, [44, 0]);
    S.lab('Cerebellum', V(0.6, -0.6, -0.75), 0.02, 0.24, [44, -10]);
    S.lab('Tonsils below the foramen (type I)', () => ton.position, 0.26, 0.5, [44, 10]);
    S.lab('Syrinx', V(0.06, -2.2, -0.35), 0.36, 0.5, [44, 10]);
    S.lab('Vermis and medulla drawn down (type II)', () => ton.position, 0.52, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const t1 = win(t, 0.24, 0.5), t2 = ss(t, 0.5, 0.62), dn = Math.max(0.35 * t1, 0.9 * t2);
      ton.position.set(0, -1.0 - dn, -0.45); ton.scale.set(0.2, 0.25 + 0.25 * dn, 0.18);
      cer.position.y = -0.65 - 0.3 * t2; cer.scale.set(0.7 - 0.15 * t2, 0.42, 0.45);
      const key = Math.round(t * 200); if (key !== last) { last = key; const pts = [V(0, 0.0, -0.1), V(0, -0.8 - 0.3 * t2, -0.3), V(0, -1.6 - 0.4 * t2, -0.38), V(0, -2.8, -0.35)]; bs.geometry.dispose(); bs.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.17, 12, false); }
      setOp(syrM, win(t, 0.36, 0.5)); setOp(skull.material, 0.3); setOp(cer2.material, 0.6);
    };
  },
};
