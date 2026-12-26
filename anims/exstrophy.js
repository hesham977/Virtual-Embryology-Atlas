/* ---------- 57. Exstrophy of the bladder */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e29';

export default {
  id: 'exstrophy', look: 'real', title: 'Exstrophy of the bladder and epispadias', ch: 'Clinical embryology', sys: 'Urinary system', dur: 40, poster: 0.6,
  cam: [0.6, 0.8, 6.8, 0, -0.4, 0], view: keyCam([[0, 2.6, 0.6, 5.8, 0, -0.4, 0], [0.24, 3.6, 0.4, 3.8, 0, -0.4, 0], [0.48, 0.4, 1.6, 6.4, 0, -0.4, 0], [0.72, 0.4, 2.6, 4.6, 0, -0.8, 0], [1, 0.6, 1.0, 6.8, 0, -0.4, 0]]),
  steps: [
    [0, 'The infraumbilical abdominal wall', 'Normally mesenchyme migrates between the surface ectoderm and the cloacal membrane, forming the muscles and connective tissue of the lower abdominal wall and the front of the bladder, and the pubic bones meet in the midline at the symphysis.'],
    [0.24, 'Failure of mesenchyme migration', 'In exstrophy of the bladder this migration fails. The thin membrane of ectoderm and endoderm over the bladder ruptures, so the posterior wall of the bladder lies open on the surface of the abdomen.'],
    [0.48, 'The exposed bladder', 'The red bladder mucosa is visible below the umbilicus, and urine drips from the ureteric orifices. The pubic bones are widely separated and the rectus muscles diverge. It affects about 1 in 30,000 to 50,000 births, more often boys.'],
    [0.72, 'Epispadias and surgery', 'The urethra is open on the dorsal surface of the penis, epispadias, and the genital tubercle is split. Staged surgical repair closes the bladder and abdominal wall, brings the pubic bones together and reconstructs the urethra, aiming for continence.'],
  ],
  build(S) {
    const g = S.root, D = 40;
    const wallM = M(0xe3a88e, { bump: 0.45, side: THREE.DoubleSide }), wall = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.2, 30, 30), wallM); wall.position.set(0, 0, 0.75); g.add(wall);
    const pos = wall.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, -0.18 * x * x * 0.25); } wall.geometry.computeVertexNormals();
    const umb = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 10, 30), M(0xc88f78, { bump: 0.4 })); umb.position.set(0, 1.3, 0.82); g.add(umb);
    const blM = M(0xd69a8c, { bump: 0.4 }), bl = ellip(blM, V(0, -0.6, 0.1), [0.75, 0.6, 0.55]); g.add(bl);
    const mucM = M(0xc02d3c, { bump: 0.8, coat: 1, fade: true }), muc = ellip(mucM, V(0, -0.6, 0.78), [0.7, 0.55, 0.12]); g.add(muc);
    const boneM = M(0xeadfcf, { bump: 0.6, rough: 0.6 }), pubL = new THREE.Mesh(new THREE.BufferGeometry(), boneM), pubR = new THREE.Mesh(new THREE.BufferGeometry(), boneM); g.add(pubL, pubR);
    const rectM = M(0xb04a4e, { bump: 0.5 }), recL = new THREE.Mesh(new THREE.BufferGeometry(), rectM), recR = new THREE.Mesh(new THREE.BufferGeometry(), rectM); g.add(recL, recR);
    const pen = tube([V(0, -1.75, 0.7), V(0, -2.2, 1.1), V(0, -2.5, 1.4)], 0.2, M(0xe0a088, { bump: 0.4 }), 20); g.add(pen);
    const grM = M(0xc02d3c, { bump: 0.6, fade: true }), groove = tube([V(0, -1.8, 0.88), V(0, -2.2, 1.28), V(0, -2.45, 1.55)], 0.07, grM, 20); g.add(groove);
    const drip = []; for (let i = 0; i < 2; i++) { const d = ellip(M(0xf4e7a6, { fade: true, rough: 0.1, coat: 1 }), V(), [0.05, 0.07, 0.05]); g.add(d); drip.push(d); }
    S.lab('Lower abdominal wall', V(1.4, 0.2, 0.7), 0, 0.24, [40, -10]);
    S.lab('Umbilicus', V(0, 1.3, 0.9), 0, 1, [40, -10]);
    S.lab('Bladder behind the wall', V(0, -0.6, 0.5), 0.02, 0.24, [-44, 0]);
    S.lab('Pubic symphysis', V(0, -1.45, 0.65), 0.02, 0.24, [40, 20]);
    S.lab('Posterior bladder wall exposed', V(0.2, -0.5, 0.9), 0.3, 0.72, [40, -10]);
    S.lab('Ureteric orifices: urine drips', V(0.25, -0.75, 0.9), 0.5, 0.72, [40, 20]);
    S.lab('Pubic bones separated', V(-0.9, -1.4, 0.6), 0.5, 0.72, [-44, 10]);
    S.lab('Epispadias: dorsal open urethra', V(0, -2.2, 1.35), 0.74, 1, [40, 10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 200), ex = ss(t, 0.26, 0.42) * (1 - 0.95 * ss(t, 0.88, 0.97)), s = t * D;
      if (key !== last) {
        last = key; const sep = lerp(0.05, 0.85, ex);
        reTube(pubL, [V(-1.4, -1.1, 0.2), V(-0.9, -1.4, 0.45), V(-sep, -1.45, 0.6)], 0.13, 20); reTube(pubR, [V(1.4, -1.1, 0.2), V(0.9, -1.4, 0.45), V(sep, -1.45, 0.6)], 0.13, 20);
        reTube(recL, [V(-0.35, 1.9, 0.72), V(-0.4 - 0.4 * ex, 0.4, 0.72), V(-0.45 - 0.5 * ex, -1.3, 0.62)], 0.15, 20); reTube(recR, [V(0.35, 1.9, 0.72), V(0.4 + 0.4 * ex, 0.4, 0.72), V(0.45 + 0.5 * ex, -1.3, 0.62)], 0.15, 20);
      }
      const hole = ex;
      const p = wall.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const d = Math.hypot(x / 0.8, (y + 0.6) / 0.65); p.setZ(i, -0.045 * x * x - (d < 1 ? 0.9 * hole * (1 - d * d) : 0)); } p.needsUpdate = true; wall.geometry.computeVertexNormals();
      setOp(mucM, ex); setOp(grM, ss(t, 0.72, 0.8) * (1 - ss(t, 0.9, 0.97)));
      drip.forEach((d, i) => { const k = ((s * 0.6 + i * 0.5) % 1); d.position.set(i ? 0.25 : -0.25, -0.75 - 0.6 * k, 0.9 + 0.05 * k); setOp(d.material, win(t, 0.5, 0.86) * (1 - k)); });
    };
  },
};
