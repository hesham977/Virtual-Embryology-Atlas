/* ---------- 45. Lung maturation, surfactant and RDS */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube, SPHs } from '../anim.js?v=e13';

export default {
  id: 'alveoli', look: 'real', title: 'Lung maturation, surfactant and respiratory distress syndrome', ch: 'Systemic embryology', sys: 'Respiratory system', dur: 48, poster: 0.6,
  cam: [0.8, 0.6, 7.6, 0, 0.0, 0], view: keyCam([[0, 0.6, 0.8, 7.8, 0, 0.3, 0], [0.18, 1.8, 0.4, 6.6, 0, 0.0, 0], [0.36, -1.6, 0.6, 6.4, 0, -0.3, 0], [0.54, 1.4, 0.2, 5.8, 0.7, -0.9, 0], [0.7, -0.9, 0.0, 5.4, -0.7, -0.9, 0], [0.86, 1.4, 0.4, 5.8, 0.7, -0.9, 0], [1, 0.6, 0.8, 7.6, 0, 0.0, 0]]),
  steps: [
    [0, 'Pseudoglandular period (weeks 5 to 17)', 'The airways branch down to the terminal bronchioles inside thick mesenchyme. In section the tubules look like a gland, lined by cuboidal epithelium. There is no surface for gas exchange yet.'],
    [0.18, 'Canalicular period (weeks 16 to 26)', 'The lumens widen and each terminal bronchiole gives rise to respiratory bronchioles. The mesenchyme thins and capillaries grow in, close to the epithelium. Towards the end of this period, survival with intensive care becomes possible.'],
    [0.36, 'Saccular period (week 26 to birth)', 'Thin-walled terminal sacs, the primitive alveoli, bud from the respiratory bronchioles. Flat type I cells line most of the surface, capillaries bulge against the sacs, and rounded type II cells begin to secrete surfactant.'],
    [0.54, 'Alveolar period (late fetal life to childhood)', 'The sacs are divided into mature alveoli with thin walls. Only about a sixth of the adult number is present at birth; most alveoli form during childhood. Fetal breathing movements and lung fluid are needed for normal growth.'],
    [0.7, 'Surfactant and respiratory distress syndrome', 'Surfactant lowers surface tension, so the alveoli stay open at the end of expiration. A preterm baby without enough surfactant has alveoli that collapse with each breath: respiratory distress syndrome, or hyaline membrane disease.'],
    [0.86, 'Prevention and treatment', 'Glucocorticoids given to the mother before a preterm delivery speed up surfactant production. Babies are treated with surfactant given into the trachea and with breathing support.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const EP = 0xe7b5a6, CAP = 0xb3202e;
    const mes = ellip(M(0xe8cdb6, { op: 0.42, fade: true, bump: 0.6 }), V(0, -0.2, 0), [2.6, 2.4, 1.4]); g.add(mes);
    const epM = M(EP, { bump: 0.45 });
    const tb = tube([V(0, 2.6, 0), V(0, 1.6, 0), V(0, 0.9, 0)], 0.3, epM, 24); g.add(tb);
    const ends = [V(-1.1, -0.6, 0.1), V(1.1, -0.6, 0.1)];
    const rbs = ends.map(e => { const m = new THREE.Mesh(new THREE.BufferGeometry(), epM); g.add(m); return m; });
    // terminal sacs in two clusters
    const sacM = M(0xdc8c84, { op: 0.9, fade: true, bump: 0.35, sheenC: 0xffd0c0 });
    const sacs = [];
    ends.forEach((e, ci) => { for (let i = 0; i < 9; i++) { const a = i * 2.4 + ci, b = (i % 3 - 1) * 0.7; const d = V(Math.cos(a) * 0.55, -0.35 - 0.45 * Math.abs(Math.sin(a * 0.7)), Math.sin(a) * 0.55 + b * 0.25); const m = new THREE.Mesh(SPHs, sacM); m.userData = { p: e.clone().add(d), base: 0.24 + 0.05 * Math.sin(i * 1.7) }; g.add(m); sacs.push(m); } });
    // septa that subdivide sacs into alveoli
    const sepM = M(0xd99a90, { fade: true, flat: true }), septa = [];
    sacs.forEach((sc, i) => { if (i % 2) return; const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 24), sepM); r.userData.sac = sc; r.rotation.set(i, i * 0.7, 0); g.add(r); septa.push(r); });
    // capillaries
    const capM = M(CAP, { bump: 0.3, fade: true }), caps = [];
    ends.forEach((e, ci) => { for (let k = 0; k < 5; k++) { const a = k * 1.3 + ci; const pts = []; for (let j = 0; j <= 10; j++) { const u = j / 10, ang = a + u * 4.2; pts.push(e.clone().add(V(Math.cos(ang) * (0.6 + 0.2 * Math.sin(u * 7)), 0.5 - u * 1.4, Math.sin(ang) * (0.6 + 0.2 * Math.cos(u * 5))))); } const c = tube(pts, 0.045, capM, 60); c.userData.pts = pts; g.add(c); caps.push(c); } });
    // type II cells
    const t2M = M(0xf0dca0, { bump: 0.2, fade: true }), t2 = new THREE.InstancedMesh(SPHs, t2M, sacs.length); g.add(t2);
    const surfM = M(0xfff0c8, { op: 0.16, fade: true, flat: true, side: THREE.BackSide }), surf = sacs.map(sc => { const m = new THREE.Mesh(SPHs, surfM); g.add(m); return m; });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = V();
    S.lab('Terminal bronchiole', V(0.3, 1.8, 0.2), 0, 1, [40, -10]);
    S.lab('Thick mesenchyme', V(2.0, 0.8, 0.4), 0.02, 0.2, [40, -10]);
    S.lab('Cuboidal epithelium', V(-1.0, -0.4, 0.3), 0.04, 0.18, [-40, 10]);
    S.lab('Respiratory bronchioles', V(-0.6, 0.2, 0.2), 0.2, 0.36, [-44, -10]);
    S.lab('Capillaries grow in', V(1.6, -0.6, 0.5), 0.22, 0.4, [40, 10]);
    S.lab('Terminal sacs (primitive alveoli)', V(1.3, -1.1, 0.5), 0.38, 0.56, [40, 20]);
    S.lab('Type II cells: surfactant', V(-1.3, -0.9, 0.6), 0.42, 0.7, [-44, 20]);
    S.lab('Mature alveoli', V(1.2, -1.1, 0.5), 0.56, 0.7, [40, 20]);
    S.lab('Alveoli collapse on expiration', V(-1.2, -1.0, 0.5), 0.72, 0.86, [-44, 20]);
    S.lab('Surfactant keeps alveoli open', V(1.2, -1.0, 0.5), 0.88, 1, [40, 20]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const canal = ss(t, 0.18, 0.3), sacc = ss(t, 0.36, 0.48), alv = ss(t, 0.54, 0.64);
      const rds = win(t, 0.7, 0.86, 0.03), trt = ss(t, 0.86, 0.9);
      const breath = 0.5 + 0.5 * Math.sin(s * 2.4), collapse = rds * (0.75 * (1 - breath)) + trt * 0.12 * (1 - breath);
      if (key !== last) {
        last = key;
        rbs.forEach((m, i) => { const e = ends[i]; reTube(m, [V(0, 0.95, 0), V(e.x * 0.4, 0.4, 0.05), e], lerp(0.12, 0.22, canal), 24); });
        caps.forEach(c => { const k = ss(t, 0.2, 0.34); reTube(c, c.userData.pts.map(p => p.clone().multiplyScalar(lerp(1.25, 1.0, sacc))), 0.045, 60); c.scale.setScalar(1); c.visible = k > 0.01; });
      }
      setOp(mes.material, 1 - 0.85 * ss(t, 0.2, 0.4) - 0.1 * ss(t, 0.4, 0.5)); mes.scale.set(2.6, 2.4, lerp(1.4, 1.0, canal));
      caps.forEach(c => setOp(c.material, ss(t, 0.2, 0.34)));
      sacs.forEach((sc, i) => { const r = sc.userData.base * sacc * (1 + 0.25 * alv) * (1 - collapse); sc.scale.setScalar(Math.max(r, 0.001)); sc.position.copy(sc.userData.p); sc.visible = r > 0.004; });
      setOp(sacM, sacc > 0.01 ? 1 : 0);
      septa.forEach(r => { const sc = r.userData.sac; r.position.copy(sc.position); r.scale.setScalar(sc.scale.x * 0.95); });
      setOp(sepM, alv);
      sacs.forEach((sc, i) => { sv.setScalar(0.07 * ss(t, 0.4, 0.48)); t2.setMatrixAt(i, m4.compose(sc.position.clone().add(V(0.0, sc.scale.x * 0.85, sc.scale.x * 0.45)), q, sv)); });
      t2.instanceMatrix.needsUpdate = true; setOp(t2M, ss(t, 0.4, 0.48) * (1 - 0.7 * rds));
      surf.forEach((m, i) => { m.position.copy(sacs[i].position); m.scale.setScalar(sacs[i].scale.x * 0.96); });
      setOp(surfM, (win(t, 0.42, 0.7) + trt) * (1 - rds));
    };
  },
};
