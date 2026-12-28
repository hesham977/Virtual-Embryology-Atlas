/* ---------- 19. Foregut: stomach, liver and pancreas */
import * as THREE from 'three';
import { C, M, V, VarTube, cl, crv, ellip, keyCam, lerp, mixC, reTube, ribbonGeom, setOp, ss } from '../anim.js?v=e62';

export default {
  id: 'foregut', look: 'real', title: 'Foregut: stomach rotation, liver and pancreas', ch: 'Systemic embryology', dur: 52, poster: 0.74,
  cam: [4.4, 0.6, 7.2, 0, 0.4, 0], view: keyCam([[0, 4.4, 0.6, 7.2, 0, 0.4, 0], [0.14, 0.8, 7.2, 3.6, 0, 0.5, 0], [0.3, 0.4, 0.6, 8.2, 0, 0.3, 0], [0.46, -2.0, 0.4, 7.6, -0.3, 0.1, 0], [0.6, -3.0, -0.8, 5.8, -0.3, -0.3, -0.2], [0.78, 1.6, 0.4, 8.2, 0, -0.1, 0], [1, 3.0, 1.0, 7.8, 0, 0.1, 0]]),
  steps: [
    [0, 'Foregut and stomach (week 4)', 'Below the oesophagus the foregut dilates into a spindle-shaped stomach. Its dorsal border grows faster than its ventral border and becomes the greater curvature. A dorsal mesogastrium ties it to the back wall and a ventral mesogastrium to the septum transversum.'],
    [0.14, 'Rotation around the long axis', 'The stomach turns 90 degrees clockwise, seen from above. The greater curvature, originally dorsal, moves to the left, and the original left side comes to face forward. This is why the left vagus supplies the front of the stomach and the right vagus the back.'],
    [0.3, 'Rotation around the anteroposterior axis', 'The pyloric end moves to the right and up, and the cardiac end to the left and slightly down, giving the adult position. The rotation swings the dorsal mesogastrium to the left and creates the lesser sac, the omental bursa, behind the stomach.'],
    [0.44, 'Duodenum, liver and gallbladder', 'The duodenum swings into a C-shaped loop to the right and becomes retroperitoneal. The liver bud grows from the endoderm at the end of the foregut into the septum transversum; its stalk becomes the bile duct, and a smaller outgrowth gives the gallbladder and cystic duct.'],
    [0.6, 'Pancreas: dorsal and ventral buds', 'Two endodermal buds form the pancreas. The ventral bud, beside the bile duct, swings around behind the duodenum and fuses with the larger dorsal bud. It forms the uncinate process and part of the head, and its duct joins the distal dorsal duct as the main pancreatic duct.'],
    [0.78, 'Greater omentum and spleen', 'The dorsal mesogastrium hangs down from the greater curvature as a double fold, the greater omentum. The spleen develops from mesoderm inside the dorsal mesogastrium. The ventral mesogastrium becomes the lesser omentum and the falciform ligament.'],
    [0.9, 'Clinical correlations', 'Hypertrophic pyloric stenosis causes projectile vomiting in young infants. A ventral pancreatic bud that passes around both sides of the duodenum forms an annular pancreas, which can obstruct it. Failure of the bile ducts to recanalize, or their later destruction, causes biliary atresia.'],
  ],
  build(S) {
    const g = S.root, N = 160, CARD = V(0, 1.45, 0);
    const bump = (u, a, b) => (u <= a || u >= b ? 0 : Math.sin(((u - a) / (b - a)) * Math.PI) ** 1.2);
    const raw = (u, t) => {
      const y = 2.6 - 4.2 * u, p = V(0, y, -0.45 * bump(u, 0.28, 0.6) * ss(t, 0, 0.12));
      const w1 = ss(u, 0.2, 0.3), th1 = -(Math.PI / 2) * ss(t, 0.14, 0.3) * w1;
      p.applyAxisAngle(V(0, 1, 0), th1);
      const w2 = ss(u, 0.26, 0.4), th2 = -1.05 * ss(t, 0.3, 0.44) * w2;
      p.sub(CARD).applyAxisAngle(V(0, 0, 1), th2).add(CARD);
      return p;
    };
    const PE = raw(0.6, 1);
    const DC = crv([PE, PE.clone().add(V(-0.42, -0.08, -0.15)), PE.clone().add(V(-0.62, -0.55, -0.3)), PE.clone().add(V(-0.4, -1.05, -0.32)), PE.clone().add(V(0.2, -1.2, -0.32)), PE.clone().add(V(0.62, -1.02, -0.3))]);
    const pt = (u, t) => { const p = raw(u, t); if (u > 0.6) p.lerp(DC.getPointAt(cl((u - 0.6) / 0.4)), ss(t, 0.4, 0.58) * ss(u, 0.6, 0.66)); return p; };
    const gutMat = M(0xffffff, { vc: true, sheen: 0.7, bump: 0.6, coat: 0.6 }), gut = new VarTube(N, 22, (u) => (u < 0.24 ? 0xe0a090 : u < 0.6 ? 0xd88a7a : 0xe2a48a), gutMat); g.add(gut.mesh);
    const curve = crv(Array.from({ length: N + 1 }, () => V()));
    const radius = (u, t) => 0.13 + 0.38 * bump(u, 0.26, 0.6) * ss(t, 0, 0.12) - 0.04 * bump(u, 0.58, 0.63);
    const dmMat = M(0xf3e3c0, { op: 0.35, side: THREE.DoubleSide, fade: true }), dm = new THREE.Mesh(new THREE.BufferGeometry(), dmMat); g.add(dm);
    const vmMat = M(0xf0d0c8, { op: 0.35, side: THREE.DoubleSide, fade: true }), vm = new THREE.Mesh(new THREE.BufferGeometry(), vmMat); g.add(vm);
    const omMat = M(0xf3d58a, { op: 0.5, side: THREE.DoubleSide, fade: true }), om = new THREE.Mesh(new THREE.BufferGeometry(), omMat); g.add(om);
    const st_ = ellip(M(0xe9b3a4, { op: 0.25, fade: true }), V(0, 2.05, 0.6), [1.2, 0.22, 0.6]); g.add(st_);
    const liver = ellip(M(0x8c3b33, { fade: true, bump: 1.0, coat: 0.8 }), V(), [1, 1, 1]); g.add(liver);
    const gb = ellip(M(0x5aa05a, { fade: true }), V(-1.05, 1.02, 0.75), [0.12, 0.2, 0.12]); g.add(gb);
    const bd = new THREE.Mesh(new THREE.BufferGeometry(), M(0x6bb06b, { fade: true })); g.add(bd);
    const dPan = ellip(M(0xf0d0a0, { fade: true, bump: 1.4 }), V(), [1, 1, 1]); g.add(dPan);
    const vPan = ellip(M(0xe8c48a, { fade: true, bump: 1.4 }), V(), [0.2, 0.17, 0.17]); g.add(vPan);
    const spleen = ellip(M(0x8e3b5a, { fade: true }), V(0.66, 0.72, -0.45), [0.22, 0.4, 0.16]); g.add(spleen);
    const Dm = DC.getPointAt(0.45), Dh = DC.getPointAt(0.35);
    const st = { gc: V(), lc: V(), pyl: V() };
    const nrmAt = (u, t) => { const v = V(0, 0, -1).applyAxisAngle(V(0, 1, 0), -(Math.PI / 2) * ss(t, 0.14, 0.3) * ss(u, 0.2, 0.3)); return v; };
    S.lab('Oesophagus', () => pt(0.12, S.t), 0, 1, [-36, -16]);
    S.lab('Stomach', () => pt(0.44, S.t), 0, 0.14, [36, -20]);
    S.lab('Greater curvature', () => st.gc, 0.06, 0.6, [36, 10]);
    S.lab('Lesser curvature', () => st.lc, 0.18, 0.5, [-36, 0]);
    S.lab('Dorsal mesogastrium', () => pt(0.3, S.t).addScaledVector(nrmAt(0.3, S.t), radius(0.3, S.t)).lerp(V(0, 1.3, -1.3), 0.35), 0.04, 0.5, [36, 26]);
    S.lab('Ventral mesogastrium', () => st.lc.clone().lerp(V(-0.6, 1.25, 0.6), 0.35), 0.04, 0.3, [-36, -24]);
    S.lab('Septum transversum', V(0.6, 2.15, 0.7), 0.02, 0.42, [30, -24]);
    S.lab('Lesser sac (omental bursa)', () => pt(0.45, S.t).add(V(-0.1, 0, -0.6)), 0.34, 0.52, [-40, 24]);
    S.lab('Pylorus', () => pt(0.6, S.t), 0.32, 0.6, [-30, -26]);
    S.lab('Duodenum (C-loop)', () => DC.getPointAt(0.45), 0.46, 1, [-40, 10]);
    S.lab('Liver', () => liver.position.clone().add(V(-0.5, 0.25, 0.3)), 0.44, 1, [-36, -24]);
    S.lab('Gallbladder', () => gb.position, 0.5, 1, [-36, 20]);
    S.lab('Bile duct', () => gb.position.clone().lerp(Dh, 0.6), 0.52, 0.8, [-40, 20]);
    S.lab('Dorsal pancreatic bud', () => dPan.position, 0.6, 0.78, [36, 20]);
    S.lab('Ventral pancreatic bud', () => vPan.position, 0.6, 0.78, [-40, 26]);
    S.lab('Pancreas (fused)', () => dPan.position, 0.78, 1, [36, 26]);
    S.lab('Greater omentum', () => st.gc.clone().add(V(0.1, -0.9, 0.2)), 0.8, 1, [36, 10]);
    S.lab('Spleen', () => spleen.position, 0.8, 1, [30, -24]);
    return (t) => {
      const pts = curve.points;
      for (let i = 0; i <= N; i++) pts[i].copy(pt(i / N, t));
      curve.updateArcLengths();
      gut.update(curve, (u) => radius(u, t));
      const gcU = 0.44, n = nrmAt(gcU, t);
      // greater curvature = outer side of the original dorsal border
      const cDir = (u) => { const v = nrmAt(u, t); const w2 = ss(u, 0.26, 0.4), th2 = -1.05 * ss(t, 0.3, 0.44) * w2; return v.applyAxisAngle(V(0, 0, 1), th2); };
      st.gc.copy(pt(gcU, t)).addScaledVector(cDir(gcU), radius(gcU, t)); st.lc.copy(pt(0.42, t)).addScaledVector(cDir(0.42), -radius(0.42, t));
      // mesenteries
      const A = [], B = [], C2 = [], D2 = [], O1 = [], O2 = [];
      for (let i = 0; i <= 24; i++) {
        const u = lerp(0.24, 0.62, i / 24), p = pt(u, t), r = radius(u, t), d = cDir(u);
        const e = p.clone().addScaledVector(d, r * 0.95); A.push(e); B.push(V(0, lerp(p.y, 2.6 - 4.2 * u, 0.5), -1.3));
        const l = p.clone().addScaledVector(d, -r * 0.95); C2.push(l); D2.push(l.clone().lerp(V(-0.6, 1.25, 0.6), 0.7));
        O1.push(e); O2.push(e.clone().add(V(0.05, -1.4 * ss(t, 0.78, 0.9), 0.35 * ss(t, 0.78, 0.9))));
      }
      dm.geometry.dispose(); dm.geometry = ribbonGeom(A, B); setOp(dmMat, 1 - 0.6 * ss(t, 0.78, 0.86));
      vm.geometry.dispose(); vm.geometry = ribbonGeom(C2, D2); setOp(vmMat, ss(t, 0.0, 0.06));
      om.visible = t > 0.78; if (om.visible) { om.geometry.dispose(); om.geometry = ribbonGeom(O1, O2); } setOp(omMat, ss(t, 0.78, 0.82));
      // liver and gallbladder
      const lg = ss(t, 0.02, 0.56), lp = V(0, 0.75, 0.55).lerp(V(-0.75, 1.2, 0.5), ss(t, 0.14, 0.3)).lerp(V(-0.95, 1.5, 0.45), ss(t, 0.3, 0.56));
      liver.position.copy(lp); liver.scale.set(lerp(0.15, 0.85, lg), lerp(0.12, 0.42, lg), lerp(0.15, 0.5, lg)); setOp(liver.material, ss(t, 0.0, 0.04) * lerp(1, 0.75, ss(t, 0.6, 0.7)));
      setOp(st_.material, 1 - ss(t, 0.3, 0.46));
      const gbk = ss(t, 0.48, 0.56); gb.scale.set(0.12 * gbk + 0.001, 0.2 * gbk + 0.001, 0.12 * gbk + 0.001); setOp(gb.material, gbk);
      bd.visible = t > 0.48; if (bd.visible) reTube(bd, [gb.position.clone().add(V(0, -0.15, 0)), gb.position.clone().lerp(Dh, 0.5).add(V(0, 0, 0.2)), Dh.clone().add(V(0, 0, 0.18))], 0.035 * gbk + 0.001, 16);
      // pancreas
      const pk = ss(t, 0.58, 0.64), rot = ss(t, 0.64, 0.78), fz = ss(t, 0.74, 0.82);
      dPan.position.copy(Dm.clone().add(V(0.45, 0.12, -0.35)).lerp(Dm.clone().add(V(0.85, 0.2, -0.45)), fz)); dPan.scale.set(lerp(0.28, 0.85, fz) * pk + 0.001, 0.2 * pk + 0.001, 0.2 * pk + 0.001); dPan.rotation.z = 0.2 * fz; setOp(dPan.material, pk);
      const a0 = Math.PI / 2, ang = lerp(a0, -Math.PI / 2 + 0.3, rot), vr = 0.34;
      vPan.position.copy(Dh).add(V(Math.cos(ang) * vr * 0.6 + 0.1, -0.08 - 0.12 * rot, Math.sin(ang) * vr)); setOp(vPan.material, pk);
      vPan.material.color.set(mixC(0xe8a85a, 0xf3c98b, fz));
      const sp = ss(t, 0.8, 0.88); spleen.scale.set(0.22 * sp + 0.001, 0.4 * sp + 0.001, 0.16 * sp + 0.001); setOp(spleen.material, sp);
    };
  },
};
