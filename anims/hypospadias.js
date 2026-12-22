/* ---------- 60. Hypospadias */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e22';

export default {
  id: 'hypospadias', look: 'real', title: 'Hypospadias: closure of the urethral folds', ch: 'Clinical embryology', sys: 'Genital system', dur: 42, poster: 0.5,
  cam: [0.6, -3.4, 3.2, 0, 0, 0.4], view: keyCam([[0, 0.8, -1.2, -7.2, 0, 0, 0.1], [0.2, 1.4, -0.8, -6.0, 0, 0, 0.1], [0.4, 0.4, -1.2, -6.4, 0, 0.2, 0.1], [0.62, -1.4, -1.0, -6.0, 0, 0.0, 0.1], [0.82, 5.0, -0.4, -5.2, 0, 0.0, 0.1], [1, 0.8, -1.2, -7.2, 0, 0, 0.1]]),
  steps: [
    [0, 'The urethral groove', 'In the male, the genital tubercle elongates to form the phallus. A urethral groove on its ventral surface is bounded by the urethral folds, and lined by endoderm of the urogenital sinus.'],
    [0.2, 'The folds close like a zip', 'Under the influence of dihydrotestosterone, the urethral folds fuse in the midline from the back towards the tip, closing the groove to form the penile urethra. The glandular part forms last, and the external meatus comes to lie at the tip of the glans by about week 12 to 14.'],
    [0.4, 'Hypospadias', 'If the folds fail to fuse completely, the urethra opens on the ventral surface of the penis instead of at the tip. It is one of the commonest anomalies of the male genitalia, about 1 in 300 boys, and is linked to inadequate androgen action.'],
    [0.6, 'Grades', 'The opening may lie on the glans, along the shaft, at the penoscrotal junction or on the perineum. In more severe forms the penis is curved downward by fibrous tissue, chordee, and the foreskin is incomplete ventrally.'],
    [0.82, 'Management', 'Babies with hypospadias should not be circumcised, because the foreskin is used in the repair. Surgery straightens the penis and extends the urethra to the tip, usually in the first year or two of life. Severe cases with undescended testes need investigation for a disorder of sex development.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const skM = M(0xe0a088, { bump: 0.4 });
    const shL = new THREE.Mesh(new THREE.BufferGeometry(), skM), shR = new THREE.Mesh(new THREE.BufferGeometry(), skM); g.add(shL, shR);
    const core = tube([V(0, -1.6, 0.2), V(0, 0.0, 0.25), V(0, 1.3, 0.3)], 0.32, skM, 30); g.add(core);
    const gl = ellip(M(0xd47a78, { bump: 0.3, coat: 1 }), V(0, 1.6, 0.3), [0.38, 0.42, 0.38]); g.add(gl);
    const scr = ellip(M(0xcf9078, { bump: 0.8 }), V(0, -2.2, 0.1), [0.9, 0.55, 0.6]); g.add(scr);
    const grM = M(0xb03a48, { bump: 0.6, coat: 1 }), groove = new THREE.Mesh(new THREE.BufferGeometry(), grM); g.add(groove);
    const meM = M(0x5a1020, { flat: true }), meatus = ellip(meM, V(), [0.07, 0.11, 0.05]); g.add(meatus);
    const chM = M(0xeadfcf, { fade: true, bump: 0.3 }), chord = tube([V(0, -1.5, -0.12), V(0, -0.4, -0.16), V(0, 0.6, -0.12)], 0.05, chM, 20); g.add(chord);
    S.lab('Glans', () => gl.position.clone().add(V(-0.25, 0.1, -0.2)), 0, 1, [40, -10]);
    S.lab('Urethral folds', V(-0.17, -0.2, -0.32), 0.02, 0.3, [44, 0]);
    S.lab('Urethral groove', V(0, 0.2, -0.3), 0.02, 0.2, [-44, 0]);
    S.lab('Folds fuse towards the tip', V(0, -0.6, -0.3), 0.22, 0.4, [-44, 10]);
    S.lab('Meatus at the tip', V(0, 2.0, 0.2), 0.32, 0.4, [-44, -10]);
    S.lab('Ectopic ventral meatus', () => meatus.position, 0.42, 1, [-44, 0]);
    S.lab('Chordee: ventral curvature', V(0, -0.4, -0.25), 0.64, 0.82, [44, 10]);
    S.lab('Scrotum', V(-0.7, -2.1, -0.3), 0, 1, [40, 10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      let zip = ss(t, 0.2, 0.34);
      if (t >= 0.4) zip = t < 0.6 ? 0.45 : t < 0.82 ? lerp(0.45, 0.15, ss(t, 0.62, 0.7)) : 0.3;
      const curve = t > 0.62 && t < 0.86 ? ss(t, 0.64, 0.7) * (1 - ss(t, 0.82, 0.86)) : 0;
      g.rotation.x = 0;
      if (key !== last) {
        last = key;
        const yz = -1.6 + zip * 3.3;
        const fold = (sd) => { const pts = []; for (let i = 0; i <= 12; i++) { const y = -1.6 + i * 0.27, closed = y < yz; pts.push(V(sd * (closed ? 0.04 : 0.16), y, closed ? -0.2 : -0.22)); } return pts; };
        reTube(shL, fold(-1), 0.11, 40); reTube(shR, fold(1), 0.11, 40);
        reTube(groove, [V(0, Math.max(yz, -1.55), -0.17), V(0, (Math.max(yz, -1.55) + 1.45) / 2, -0.18), V(0, 1.45, -0.15)], zip > 0.99 ? 0.001 : 0.055, 20);
        meatus.position.set(0, zip > 0.99 ? 1.98 : yz + 0.05, zip > 0.99 ? 0.3 : -0.22); meatus.rotation.x = zip > 0.99 ? Math.PI / 2 : 0;
      }
      [shL, shR, core, gl, groove, meatus, chord].forEach(m => { m.rotation.x = 0; });
      const bend = -0.55 * curve; [core, shL, shR, groove, chord].forEach(m => { m.position.set(0, 0, 0); m.rotation.x = bend * 0.5; });
      gl.position.set(0, 1.6 * Math.cos(bend * 0.5), 0.3 + 1.6 * Math.sin(bend * 0.5)); setOp(chM, curve);
    };
  },
};
