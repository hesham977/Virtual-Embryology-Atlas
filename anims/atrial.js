/* ---------- 11. Atrial septation */
import * as THREE from 'three';
import { $, Flow, M, V, ellip, keyCam, lerp, orgGeo, setOp, sheetGeom, ss, tube, win } from '../anim.js?v=e26';

export default {
  id: 'atrial', look: 'real', title: 'Heart: atrial septation and the foramen ovale', ch: 'Systemic embryology', dur: 46, poster: 0.7,
  cam: [-5.2, 0.9, 2.6, 0, -0.05, 0], view: keyCam([[0, -5.2, 0.9, 2.6, 0, -0.05, 0], [0.3, -5.6, 0.6, 1.6, 0, -0.1, 0], [0.62, -5.6, 0.2, 1.0, -0.1, -0.15, 0], [0.84, -5.2, 0.5, 1.8, -0.1, -0.2, 0], [1, -5.0, 1.0, 2.8, 0, -0.1, 0]]),
  steps: [
    [0, 'The common atrium (week 4)', 'By the end of week 4 the looped heart has a single primitive atrium. Endocardial cushions grow in the atrioventricular canal and will divide it into right and left channels.'],
    [0.06, 'Septum primum and ostium primum', 'A thin crescent, the septum primum, grows down from the roof of the atrium toward the endocardial cushions. The shrinking gap below its free edge is the ostium primum.'],
    [0.3, 'Ostium secundum', 'Before the ostium primum closes, programmed cell death perforates the upper part of the septum primum. The holes join into the ostium secundum, so blood keeps crossing from right to left.'],
    [0.46, 'Septum secundum', 'A thicker, muscular crescent, the septum secundum, grows down to the right of the septum primum. It never closes completely: its free edge leaves an oval opening, the foramen ovale.'],
    [0.62, 'The foramen ovale in the fetus', 'Blood from the inferior vena cava enters the foramen ovale, pushes the flexible septum primum aside and passes through the ostium secundum into the left atrium. The septum primum works as a one-way flap valve, and the lungs are bypassed.'],
    [0.84, 'Closure at birth', 'When the lungs open, left atrial pressure rises above right. The septum primum is pressed against the septum secundum and closes the foramen ovale, leaving the fossa ovalis. Incomplete fusion leaves a probe-patent foramen ovale in about a quarter of adults; secundum defects are the commonest atrial septal defects.'],
  ],
  build(S) {
    const g = S.root, D = 46, CU = -0.72, CUT = 0.28, RY = 1.04, RZ = 0.94;
    const clip = [new THREE.Plane(V(1, 0, 0), 0.7)];   // the lateral wall of the right atrium is cut away to look at the septum
    const wallO = new THREE.Mesh(orgGeo(), M(0xc4505c, { clip, rough: 0.55, bump: 0.5 })); wallO.scale.set(1.55, 1.2, 1.08); g.add(wallO);
    const wallI = new THREE.Mesh(orgGeo(), M(0x9a3442, { clip, side: THREE.BackSide, rough: 0.7, bump: 0.6 })); wallI.scale.set(1.47, 1.12, 1.0); g.add(wallI);
    const cush = ellip(M(0xeaa0c6, { bump: 0.5 }), V(0, CU - 0.16, 0), [0.62, 0.2, 0.78]); g.add(cush);
    const ivc = tube([V(-0.5, -1.9, 0.35), V(-0.5, -1.3, 0.3), V(-0.5, -0.85, 0.25)], 0.2, M(0x6a7fd8, { clip }), 16); g.add(ivc);
    const svc = tube([V(-0.5, 2.0, -0.1), V(-0.5, 1.4, -0.05), V(-0.5, 0.95, 0)], 0.17, M(0x6a7fd8, { clip }), 16); g.add(svc);
    const pMat = M(0xf08a72, { side: THREE.DoubleSide, fade: true, bump: 0.3 }), pUp = new THREE.Mesh(new THREE.BufferGeometry(), pMat), pLo = new THREE.Mesh(new THREE.BufferGeometry(), M(0xf08a72, { side: THREE.DoubleSide, bump: 0.3 }));
    const sec = new THREE.Mesh(new THREE.BufferGeometry(), M(0x9a6fe0, { side: THREE.DoubleSide, bump: 0.35 })); g.add(pUp, pLo, sec);
    const ell = (z) => RY * Math.sqrt(Math.max(0, 1 - (z / RZ) ** 2));
    const f1 = new Flow(g, [V(-1.15, -0.45, 0.3), V(-0.5, -0.66, 0.15), V(0, -0.64, 0), V(0.5, -0.6, -0.1), V(1.1, -0.4, -0.2)], 24, 0x9a5fd0, 0.045);
    const f2 = new Flow(g, [V(-1.1, 0.55, 0.3), V(-0.5, 0.72, 0.1), V(0, 0.72, 0), V(0.5, 0.68, -0.1), V(1.05, 0.45, -0.2)], 24, 0x9a5fd0, 0.045);
    const f3 = new Flow(g, [V(-0.5, -1.7, 0.33), V(-0.5, -0.8, 0.25), V(-0.11, -0.45, 0.02), V(-0.11, 0.1, 0), V(-0.05, 0.5, 0), V(0.4, 0.62, -0.05), V(1.05, 0.38, -0.2)], 34, 0xe0524c, 0.05);
    const holes = [[0.3, 0.72, 0.13], [-0.25, 0.6, 0.11], [-0.45, 0.82, 0.09], [0.52, 0.52, 0.08], [0.02, 0.8, 0.12]];
    const st = { yb: RY, y2: RY };
    let key = '';
    S.lab('Primitive atrium', V(0.4, 1.0, 0.55), 0, 0.1, [30, -24]);
    S.lab('Endocardial cushions', V(-0.1, CU - 0.12, 0.6), 0, 0.5, [30, 26]);
    S.lab('Septum primum', V(-0.05, 0.75, -0.5), 0.05, 0.36, [-36, -24]);
    S.lab('Ostium primum', () => V(-0.05, (Math.max(st.yb, CU) + CU) / 2 + 0.05, 0), 0.08, 0.3, [-40, 20]);
    S.lab('Ostium secundum', V(-0.05, 0.72, 0.0), 0.32, 0.6, [-40, -30]);
    S.lab('Septum secundum', () => V(-0.25, lerp(RY, st.y2, 0.3), -0.5), 0.48, 0.84, [-40, -26]);
    S.lab('Foramen ovale', V(-0.25, -0.45, 0.0), 0.6, 0.84, [-44, 26]);
    S.lab('Septum primum (valve of the foramen ovale)', V(-0.05, -0.55, 0.35), 0.64, 0.84, [36, 20]);
    S.lab('Blood from the inferior vena cava', V(-0.5, -1.5, 0.35), 0.64, 0.84, [-30, 30]);
    S.lab('Right atrium (opened)', V(-0.9, 0.5, 0.75), 0.12, 1, [-30, -20]);
    S.lab('Left atrium', V(0.75, 0.45, 0.85), 0.12, 1, [30, -20]);
    S.lab('Fossa ovalis', V(-0.27, -0.42, 0.0), 0.88, 1, [-40, 26]);
    return (t) => {
      const s = t * D, yb = lerp(RY, CU - 0.02, ss(t, 0.05, 0.3)); st.yb = yb;
      const hk = ss(t, 0.3, 0.4), up = ss(t, 0.4, 0.47), y2 = lerp(RY, -0.22, ss(t, 0.46, 0.62)); st.y2 = y2;
      const k = `${yb.toFixed(3)}|${hk.toFixed(3)}|${up.toFixed(3)}|${y2.toFixed(3)}`;
      if (k !== key) {
        key = k;
        // septum primum: one crescent until the ostium secundum opens, then a lower flap attached to the cushions
        const edge = (z) => Math.max(-ell(z), CU, yb + 0.32 * (1 - (z / RZ) ** 2) * (1 - ss(t, 0.24, 0.3)));
        const gUp = sheetGeom((z) => ell(z), (z) => (yb > CUT ? edge(z) : lerp(CUT + 0.2 * (z / RZ) ** 2, ell(z), up)), RZ, 0.05, t < 0.3 || yb > CUT ? [] : holes.map(([z, y, r]) => [z, y, r * hk * (1 - up)]));
        pUp.geometry.dispose(); pUp.geometry = gUp || new THREE.BufferGeometry();
        const gLo = yb < CUT ? sheetGeom((z) => Math.min(ell(z), CUT + 0.2 * (z / RZ) ** 2), (z) => Math.max(edge(z), -ell(z)), RZ, 0.05) : null;
        pLo.geometry.dispose(); pLo.geometry = gLo || new THREE.BufferGeometry();
        const sb = (z) => lerp(RY, y2 - (y2 - CU) * Math.abs(z / RZ) ** 2.4, ss(t, 0.46, 0.62));
        const gS = t > 0.46 ? sheetGeom((z) => ell(z), (z) => Math.max(sb(z), -ell(z), CU), RZ, 0.1) : null;
        sec.geometry.dispose(); sec.geometry = gS || new THREE.BufferGeometry();
      }
      pLo.position.x = lerp(0, -0.15, ss(t, 0.86, 0.94)); sec.position.x = -0.25;
      setOp(pMat, 1 - ss(t, 0.44, 0.47));
      f1.update(s, win(t, 0.08, 0.28)); f2.update(s, win(t, 0.36, 0.5)); f3.update(s, win(t, 0.56, 0.86));
    };
  },
};
