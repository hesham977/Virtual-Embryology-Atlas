/* ---------- 24. Twins and their membranes */
import * as THREE from 'three';
import { Blobs, M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e16';

export default {
  id: 'twins', look: 'real', title: 'Twins: chorionicity and amnionicity', ch: 'General embryology', dur: 50, poster: 0.5,
  cam: [0, 1.6, 9.0, 0, 0, 0], view: keyCam([[0, -6.0, 1.4, 6.6, -6.0, 0, 0], [0.16, -6.0, 1.4, 6.0, -6.0, 0, 0], [0.3, -2.0, 1.4, 6.0, -2.0, 0, 0], [0.48, 2.0, 1.4, 6.0, 2.0, 0, 0], [0.64, 6.0, 1.4, 6.0, 6.0, 0, 0], [0.8, 0.0, 3.0, 13.5, 0.0, 0, 0], [1, 0.0, 2.6, 13.0, 0.0, 0, 0]]),
  steps: [
    [0, 'Dizygotic twins', 'Two oocytes fertilized by two sperm give dizygotic, or fraternal, twins, about two thirds of all twins. Each has its own amnion, chorion and placenta, although two placentas implanted close together may fuse. They can be of different sexes.'],
    [0.16, 'Monozygotic: split at the 2-cell stage', 'One zygote splitting into two separate blastomeres within the first 3 days gives two separate blastocysts. As with dizygotic twins, each has its own chorion and amnion: dichorionic, diamniotic.'],
    [0.32, 'Split of the inner cell mass', 'The commonest pattern: the inner cell mass divides at days 4 to 8, after the trophoblast has formed. The twins share one chorion and placenta but each has its own amnion: monochorionic, diamniotic.'],
    [0.5, 'Split of the bilaminar disc', 'A split at days 8 to 13, after the amnion has formed, gives twins in a single amnion and chorion: monochorionic, monoamniotic. Their cords can tangle.'],
    [0.66, 'Conjoined twins', 'An incomplete split of the embryonic disc after day 13 gives conjoined twins, named by the region they share, for example thoracopagus.'],
    [0.8, 'Clinical correlations', 'Shared placentas can connect the twins\u2019 circulations: in twin–twin transfusion syndrome one twin becomes anaemic and small, the other polycythaemic with too much fluid. Monoamniotic twins risk cord entanglement. The timing of the split, not the zygosity, decides the membranes.'],
  ],
  build(S) {
    const g = S.root, X = [-6, -2, 2, 6];
    const clip = [new THREE.Plane(V(0, 0, -1), 0.0)];
    const mk = (x) => {
      const G = new THREE.Group(); G.position.x = x; g.add(G);
      const ut = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 40), M(0xc9707a, { clip, side: THREE.DoubleSide, bump: 0.5 })); ut.scale.set(1.75, 1.85, 1.5); G.add(ut);
      return { G, ut };
    };
    const P = X.map(mk);
    const chMat = () => M(0xd9a476, { clip, side: THREE.DoubleSide, op: 0.6, fade: true });
    const amMat = () => M(0x8fd0e8, { clip, side: THREE.DoubleSide, op: 0.45, fade: true });
    const plMat = () => M(0x8e2f3c, { clip, bump: 0.6 });
    const sphere = (mat, p, r, G) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat); m.position.copy(p); m.scale.setScalar(r); G.add(m); return m; };
    const fetus = (G, p, k = 1) => { const b = new Blobs(40, M(0xffffff, { vc: true, sheen: 0.3 }), 0.6); b.mc.position.copy(p); G.add(b.mc); b.begin(); for (let i = 0; i <= 5; i++) { const a = -0.4 + i * 0.85; b.add(V(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0), [0.11, 0.11, 0.1], 0xf1b7a1); } b.add(V(Math.cos(4.3) * 0.12, Math.sin(4.3) * 0.12 + 0.05, 0), [0.17, 0.17, 0.15], 0xf1b7a1); b.end(); b.mc.scale.multiplyScalar(k); return b; };
    const cord = (G, a, b) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().lerp(b, 0.5).add(V(0.12, 0, 0.1)), b]), 20, 0.03, 8, false), M(0xe8e0f0, { clip })); G.add(m); return m; };
    const mats = [];
    // 0: dizygotic, two placentas, two chorions, two amnions
    { const G = P[0].G; for (const s of [-1, 1]) { const c = V(s * 0.75, -0.15, 0); mats.push(sphere(chMat(), c, 0.68, G), sphere(amMat(), c, 0.52, G)); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.16, 32), plMat()); pl.position.set(s * 0.75, 0.68, -0.2); G.add(pl); mats.push(pl); fetus(G, c.clone().add(V(0, -0.05, -0.1))); cord(G, c.clone().add(V(0.05, 0.12, -0.1)), V(s * 0.75, 0.6, -0.2)); } }
    // 1: monozygotic DCDA
    { const G = P[1].G; for (const s of [-1, 1]) { const c = V(s * 0.75, -0.15, 0); sphere(chMat(), c, 0.68, G); sphere(amMat(), c, 0.52, G); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.16, 32), plMat()); pl.position.set(s * 0.75, 0.68, -0.2); G.add(pl); fetus(G, c.clone().add(V(0, -0.05, -0.1))); cord(G, c.clone().add(V(0.05, 0.12, -0.1)), V(s * 0.75, 0.6, -0.2)); } }
    // 2: MCDA
    { const G = P[2].G; const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.18, 40), plMat()); pl.position.set(0, 0.95, -0.2); G.add(pl); sphere(chMat(), V(0, -0.1, 0), 1.15, G); for (const s of [-1, 1]) { const c = V(s * 0.52, -0.2, 0); sphere(amMat(), c, 0.5, G); fetus(G, c.clone().add(V(0, -0.05, -0.1))); cord(G, c.clone().add(V(0.05, 0.12, -0.1)), V(s * 0.35, 0.88, -0.2)); } }
    // 3: MCMA (+ tangled cords)
    { const G = P[3].G; const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.18, 40), plMat()); pl.position.set(0, 0.95, -0.2); G.add(pl); sphere(chMat(), V(0, -0.1, 0), 1.15, G); sphere(amMat(), V(0, -0.15, 0), 1.0, G); for (const s of [-1, 1]) { const c = V(s * 0.45, -0.3, 0); fetus(G, c.clone().add(V(0, 0, -0.1))); } const tang = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-0.4, -0.2, -0.1), V(0.1, 0.2, 0.05), V(-0.15, 0.5, -0.1), V(0.1, 0.85, -0.2)]), 40, 0.03, 8, false), M(0xe8e0f0, { clip })); G.add(tang); const tang2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.45, -0.2, -0.1), V(-0.1, 0.25, 0.08), V(0.15, 0.5, -0.05), V(-0.1, 0.85, -0.2)]), 40, 0.03, 8, false), M(0xe8e0f0, { clip })); G.add(tang2); }
    // conjoined: shown later inside the MCMA sac
    const conj = new Blobs(48, M(0xffffff, { vc: true, sheen: 0.3, fade: true }), 0.8); conj.mc.position.set(6, -0.3, -0.05); g.add(conj.mc);
    conj.begin(); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) conj.add(V(s * (0.12 + i * 0.1), 0.2 - i * 0.14, 0), [0.12, 0.12, 0.11], 0xf1b7a1); conj.add(V(s * 0.12, 0.42, 0), [0.15, 0.15, 0.14], 0xf1b7a1); } conj.end();
    const tag = (i, a, b) => { S.lab(['Dizygotic: DCDA, 2 placentas', 'Monozygotic, split day 0–3: DCDA', 'Split day 4–8: MCDA (commonest)', 'Split day 8–13: MCMA'][i], V(X[i], 2.1, 0), a, b, [0, -24]); };
    tag(0, 0, 1); tag(1, 0.16, 1); tag(2, 0.32, 1); tag(3, 0.5, 1);
    S.lab('Two chorions', V(-6.7, -0.4, 0.3), 0.02, 0.16, [-36, 20]); S.lab('Two amnions', V(-5.3, -0.4, 0.3), 0.04, 0.16, [36, 20]); S.lab('Two placentas', V(-5.25, 0.72, -0.2), 0.06, 0.16, [36, -20]);
    S.lab('Separate sacs', V(-1.3, -0.4, 0.3), 0.18, 0.32, [-36, 20]);
    S.lab('One shared placenta', V(2.7, 1.0, -0.2), 0.34, 0.5, [36, -20]); S.lab('One chorion', V(3.1, -0.4, 0.2), 0.36, 0.5, [36, 20]); S.lab('Two amnions', V(1.5, -0.2, 0.3), 0.38, 0.5, [-36, 20]);
    S.lab('One amnion, one chorion', V(6.9, -0.4, 0.2), 0.52, 0.66, [36, 20]); S.lab('Cords can entangle', V(6.0, 0.4, 0.0), 0.56, 0.66, [36, -20]);
    S.lab('Conjoined twins', V(6, -0.1, 0.15), 0.68, 0.8, [36, -10]);
    S.lab('Twin–twin transfusion (shared placenta)', V(2.0, 1.0, -0.2), 0.82, 1, [0, -40]);
    return (t) => {
      P.forEach(({ G }, i) => { const a = [0, 0.16, 0.32, 0.5][i]; const k = ss(t, a, a + 0.06); G.scale.setScalar(0.001 + k); });
      const cj = win(t, 0.66, 0.8); conj.mc.visible = cj > 0.01; P[3].G.children.forEach(c => { if (c.isMarchingCubes) c.visible = cj < 0.5; });
    };
  },
};
