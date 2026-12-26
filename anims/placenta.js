/* ---------- 23. Placenta and fetal membranes */
import * as THREE from 'three';
import { Blobs, Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, rnd } from '../anim.js?v=e34';

export default {
  id: 'placenta', look: 'real', title: 'Placenta and fetal membranes', ch: 'General embryology', dur: 52, poster: 0.56,
  cam: [3.2, 0.8, 6.6, 0, 0.2, 0], view: keyCam([[0, 3.2, 0.8, 6.6, 0, 0.2, 0], [0.18, 2.2, 1.4, 5.0, 0, 0.9, 0], [0.36, 3.6, 0.6, 6.2, 0, 0.3, 0], [0.54, 1.6, 2.0, 4.4, 0, 1.4, 0], [0.7, 4.2, 0.4, 6.8, 0, 0.1, 0], [0.86, 2.8, 2.4, 5.6, 0, 1.0, 0], [1, 3.4, 0.8, 6.8, 0, 0.2, 0]]),
  steps: [
    [0, 'The conceptus in the uterus (week 4)', 'The chorionic sac is embedded in the endometrium, now called the decidua. Villi cover the whole surface of the chorion, and the amnion encloses the embryo inside it.'],
    [0.16, 'Three parts of the decidua', 'The decidua basalis lies under the conceptus and forms the maternal part of the placenta. The decidua capsularis covers the sac on the side of the cavity, and the decidua parietalis lines the rest of the uterus.'],
    [0.32, 'Chorion frondosum and chorion laeve', 'Villi facing the decidua basalis grow and branch into the bushy chorion frondosum, the fetal part of the placenta. Villi facing the capsularis are starved of blood and degenerate, leaving the smooth chorion laeve.'],
    [0.48, 'Villi and the intervillous space', 'Maternal blood from the spiral arteries spurts into the intervillous space and bathes the villi; it drains back through endometrial veins. Fetal blood stays inside the villous capillaries, separated by the placental membrane, so the two circulations never mix.'],
    [0.66, 'Amnion and chorion fuse', 'The amniotic cavity grows faster than the chorionic cavity, and by the end of the third month the amnion fuses with the chorion. The decidua capsularis then meets the parietalis and the uterine cavity is obliterated.'],
    [0.82, 'The mature placenta', 'At term the placenta is a disc about 15 to 25 centimetres across and 500 grams in weight, divided on its maternal side into 15 to 20 cotyledons by decidual septa. Clinical: implantation near the cervix causes placenta praevia and painless bleeding; villi invading the myometrium cause placenta accreta.'],
  ],
  build(S) {
    const g = S.root, D = 52;
    const clip = [new THREE.Plane(V(0, 0, -1), 0.0)];   // the front half of the uterus is cut away
    const ut = new THREE.Mesh(new THREE.SphereGeometry(1, 72, 48), M(0xc9707a, { clip, side: THREE.DoubleSide, rough: 0.6, bump: 0.5 })); ut.scale.set(2.3, 2.6, 2.0); g.add(ut);
    const dec = new THREE.Mesh(new THREE.SphereGeometry(1, 72, 48), M(0xf2b7b2, { clip, side: THREE.BackSide, rough: 0.7, bump: 0.6 })); dec.scale.set(2.05, 2.35, 1.78); g.add(dec);
    const basMat = M(0xe48a7e, { clip, bump: 0.6 }), bas = ellip(basMat, V(0, 1.82, 0), [1.0, 0.35, 0.8]); g.add(bas);
    const chorMat = M(0xd9a476, { clip, side: THREE.DoubleSide, op: 0.75, fade: true }), chor = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 44), chorMat); g.add(chor);
    const capMat = M(0xf2c0b8, { clip, side: THREE.DoubleSide, op: 0.9, fade: true }), cap = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 44), capMat); g.add(cap);
    const amnMat = M(0x8fd0e8, { clip, side: THREE.DoubleSide, op: 0.4, fade: true }), amn = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 44), amnMat); g.add(amn);
    // embryo / fetus: a curled organic body inside the amnion
    const fMat = M(0xffffff, { vc: true, sheen: 0.3, rough: 0.5, bump: 0.2 }), fet = new Blobs(48, fMat, 1.2); g.add(fet.mc);
    const cord = new THREE.Mesh(new THREE.BufferGeometry(), M(0xe8e0f0, { clip })); g.add(cord);
    // villi: tapered stalks on the chorion, instanced
    const NV = 520, R = rnd(5), dirs = [];
    for (let i = 0; i < NV; i++) { const u = R() * 2 - 1, a = R() * Math.PI * 2, s = Math.sqrt(1 - u * u); dirs.push(V(s * Math.cos(a), u, s * Math.sin(a))); }
    const vg = new THREE.CylinderGeometry(0.018, 0.045, 1, 6).translate(0, 0.5, 0);
    const villi = new THREE.InstancedMesh(vg, M(0xc78a5e, { clip }), NV); villi.frustumCulled = false; g.add(villi);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), up = V(0, 1, 0);
    const spirals = [-0.55, 0, 0.55].map(x => new Flow(g, [V(x, 2.6, -0.3), V(x + 0.1, 2.25, -0.25), V(x - 0.05, 2.0, -0.2), V(x * 0.6, 1.7, -0.15), V(x * 0.3 + 0.3, 1.6, -0.25), V(x * 0.4 + 0.6, 2.05, -0.3), V(x * 0.4 + 0.75, 2.6, -0.3)], 18, 0xd8434f, 0.04));
    const sept = [-0.6, 0, 0.6].map(x => { const m = ellip(M(0xe48a7e, { clip }), V(x, 1.55, -0.1), [0.06, 0.35, 0.5]); g.add(m); return m; });
    const st = { c: V(), R: 0.8 };
    S.lab('Decidua basalis', V(0.8, 2.05, -0.1), 0.16, 0.82, [36, -24]);
    S.lab('Decidua capsularis', () => V(0, st.c.y - st.R - 0.12, -0.1), 0.18, 0.66, [36, 20]);
    S.lab('Decidua parietalis', V(-1.95, -0.6, -0.2), 0.2, 0.72, [-36, 20]);
    S.lab('Myometrium', V(-2.25, 0.8, -0.2), 0.02, 0.3, [-30, -20]);
    S.lab('Uterine cavity', V(-1.0, -1.4, -0.3), 0.18, 0.66, [-36, 20]);
    S.lab('Chorionic villi', () => V(-st.R - 0.15, st.c.y, -0.05), 0.02, 0.32, [-40, -10]);
    S.lab('Chorion frondosum', V(-0.7, 1.35, -0.1), 0.34, 0.82, [-44, -20]);
    S.lab('Chorion laeve (smooth)', () => V(st.R * 0.7, st.c.y - st.R * 0.7, -0.05), 0.36, 0.8, [36, 26]);
    S.lab('Amnion', () => V(-st.R * 0.55, st.c.y - 0.1, -0.05), 0.04, 0.66, [-40, 20]);
    S.lab('Chorionic cavity', () => V(st.R * 0.75, st.c.y + 0.1, -0.05), 0.06, 0.62, [36, -10]);
    S.lab('Maternal blood from spiral arteries', V(-0.55, 2.3, -0.28), 0.48, 0.7, [-40, -26]);
    S.lab('Intervillous space', V(0.3, 1.62, -0.22), 0.5, 0.7, [36, 10]);
    S.lab('Umbilical cord', () => V(0.05, st.c.y + 0.45, -0.05), 0.5, 1, [30, -10]);
    S.lab('Amnion fused with chorion', () => V(-st.R, st.c.y - 0.2, -0.05), 0.7, 0.9, [-40, 10]);
    S.lab('Placental septa (cotyledons)', V(0.6, 1.55, -0.1), 0.84, 1, [36, -10]);
    let last = -1;
    return (t) => {
      const s = t * D, gr = ss(t, 0, 0.82), Rc = lerp(0.75, 1.55, gr), cy = lerp(1.0, 0.2, gr); st.R = Rc; st.c.set(0, cy, 0);
      chor.scale.setScalar(Rc); chor.position.set(0, cy, 0);
      cap.scale.setScalar(Rc + 0.08); cap.position.set(0, cy - 0.02, 0); setOp(capMat, 0.9 * (1 - ss(t, 0.7, 0.8)));
      const Ra = lerp(0.35, Rc - 0.03, ss(t, 0.62, 0.76)) * (t < 0.62 ? lerp(1, 1.8, ss(t, 0, 0.6)) : 1);
      amn.scale.setScalar(Math.min(Ra, Rc - 0.03)); amn.position.set(0, cy - 0.05, 0);
      // villi: everywhere early; only the basal side keeps growing later
      for (let i = 0; i < NV; i++) {
        const d = dirs[i], bas_ = ss(d.y, -0.1, 0.6), keep = lerp(1, bas_, ss(t, 0.3, 0.48));
        const L = (0.12 + 0.35 * bas_ * ss(t, 0.3, 0.6)) * keep * (t > 0.82 ? lerp(1, bas_ > 0.5 ? 1 : 0, ss(t, 0.82, 0.86)) : 1);
        q.setFromUnitVectors(up, d); sc.set(1 + bas_ * ss(t, 0.3, 0.6), L + 0.001, 1 + bas_ * ss(t, 0.3, 0.6));
        m4.compose(d.clone().multiplyScalar(Rc).add(st.c), q, sc); villi.setMatrixAt(i, m4);
      }
      villi.instanceMatrix.needsUpdate = true;
      bas.scale.set(lerp(1.0, 1.75, gr), lerp(0.35, 0.3, gr), lerp(0.8, 1.3, gr)); bas.position.y = lerp(1.82, 2.05, gr);
      const key = Math.round(t * 400);
      if (key !== last) {
        last = key; fet.begin();
        const k = lerp(0.35, 1.0, gr), c = V(0, cy - 0.05, 0);
        const P = (a, r) => c.clone().add(V(Math.cos(a) * r * k, Math.sin(a) * r * k, 0));
        for (let i = 0; i <= 6; i++) { const a = -0.3 + i * 0.75; fet.add(P(a, 0.45), [0.22 * k, 0.22 * k, 0.2 * k], 0xf1b7a1); }
        fet.add(P(-0.3 + 6 * 0.75 + 0.2, 0.25).add(V(0, 0, 0)), [0.32 * k, 0.32 * k, 0.3 * k], 0xf1b7a1);
        fet.end(); fet.mc.position.set(0, 0, 0);
        const top = V(0, cy + Rc - 0.02, 0), a = c.clone().add(V(0.12 * k, 0.15 * k, 0.1));
        cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().lerp(top, 0.5).add(V(0.15, 0, 0.1)), top]), 20, 0.05 + 0.04 * gr, 10, false);
      }
      spirals.forEach(f => f.update(s, win(t, 0.46, 0.72)));
      sept.forEach(m => { m.visible = t > 0.82; m.scale.set(0.06, 0.35 * ss(t, 0.82, 0.88) + 0.001, 0.5); });
    };
  },
};
