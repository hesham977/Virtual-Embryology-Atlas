/* ---------- 6. Heart tube formation and looping */
import * as THREE from 'three';
import { C, M, V, VarTube, lerp, setOp, ss, tube } from '../anim.js?v=e33';

export default {
  id: 'heart', look: 'real', title: 'Heart tube formation and cardiac looping', ch: 'Systemic embryology', dur: 40, poster: 0.8,
  cam: [0.4, 0.3, 5.4, 0, 0, 0], view: (t) => { const a = Math.sin(t * Math.PI * 1.3) * 0.9; return [Math.sin(a) * 5.2, 0.4, Math.cos(a) * 5.2, 0, 0, 0]; },
  steps: [
    [0, 'Paired endocardial tubes (day 18–19)', 'In the cardiogenic area of splanchnic mesoderm, cranial to the neural plate, angioblastic cords canalize into two endocardial heart tubes. Lateral folding brings them toward the midline.'],
    [0.12, 'Primitive heart tube (day 21–22)', 'The two tubes fuse into a single heart tube inside the pericardial cavity, covered by myocardium and cardiac jelly. It begins to beat around day 22: the first organ to function.'],
    [0.22, 'Dilatations of the heart tube', 'From caudal (inflow) to cranial (outflow): sinus venosus, primitive atrium, atrioventricular canal, primitive ventricle, bulbus cordis and truncus arteriosus. Blood enters the sinus venosus and leaves through the truncus.'],
    [0.36, 'Looping begins (day 23)', 'The tube grows faster than the pericardial cavity, so it bends. The bulboventricular part folds ventrally and to the right, forming a U-shaped bulboventricular loop (D-loop).'],
    [0.56, 'S-shaped heart (days 25–28)', 'The atrium and sinus venosus move dorsally and cranially, behind the bulbus and truncus. The primitive ventricle shifts to the left and the bulbus cordis to the right.'],
    [0.78, 'End of looping: chambers in position', 'The common atrium now lies dorsal and cranial to the ventricles, as in the adult heart. The primitive ventricle forms most of the left ventricle; the bulbus cordis forms the right ventricle and the outflow tracts. Septation follows in weeks 5–8.'],
    [0.92, 'Clinical note', 'Abnormal looping (L-loop) gives dextrocardia or ventricular inversion; abnormal septation of the outflow tract causes defects such as transposition of the great arteries or tetralogy of Fallot.'],
  ],
  build(S) {
    const g = S.root;
    const SEG = [[0, 0.12, 0x8a5bd2, 0.2, 'Sinus venosus'], [0.12, 0.32, 0x4f86e0, 0.32, 'Primitive atrium'], [0.32, 0.38, 0x66b6d3, 0.17, 'Atrioventricular canal'], [0.38, 0.62, 0xd8434f, 0.36, 'Primitive ventricle'], [0.62, 0.84, 0xf08a3c, 0.26, 'Bulbus cordis'], [0.84, 1.0, 0xf2be45, 0.15, 'Truncus arteriosus']];
    const segOf = (u) => SEG.find(s => u <= s[1]) || SEG[SEG.length - 1];
    const radius = (u) => { let r = 0; let wsum = 0; for (const s of SEG) { const c = (s[0] + s[1]) / 2, w = Math.exp(-(((u - c) / ((s[1] - s[0]) * 0.75)) ** 2)); r += s[3] * w; wsum += w; } return r / wsum; };
    const tube = new VarTube(160, 28, (u) => segOf(u)[2], M(0xffffff, { vc: true, sheen: 0.7, coat: 0.4 })); g.add(tube.mesh);
    const ec = [new VarTube(60, 16, () => 0xdb6b74, M(0xffffff, { vc: true, fade: true })), new VarTube(60, 16, () => 0xdb6b74, M(0xffffff, { vc: true, fade: true }))]; ec.forEach(e => g.add(e.mesh));
    const peri = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), M(0xf5d0c4, { op: 0.1, side: THREE.BackSide, rough: 0.2 })); peri.scale.set(1.9, 2.1, 1.7); g.add(peri);
    const hornMat = M(0x8a5bd2, {}); const horns = [new THREE.Mesh(new THREE.BufferGeometry(), hornMat), new THREE.Mesh(new THREE.BufferGeometry(), hornMat)]; g.add(...horns);
    const veinMat = M(0x3b5bb5, {}); const veins = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), veinMat); g.add(m); return m; });
    const STR = [V(0, -1.7, 0), V(0, -1.0, 0), V(0, -0.35, 0), V(0, 0.35, 0), V(0, 1.0, 0), V(0, 1.7, 0)];
    // final looped shape (viewer faces the ventral surface: the embryo's left is on the viewer's right)
    const LOOP = [V(-0.05, 1.05, -1.0), V(0.05, 0.75, -0.75), V(0.35, -0.05, -0.15), V(0.75, -0.75, 0.45), V(0.05, -1.15, 0.8), V(-0.7, -0.55, 0.65), V(-0.45, 0.45, 0.7), V(-0.05, 1.45, 0.45)];
    const U = [0, 0.15, 0.36, 0.5, 0.62, 0.74, 0.87, 1];
    const STRu = U.map(u => V(0, lerp(-1.7, 1.7, u), 0));
    const curve = new THREE.CatmullRomCurve3(STRu.map(v => v.clone()), false, 'centripetal');
    const st = { pts: curve.points };
    const atU = (u) => curve.getPointAt(u);
    for (const s of SEG) S.lab(s[4], () => (s[0] ? atU((s[0] + s[1]) / 2).add(V(0, 0, 0.05)) : atU(0).add(V(-0.4, 0, 0.1))), s[4] === 'Atrioventricular canal' ? 0.26 : 0.18, 1, s[4] === 'Primitive ventricle' || s[4] === 'Primitive atrium' ? [36, 0] : [-36, 0]);
    S.lab('Endocardial heart tubes', () => V(0.45, 0.6, 0), 0, 0.14, [30, -26]);
    S.lab('Pericardial cavity', V(1.3, 1.3, 0.6), 0.1, 1, [26, -24]);
    S.lab('Future right ventricle', () => atU(0.73).add(V(0, -0.1, 0.2)), 0.82, 1, [-30, 40]);
    S.lab('Future left ventricle', () => atU(0.5).add(V(0, -0.1, 0.2)), 0.82, 1, [30, 40]);
    return (t) => {
      // fusion of the paired tubes
      const f = ss(t, 0.02, 0.14);
      ec.forEach((e, i) => {
        const x = (i ? 1 : -1) * lerp(0.7, 0.05, f), pts = [];
        for (let k = 0; k <= 6; k++) pts.push(V(x * (1 - 0.15 * Math.sin(k / 6 * Math.PI)), lerp(-1.7, 1.7, k / 6), 0));
        e.update(new THREE.CatmullRomCurve3(pts), () => 0.13);
        setOp(e.mesh.material, 1 - ss(t, 0.11, 0.16));
      });
      tube.mesh.visible = t > 0.1;
      const L = ss(t, 0.34, 0.86), C1 = Math.sin(Math.PI * ss(t, 0.34, 0.7));
      U.forEach((u, i) => {
        const p = curve.points[i];
        p.lerpVectors(STRu[i], LOOP[i], L);
        // intermediate C-shaped bulboventricular loop bulging ventrally and to the right
        if (u > 0.3 && u < 0.95) { const w = Math.sin(Math.PI * (u - 0.3) / 0.65); p.x -= 0.55 * C1 * w; p.z += 0.75 * C1 * w; }
      });
      curve.updateArcLengths();
      const beat = t > 0.18 ? t * S.dur * 1.6 : 0;
      const grow = lerp(0.6, 1, ss(t, 0.1, 0.2));
      tube.update(curve, (u) => radius(u) * grow * (1 + 0.07 * Math.max(0, Math.sin((beat - u * 1.2) * Math.PI * 2)) ** 2));
      // sinus horns and veins
      const s0 = atU(0.0), s1 = atU(0.05), d = s0.clone().sub(s1).normalize(), side = V(1, 0, 0);
      horns.forEach((h, i) => {
        const sg = i ? 1 : -1, pts = [s1, s0, s0.clone().addScaledVector(side, sg * 0.35).addScaledVector(d, 0.1), s0.clone().addScaledVector(side, sg * 0.65).addScaledVector(d, -0.05)];
        h.geometry.dispose(); h.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.13 * grow, 12); h.visible = t > 0.12;
      });
      veins.forEach((v, i) => {
        const sg = i % 2 ? 1 : -1, base = s0.clone().addScaledVector(side, sg * 0.65).addScaledVector(d, -0.05);
        const dir = i < 2 ? V(sg * 0.5, -0.6, 0) : V(sg * 0.6, 0.1, -0.3);
        v.geometry.dispose(); v.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([base, base.clone().add(dir.clone().multiplyScalar(0.5)), base.clone().add(dir)]), 12, 0.06 * grow, 8); v.visible = t > 0.16;
      });
    };
  },
};
