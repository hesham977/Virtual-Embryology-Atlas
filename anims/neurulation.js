/* ---------- 4. Neurulation */
import * as THREE from 'three';
import { C, M, RoundedBox, SPHs, Slab, V, lerp, rnd, setOp, ss, stripLoop, tube } from '../anim.js?v=e17';

export default {
  id: 'neurulation', look: 'real', title: 'Neurulation: neural plate to neural tube', ch: 'General embryology', dur: 40, poster: 0.5,
  cam: [2.6, 1.7, 4.4, 0, -0.15, 0], view: (t) => [lerp(2.9, 1.6, t), lerp(1.9, 1.2, t), lerp(4.3, 4.6, t), 0, -0.15, 0],
  steps: [
    [0, 'Neural plate (day 18)', 'The notochord induces the overlying ectoderm to thicken into the neural plate (neuroectoderm, purple). Beside the notochord lies paraxial mesoderm; further out, intermediate and lateral plate mesoderm.'],
    [0.14, 'Neural groove and neural folds (days 19–20)', 'The edges of the plate rise as neural folds and the centre sinks as the neural groove. The paraxial mesoderm divides into paired blocks: the somites (sclerotome, myotome and dermatome).'],
    [0.38, 'Folds approach each other (day 21)', 'The neural folds bend toward the midline at dorsolateral hinge points. Cells at their crests, the neural crest, lose their contacts and prepare to leave.'],
    [0.56, 'Neural tube (days 22–23)', 'The folds meet and fuse, first in the future neck region, then zipping cranially and caudally. The neural tube separates from the surface ectoderm, which closes over it to form the epidermis.'],
    [0.72, 'Neural crest cells migrate', 'Neural crest cells migrate widely and form, among others: dorsal root and autonomic ganglia, Schwann cells, melanocytes, the adrenal medulla, odontoblasts and much of the face and skull.'],
    [0.88, 'Neuropores close (days 25 and 28)', 'The cranial neuropore closes around day 25 and the caudal neuropore around day 28. Failure of closure causes neural tube defects: anencephaly cranially, spina bifida caudally. Folic acid before conception lowers this risk.'],
  ],
  build(S) {
    const g = S.root, Z0 = -1.5, Z1 = 1.5;
    const plate = new Slab(M(C.neuro, { side: THREE.DoubleSide })), sL = new Slab(M(C.ecto, { side: THREE.DoubleSide })), sR = new Slab(M(C.ecto, { side: THREE.DoubleSide }));
    g.add(plate.mesh, sL.mesh, sR.mesh);
    const ring = (r0, r1) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); return s; };
    const Lp = 2.0, th = 0.15, Rf = Lp / (2 * Math.PI);
    const tube = new THREE.Mesh(new THREE.ExtrudeGeometry(ring(Rf, Rf + th), { depth: Z1 - Z0, bevelEnabled: false, curveSegments: 48 }).translate(0, 0, Z0), M(C.neuro, {}));
    g.add(tube);
    const noto = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, Z1 - Z0, 32).rotateX(Math.PI / 2), M(C.noto)); noto.position.set(0, -0.48, 0); g.add(noto);
    const endo = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.08, Z1 - Z0), M(C.endo)); endo.position.y = -1.05; g.add(endo);
    // paraxial mesoderm, then somites
    const mesMat = M(C.meso, { fade: true }), somMat = M(0xe66a5e, { fade: true });
    const parL = new THREE.Mesh(new RoundedBox(0.95, 0.55, Z1 - Z0), mesMat), parR = parL.clone(); parL.position.set(-1.05, -0.5, 0); parR.position.set(1.05, -0.5, 0); g.add(parL, parR);
    const som = [];
    for (const x of [-1.05, 1.05]) for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new RoundedBox(0.9, 0.55, 0.52), somMat); m.position.set(x, -0.5, Z0 + 0.3 + k * 0.6); g.add(m); som.push(m); }
    const latMat = M(0xd9675d, {});
    for (const x of [-2.55, 2.55]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, Z1 - Z0), latMat); m.position.set(x, -0.62, 0); g.add(m); const m2 = m.clone(); m2.position.y = -0.88; g.add(m2); }
    const imMat = M(0xf08f6a, {}); for (const x of [-1.72, 1.72]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, Z1 - Z0, 20).rotateX(Math.PI / 2), imMat); m.position.set(x, -0.62, 0); g.add(m); }
    // neural crest
    const NC = 44, crest = new THREE.InstancedMesh(SPHs, M(C.crest), NC), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(0.075, 0.075, 0.075);
    const R = rnd(4), cz = [], cpos = []; for (let i = 0; i < NC; i++) { cz.push([Z0 + 0.15 + R() * (Z1 - Z0 - 0.3), i % 2 ? 1 : -1, R()]); cpos.push(V()); }
    g.add(crest);
    const st = { edgeL: V(), edgeR: V(), top: 0, drop: 0 };
    const map = (u, v, w) => [u, v, w];
    S.lab('Neural plate', V(0, 0.1, 1.5), 0, 0.2, [-20, -40]);
    S.lab('Neural groove', () => V(0, 0.02, 1.5), 0.18, 0.5, [-30, -36]);
    S.lab('Neural fold', () => st.edgeR.clone().setZ(1.5), 0.14, 0.55, [34, -26]);
    S.lab('Neural crest cells', () => { let b = cpos[0]; for (let i = 0; i < NC; i += 2) if (cpos[i].z > b.z) b = cpos[i]; return b; }, 0.38, 1, [-34, -30]);
    S.lab('Neural tube', () => V(Rf + th, st.top - Rf, 1.5), 0.58, 1, [40, -30]);
    S.lab('Surface ectoderm', () => V(2.3, 0.0, 1.5), 0, 1, [24, -30]);
    S.lab('Notochord', V(0.1, -0.5, 1.5), 0, 1, [40, 26]);
    S.lab('Paraxial mesoderm', V(1.1, -0.35, 1.45), 0, 0.18, [44, 40]);
    S.lab('Somite', () => som[9].position.clone().add(V(0.2, 0.2, 0.2)), 0.18, 1, [44, 36]);
    S.lab('Intermediate mesoderm', V(-1.72, -0.62, 1.5), 0, 1, [-30, 44]);
    S.lab('Lateral plate mesoderm', V(-2.6, -0.75, 1.5), 0, 1, [-24, 62]);
    S.lab('Endoderm', V(1.6, -1.06, 1.5), 0, 1, [30, 34]);
    return (t) => {
      const phi = 2 * Math.PI * 0.985 * ss(t, 0.1, 0.56), closed = t >= 0.56;
      // neural plate centre line: an arc of constant length that rolls up
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const s = i / 24 - 1;
        if (phi < 1e-3) pts.push([s * Lp / 2, 0]);
        else { const Rr = Lp / phi, a = s * phi / 2; pts.push([Rr * Math.sin(a), Rr * (1 - Math.cos(a))]); }
      }
      const drop = 0.32 * ss(t, 0.58, 0.72); st.drop = drop;
      const sh = pts.map(p => [p[0], p[1] - drop]);
      plate.mesh.visible = !closed; tube.visible = closed;
      if (!closed) plate.set(stripLoop(sh, 0, -th), Z0, Z1, map);
      tube.position.set(0, Rf - drop, 0);
      const eL = sh[0], eR = sh[sh.length - 1]; st.edgeL.set(eL[0], eL[1], 0); st.edgeR.set(eR[0], eR[1], 0); st.top = 2 * Rf - drop + th;
      // surface ectoderm: attached to the folds, then detached and closed over the tube
      const det = ss(t, 0.56, 0.68);
      for (const [slab, sgn, e] of [[sL, -1, eL], [sR, 1, eR]]) {
        const inner = [lerp(e[0], 0, det), lerp(e[1], st.top + 0.1, det)];
        const outer = [sgn * 3.2, 0.0], c = [sgn * lerp(1.6, 1.0, det), lerp(0.0, st.top + 0.06, det)];
        const line = []; for (let k = 0; k <= 30; k++) { const u = k / 30, a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u; line.push([a * outer[0] + b * c[0] + d * inner[0], a * outer[1] + b * c[1] + d * inner[1]]); }
        slab.set(stripLoop(sgn < 0 ? line : line.slice().reverse(), 0, -0.07), Z0, Z1, map);
      }
      // somites segment
      const sk = ss(t, 0.14, 0.3); setOp(mesMat, 1 - sk); setOp(somMat, sk);
      // neural crest cells
      for (let i = 0; i < NC; i++) {
        const [z, sgn, r] = cz[i], p = V();
        if (t < 0.38) { m4.makeScale(0, 0, 0); crest.setMatrixAt(i, m4); continue; }
        const e = sgn < 0 ? st.edgeL : st.edgeR;
        const atTop = V(sgn * 0.12, st.top + 0.02, z), atEdge = V(e.x + sgn * 0.05, e.y + 0.05, z);
        if (t < 0.6) p.copy(atEdge); else p.lerpVectors(atEdge, atTop, ss(t, 0.56, 0.62));
        const mig = ss(t, 0.66 + r * 0.06, 0.95);
        const dest = V(sgn * (0.62 + r * 0.6), -0.1 - r * 0.6, z);
        const mid = V(sgn * (0.55 + 0.2 * r), st.top - 0.15, z);
        const a = (1 - mig) ** 2, b = 2 * mig * (1 - mig), d = mig * mig;
        p.set(a * p.x + b * mid.x + d * dest.x, a * p.y + b * mid.y + d * dest.y, z);
        const s = ss(t, 0.38, 0.46); cpos[i].copy(p); crest.setMatrixAt(i, m4.compose(p, q, sc.clone().multiplyScalar(s)));
      }
      crest.instanceMatrix.needsUpdate = true;
    };
  },
};
