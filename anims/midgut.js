/* ---------- 9. Midgut: herniation and rotation */
import * as THREE from 'three';
import { C, M, V, VarTube, ball, lerp, setOp, ss, win } from '../anim.js?v=e61';

export default {
  id: 'midgut', look: 'real', title: 'Digestive system: midgut herniation and rotation', ch: 'Systemic embryology', dur: 44, poster: 0.4,
  cam: [5, 0.6, 3.6, 0, 0, 0.9], view: (t) => { const a = lerp(1.0, 0.12, ss(t, 0.36, 0.8)); const r = lerp(6.6, 6.0, t); return [Math.sin(a) * r, lerp(0.7, 0.25, t), Math.cos(a) * r, 0, 0, lerp(1.0, 0.1, ss(t, 0.5, 0.85))]; },
  steps: [
    [0, 'Midgut loop (week 5)', 'The midgut elongates into a U-shaped loop. Its cranial limb (yellow) becomes most of the small intestine; its caudal limb (green) becomes the lower ileum, caecum, appendix, ascending colon and proximal two thirds of the transverse colon. The superior mesenteric artery runs along the axis of the loop, and the apex joins the yolk sac by the vitelline duct.'],
    [0.14, 'Physiological umbilical herniation (week 6)', 'The loop grows faster than the abdomen, which is crowded by the large liver and the mesonephric kidneys, so it herniates into the extraembryonic coelom of the umbilical cord.'],
    [0.28, 'First rotation: 90° counterclockwise', 'Seen from the front, the loop rotates 90° counterclockwise around the superior mesenteric artery. The cranial limb comes to lie on the right and the caudal limb on the left. The caecal bud appears on the caudal limb. The cranial limb lengthens and coils into jejunal and ileal loops.'],
    [0.5, 'Return to the abdomen (week 10)', 'The loops return as the abdomen enlarges and the liver and kidneys grow relatively smaller. The proximal jejunum returns first and lies on the left; the gut rotates a further 180° counterclockwise, 270° in all.'],
    [0.72, 'Fixation and descent of the caecum', 'The caecum returns last and lies at first below the liver in the right upper quadrant; it then descends to the right iliac fossa, drawing out the ascending colon and hepatic flexure. The transverse colon crosses in front of the duodenum.'],
    [0.9, 'Clinical correlations', 'Failure of return: omphalocele (covered by amnion). Malrotation can twist the gut around the artery (volvulus). A persisting part of the vitelline duct forms a Meckel diverticulum on the ileum.'],
  ],
  build(S) {
    const g = S.root;
    const NP = 120;
    const gut = new VarTube(NP * 2, 18, (u) => (u < 0.5 ? 0xe2a08e : 0xd4a27a), M(0xffffff, { vc: true, sheen: 0.7, bump: 0.6, coat: 0.6 })); g.add(gut.mesh);
    const sma = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12).rotateX(Math.PI / 2).translate(0, 0, 0.5), M(C.blood)); g.add(sma);
    const aorta = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 20), M(C.blood)); aorta.position.set(0, 0, -0.7); g.add(aorta);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.62, 3.0, 40, 1, true).rotateX(Math.PI / 2).translate(0, 0, 3.0), M(0xbfd8e0, { op: 0.09, side: THREE.DoubleSide, fade: true })); g.add(cord);
    const wall = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.08, 10, 80), M(0xe9b3a4, { op: 0.5 })); wall.position.z = 1.35; g.add(wall);
    const cecum = ball(1, M(0xc8966e, { bump: 0.6, coat: 0.6 })); cecum.scale.setScalar(0.17); g.add(cecum);
    const vd = new THREE.Mesh(new THREE.BufferGeometry(), M(C.yolk, { fade: true })); g.add(vd);
    const liver = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), M(0x8c3b33, { op: 0.75 })); liver.scale.set(1.6, 0.6, 0.8); liver.position.set(-0.4, 2.05, 0.2); g.add(liver);
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: NP * 2 + 1 }, () => V()));
    // reference loop in the sagittal plane: u 0 duodenum .. 0.5 apex .. 1 colon
    const loopPt = (u, apexZ, coil) => {
      const a = u * Math.PI;                  // 0..pi around the loop
      const z = Math.sin(a) * apexZ, y = Math.cos(a) * 0.55 * (1 + 0.6 * Math.sin(a) ** 6);
      const p = V(0, y + (u < 0.5 ? 0.25 : -0.2) * (1 - Math.sin(a)), z + 0.1);
      if (u < 0.48) { const w = Math.sin(u / 0.48 * Math.PI); p.x += coil * w * 0.3 * Math.sin(u * 60); p.y += coil * w * 0.25 * Math.cos(u * 60); }
      return p;
    };
    // final position: small intestine coiled in the centre, colon framing it
    const COL = new THREE.CatmullRomCurve3([V(-1.25, -1.2, 0.35), V(-1.35, 0.2, 0.25), V(-1.15, 1.05, 0.35), V(0, 1.15, 0.75), V(1.2, 1.05, 0.3), V(1.4, -0.1, 0.0), V(1.2, -1.2, 0.05), V(0.4, -1.6, 0.1), V(0, -2.0, -0.4)]);
    const finalPt = (u) => {
      if (u >= 0.5) return COL.getPointAt((u - 0.5) / 0.5);
      const k = u / 0.5, a = k * Math.PI * 11, r = 0.25 + 0.55 * Math.sin(k * Math.PI);
      return V(Math.cos(a) * r * 0.9 + 0.05, 0.9 - k * 1.9 + Math.sin(a) * 0.2, 0.35 + Math.sin(a * 0.5) * 0.25);
    };
    const DUO = new THREE.CatmullRomCurve3([V(0, 1.7, -0.2), V(0.35, 1.2, 0.2), V(0.15, 0.8, 0.45)]);
    const st = { apex: V(), cec: V() };
    S.lab('Cranial limb (→ jejunum, ileum)', () => curve.getPointAt(0.22), 0.0, 0.7, [-36, -24]);
    S.lab('Caudal limb (→ caecum, colon)', () => curve.getPointAt(0.8), 0.0, 0.7, [36, 24]);
    S.lab('Superior mesenteric artery', () => V(0, 0, 0.45), 0, 0.85, [40, -34]);
    S.lab('Vitelline duct', () => st.apex, 0.0, 0.48, [30, -30]);
    S.lab('Umbilical cord', V(0.7, 0.55, 3.2), 0.12, 0.6, [30, -24]);
    S.lab('Caecal bud', () => st.cec, 0.3, 0.7, [34, 30]);
    S.lab('Liver', () => liver.position.clone().add(V(-0.8, 0.2, 0.5)), 0.0, 1, [-30, -24]);
    S.lab('Dorsal aorta', V(0, -1.6, -0.7), 0, 0.4, [-30, 20]);
    S.lab('Caecum and appendix', () => st.cec, 0.72, 1, [-36, 26]);
    S.lab('Ascending colon', () => COL.getPointAt(0.12), 0.78, 1, [-36, 0]);
    S.lab('Transverse colon', () => COL.getPointAt(0.42), 0.78, 1, [0, -34]);
    S.lab('Descending colon', () => COL.getPointAt(0.68), 0.78, 1, [36, 0]);
    S.lab('Jejunum and ileum', () => finalPt(0.25), 0.78, 1, [30, 34]);
    const p = V();
    return (t) => {
      const her = ss(t, 0.1, 0.26) * (1 - ss(t, 0.5, 0.66));
      const apexZ = lerp(1.0, 3.2, her) * (t > 0.6 ? lerp(1, 0.4, ss(t, 0.6, 0.72)) : 1);
      const rot = (Math.PI / 2) * ss(t, 0.28, 0.44) + Math.PI * ss(t, 0.52, 0.72);
      const coil = ss(t, 0.3, 0.5) * (1 - 0.5 * ss(t, 0.55, 0.7));
      const fin = ss(t, 0.68, 0.86);
      const pts = curve.points, n = pts.length - 1;
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        p.copy(loopPt(u, apexZ, coil));
        const w = ss(u, 0.0, 0.12) * (1 - ss(u, 0.88, 1.0));
        p.applyAxisAngle(V(0, 0, 1), rot * w);
        if (u < 0.08) p.lerp(DUO.getPointAt(u / 0.08), 1 - u / 0.08);
        pts[i].copy(p).lerp(finalPt(u), fin);
      }
      curve.updateArcLengths();
      gut.update(curve, (u) => (u < 0.5 ? 0.12 : 0.15) * (1 - 0.15 * Math.sin(u * Math.PI)));
      st.apex.copy(curve.getPointAt(0.5));
      const ce = curve.getPointAt(0.56); st.cec.copy(ce);
      if (t > 0.7) st.cec.lerp(V(-1.25, -1.2, 0.35), 1);
      cecum.position.copy(st.cec); cecum.visible = t > 0.3;
      sma.scale.set(1, 1, Math.max(0.1, apexZ * 0.75)); sma.position.set(0, 0, -0.55);
      vd.geometry.dispose(); vd.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([st.apex, st.apex.clone().add(V(0.1, -0.2, 0.8)), st.apex.clone().add(V(0.2, -0.3, 1.8))]), 16, 0.04, 8);
      setOp(vd.material, 1 - ss(t, 0.4, 0.5));
      setOp(cord.material, win(t, 0.08, 0.68));
    };
  },
};
