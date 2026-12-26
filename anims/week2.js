/* ---------- 2. Week 2: implantation and the bilaminar disc */
import * as THREE from 'three';
import { C, M, V, ball, cl, fib, lerp, rnd, setOp, ss, win } from '../anim.js?v=e29';

export default {
  id: 'week2', look: 'real', title: 'Week 2: implantation and the bilaminar disc', ch: 'General embryology', dur: 46, poster: 0.9,
  cam: [0.6, 0.9, 5.6, 0, -0.9, 0], view: (t) => [lerp(1.6, -0.6, t), lerp(1.4, 0.4, ss(t, 0.3, 0.6)), lerp(6, 4.3, ss(t, 0.3, 0.6)), 0, lerp(0.2, -1.05, ss(t, 0, 0.55)), 0],
  steps: [
    [0, 'Blastocyst in the uterine cavity (day 5–6)', 'After hatching, the blastocyst lies free in the uterine cavity. The endometrium is in the secretory phase: thick, with coiled glands and many blood vessels.'],
    [0.1, 'Attachment (day 6–7)', 'The blastocyst attaches to the endometrial epithelium at its embryonic pole, the side with the inner cell mass. The trophoblast next to it begins to proliferate.'],
    [0.2, 'Two layers of trophoblast (day 7–8)', 'The trophoblast forms an inner cytotrophoblast of single cells and an outer syncytiotrophoblast, a multinucleated mass without cell borders that invades the endometrial stroma and sinks the blastocyst into it.'],
    [0.38, 'Bilaminar embryonic disc (day 8)', 'The inner cell mass forms two layers: the columnar epiblast, and the cuboidal hypoblast facing the blastocyst cavity. A small cavity appears within the epiblast: the amniotic cavity, lined by amnioblasts.'],
    [0.55, 'Primary yolk sac (day 9)', 'Cells from the hypoblast line the inside of the cytotrophoblast (exocoelomic or Heuser membrane): the blastocyst cavity becomes the primary yolk sac. The blastocyst is now completely embedded and the epithelial defect is closed by a coagulation plug.'],
    [0.66, 'Lacunae and uteroplacental circulation (days 9–12)', 'Spaces (lacunae) open in the syncytiotrophoblast. It erodes maternal capillaries (sinusoids) and the lacunae fill with maternal blood: the uteroplacental circulation begins. The endometrial cells around swell: the decidual reaction.'],
    [0.8, 'Extraembryonic mesoderm and chorionic cavity (days 12–13)', 'Extraembryonic mesoderm fills the space between the yolk sac and the cytotrophoblast. Large cavities in it join to form the chorionic cavity (extraembryonic coelom). The yolk sac becomes smaller: the secondary (definitive) yolk sac.'],
    [0.9, 'Connecting stalk: "the week of twos"', 'The embryo, with its amniotic cavity and yolk sac, now hangs into the chorionic cavity by the connecting stalk, the future umbilical cord. Week 2: two layers of trophoblast, two layers of the disc, two cavities, two layers of extraembryonic mesoderm.'],
  ],
  build(S) {
    const g = S.root, clip = [new THREE.Plane(V(0, 0, -1), 0)];
    // endometrium block (back half), glands and capillaries
    const endo = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 2.6).translate(0, -1.6, -1.3), M(C.endom, { op: 0.6, side: THREE.BackSide, rough: 0.7 }));
    const epi = new THREE.Mesh(new THREE.BoxGeometry(7, 0.08, 2.6).translate(0, -0.04, -1.3), M(0xf6c7cc, { op: 0.85 }));
    g.add(endo, epi);
    const glMat = M(C.gland, { op: 0.9 }), capMat = M(C.blood, { op: 0.95 });
    for (const [x, z] of [[-3, -0.6], [-2.35, -1.9], [2.35, -1.9], [3.05, -0.6], [-0.9, -2.3], [1.0, -2.3]]) {
      const pts = []; for (let k = 0; k <= 12; k++) pts.push(V(x + 0.18 * Math.sin(k * 1.4), -k * 0.24, z - 0.15 * Math.cos(k)));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.09, 8), glMat));
    }
    const caps = [];
    for (let k = 0; k < 6; k++) {
      const pts = [], y = -0.6 - k * 0.42, R = rnd(11 + k);
      for (let i = 0; i <= 10; i++) pts.push(V(-3.3 + i * 0.66, y + (R() - 0.5) * 0.3, -2.0 + (R() - 0.5) * 0.5));
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.045, 6), capMat); g.add(m); caps.push(m);
    }
    // conceptus (clipped to show its inside)
    const B = new THREE.Group(); g.add(B);
    const cytoMat = M(C.troph, { side: THREE.DoubleSide, clip });
    const cyto = new THREE.Mesh(new THREE.SphereGeometry(1, 72, 48), cytoMat); B.add(cyto);
    // syncytiotrophoblast: irregular invading mass, thicker on the embryonic pole
    const synG = new THREE.IcosahedronGeometry(1, 5), base = synG.attributes.position.array.slice();
    const synMat = M(C.syn, { side: THREE.DoubleSide, clip, rough: 0.75 });
    const syn = new THREE.Mesh(synG, synMat); B.add(syn);
    const lacMat = M(0x6d1a20, { clip }), lac = [];
    const R3 = rnd(5);
    for (let i = 0; i < 46; i++) { const d = fib(46, i); if (d.y > 0.55) continue; const m = ball(0.07 + R3() * 0.08, lacMat, d.clone().multiplyScalar(1.16 + R3() * 0.12)); B.add(m); lac.push(m); }
    // inner cell mass becomes the bilaminar disc
    const icmMat = M(0xd77a8e, { fade: true, clip }), icm = [];
    const R4 = rnd(9);
    for (let i = 0; i < 14; i++) { const p = V(R4() - 0.5, 0, R4() - 0.5).multiplyScalar(0.8); p.y = -0.72 + p.lengthSq() * 0.5 + R4() * 0.12; const m = ball(0.17, icmMat, p); B.add(m); icm.push(m); }
    const epiMat = M(C.ecto, { fade: true, clip }), hypMat = M(C.endo, { fade: true, clip });
    const epiD = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.16, 48), epiMat); epiD.position.y = -0.62;
    const hypD = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 48), hypMat); hypD.position.y = -0.5;
    const amMat = M(C.amnion, { op: 0.55, side: THREE.DoubleSide, clip });
    const amn = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), amMat); amn.position.y = -0.7; amn.scale.set(0.49, 0.25, 0.49);
    B.add(epiD, hypD, amn);
    const ysMat = M(C.yolk, { op: 0.45, side: THREE.DoubleSide, clip }), ys = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), ysMat); B.add(ys);
    const exMat = M(0xe58d86, { op: 0.4, side: THREE.DoubleSide, clip }), exm = new THREE.Mesh(new THREE.SphereGeometry(0.955, 64, 40), exMat); B.add(exm);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.3, 24), M(0xe58d86, { clip, fade: true })); stalk.position.y = -0.86; B.add(stalk);
    S.lab('Endometrium (secretory phase)', V(-2.7, -2.4, -0.15), 0, 0.5, [-20, 30]);
    S.lab('Uterine gland', V(-2.95, -1.0, -0.6), 0.0, 0.62, [26, -26]);
    S.lab('Maternal capillary', () => V(2.6, -1.4, -1.9), 0.0, 0.62, [26, 26]);
    S.lab('Inner cell mass', () => icm[2].getWorldPosition(V()), 0.02, 0.38, [32, -24]);
    S.lab('Trophoblast', () => B.localToWorld(V(0.9, 0.35, 0)), 0.02, 0.2, [30, -22]);
    S.lab('Cytotrophoblast', () => B.localToWorld(V(-0.72, 0.6, 0)), 0.2, 1, [-26, -26]);
    S.lab('Syncytiotrophoblast', () => B.localToWorld(V(1.25, -0.35, 0)), 0.2, 1, [30, 10]);
    S.lab('Epiblast', () => B.localToWorld(V(0.42, -0.6, 0)), 0.38, 1, [40, 18]);
    S.lab('Hypoblast', () => B.localToWorld(V(0.4, -0.5, 0)), 0.38, 1, [44, -12]);
    S.lab('Amniotic cavity', () => B.localToWorld(V(-0.18, -0.72, 0)), 0.44, 1, [-40, 30]);
    S.lab('Primary yolk sac', () => B.localToWorld(V(-0.3, 0.2, 0)), 0.55, 0.8, [-30, -24]);
    S.lab('Lacunae with maternal blood', () => lac[6].getWorldPosition(V()), 0.66, 1, [30, 28]);
    S.lab('Secondary yolk sac', () => B.localToWorld(V(-0.25, -0.15, 0)), 0.84, 1, [-32, -20]);
    S.lab('Chorionic cavity', () => B.localToWorld(V(0.35, 0.45, 0)), 0.84, 1, [30, -26]);
    S.lab('Extraembryonic mesoderm', () => B.localToWorld(V(-0.85, 0.2, 0)), 0.8, 1, [-30, 10]);
    S.lab('Connecting stalk', () => B.localToWorld(V(0.1, -0.9, 0)), 0.9, 1, [44, 30]);
    const vp = V();
    return (t) => {
      B.position.y = lerp(2.4, 1.0, ss(t, 0, 0.12)) - 2.25 * ss(t, 0.16, 0.56);
      // syncytiotrophoblast grows, mostly where the blastocyst touches the endometrium
      const sk = ss(t, 0.16, 0.6), pa = synG.attributes.position.array;
      for (let i = 0; i < pa.length; i += 3) {
        vp.set(base[i], base[i + 1], base[i + 2]);
        const down = cl(0.6 - vp.y * 0.9), n = Math.sin(vp.x * 9) * Math.sin(vp.y * 8 + 1) * Math.sin(vp.z * 10) * 0.5 + 0.5;
        const r = 1.0 + sk * (0.1 + 0.28 * down * (0.6 + 0.6 * n) + 0.12 * ss(t, 0.45, 0.6));
        pa[i] = vp.x * r; pa[i + 1] = vp.y * r; pa[i + 2] = vp.z * r;
      }
      synG.attributes.position.needsUpdate = true; synG.computeVertexNormals();
      syn.visible = t > 0.14; syn.scale.setScalar(lerp(0.96, 1, ss(t, 0.14, 0.2)));
      lac.forEach((m, i) => { const k = ss(t, 0.6 + (i % 7) * 0.008, 0.68 + (i % 7) * 0.008); m.visible = k > 0.01; m.scale.setScalar((0.07 + (i % 5) * 0.02) * k); });
      lacMat.color.setHex(t > 0.72 ? C.blood : 0x8a4a4a);
      capMat.color.lerpColors(new THREE.Color(C.blood), new THREE.Color(0xe04050), 0.4 * win(t, 0.66, 0.8));
      // ICM to bilaminar disc
      const dk = ss(t, 0.32, 0.42); setOp(icmMat, 1 - dk); setOp(epiMat, dk); setOp(hypMat, dk);
      amn.visible = t > 0.42; amn.scale.set(0.49, 0.22 * ss(t, 0.42, 0.52) + 0.001, 0.49);
      ys.visible = t > 0.52; ys.scale.setScalar(lerp(0.94, 0.94, 0) * (t < 0.8 ? 1 : lerp(1, 0.4, ss(t, 0.8, 0.9))));
      ys.position.y = t < 0.8 ? 0 : lerp(0, -0.18, ss(t, 0.8, 0.9));
      setOp(ysMat, ss(t, 0.52, 0.6));
      exm.visible = t > 0.78; setOp(exMat, ss(t, 0.78, 0.86));
      stalk.visible = t > 0.88; setOp(stalk.material, ss(t, 0.88, 0.95));
      cyto.scale.setScalar(1);
    };
  },
};
