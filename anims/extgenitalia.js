/* ---------- 25. External genitalia */
import * as THREE from 'three';
import { Blobs, M, V, keyCam, lerp, mixC, ss } from '../anim.js?v=e21';

export default {
  id: 'extgenitalia', look: 'real', title: 'External genitalia: indifferent stage to male and female', ch: 'Systemic embryology', dur: 50, poster: 0.72,
  cam: [0, -1.2, 5.6, 0, -0.1, 0], view: keyCam([[0, 0.6, -1.0, 5.2, 0, -0.1, 0], [0.18, -1.4, -1.6, 4.8, 0, -0.1, 0], [0.32, 0, -0.6, 8.6, 0, -0.1, 0], [0.46, -2.6, -1.4, 5.6, -1.6, -0.2, 0], [0.64, 2.6, -1.4, 5.6, 1.6, -0.2, 0], [0.8, 0, -1.0, 8.6, 0, -0.2, 0], [1, 0, -0.8, 8.4, 0, -0.2, 0]]),
  steps: [
    [0, 'Indifferent stage (weeks 4–7)', 'Around the cloacal membrane, mesenchyme forms the genital tubercle in front, a pair of urethral folds on either side of the urogenital groove, and larger labioscrotal swellings lateral to them. Male and female look alike until about week 9.'],
    [0.18, 'Hormones decide', 'In the male, testosterone from the fetal testis is converted to dihydrotestosterone by 5-alpha-reductase in the tissues; DHT masculinizes the external genitalia. Without DHT, female development follows.'],
    [0.32, 'Male: penis and spongy urethra', 'The genital tubercle elongates into the phallus. The urethral folds are pulled forward and fuse along the urogenital groove from back to front, enclosing the spongy urethra; the seam is the penile raphe. The glandular urethra forms at the tip.'],
    [0.5, 'Male: scrotum', 'The labioscrotal swellings move toward each other and fuse in the midline to form the scrotum, marked by the scrotal raphe. The testes descend into it by about birth.'],
    [0.62, 'Female: clitoris, labia and vestibule', 'In the female the tubercle grows only a little and becomes the clitoris. The urethral folds stay separate as the labia minora, the labioscrotal swellings become the labia majora, and the urogenital groove stays open as the vestibule.'],
    [0.8, 'Homologues and clinical correlations', 'Glans penis and clitoris, penile shaft and labia minora, scrotum and labia majora are homologous. Hypospadias, the commonest anomaly, is incomplete fusion of the urethral folds, with the urethra opening on the underside of the penis. Excess androgens in a female, as in congenital adrenal hyperplasia, cause virilized, ambiguous genitalia.'],
  ],
  build(S) {
    const g = S.root, SK = 0xf0bca8, TUB = 0xa58ae0, FOLD = 0xf08fb5, SWELL = 0x5aa6e0, GROOVE = 0x6a2030;
    const mk = (x) => { const m = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.5, bump: 0.25, fade: true }), B = new Blobs(68, m, 1.6); B.mc.position.x = x; g.add(B.mc); return { B, m }; };
    const Mx = mk(0), Fx = mk(0);
    const st = { mx: 0, fx: 0 };
    const sys = (B, male, k, split) => {
      const elong = male ? ss(k, 0.0, 0.4) : 0, fuseU = male ? ss(k, 0.15, 0.6) : 0, fuseS = male ? ss(k, 0.5, 0.85) : 0, fem = male ? 0 : ss(k, 0, 0.6);
      B.begin();
      B.add(V(0, 0.2, -0.35), [1.25, 1.2, 0.5], SK);   // perineum and lower abdominal wall
      // genital tubercle (glans + shaft)
      const tipZ = lerp(0.55, 1.35, elong) + 0.05 * fem, tipY = lerp(0.6, 0.35, elong);
      for (let i = 0; i <= 4; i++) { const u = i / 4; B.add(V(0, lerp(0.62, tipY, u), lerp(0.1, tipZ, u)), [lerp(0.27, 0.22, u) * (1 - 0.35 * fem), lerp(0.27, 0.24, u) * (1 - 0.35 * fem), 0.25], u > 0.7 ? mixC(TUB, 0xd889b3, elong) : mixC(SK, TUB, 0.5)); }
      // urethral folds: two ridges along the groove; in the male they zip together from back to front
      for (let i = 0; i <= 6; i++) {
        const u = i / 6, zipped = male && u < fuseU * 1.05;
        for (const s of [-1, 1]) {
          const along = male ? lerp(0.1, tipZ - 0.15, ss(k, 0, 0.4) * u + (1 - ss(k, 0, 0.4)) * u * 0.6) : u * 0.6;
          const y = male ? lerp(0.35, tipY - 0.18, u * elong) - lerp(0.55, 0, elong) * (1 - u) * 0.5 : lerp(0.3, -0.45, u);
          const z = male ? lerp(0.25, along, elong) : 0.25 - 0.05 * u;
          const x = s * (zipped ? 0.03 : lerp(0.16, 0.2, fem));
          B.add(V(x, male ? y : y, z), [0.11, 0.14, 0.12], FOLD);
        }
      }
      // urogenital groove: carved between the folds (open in the female)
      if (!male || fuseU < 0.98) for (let i = 0; i <= 6; i++) { const u = i / 6; if (male && u < fuseU) continue; B.add(V(0, male ? lerp(0.3, tipY - 0.2, u * elong) : lerp(0.3, -0.45, u), male ? lerp(0.32, tipZ - 0.1, u * elong) : 0.3), [0.05 + 0.03 * fem, 0.12, 0.16], 0, -1.4); B.add(V(0, male ? lerp(0.3, tipY - 0.2, u * elong) : lerp(0.3, -0.45, u), 0.3), [0.12, 0.16, 0.2], GROOVE, 1, false, 2); }
      // labioscrotal swellings
      for (const s of [-1, 1]) for (let i = 0; i <= 3; i++) { const u = i / 3; B.add(V(s * lerp(lerp(0.62, 0.38, fuseS), 0.55 + 0.05 * fem, fem), lerp(0.15, -0.65, u) - 0.25 * fuseS, lerp(0.15, 0.25, fuseS)), [0.28 + 0.06 * fuseS + 0.04 * fem, 0.32 + 0.08 * fuseS, 0.26 + 0.08 * fuseS], SWELL); }
      // anus
      B.add(V(0, -1.05, 0.08), [0.08, 0.08, 0.15], 0, -1.6);
      B.end();
    };
    S.lab('Genital tubercle', () => V(st.mx, 0.65, 0.6), 0, 0.3, [30, -26]);
    S.lab('Urethral fold', () => V(st.mx + 0.2, 0.1, 0.3), 0.02, 0.3, [36, 0]);
    S.lab('Urogenital groove', () => V(st.mx, -0.05, 0.32), 0.03, 0.3, [-40, 10]);
    S.lab('Labioscrotal swelling', () => V(st.mx - 0.65, -0.3, 0.3), 0.04, 0.3, [-40, 20]);
    S.lab('Anal membrane', () => V(st.mx, -1.05, 0.2), 0.05, 0.3, [30, 20]);
    S.lab('Male (DHT)', () => V(st.mx, 1.5, 0), 0.32, 1, [0, -20]);
    S.lab('Female (no DHT)', () => V(st.fx, 1.5, 0), 0.32, 1, [0, -20]);
    S.lab('Penis (glans)', () => V(st.mx, 0.4, 1.4), 0.36, 1, [36, -20]);
    S.lab('Penile raphe: urethral folds fused', () => V(st.mx, 0.2, 0.95), 0.4, 1, [36, 10]);
    S.lab('Scrotum (fused swellings)', () => V(st.mx + 0.3, -0.7, 0.4), 0.54, 1, [36, 20]);
    S.lab('Clitoris', () => V(st.fx, 0.62, 0.6), 0.64, 1, [36, -20]);
    S.lab('Labia minora', () => V(st.fx + 0.2, -0.05, 0.3), 0.66, 1, [36, 0]);
    S.lab('Labia majora', () => V(st.fx - 0.62, -0.3, 0.35), 0.68, 1, [-40, 10]);
    S.lab('Vestibule', () => V(st.fx, -0.15, 0.3), 0.7, 1, [-30, 30]);
    let last = -1;
    return (t) => {
      const split = ss(t, 0.28, 0.36); st.mx = -1.6 * split; st.fx = 1.6 * split;
      Mx.B.mc.position.x = st.mx; Fx.B.mc.position.x = st.fx; Fx.B.mc.visible = t > 0.28;
      const key = Math.round(t * 500);
      if (key !== last) { last = key; sys(Mx.B, t > 0.28, ss(t, 0.34, 0.62), split); if (Fx.B.mc.visible) sys(Fx.B, false, ss(t, 0.6, 0.8), split); }
    };
  },
};
