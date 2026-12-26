/* ---------- 10. Kidneys: three successive systems and the ascent */
import * as THREE from 'three';
import { C, M, V, VarTube, ball, lerp, makeTree, rnd, setOp, splitDirs, ss } from '../anim.js?v=e29';

export default {
  id: 'kidney', look: 'real', title: 'Urinary system: pronephros, mesonephros and metanephros', ch: 'Systemic embryology', dur: 46, poster: 0.72,
  cam: [1.2, 0.2, 6.2, 0, -0.3, 0], view: (t) => { const a = 0.25 - 0.45 * ss(t, 0.4, 0.95); return [Math.sin(a) * 6.2, lerp(0.6, 0.1, t), Math.cos(a) * 6.2, 0, lerp(0.3, -0.5, ss(t, 0.3, 0.6)), 0]; },
  steps: [
    [0, 'Intermediate mesoderm (week 4)', 'The urinary system develops from the intermediate mesoderm along the dorsal body wall, as the nephrogenic cord. Three kidney systems form one after another, from cranial to caudal.'],
    [0.06, 'Pronephros', 'A few rudimentary tubules in the cervical region. They never function and disappear by the end of week 4.'],
    [0.2, 'Mesonephros and mesonephric duct', 'In the thoracolumbar region, S-shaped tubules form with glomeruli at their medial ends; they open into the mesonephric (Wolffian) duct, which grows down to the cloaca. The mesonephros works as an interim kidney until about week 10.'],
    [0.38, 'Ureteric bud and metanephric blastema (week 5)', 'The ureteric bud sprouts from the mesonephric duct near the cloaca and grows into the metanephric mesoderm (blastema). Each induces the other: reciprocal induction.'],
    [0.48, 'Collecting system', 'The ureteric bud branches repeatedly: the ureter, renal pelvis, major and minor calyces and 1–3 million collecting ducts. Caps of metanephric tissue at each tip form the nephrons, from Bowman capsule to the distal tubule.'],
    [0.66, 'Ascent of the kidneys (weeks 6–9)', 'The kidneys move from the pelvis to the lumbar region, mainly because the body grows caudally, and rotate 90° so that the hilum faces medially. They take new arterial branches from the aorta at higher levels as they rise.'],
    [0.86, 'Mesonephros regresses', 'Most mesonephric tubules degenerate. In males the duct and some tubules form the efferent ductules, epididymis, ductus deferens and seminal vesicle. Clinical: bilateral renal agenesis causes oligohydramnios (Potter sequence); a kidney caught below the inferior mesenteric artery stays low as a horseshoe kidney.'],
  ],
  build(S) {
    const g = S.root;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.0), M(0xf0d3c6, { op: 0.35, side: THREE.DoubleSide })); wall.position.set(0, -0.2, -0.55); g.add(wall);
    const aorta = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.6, 20), M(C.blood)); aorta.position.set(0, -0.2, -0.35); g.add(aorta);
    const cloaca = ball(1, M(0xe2b04a)); cloaca.scale.set(0.5, 0.35, 0.35); cloaca.position.set(0, -2.25, 0.15); g.add(cloaca);
    const cordMat = M(0xf08f6a, { op: 0.45, fade: true });
    const sides = [-1, 1].map((sg) => {
      const G = new THREE.Group(); g.add(G);
      const cord = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 3.6, 8, 16), cordMat); cord.position.set(sg * 0.7, -0.15, -0.25); G.add(cord);
      const pro = [], meso = [];
      const proMat = M(0xd36a9a, { fade: true }), mesMat = M(0xe0524c, { fade: true }), gloMat = M(0xb22035, { fade: true });
      for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 20, Math.PI * 1.4), proMat); m.position.set(sg * 0.68, 1.75 - k * 0.16, -0.1); m.rotation.y = Math.PI / 2; G.add(m); pro.push(m); }
      for (let k = 0; k < 16; k++) {
        const y = 1.1 - k * 0.15, tub = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 24, Math.PI * 1.5), mesMat);
        tub.position.set(sg * 0.66, y, -0.05); tub.rotation.set(0, Math.PI / 2, sg * 0.6); G.add(tub);
        const glo = ball(0.07, gloMat, V(sg * 0.5, y, -0.12)); G.add(glo); meso.push([tub, glo]);
      }
      const duct = new VarTube(80, 10, () => 0xc84a4a, M(0xffffff, { vc: true })); G.add(duct.mesh);
      const dpts = [V(sg * 0.78, 1.15, 0.05), V(sg * 0.8, 0.0, 0.08), V(sg * 0.75, -1.2, 0.1), V(sg * 0.55, -1.9, 0.15), V(sg * 0.25, -2.2, 0.18)];
      const dcurve = new THREE.CatmullRomCurve3(dpts);
      // ureteric bud tree inside a kidney group that ascends
      const K = new THREE.Group(); G.add(K); K.position.set(sg * 0.95, -1.75, -0.2);
      const Rr = rnd(sg > 0 ? 31 : 37);
      const tree = makeTree((add) => {
        const pel = add(V(), V(sg * 0.6, 1, 0), 0.32, 0.075, 0.42, 0.5, 0, null); pel.color = 0xf2be45;
        let gen = [pel], len = 0.26, r = 0.055;
        const W = [[0.48, 0.55], [0.54, 0.61], [0.6, 0.67], [0.65, 0.72]];
        for (let lv = 0; lv < 4; lv++) {
          const next = [];
          for (const b of gen) { const e = b.p0.clone().addScaledVector(b.dir, b.len); for (const d of splitDirs(b.dir, 0.62 + Rr() * 0.25, Rr() * Math.PI)) { const c = add(e, d, len, r, W[lv][0], W[lv][1], lv + 1, b); c.color = [0xf0b24a, 0xeea24a, 0xec9447, 0xe98745][lv]; next.push(c); } }
          gen = next; len *= 0.72; r *= 0.75;
        }
      });
      K.add(tree.group);
      const blMat = M(0x9b6fd0, { op: 0.32, fade: true, rough: 0.8 }), blast = ball(1, blMat, V(sg * 0.2, 0.35, 0)); K.add(blast);
      const ureter = new VarTube(40, 10, () => 0xf2be45, M(0xffffff, { vc: true })); G.add(ureter.mesh);
      const renal = new THREE.Mesh(new THREE.BufferGeometry(), M(C.blood)); G.add(renal);
      const gon = ball(1, M(0xf4e1a8, { fade: true })); gon.scale.set(0.13, 0.38, 0.13); gon.position.set(sg * 0.36, 0.35, 0.0); G.add(gon);
      return { sg, G, pro, meso, proMat, mesMat, gloMat, duct, dcurve, K, tree, blast, blMat, ureter, renal, gon };
    });
    const L = sides[1];
    S.lab('Intermediate mesoderm (nephrogenic cord)', V(0.7, 0.6, -0.1), 0, 0.2, [36, -26]);
    S.lab('Pronephros', () => L.pro[1].getWorldPosition(V()), 0.06, 0.24, [34, -20]);
    S.lab('Mesonephric tubules', () => L.meso[5][0].getWorldPosition(V()), 0.22, 0.86, [40, -10]);
    S.lab('Glomerulus', () => L.meso[9][1].getWorldPosition(V()), 0.26, 0.6, [-40, 0]);
    S.lab('Mesonephric (Wolffian) duct', () => L.dcurve.getPointAt(0.55), 0.24, 1, [40, 10]);
    S.lab('Cloaca', () => V(0.35, -2.3, 0.3), 0.2, 1, [30, 24]);
    S.lab('Ureteric bud', () => L.tree.end(L.tree.br[0], 0.6).applyMatrix4(L.K.matrixWorld), 0.4, 0.55, [36, 20]);
    S.lab('Metanephric blastema', () => L.blast.getWorldPosition(V()).add(V(0.25, 0.15, 0)), 0.4, 0.66, [36, -24]);
    S.lab('Collecting ducts and calyces', () => L.tree.end(L.tree.br[5], 1).applyMatrix4(L.K.matrixWorld), 0.56, 1, [40, -20]);
    S.lab('Ureter', () => L.ureter.mesh.geometry.boundingSphere ? L.ureter.mesh.geometry.boundingSphere.center.clone() : V(), 0.6, 1, [36, 10]);
    S.lab('Gonad (genital ridge)', () => L.gon.getWorldPosition(V()), 0.5, 1, [-40, -30]);
    S.lab('Dorsal aorta', V(0, 1.6, -0.35), 0, 1, [-30, -24]);
    S.lab('Renal artery', () => sides[1].K.getWorldPosition(V()).lerp(V(0, sides[1].K.position.y, -0.35), 0.6), 0.84, 1, [30, -40]);
    return (t) => {
      setOp(cordMat, 1 - 0.6 * ss(t, 0.2, 0.4));
      for (const s of sides) {
        s.pro.forEach((m, k) => m.scale.setScalar(ss(t, 0.06 + k * 0.01, 0.12 + k * 0.01) + 0.001)); setOp(s.proMat, 1 - ss(t, 0.18, 0.24));
        s.meso.forEach(([tb, gl], k) => { const a = ss(t, 0.2 + k * 0.006, 0.26 + k * 0.006); const r = 1 - ss(t, 0.8 + (16 - k) * 0.004, 0.86 + (16 - k) * 0.004); tb.scale.setScalar(a * r + 0.001); gl.scale.setScalar(0.07 * a * r + 0.0001); });
        const dk = ss(t, 0.2, 0.36);
        s.duct.update(s.dcurve, (u) => (u < dk ? 0.05 : 0.0001));
        // ureteric bud, blastema, ascent and rotation
        s.tree.update(t);
        s.blast.scale.setScalar(lerp(0.0, 0.48, ss(t, 0.38, 0.46)) + lerp(0, 0.12, ss(t, 0.5, 0.7))); setOp(s.blMat, ss(t, 0.38, 0.44));
        const asc = ss(t, 0.66, 0.86);
        s.K.position.set(s.sg * lerp(0.42, 1.0, ss(t, 0.4, 0.5)), lerp(-1.75, -0.05, asc), lerp(-0.15, -0.25, asc));
        s.K.rotation.y = s.sg * lerp(-Math.PI / 2.4, 0, asc);
        const bud0 = s.dcurve.getPointAt(0.82), hil = s.K.position.clone();
        const ul = ss(t, 0.4, 0.48);
        s.ureter.update(new THREE.CatmullRomCurve3([bud0, bud0.clone().lerp(hil, 0.5).add(V(s.sg * 0.15, 0, 0.05)), hil]), () => (ul > 0.01 ? 0.055 * ul : 0.0001));
        s.ureter.mesh.visible = t > 0.4;
        const rk = ss(t, 0.82, 0.9); s.renal.visible = rk > 0.01;
        if (s.renal.visible) { s.renal.geometry.dispose(); s.renal.geometry = new THREE.TubeGeometry(new THREE.LineCurve3(V(0, hil.y, -0.35), V(0, hil.y, -0.35).lerp(hil, rk)), 4, 0.05, 8); }
        setOp(s.gon.material, ss(t, 0.48, 0.56));
      }
    };
  },
};
