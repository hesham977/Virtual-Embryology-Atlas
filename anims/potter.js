/* ---------- 47. Renal agenesis and the Potter sequence */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e33';
import { kidneyE , skinMat } from './_kit.js?v=e33';

export default {
  id: 'potter', look: 'real', title: 'Renal agenesis and the Potter sequence', ch: 'Clinical embryology', sys: 'Urinary system', dur: 46, poster: 0.72,
  cam: [-3.2, 0.4, 6.4, -3.2, 0.0, 0], view: keyCam([[0, -3.0, 0.6, 6.0, -3.2, 0.0, 0], [0.16, -2.2, 0.4, 6.4, -3.2, 0.0, 0], [0.3, 1.2, 0.8, 9.6, 0.4, 0.0, 0], [0.36, 3.8, 0.6, 9.4, 3.0, 0.0, 0], [0.52, 4.8, 0.4, 8.6, 3.0, 0.0, 0], [0.68, 2.2, 0.4, 6.0, 3.0, 0.1, 0], [0.84, 4.2, 0.6, 6.4, 3.0, 0.0, 0], [1, 3.2, 0.6, 7.6, 3.0, 0.0, 0]]),
  steps: [
    [0, 'How the kidney is induced', 'In week 5 the ureteric bud grows from the mesonephric duct into the metanephric blastema. Each tissue signals to the other: the bud branches to form the collecting system, and the blastema forms the nephrons.'],
    [0.18, 'Renal agenesis', 'If the ureteric bud fails to form, or degenerates early, the blastema is never induced and no kidney develops. Unilateral agenesis, in about 1 in 1,000 people, is usually silent: the other kidney enlarges and does the work.'],
    [0.36, 'Amniotic fluid needs fetal urine', 'From the second trimester most amniotic fluid is fetal urine. The fetus swallows the fluid and the kidneys return it, and fluid moving in and out of the airways helps the lungs to grow.'],
    [0.52, 'Bilateral agenesis: oligohydramnios', 'With no kidneys there is almost no amniotic fluid. Bilateral renal agenesis occurs in about 1 in 3,000 births, and the uterine wall presses directly on the fetus.'],
    [0.68, 'The Potter sequence', 'Compression produces a typical appearance: a flattened face with a beaked nose, receding chin and low-set ears, and limb deformities such as clubfeet. Most importantly, the lungs fail to grow: pulmonary hypoplasia.'],
    [0.86, 'Outcome', 'Bilateral renal agenesis is not compatible with life: babies die soon after birth from respiratory failure. The same sequence follows other causes of oligohydramnios, such as urethral obstruction or polycystic kidneys.'],
  ],
  build(S) {
    const g = S.root, D = 46, O = V(-3.2, 0, 0), F = V(3.0, 0, 0);
    // left scene: induction
    const mdM = M(0xe2b48c, { bump: 0.35 }), md = tube([O.clone().add(V(0.2, 2.2, 0)), O.clone().add(V(0.25, 0.0, 0)), O.clone().add(V(0.0, -2.0, 0.2))], 0.11, mdM, 30); g.add(md);
    const bM = M(0xe2b48c, { bump: 0.35, fade: true }), bud = new THREE.Mesh(new THREE.BufferGeometry(), bM); g.add(bud);
    const blM = M(0xc9a8b8, { bump: 0.7, op: 0.85, fade: true }), blast = ellip(blM, O.clone().add(V(-1.3, 0.9, 0)), [0.55, 0.7, 0.5]); g.add(blast);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kid = kidneyE(kM, O.clone().add(V(-1.3, 0.9, 0)), [0.5, 0.75, 0.42]); g.add(kid);
    const brM = M(0xf0c898, { fade: true, bump: 0.3 }), brs = []; for (let i = 0; i < 5; i++) { const a = -1 + i * 0.5; const m = tube([O.clone().add(V(-1.0, 0.85, 0.05)), O.clone().add(V(-1.3 + 0.15 * Math.cos(a * 2), 0.9 + 0.45 * Math.sin(a), 0.1)), O.clone().add(V(-1.55, 0.9 + 0.6 * Math.sin(a), 0.1))], 0.035, brM, 16); g.add(m); brs.push(m); }
    // right scene: fetus in amniotic sac
    const sacM = M(0xcfe0ec, { op: 0.22, fade: true, side: THREE.DoubleSide, rough: 0.2, coat: 1 }), sac = ellip(sacM, F.clone(), [2.1, 2.5, 1.8]); g.add(sac);
    const wallM = M(0xa8545c, { op: 0.35, fade: true, side: THREE.BackSide, bump: 0.6 }), wall = ellip(wallM, F.clone(), [2.3, 2.7, 2.0]); g.add(wall);
    const SK = 0xe3a88e, skM = skinMat({ c: 0xdc9e86 });
    const head = ellip(skM, F.clone().add(V(0, 1.25, 0.1)), [0.62, 0.66, 0.6]); g.add(head);
    const nose = ellip(skM, F.clone().add(V(0, 1.15, 0.7)), [0.1, 0.1, 0.1]); g.add(nose);
    const body = ellip(skM, F.clone().add(V(0, -0.05, 0.02)), [0.55, 0.62, 0.46]); g.add(body);
    const belly = ellip(skM, F.clone().add(V(0, -0.55, 0.12)), [0.58, 0.5, 0.5]); g.add(belly);
    const neck = ellip(skM, F.clone().add(V(0, 0.62, 0.05)), [0.26, 0.2, 0.24]); g.add(neck);
    const butt = ellip(skM, F.clone().add(V(0, -0.85, -0.12)), [0.55, 0.36, 0.42]); g.add(butt);
    const hands = [0, 1].map(() => { const m = ellip(skM, V(), [0.1, 0.13, 0.07]); g.add(m); return m; });
    const earM = skinMat({ c: 0xd0907a }), ear = ellip(earM, F.clone().add(V(0.6, 1.25, 0)), [0.08, 0.16, 0.1]); g.add(ear);
    const lungM = M(0xd88f90, { op: 0.75, fade: true, bump: 0.5 }), lR = ellip(lungM, F.clone().add(V(-0.25, 0.25, 0.1)), [0.22, 0.38, 0.2]), lLg = ellip(lungM, F.clone().add(V(0.25, 0.25, 0.1)), [0.2, 0.36, 0.2]); g.add(lR, lLg);
    const limbs = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.BufferGeometry(), skM); g.add(m); return m; });
    const feet = [0, 1].map(() => { const m = ellip(skM, V(), [0.12, 0.08, 0.2]); g.add(m); return m; });
    const bladM = M(0xe8c6a8, { fade: true }), blad = ellip(bladM, F.clone().add(V(0, -0.75, 0.35)), [0.14, 0.12, 0.12]); g.add(blad);
    const kfM = M(0x8e3236, { fade: true, bump: 0.4 }), kf = [ellip(kfM, F.clone().add(V(-0.25, -0.35, -0.2)), [0.1, 0.18, 0.08]), ellip(kfM, F.clone().add(V(0.25, -0.35, -0.2)), [0.1, 0.18, 0.08])]; kf.forEach(k => g.add(k));
    const urine = new Flow(g, [F.clone().add(V(0, -0.85, 0.4)), F.clone().add(V(0.4, -1.6, 0.9)), F.clone().add(V(1.3, -0.6, 1.0)), F.clone().add(V(1.0, 1.0, 1.0)), F.clone().add(V(0.15, 1.0, 0.65))], 30, 0xf4e8b0, 0.045, 0.45);
    S.lab('Mesonephric duct', O.clone().add(V(0.3, 1.6, 0.1)), 0, 0.3, [40, -10]);
    S.lab('Ureteric bud', O.clone().add(V(-0.6, 0.3, 0.1)), 0.02, 0.18, [-40, 20]);
    S.lab('Metanephric blastema', O.clone().add(V(-1.3, 1.6, 0.1)), 0.02, 0.18, [-40, -20]);
    S.lab('Bud fails: no kidney induced', O.clone().add(V(-1.3, 1.6, 0.1)), 0.2, 0.34, [-40, -20]);
    S.lab('Amniotic fluid', F.clone().add(V(1.5, 1.2, 0.6)), 0.36, 0.52, [40, -10]);
    S.lab('Fetal urine', F.clone().add(V(0.9, -1.2, 0.9)), 0.38, 0.52, [40, 10]);
    S.lab('Fetus swallows the fluid', F.clone().add(V(0.15, 1.0, 0.65)), 0.4, 0.52, [40, -10]);
    S.lab('Oligohydramnios: uterus compresses the fetus', F.clone().add(V(-1.0, 1.4, 0.5)), 0.54, 0.7, [-40, -20]);
    S.lab('Flattened face, beaked nose', F.clone().add(V(0, 1.15, 0.7)), 0.7, 1, [40, -20]);
    S.lab('Low-set ear', F.clone().add(V(0.62, 1.1, 0.05)), 0.72, 1, [44, 0]);
    S.lab('Pulmonary hypoplasia', F.clone().add(V(-0.25, 0.25, 0.25)), 0.72, 1, [-44, 0]);
    S.lab('Clubfeet', F.clone().add(V(0.4, -1.5, 0.3)), 0.74, 1, [40, 10]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const grow = ss(t, 0.02, 0.1) * (1 - ss(t, 0.2, 0.26)), ind = ss(t, 0.08, 0.16) * (1 - ss(t, 0.19, 0.22));
      const oli = ss(t, 0.52, 0.62), pot = ss(t, 0.66, 0.76);
      if (key !== last) {
        last = key;
        const tip = O.clone().add(V(lerp(0.2, -0.95, grow), lerp(-0.6, 0.85, grow), 0.05));
        reTube(bud, [O.clone().add(V(0.22, -0.8, 0)), O.clone().add(V(-0.2, -0.3, 0.05)), tip], 0.08 * grow + 0.001, 20);
        const curl = pot;
        const L = (a, b, c, i) => { reTube(limbs[i], [a, b, c], i < 2 ? 0.11 : 0.14, 24); if (i < 2) hands[i].position.copy(c); };
        L(F.clone().add(V(-0.55, 0.5, 0.1)), F.clone().add(V(-0.9, lerp(-0.1, 0.2, curl), lerp(0.3, 0.5, curl))), F.clone().add(V(lerp(-0.6, -0.3, curl), lerp(-0.5, 0.4, curl), lerp(0.5, 0.65, curl))), 0);
        L(F.clone().add(V(0.55, 0.5, 0.1)), F.clone().add(V(0.9, lerp(-0.1, 0.2, curl), lerp(0.3, 0.5, curl))), F.clone().add(V(lerp(0.6, 0.3, curl), lerp(-0.5, 0.4, curl), lerp(0.5, 0.65, curl))), 1);
        const hip = (sd) => F.clone().add(V(sd * 0.32, -0.85, 0.1)), knee = (sd) => F.clone().add(V(sd * 0.55, lerp(-1.3, -0.6, curl), lerp(0.5, 0.9, curl))), ank = (sd) => F.clone().add(V(sd * lerp(0.45, 0.3, curl), lerp(-1.9, -1.4, curl), lerp(0.6, 0.6, curl)));
        L(hip(-1), knee(-1), ank(-1), 2); L(hip(1), knee(1), ank(1), 3);
        feet.forEach((f, i) => { const sd = i ? 1 : -1; f.position.copy(ank(sd)).add(V(0, -0.05, 0.12)); f.rotation.set(0, sd * 0.9 * curl, sd * 0.6 * curl); });
      }
      setOp(bM, grow > 0.01 ? 1 : 0); setOp(blM, 1 - 0.7 * ind); setOp(kM, ind); brs.forEach(b => setOp(b.material, ind));
      sac.scale.set(lerp(2.1, 1.05, oli), lerp(2.5, 1.75, oli), lerp(1.8, 1.0, oli)); wall.scale.set(lerp(2.3, 1.12, oli), lerp(2.7, 1.85, oli), lerp(2.0, 1.08, oli));
      setOp(sacM, ss(t, 0.3, 0.36)); setOp(wallM, ss(t, 0.3, 0.36));
      head.scale.set(0.62 * (1 + 0.08 * pot), 0.66 * (1 - 0.06 * pot), 0.6 * (1 - 0.18 * pot));
      nose.position.copy(F.clone().add(V(0, 1.15 - 0.08 * pot, lerp(0.7, 0.62, pot)))); nose.scale.set(0.1, 0.1, 0.1 + 0.06 * pot);
      ear.position.copy(F.clone().add(V(0.6, 1.25 - 0.25 * pot, -0.05 * pot)));
      const lk = 1 - 0.55 * ss(t, 0.66, 0.8); lR.scale.set(0.22 * lk, 0.38 * lk, 0.2 * lk); lLg.scale.set(0.2 * lk, 0.36 * lk, 0.2 * lk);
      setOp(kfM, ss(t, 0.36, 0.4) * (1 - ss(t, 0.52, 0.56))); setOp(bladM, ss(t, 0.36, 0.4) * (1 - ss(t, 0.52, 0.56)));
      urine.update(s, win(t, 0.38, 0.54));
    };
  },
};
