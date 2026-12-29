/* ---------- 55. Anorectal malformations */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, setOp, ss, win, tube } from '../anim.js?v=e65';

export default {
  id: 'anorectal', look: 'real', title: 'Anorectal malformations (imperforate anus)', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.5,
  cam: [5.6, 0.2, 3.0, 0, -0.6, 0], view: keyCam([[0, 5.8, 0.4, 3.4, 0, -0.4, 0], [0.2, 4.6, -1.0, 2.6, 0, -1.6, 0], [0.4, 5.6, 0.0, 3.0, 0, -0.8, 0], [0.62, 4.8, -0.8, 2.4, 0, -1.4, 0], [0.82, 5.6, 0.4, 3.6, 0, -0.6, 0], [1, 5.8, 0.4, 3.4, 0, -0.4, 0]]),
  steps: [
    [0, 'The normal anorectal canal', 'The urorectal septum divides the cloaca into the urogenital sinus in front and the anorectal canal behind. The upper two thirds of the anal canal come from the hindgut; the lower third from the anal pit of ectoderm. The anal membrane between them breaks down by the end of week 8.'],
    [0.2, 'Imperforate anus', 'If the anal membrane fails to perforate, a thin membrane closes the anus. More often the canal itself fails to form properly. Anorectal malformations affect about 1 in 5,000 newborns and are often part of the VACTERL association.'],
    [0.4, 'High anomalies', 'In anorectal agenesis the rectum ends above the puborectalis sling, usually with a fistula: to the urethra or bladder in boys, or to the vestibule or vagina in girls. It results from abnormal development of the urorectal septum. Meconium may appear in the urine.'],
    [0.62, 'Low anomalies', 'In low anomalies the rectum passes through the puborectalis sling but opens in the wrong place, for example by a perineal fistula in front of the normal site, or through a narrow anal stenosis.'],
    [0.82, 'Examination and repair', 'Every newborn perineum must be examined. Low anomalies can often be repaired directly through the perineum; high anomalies usually need a colostomy first and a staged pull-through, and continence depends on the level of the defect.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bl = ellip(M(0xd69a8c, { bump: 0.4 }), V(0, 0.2, 1.1), [0.7, 0.6, 0.6]); g.add(bl);
    const ur = tube([V(0, -0.35, 1.2), V(0, -1.2, 1.25), V(0, -2.0, 1.5), V(0, -2.4, 2.1)], 0.09, M(0xd69a8c, { bump: 0.4 }), 24); g.add(ur);
    const spine = tube([V(0, 2.4, -1.6), V(0, 0.4, -1.8), V(0, -1.4, -1.5), V(0, -2.2, -0.9)], 0.22, M(0xeadfcf, { bump: 0.6, rough: 0.6 }), 30); g.add(spine);
    const sling = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 12, 40), M(0xb2464a, { bump: 0.5 })); sling.position.set(0, -1.6, 0.05); sling.rotation.set(Math.PI / 2 - 0.4, 0, 0); g.add(sling);
    const skin = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.6), M(0xe3a88e, { bump: 0.4, op: 0.85, fade: true, side: THREE.DoubleSide })); skin.position.set(0, -2.4, 0.2); skin.rotation.x = -Math.PI / 2 + 0.2; g.add(skin);
    const rM = M(0xc98c76, { bump: 0.5, fade: true });
    const norm = tube([V(0, 2.4, -0.6), V(0, 0.6, -0.5), V(0, -0.8, -0.3), V(0, -1.6, 0.05), V(0, -2.35, 0.1)], 0.3, rM, 40); g.add(norm);
    const hM = M(0xc98c76, { bump: 0.5, fade: true }), high = tube([V(0, 2.4, -0.6), V(0, 0.6, -0.5), V(0, -0.6, -0.35)], 0.3, hM, 30), hCap = ellip(hM, V(0, -0.6, -0.35), [0.3, 0.3, 0.3]); g.add(high, hCap);
    const fM = M(0xc98c76, { bump: 0.4, fade: true }), fisU = tube([V(0, -0.6, -0.3), V(0, -0.9, 0.4), V(0, -1.0, 1.15)], 0.07, fM, 20); g.add(fisU);
    const lM = M(0xc98c76, { bump: 0.5, fade: true }), low = tube([V(0, 2.4, -0.6), V(0, 0.6, -0.5), V(0, -0.8, -0.3), V(0, -1.6, 0.05), V(0, -2.0, 0.5), V(0, -2.3, 0.9)], 0.3, lM, 40); g.add(low);
    const memM = M(0xf0c8b4, { fade: true, op: 0.9 }), mem = ellip(memM, V(0, -2.33, 0.12), [0.3, 0.04, 0.3]); mem.rotation.x = 0.2; g.add(mem);
    const mec = new Flow(g, [V(0, 1.6, -0.55), V(0, -0.5, -0.35), V(0, -0.9, 0.4), V(0, -1.05, 1.15), V(0, -1.6, 1.25), V(0, -2.4, 2.1)], 16, 0x3c4a1e, 0.06, 0.4);
    S.lab('Bladder', V(0, 0.4, 1.7), 0, 1, [40, -10]);
    S.lab('Rectum', V(0, 0.8, -0.2), 0, 1, [-40, -10]);
    S.lab('Puborectalis sling', V(0, -1.6, 0.5), 0, 1, [40, 10]);
    S.lab('Anal canal', V(0, -2.2, 0.4), 0.02, 0.2, [40, 20]);
    S.lab('Anal membrane persists', V(0, -2.33, 0.4), 0.22, 0.4, [40, 20]);
    S.lab('Rectum ends above the sling', V(0, -0.6, -0.1), 0.42, 0.62, [-44, 10]);
    S.lab('Rectourethral fistula', V(0, -0.95, 0.7), 0.44, 0.62, [40, -10]);
    S.lab('Perineal fistula', V(0, -2.25, 0.9), 0.64, 0.82, [40, 20]);
    return (t) => {
      const s = t * D, N0 = win(t, -0.1, 0.4) , H = win(t, 0.4, 0.62), L = win(t, 0.62, 0.82), N1 = ss(t, 0.82, 0.86);
      setOp(rM, Math.max(N0, N1)); setOp(hM, H); setOp(fM, H); setOp(lM, L); setOp(memM, win(t, 0.22, 0.4));
      mec.update(s, win(t, 0.46, 0.62));
    };
  },
};
