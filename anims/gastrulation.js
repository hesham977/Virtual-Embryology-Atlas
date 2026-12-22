/* ---------- 3. Week 3: gastrulation */
import * as THREE from 'three';
import { C, M, SPHs, V, cl, lerp, rnd, setOp, ss } from '../anim.js?v=e21';

export default {
  id: 'gastrulation', look: 'real', title: 'Week 3: gastrulation and the three germ layers', ch: 'General embryology', dur: 44, poster: 0.62,
  cam: [0, 3.8, 3.6, 0, 0, 0.1], view: (t) => { const e = ss(t, 0.85, 0.97); return [lerp(0.4, 3.4, e), lerp(3.7, 1.2, e), lerp(3.7, 2.6, e), 0, lerp(0, 0.05, e), lerp(0.2, 0, e)]; },
  steps: [
    [0, 'Bilaminar disc, seen from the amniotic side', 'At the start of week 3 the embryo is a flat oval disc: epiblast (blue) facing the amniotic cavity, hypoblast (yellow) underneath. The amnion has been removed in this view; cranial is at the back, caudal at the front.'],
    [0.06, 'Primitive streak (day 15)', 'A thickened groove of epiblast appears in the caudal midline and lengthens toward the centre. It fixes the body axes: cranial and caudal, dorsal and ventral, right and left.'],
    [0.2, 'Primitive node and pit', 'At the cranial end of the streak the epiblast forms the primitive node, with the primitive pit in its centre. Cilia on the node set up left-right asymmetry.'],
    [0.28, 'Invagination: definitive endoderm', 'Epiblast cells move toward the streak, detach and dive through it (epithelial-to-mesenchymal transition). The first cells to pass displace the hypoblast and form the definitive endoderm.'],
    [0.45, 'Intraembryonic mesoderm', 'Later cells spread between the epiblast and the endoderm, laterally and cranially, as the intraembryonic mesoderm. The epiblast that remains on the surface is now called ectoderm.'],
    [0.62, 'Notochordal process (days 16–18)', 'Cells from the primitive node grow cranially in the midline as the notochordal process, which becomes the notochord: the axis that induces the neural plate and around which the vertebral bodies form.'],
    [0.76, 'Oropharyngeal and cloacal membranes', 'At two places ectoderm and endoderm stay in direct contact with no mesoderm between them: the oropharyngeal membrane cranially (future mouth) and the cloacal membrane caudally (future anus).'],
    [0.86, 'Trilaminar disc: three germ layers', 'Ectoderm: epidermis and nervous system. Mesoderm: muscle, bone, connective tissue, heart, blood vessels, kidneys and gonads. Endoderm: lining of the gut and respiratory tract, liver and pancreas. The streak then regresses; remnants can form a sacrococcygeal teratoma.'],
  ],
  build(S) {
    const g = S.root, A = 1.15, Bz = 1.6;
    const ell = (sx = 1, sz = 1, holes = false) => {
      const s = new THREE.Shape(); s.absellipse(0, 0, A * sx, Bz * sz, 0, Math.PI * 2, false, 0);
      if (holes) for (const [z, r] of [[-1.32, 0.17], [1.38, 0.14]]) { const h = new THREE.Path(); h.absellipse(0, z, r * 1.3, r, 0, Math.PI * 2, true, 0); s.holes.push(h); }
      return s;
    };
    const layer = (shape, depth, mat) => { const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.02, bevelSegments: 3, curveSegments: 64 }); geo.rotateX(Math.PI / 2); const m = new THREE.Mesh(geo, mat); g.add(m); return m; };
    const ectoMat = M(C.ecto, {}), hypMat = M(0xf1e2a0, { fade: true }), endMat = M(C.endo, {}), mesMat = M(C.meso, { fade: true });
    const ecto = layer(ell(), 0.09, ectoMat); ecto.position.y = 0.14;
    const hyp = layer(ell(), 0.06, hypMat); hyp.position.y = -0.07;
    const endo = layer(ell(1, 1), 0.06, endMat); endo.position.y = -0.071;
    const mes = layer(ell(1, 1, true), 0.07, mesMat); mes.position.y = 0.04;
    // primitive streak, node, notochordal process
    const stMat = M(0x2a4da8, { em: 0x0a1840, emI: 0.4 });
    const streak = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 1, 6, 16).rotateX(Math.PI / 2).translate(0, 0, 0.5), stMat); streak.position.set(0, 0.145, 1.48); g.add(streak);
    const node = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.04, 12, 32).rotateX(Math.PI / 2), stMat); node.position.set(0, 0.15, 0); g.add(node);
    const noto = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 1, 6, 16).rotateX(Math.PI / 2).translate(0, 0, -0.5), M(C.noto)); noto.position.set(0, 0.04, -0.02); g.add(noto);
    const memMat = M(0xffffff, { op: 0.0001, fade: true });
    // migrating cells
    const N = 300, cells = new THREE.InstancedMesh(SPHs, M(0xffffff), N), R = rnd(21), path = [], col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const isEndo = i < 110, a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.92;
      const start = V(Math.cos(a) * r * A, 0.24, Math.sin(a) * r * Bz);
      const zs = cl(start.z * 0.6 + 0.6, 0.15, 1.4);
      let b = R() * Math.PI * 2, rr = Math.sqrt(R()) * 0.93;
      let end = V(Math.cos(b) * rr * A, isEndo ? -0.04 : 0.075, Math.sin(b) * rr * Bz);
      const t0 = isEndo ? 0.28 + R() * 0.12 : 0.44 + R() * 0.18;
      path.push({ start, mid: V(0, 0.24, zs), dive: V(0, isEndo ? -0.04 : 0.075, zs), end, t0 });
      cells.setColorAt(i, col.set(isEndo ? C.endo : C.meso));
    }
    g.add(cells);
    const m4 = new THREE.Matrix4(), s3 = V(), q = new THREE.Quaternion(), p = V(), hide = new THREE.Matrix4().makeScale(0, 0, 0);
    S.lab('Epiblast', V(-0.75, 0.24, 0.6), 0, 0.45, [-26, -26]);
    S.lab('Hypoblast', V(0.85, -0.07, 0.95), 0, 0.3, [30, 24]);
    S.lab('Primitive streak', () => V(0, 0.2, 1.25), 0.06, 0.86, [30, 24]);
    S.lab('Primitive node and pit', () => V(0, 0.2, lerp(1.4, 0.02, ss(S.t, 0.06, 0.22))), 0.2, 0.86, [-30, -26]);
    S.lab('Definitive endoderm', V(0.95, -0.05, -0.6), 0.36, 0.86, [30, 20]);
    S.lab('Intraembryonic mesoderm', V(-0.95, 0.07, -0.2), 0.5, 0.86, [-30, 22]);
    S.lab('Notochordal process', () => V(0, 0.12, -0.6), 0.64, 0.86, [-30, -26]);
    S.lab('Oropharyngeal membrane', V(0, 0.2, -1.32), 0.76, 0.86, [30, -26]);
    S.lab('Cloacal membrane', V(0, 0.2, 1.38), 0.76, 0.86, [30, 24]);
    S.lab('Ectoderm', () => V(0.95, ecto.position.y + 0.02, 0.8), 0.88, 1, [40, -20]);
    S.lab('Mesoderm', () => V(0.98, mes.position.y, 0.8), 0.88, 1, [44, 0]);
    S.lab('Endoderm', () => V(0.95, endo.position.y - 0.03, 0.8), 0.88, 1, [40, 20]);
    S.lab('Notochord', () => noto.position.clone().add(V(0, 0.04, -0.7)), 0.9, 1, [-30, -26]);
    S.lab('Cranial', V(0, 0.2, -1.75), 0, 0.84, [0, -30]);
    S.lab('Caudal', V(0, 0.2, 1.75), 0, 0.84, [0, 30]);
    return (t) => {
      const L = ss(t, 0.06, 0.24) * 1.38; streak.scale.set(1, 1, Math.max(0.001, L)); streak.position.z = 1.48 - L;
      streak.visible = t > 0.05 && t < 0.97; streak.scale.x = streak.scale.y = 1 - 0.5 * ss(t, 0.86, 0.96);
      node.visible = t > 0.2; node.position.z = 1.48 - L - 0.04; node.scale.setScalar(ss(t, 0.2, 0.26) + 0.001);
      setOp(hypMat, 1 - ss(t, 0.33, 0.5)); endo.visible = t > 0.3; endo.scale.set(ss(t, 0.3, 0.5) + 0.001, 1, Math.max(0.05, ss(t, 0.3, 0.46)));
      mes.visible = t > 0.45; setOp(mesMat, ss(t, 0.45, 0.6)); mes.scale.set(ss(t, 0.45, 0.72) + 0.001, 1, 0.3 + 0.7 * ss(t, 0.48, 0.75));
      noto.visible = t > 0.62; noto.scale.set(1, 1, Math.max(0.001, ss(t, 0.62, 0.78) * 1.2));
      noto.position.z = node.position.z;
      for (let i = 0; i < N; i++) {
        const P = path[i], u = (t - P.t0) / 0.24;
        if (u <= 0 || t > 0.86) { cells.setMatrixAt(i, hide); continue; }
        if (u < 0.35) p.lerpVectors(P.start, P.mid, ss(u, 0, 0.35));
        else if (u < 0.5) p.lerpVectors(P.mid, P.dive, ss(u, 0.35, 0.5));
        else p.lerpVectors(P.dive, P.end, ss(u, 0.5, 1));
        const sc = 0.03 * (u > 1 ? 1 - cl((u - 1) * 3) : 1);
        cells.setMatrixAt(i, m4.compose(p, q, s3.set(sc, sc, sc)));
      }
      cells.instanceMatrix.needsUpdate = true;
      // exploded view of the three layers
      const e = ss(t, 0.86, 0.96);
      ecto.position.y = 0.14 + 0.42 * e; endo.position.y = -0.071 - 0.42 * e; mes.position.y = 0.04; noto.position.y = 0.04 + 0.075 * e;
      setOp(memMat, 0);
    };
  },
};
