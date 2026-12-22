/* ---------- 168. Vaginal development and imperforate hymen */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e21';

export default {
  id: 'hymen', look: 'real', title: 'Development of the vagina, imperforate hymen and vaginal atresia', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.62,
  cam: [3.8, 0.0, 2.2, 0, -0.4, 0], view: keyCam([[0, 3.8, 0.0, 2.2, 0, -0.4, 0], [0.24, 3.2, -0.6, 1.6, 0, -1.0, 0], [0.5, 3.6, -0.4, 2.0, 0, -0.6, 0], [0.74, 3.8, 0.2, 2.6, 0, -0.2, 0], [1, 3.8, 0.0, 2.2, 0, -0.4, 0]]),
  steps: [
    [0, 'Two sources', 'The fused lower ends of the paramesonephric ducts, the uterovaginal canal, reach the back wall of the urogenital sinus at the sinus tubercle. There, two solid outgrowths of the sinus, the sinovaginal bulbs, form the vaginal plate.'],
    [0.24, 'Canalisation', 'The vaginal plate lengthens and canalises by about month 5, forming the lumen of the vagina. Its upper part comes from paramesonephric tissue and its lower part from the urogenital sinus.'],
    [0.5, 'The hymen', 'The vaginal lumen remains separated from the urogenital sinus by a thin membrane, the hymen, which normally develops a central opening late in fetal life.'],
    [0.74, 'Imperforate hymen and atresia', 'If the hymen does not open, secretions collect behind it. At puberty menstrual blood accumulates, haematocolpos, causing cyclic pain, a bulging bluish membrane and no periods; a simple incision cures it. If the vaginal plate fails to canalise, a longer segment is absent, vaginal atresia or a transverse septum, needing reconstruction.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ut = ellip(M(0xc87068, { bump: 0.5 }), V(0, 1.1, 0), [0.45, 0.6, 0.35]); g.add(ut);
    const vgM = M(0xd8a090, { bump: 0.4, fade: true }), vgU = tube([V(0, 0.55, 0), V(0, -0.3, 0)], 0.17, vgM, 8); g.add(vgU);
    const plM = M(0xe8b8a8, { bump: 0.6, fade: true }), plate = tube([V(0, -0.3, 0), V(0, -1.2, 0)], 0.17, plM, 8); g.add(plate);
    const lumM = M(0x402828, { fade: true }), lum = tube([V(0, 0.5, 0.0), V(0, -1.15, 0.0)], 0.1, lumM, 8); g.add(lum);
    const hyM = M(0xf0c8c0, { fade: true, side: THREE.DoubleSide }), hy = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), hyM); hy.rotation.x = Math.PI / 2; hy.position.y = -1.22; g.add(hy);
    const bM = M(0x5a1a2a, { coat: 1, fade: true }), blood = ellip(bM, V(0, -0.62, 0), [0.2, 0.6, 0.2]); g.add(blood);
    const us = tube([V(0, -1.2, 0.5), V(0, -1.6, 0.4)], 0.2, M(0xe0b8a8, { bump: 0.3 }), 8); us.visible = false; g.add(us);
    S.lab('Uterovaginal canal (paramesonephric)', V(0.2, 0.3, 0.2), 0.02, 0.5, [44, -10]);
    S.lab('Vaginal plate (sinovaginal bulbs)', V(0.2, -0.8, 0.2), 0.02, 0.24, [44, 10]);
    S.lab('Lumen canalises', V(0, -0.6, 0.2), 0.26, 0.5, [44, 0]);
    S.lab('Hymen', V(0.18, -1.22, 0.1), 0.5, 1, [44, 10]);
    S.lab('Haematocolpos behind the hymen', V(0.25, -0.5, 0.1), 0.76, 1, [44, -10]);
    return (t) => {
      const can = ss(t, 0.24, 0.4), perf = ss(t, 0.56, 0.66) * (1 - ss(t, 0.74, 0.78)), hc = ss(t, 0.78, 0.9);
      setOp(lumM, can); lum.scale.set(1, 1, 1); hy.scale.setScalar(1); setOp(hyM, ss(t, 0.48, 0.54)); hy.geometry.dispose(); hy.geometry = new THREE.RingGeometry(0.11 * perf + 0.0001, 0.18, 24);
      setOp(bM, hc); blood.scale.set(0.12 + 0.13 * hc, 0.6, 0.12 + 0.13 * hc); setOp(vgM, 1 - 0.45 * can); setOp(plM, 1 - 0.6 * can); vgU.scale.set(1 + 0.6 * hc, 1, 1 + 0.6 * hc); plate.scale.set(1 + 0.6 * hc, 1, 1 + 0.6 * hc);
    };
  },
};
