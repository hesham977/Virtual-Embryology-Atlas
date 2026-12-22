/* ---------- 260. The mesenteries: lesser omentum, greater omentum and lesser sac */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e18';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'mesentery', look: 'real', title: 'The mesenteries: lesser omentum, greater omentum and lesser sac', ch: 'Systemic embryology', sys: 'Digestive system', dur: 46, poster: 0.6,
  cam: [2.8, 2.6, 3.8, 0.1, -0.1, -0.3], view: keyCam([[0, 2.8, 2.6, 3.8, 0.1, -0.1, -0.3], [0.24, -2.6, 2.6, 3.8, -0.2, -0.1, 0.2], [0.5, 1.8, 3.2, 4.0, 0.4, -0.1, -0.3], [0.72, 2.0, 3.0, 4.0, 0.5, -0.1, -0.3], [0.8, 1.6, 0.6, 6.6, 0.3, -0.9, 0], [1, 2.4, 0.2, 6.2, 0.3, -1.0, 0]]),
  steps: [
    [0, 'Dorsal and ventral mesentery', 'The gut tube hangs from the posterior body wall by a dorsal mesentery along its whole length. In the region of the stomach and upper duodenum it also has a ventral mesentery, derived from the septum transversum, into which the liver grows.'],
    [0.24, 'Derivatives of the ventral mesentery', 'The liver divides the ventral mesentery into two parts. Between the stomach and liver it becomes the lesser omentum; between the liver and the anterior body wall it becomes the falciform ligament, whose free edge carries the umbilical vein, later the ligamentum teres.'],
    [0.5, 'Rotation creates the lesser sac', 'As the stomach rotates 90 degrees clockwise about its long axis, the dorsal mesogastrium is pulled to the left and a space opens behind the stomach: the lesser sac, or omental bursa. It communicates with the rest of the peritoneal cavity through the epiploic foramen.'],
    [0.74, 'The greater omentum', 'The dorsal mesogastrium keeps growing and hangs down from the greater curvature as a double-layered apron in front of the transverse colon. Its layers fuse, closing off the lower part of the sac. The spleen develops within the dorsal mesogastrium, which forms its gastrosplenic and splenorenal ligaments.'],
  ],
  build(S) {
    const g = S.root, H = 0.56;
    const rotY = (x, z, th) => [x * Math.cos(th) + z * Math.sin(th), -x * Math.sin(th) + z * Math.cos(th)];
    // body wall ring (transverse section)
    const ring = new THREE.Shape(); ring.absellipse(0, 0, 2.2, 1.8, 0, Math.PI * 2);
    const hole = new THREE.Path(); hole.absellipse(0, 0, 1.92, 1.52, 0, Math.PI * 2, true); ring.holes.push(hole);
    const wM = M(0xe0a088, { bump: 0.5, op: 0.9, fade: true }), wl = new THREE.Mesh(new THREE.ExtrudeGeometry(ring, { depth: H, bevelEnabled: false, curveSegments: 64 }), wM);
    wl.rotation.x = Math.PI / 2; wl.position.set(0, H / 2, 0.1); g.add(wl);
    const pM = M(0xfff0e0, { op: 0.5, fade: true, side: THREE.DoubleSide }), pr = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, H * 0.98, 64, 1, true), pM); pr.scale.set(1, 1, 1.5 / 1.9); pr.position.z = 0.1; g.add(pr);
    const vb = ellip(M(0xeee2cc, { bump: 0.8 }), V(0, 0, -1.85), [0.42, 0.3, 0.32]); g.add(vb);
    const ao = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, H * 1.4, 24), M(0xb02a30, { coat: 0.6 })); ao.position.set(0, 0, -1.22); g.add(ao);
    // stomach, liver, spleen
    const stM = M(0xd88a7a, { bump: 0.7 }), st = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, H * 1.05, 48), stM); st.scale.set(0.62, 1, 0.42); g.add(st);
    const lvM = M(0x8a3428, { bump: 1.0 }), lv = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, H * 1.02, 48), lvM); g.add(lv);
    const spM = M(0x6a2a4a, { bump: 0.7, fade: true }), sp = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, H * 0.9, 32), spM); sp.scale.set(0.7, 1, 1); g.add(sp);
    // sheets
    const N = 24, sheet = (c, op) => {
      const geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 2 * 3), idx = [];
      for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
      const m = new THREE.Mesh(geo, M(c, { op, fade: true, side: THREE.DoubleSide, bump: 0.2, em: 0x806040, emI: 0.35 })); g.add(m);
      m.set = (pts) => { const cv = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], 0, p[1]))).getPoints(N - 1);
        cv.forEach((p, i) => { pos.set([p.x, -H * 0.47, p.z, p.x, H * 0.47, p.z], i * 6); }); geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); };
      return m;
    };
    const dm = sheet(0xe8cfa0, 0.9), lo = sheet(0xe8cfa0, 0.9), fl = sheet(0xe8cfa0, 0.9);
    const uv = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 12), M(0x5a3a8a, { coat: 0.5 })); uv.geometry.translate(0, 0.5, 0); g.add(uv);
    const lsM = M(0xffc860, { op: 0.42, fade: true, em: 0xa06010, emI: 0.4 });
    let ls = null;
    // greater omentum + intestines
    const goM = M(0xf2d68a, { bump: 1.2, op: 0.82, fade: true, side: THREE.DoubleSide }), goG = new THREE.PlaneGeometry(2.4, 2.4, 24, 24);
    goG.translate(0, -1.2, 0); const gp = goG.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, 0.06 * Math.sin(x * 7 + y * 3) + 0.05 * Math.sin(y * 9)); } goG.computeVertexNormals();
    const go = new THREE.Mesh(goG, goM); go.position.set(0.3, -H / 2, 1.0); g.add(go);
    const inM = M(0xd89a88, { bump: 0.6, fade: true }), ints = [];
    for (let k = 0; k < 4; k++) { const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push(V(-1.1 + 2.6 * u, -0.9 - 0.42 * k + 0.16 * Math.sin(u * 19 + k), 0.35 + 0.18 * Math.cos(u * 13 + k * 2))); } const m = tube(pts, 0.13, inM, 60); g.add(m); ints.push(m); }
    const tc = tube([V(-1.3, -0.55, 0.45), V(0.3, -0.62, 0.6), V(1.8, -0.5, 0.45)], 0.2, M(0xc88a72, { bump: 0.8, fade: true }), 40); g.add(tc);
    const sc = { S: V(), Db: V(), Vb: V(), L: V(), P2: V(), fl: V() };
    S.lab('Dorsal mesentery (mesogastrium)', () => V((sc.P2.x + 0) / 2, H / 2, (sc.P2.z - 1.22) / 2), 0.02, 0.5, [-44, -10]);
    S.lab('Ventral mesentery', () => V(sc.L.x * 0.5 + sc.Vb.x * 0.5, H / 2, (sc.L.z + sc.Vb.z) / 2), 0.02, 0.22, [44, 10]);
    S.lab('Liver grows into the ventral mesentery', () => lv.position.clone().add(V(0, H / 2, 0)), 0.1, 0.24, [-44, 10]);
    S.lab('Lesser omentum (stomach to liver)', () => V(sc.L.x * 0.5 + sc.Vb.x * 0.5, H / 2, (sc.L.z + sc.Vb.z) / 2), 0.26, 0.5, [44, -10]);
    S.lab('Falciform ligament with umbilical vein', () => sc.fl.clone().add(V(0, H / 2, 0)), 0.3, 0.5, [-44, 10]);
    S.lab('Stomach turns 90° clockwise', () => st.position.clone().add(V(0, H / 2, 0)), 0.5, 0.62, [44, -10]);
    S.lab('Lesser sac (omental bursa)', () => V(sc.S.x * 0.4 + sc.P2.x * 0.3, H / 2, -0.65), 0.6, 0.74, [-44, -10]);
    S.lab('Spleen in the dorsal mesogastrium', () => sp.position.clone().add(V(0, H / 2, 0)), 0.56, 0.74, [44, 10]);
    S.lab('Greater omentum hangs as an apron', () => go.position.clone().add(V(-0.3, -1.4 * ss(S.t ?? 1, 0.74, 0.9), 0.05)), 0.78, 1, [44, 10]);
    S.lab('Transverse colon behind it', () => V(-1.0, -0.55, 0.6), 0.84, 1, [-44, -10]);
    return (t) => {
      const lg = ss(t, 0.06, 0.3), rot = ss(t, 0.5, 0.66), om = ss(t, 0.76, 0.92), th = -Math.PI / 2 * rot;
      sc.S.set(0.95 * rot, 0, -0.05 + 0.05 * rot); st.position.copy(sc.S); st.rotation.y = th; st.scale.set(0.62 + 0.2 * rot, 1, 0.42 + 0.1 * rot);
      let [dx, dz] = rotY(0, -0.21 - 0.05 * rot, th); sc.Db.set(sc.S.x + dx, 0, sc.S.z + dz);
      [dx, dz] = rotY(0, 0.21 + 0.05 * rot, th); sc.Vb.set(sc.S.x + dx, 0, sc.S.z + dz);
      lv.position.set(-0.75 * rot - 0.05 * lg, 0, 0.85 - 0.12 * rot); lv.scale.set(0.35 + 0.55 * lg + 0.35 * rot, 1, 0.22 + 0.25 * lg + 0.12 * rot);
      sc.L.set(lv.position.x + 0.3 * rot + 0.05, 0, lv.position.z - lv.scale.z * 0.45);
      const P1 = [lerp(0, 0.6, rot), lerp(-0.85, -1.2, rot)]; sc.P2.set(lerp(0, 1.45, rot), 0, lerp(-0.5, -0.55, rot));
      dm.set([[0, -1.06], P1, [sc.P2.x, sc.P2.z], [sc.Db.x, sc.Db.z]]);
      lo.set([[sc.Vb.x, sc.Vb.z], [(sc.Vb.x + sc.L.x) / 2, (sc.Vb.z + sc.L.z) / 2 + 0.03], [sc.L.x, sc.L.z]]);
      sc.fl.set(lv.position.x + 0.05, 0, lv.position.z + lv.scale.z * 0.48); const W = [lerp(0.05, -0.15, rot), 1.6];
      fl.set([[sc.fl.x, sc.fl.z], [(sc.fl.x + W[0]) / 2, (sc.fl.z + W[1]) / 2], W]);
      uv.position.set(sc.fl.x, 0, sc.fl.z); const d = V(W[0] - sc.fl.x, 0, W[1] - sc.fl.z); uv.scale.set(1, d.length(), 1); uv.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
      setOp(lo.material, 0.85 * (0.4 + 0.6 * lg)); setOp(fl.material, 0.85 * (0.4 + 0.6 * lg));
      sp.position.set(sc.P2.x + 0.05, 0, sc.P2.z - 0.05); setOp(spM, ss(t, 0.5, 0.62));
      if (ls) { g.remove(ls); ls.geometry.dispose(); ls = null; }
      const lk = ss(t, 0.52, 0.64) * (1 - 0.6 * om);
      if (lk > 0.01) {
        const sh = new THREE.Shape(), pts = [[0.1, -1.0], P1, [sc.P2.x - 0.15, sc.P2.z + 0.05], [sc.Db.x - 0.02, sc.Db.z - 0.05]];
        for (let a = 0; a <= 8; a++) { const ang = -Math.PI / 2 - a / 8 * Math.PI * 0.75; const [x, z] = rotY(0.5 * 0.82 * Math.cos(ang), -0.5 * 0.52 * Math.sin(ang) * -1, th); pts.push([sc.S.x + x * 1.08, sc.S.z + z * 1.08]); }
        pts.push([sc.L.x + 0.05, sc.L.z - 0.1], [-0.35, -0.6]);
        sh.moveTo(pts[0][0], -pts[0][1]); pts.slice(1).forEach(p => sh.lineTo(p[0], -p[1]));
        ls = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: H * 0.9, bevelEnabled: false }), lsM); ls.rotation.x = -Math.PI / 2; ls.position.y = -H * 0.45; g.add(ls); setOp(lsM, 0.42 * lk);
      }
      setOp(goM, 0.82 * ss(t, 0.76, 0.8)); go.scale.set(0.9, 0.02 + om, 1); go.position.set(sc.S.x * 0.3 + 0.15, -H / 2, 1.0);
      const io = ss(t, 0.72, 0.78); ints.forEach(m => setOp(m.material, io)); setOp(tc.material, io);
      setOp(wM, 0.6 * (1 - 0.5 * io)); setOp(pM, 0.5 * (1 - 0.65 * io));
    };
  },
};
