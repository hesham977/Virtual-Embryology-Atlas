/* ---------- 1. Week 1: fertilization to blastocyst */
import * as THREE from 'three';
import { C, M, UP, V, ball, fib, lerp, rnd, setOp, ss, tube, win } from '../anim.js?v=e18';

export default {
  id: 'week1', look: 'real', title: 'Week 1: from fertilization to blastocyst', ch: 'General embryology', dur: 46, poster: 0.78,
  cam: [0, 0.7, 4.8, 0, 0, 0], view: (t) => { const a = -0.5 + t * 1.6; return [Math.sin(a) * 4.8, 0.7 + 0.5 * Math.sin(t * 3), Math.cos(a) * 4.8, 0, t > 0.86 ? 0.4 * ss(t, 0.86, 0.98) : 0, 0]; },
  steps: [
    [0, 'Sperm reach the oocyte', 'In the ampulla of the uterine tube, capacitated sperm pass between the cells of the corona radiata. The acrosome reaction releases enzymes that let a sperm penetrate the zona pellucida. The oocyte is arrested in metaphase of meiosis II, with the first polar body beside it.'],
    [0.12, 'Fertilization', 'One sperm fuses with the oocyte membrane. The cortical (zona) reaction changes the zona pellucida so no other sperm can enter (block to polyspermy). The oocyte completes meiosis II and releases the second polar body.'],
    [0.18, 'Pronuclei and zygote', 'The male and female pronuclei, each haploid (23 chromosomes), move together. Their chromosomes replicate and combine on the first mitotic spindle: the zygote is diploid (46 chromosomes) and its sex is now determined.'],
    [0.3, 'Cleavage: 2-cell stage (≈30 hours)', 'The zygote divides by mitosis into two blastomeres. The cells do not grow between divisions, so they get smaller each time while the conceptus stays the same size inside the zona pellucida.'],
    [0.4, '4-cell and 8-cell stages (days 2–3)', 'Divisions continue as the conceptus is moved along the uterine tube. After the 8-cell stage the blastomeres flatten against each other and form tight junctions: compaction.'],
    [0.55, 'Morula (16–32 cells, day 3–4)', 'A solid ball of cells, like a mulberry, enters the uterine cavity. Inner cells will become the inner cell mass; outer cells will become the outer cell mass (trophoblast).'],
    [0.68, 'Blastocyst (day 4–5)', 'Fluid passes into the morula and forms the blastocyst cavity (blastocoel). The cells separate into the inner cell mass (embryoblast), which forms the embryo, and the flattened trophoblast, which forms the embryonic part of the placenta.'],
    [0.86, 'Hatching (day 5–6)', 'The zona pellucida thins and breaks down, and the blastocyst hatches out of it. It is now free to attach to the endometrium: implantation begins around day 6, at the embryonic pole.'],
  ],
  build(S) {
    const g = S.root;
    const zMat = M(C.zona, { op: 0.26, side: THREE.DoubleSide, sheen: 0.8, rough: 0.2 });
    const zTop = new THREE.Mesh(new THREE.SphereGeometry(1.28, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), zMat);
    const zBot = new THREE.Mesh(new THREE.SphereGeometry(1.28, 64, 32, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), zMat);
    g.add(zTop, zBot);
    // corona radiata
    const R = rnd(7), coMat = M(0xf3d6a8, { fade: true, op: 0.9 }), corona = [];
    for (let i = 0; i < 64; i++) { const d = fib(64, i), m = ball(0.075 + R() * 0.04, coMat, d.clone().multiplyScalar(1.42 + R() * 0.2)); m.scale.multiply(V(1, 0.75, 1)); m.userData.d = d; g.add(m); corona.push(m); }
    // oocyte and polar bodies
    const ooMat = M(C.cell, { op: 0.62, sheen: 0.8 }), oo = ball(1.0, ooMat); g.add(oo);
    const pbMat = M(0xe9c0b2, { fade: true }), pb1 = ball(0.17, pbMat, V(0.2, 1.08, 0.2)), pb2 = ball(0.15, pbMat, V(-0.25, 1.07, 0.15)); g.add(pb1, pb2);
    // sperm
    const spMat = M(0xf8f4ee, { fade: true }), sperm = [];
    for (let i = 0; i < 7; i++) {
      const d = V(-1, 0.25 * Math.sin(i * 1.7), 0.9 * Math.cos(i * 1.3) - 0.3).normalize();
      if (i === 0) d.set(-0.82, 0.35, 0.45).normalize();
      const head = ball(1, spMat); head.scale.set(0.085, 0.06, 0.06);
      const tail = new THREE.Mesh(new THREE.BufferGeometry(), spMat); g.add(head, tail);
      sperm.push({ d, head, tail, ph: i * 1.3 });
    }
    // pronuclei
    const pnMat = M(0x8a5fd0, { fade: true, em: 0x2a1450, emI: 0.4 }), pnF = ball(0.17, pnMat), pnM = ball(0.15, M(0x4f8de8, { fade: true, em: 0x10264d, emI: 0.4 })); g.add(pnF, pnM);
    // cleavage stages: positions by successive splitting
    const stages = [[V()]], radii = [1.0, 0.74, 0.6, 0.48, 0.39, 0.31], axes = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
    const off = [0.42, 0.3, 0.27];
    for (let k = 1; k <= 5; k++) {
      const prev = stages[k - 1], next = [];
      prev.forEach((p, j) => {
        let ax;
        if (k <= 3) ax = axes[k - 1];
        else { ax = p.clone().normalize().cross(V(Math.sin(j * 2.1 + k), Math.cos(j * 1.3), Math.sin(j * 0.7 + 1))).normalize(); }
        for (const sgn of [-1, 1]) {
          const c = p.clone().addScaledVector(ax, sgn * (k <= 3 ? off[k - 1] : 0.24));
          if (k >= 4) c.normalize().multiplyScalar(k === 4 ? 0.6 : 0.7);
          next.push(c);
        }
      });
      stages.push(next);
    }
    const blMat = M(C.cell, { fade: true, sheen: 0.9 }), cells = [];
    for (let i = 0; i < 32; i++) { const m = ball(1, blMat); g.add(m); cells.push(m); }
    const SPLIT = [[0.3, 0.36], [0.38, 0.44], [0.46, 0.52], [0.53, 0.57], [0.58, 0.62]];
    // blastocyst
    const bl = new THREE.Group(); g.add(bl);
    const trMat = M(C.troph, { fade: true }), troph = [];
    for (let i = 0; i < 110; i++) { const d = fib(110, i); const m = ball(1, trMat, d.clone().multiplyScalar(1.02)); m.lookAt(d.clone().multiplyScalar(3)); m.userData.d = d; bl.add(m); troph.push(m); }
    const icmMat = M(0xd77a8e, { fade: true }), icm = [];
    const R2 = rnd(3);
    for (let i = 0; i < 16; i++) { const p = V(R2() - 0.5, 0, R2() - 0.5).multiplyScalar(0.95); p.y = 0.72 - p.lengthSq() * 0.6 - R2() * 0.12; const m = ball(0.2, icmMat, p); bl.add(m); icm.push(m); }
    const cav = ball(0.98, M(0xbfe3f2, { op: 0.16, rough: 0.1 })); bl.add(cav);
    S.lab('Zona pellucida', () => V(0.9, -0.9, 0.2).normalize().multiplyScalar(1.28), 0, 0.93, [30, 26]);
    S.lab('Corona radiata', () => corona[12].position, 0.0, 0.11, [24, -26]);
    S.lab('Sperm', () => sperm[2].head.position, 0, 0.13, [-26, -22]);
    S.lab('Oocyte (meiosis II)', V(0.35, -0.3, 0.88), 0.0, 0.14, [28, 20]);
    S.lab('Polar bodies', () => pb1.position, 0.0, 0.3, [26, -24]);
    S.lab('Female pronucleus', () => pnF.position, 0.17, 0.27, [30, -26]);
    S.lab('Male pronucleus', () => pnM.position, 0.17, 0.27, [-28, 26]);
    S.lab('Zygote', V(0.5, 0.5, 0.72), 0.22, 0.3, [26, -26]);
    S.lab('Blastomere', () => cells[1].position, 0.33, 0.55, [30, -26]);
    S.lab('Morula', () => cells[5].position, 0.59, 0.68, [30, -26]);
    S.lab('Inner cell mass (embryoblast)', () => icm[3].getWorldPosition(V()), 0.72, 1, [30, -30]);
    S.lab('Trophoblast', () => troph[70].getWorldPosition(V()), 0.72, 1, [-28, 26]);
    S.lab('Blastocyst cavity', () => bl.localToWorld(V(0, -0.25, 0.3)), 0.72, 1, [30, 28]);
    return (t) => {
      // corona disperses
      setOp(coMat, 1 - ss(t, 0.06, 0.15));
      for (const m of corona) m.position.copy(m.userData.d).multiplyScalar(1.45 + 0.9 * ss(t, 0.06, 0.16));
      // sperm swim in
      sperm.forEach((s, i) => {
        const arrive = i === 0 ? 0.1 : 0.08 + i * 0.006;
        let r = lerp(3.4, 1.33, ss(t, 0, arrive));
        if (i === 0) r = lerp(r, 0.95, ss(t, 0.1, 0.135));
        const fade = i === 0 ? 1 - ss(t, 0.135, 0.16) : 1 - ss(t, 0.14, 0.2);
        s.head.position.copy(s.d).multiplyScalar(r); s.head.lookAt(V());
        s.head.visible = s.tail.visible = fade > 0.01;
        const pts = [], perp = s.d.clone().cross(UP).normalize();
        const beat = t * S.dur * 9 + s.ph, still = i !== 0 && t > arrive ? 0.3 : 1;
        for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push(s.d.clone().multiplyScalar(r + 0.06 + u * 0.75).addScaledVector(perp, Math.sin(beat - u * 7) * 0.06 * u * still)); }
        s.tail.geometry.dispose(); s.tail.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.011, 5);
        if (i === 0) setOp(spMat, Math.max(fade, 1 - ss(t, 0.18, 0.2)));
      });
      setOp(spMat, 1 - ss(t, 0.16, 0.2));
      // pronuclei
      const pk = ss(t, 0.17, 0.27), pv = win(t, 0.15, 0.31);
      pnF.position.lerpVectors(V(0.1, 0.62, 0.1), V(0.13, 0, 0), pk); pnM.position.lerpVectors(sperm[0].d.clone().multiplyScalar(0.8), V(-0.13, 0, 0), pk);
      setOp(pnF.material, pv); setOp(pnM.material, pv);
      setOp(ooMat, 1 - ss(t, 0.29, 0.31));
      pb2.scale.setScalar(0.15 * ss(t, 0.13, 0.17));
      setOp(pbMat, 1 - ss(t, 0.62, 0.68));
      // cleavage
      let stage = 0, u = 0;
      for (let k = 0; k < SPLIT.length; k++) if (t >= SPLIT[k][0]) { stage = k + 1; u = ss(t, SPLIT[k][0], SPLIT[k][1]); }
      const show = t >= 0.29 ? 1 - ss(t, 0.66, 0.72) : 0; setOp(blMat, show);
      cells.forEach((m, i) => {
        if (stage === 0) { m.visible = false; return; }
        const N = 2 ** stage; if (i >= N) { m.visible = false; return; }
        m.visible = show > 0.01;
        const P = stages[stage][i], Q = stages[stage - 1][i >> 1];
        m.position.lerpVectors(Q, P, u);
        const r = lerp(radii[stage - 1], radii[stage], u) * (stage === 5 ? 1 + 0.12 * ss(t, 0.62, 0.66) : 1);
        m.scale.setScalar(r * (1 + 0.15 * Math.sin(Math.PI * u)));
        if (stage === 5 && t > 0.66) m.position.multiplyScalar(lerp(1, 0.85, ss(t, 0.66, 0.72)));
      });
      // blastocyst forms then hatches
      const bk = ss(t, 0.66, 0.76);
      setOp(trMat, bk); setOp(icmMat, bk); setOp(cav.material, bk);
      troph.forEach(m => { m.scale.set(0.2 * bk, 0.2 * bk, 0.075); });
      const grow = lerp(1, 1.22, ss(t, 0.84, 0.97));
      bl.scale.setScalar(grow); bl.position.y = lerp(0, 0.55, ss(t, 0.88, 0.99));
      // zona splits at hatching
      const h = ss(t, 0.87, 0.97);
      zTop.position.y = 0.5 * h; zTop.rotation.z = 0.5 * h; zBot.position.y = -0.4 * h; zBot.rotation.z = -0.3 * h;
      setOp(zMat, 1 - 0.85 * ss(t, 0.9, 1));
    };
  },
};
