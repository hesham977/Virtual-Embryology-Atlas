/* ---------- 122. The bladder and the trigone */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e22';

export default {
  id: 'trigone', look: 'real', title: 'The urinary bladder: urogenital sinus and the trigone', ch: 'Systemic embryology', sys: 'Urinary system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 6.4, 0, 0, 0], [0.22, 1.4, 0.4, 5.4, 0, -0.4, 0], [0.44, 0.4, 0.6, 5.0, 0, -0.6, 0], [0.64, -1.4, 0.4, 5.4, 0, -0.6, 0], [0.84, 0.4, 1.4, 5.8, 0, -0.4, 0], [1, 0.4, 0.8, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'The urogenital sinus', 'After the urorectal septum divides the cloaca, the anterior urogenital sinus forms the bladder above, the pelvic and phallic parts below. The allantois at its apex becomes the urachus.'],
    [0.22, 'The mesonephric ducts are absorbed', 'The caudal ends of the mesonephric ducts are incorporated into the posterior wall of the bladder, so that the ureters, which bud from them, come to open separately into the bladder.'],
    [0.44, 'Ureters move up and out', 'As the bladder grows, the ureteric openings move cranially and laterally, while the mesonephric ducts move down to open into the prostatic urethra as the ejaculatory ducts in males.'],
    [0.64, 'The trigone', 'The triangular area between the two ureteric openings and the internal urethral orifice is formed by mesonephric tissue. It is soon overgrown by endodermal epithelium from the sinus, so the whole lining of the bladder is eventually endodermal.'],
    [0.84, 'Clinical relevance', 'Abnormal incorporation of the mesonephric ducts explains ectopic ureteric openings, and a short intravesical course of the ureter allows vesicoureteric reflux, the commonest cause of urinary infection and kidney scarring in young children.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.4, op: 0.5, fade: true, side: THREE.DoubleSide }), bl = ellip(blM, V(0, 0, 0), [1.4, 1.2, 1.0]); g.add(bl);
    const ure = tube([V(0, -1.15, 0.0), V(0, -2.4, 0.1)], 0.16, M(0xd69a8c, { bump: 0.4 }), 12); g.add(ure);
    const urch = tube([V(0, 1.15, 0.2), V(0, 2.4, 0.4)], 0.08, M(0xd9cbb8, { bump: 0.3 }), 12); g.add(urch);
    const mdM = M(0x7ab0d8, { bump: 0.3 }), mdL = new THREE.Mesh(new THREE.BufferGeometry(), mdM), mdR = new THREE.Mesh(new THREE.BufferGeometry(), mdM); g.add(mdL, mdR);
    const urM = M(0xe0bf9c, { bump: 0.3 }), uL = new THREE.Mesh(new THREE.BufferGeometry(), urM), uR = new THREE.Mesh(new THREE.BufferGeometry(), urM); g.add(uL, uR);
    const trM = M(0x7ab0d8, { em: 0x3a70a0, emI: 0.3, fade: true, side: THREE.DoubleSide }), tri = new THREE.Mesh(new THREE.BufferGeometry(), trM); g.add(tri);
    S.lab('Urogenital sinus: bladder', V(1.0, 0.6, 0.6), 0.0, 0.22, [44, -10]);
    S.lab('Urachus', V(0, 2.0, 0.4), 0.0, 0.22, [44, -10]);
    S.lab('Mesonephric duct', V(-1.24, 0.25, -1.15), 0.02, 0.44, [-44, 10]);
    S.lab('Ureter', V(-1.62, 0.85, -1.2), 0.24, 1, [-44, -10]);
    S.lab('Ejaculatory duct into the urethra', V(0.14, -1.36, -0.18), 0.46, 0.64, [44, 10]);
    S.lab('Trigone', V(0, -0.5, -0.95), 0.66, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), ab = ss(t, 0.22, 0.34), sep = ss(t, 0.44, 0.58);
      if (key !== last) {
        last = key;
        [[mdL, -1], [mdR, 1]].forEach(([m, sd]) => { const end = V(sd * lerp(0.6, 0.12, sep), lerp(-0.3, -1.4, sep), lerp(-0.9, -0.2, sep)); reTube(m, [V(sd * 1.6, 1.5, -1.6), V(sd * 1.2, 0.2, -1.2), end], 0.08, 24); });
        [[uL, -1], [uR, 1]].forEach(([m, sd]) => { const md = V(sd * lerp(0.6, 0.12, sep), lerp(-0.3, -1.4, sep), lerp(-0.9, -0.2, sep)); const o = md.clone().lerp(V(sd * 0.55, -0.1, -0.85), Math.max(ab, sep)); reTube(m, [V(sd * 2.0, 1.8, -1.4), V(sd * 1.5, 0.6, -1.2), o], 0.08 * Math.max(0.15, ab) , 24); });
        const pos = new Float32Array([-0.55, -0.1, -0.93, 0.55, -0.1, -0.93, 0, -1.05, -0.45]); const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); tg.computeVertexNormals(); tri.geometry.dispose(); tri.geometry = tg;
      }
      setOp(trM, ss(t, 0.64, 0.7));
    };
  },
};
