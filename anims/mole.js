/* ---------- 70. Hydatidiform mole */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, SPHs } from '../anim.js?v=e21';

export default {
  id: 'mole', look: 'real', title: 'Hydatidiform mole: complete and partial', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.5,
  cam: [0.6, 0.4, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 5.6, -1.6, 0.4, 0], [0.18, 0.6, 0.4, 5.2, -1.6, 0.4, 0], [0.34, 1.6, 0.6, 6.4, 1.4, 0.0, 0], [0.54, 0.2, 0.6, 6.8, 1.4, 0.0, 0], [0.72, -0.6, 0.4, 5.8, -1.6, 0.0, 0], [1, 0.6, 0.6, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'Gestational trophoblastic disease', 'A hydatidiform mole is an abnormal conception in which the trophoblast proliferates excessively and the chorionic villi swell with fluid. Its genetic origin explains its behaviour.'],
    [0.18, 'Complete mole: paternal genes only', 'A complete mole arises when an oocyte that has lost its maternal nucleus is fertilised by one sperm, whose genome then duplicates, or by two sperm. The karyotype is usually 46,XX, and every chromosome comes from the father. Paternal genes drive placental growth, and there is no embryo.'],
    [0.34, 'A bunch of grapes', 'All the villi become swollen, avascular vesicles with marked trophoblastic proliferation. The uterus is often larger than expected for the dates, hCG is very high, and ultrasound shows a snowstorm appearance. Patients may have bleeding, severe vomiting and early pre-eclampsia.'],
    [0.54, 'Partial mole', 'A partial mole usually arises when a normal oocyte is fertilised by two sperm, giving triploidy, 69 chromosomes. Only some villi are swollen, and an abnormal fetus or fetal tissue may be present.'],
    [0.72, 'Follow-up', 'The mole is removed by suction evacuation, and hCG is measured until it returns to normal. Persistent trophoblastic disease, and rarely choriocarcinoma, follow more often after a complete mole, but they respond well to chemotherapy.'],
  ],
  build(S) {
    const g = S.root, D = 46, A = V(-1.6, 0.4, 0);
    const ooM = M(0xf2dcc8, { op: 0.6, fade: true, rough: 0.2, coat: 1 }), oo = ellip(ooM, A, [0.9, 0.9, 0.9]); g.add(oo);
    const zp = ellip(M(0xe8eef4, { op: 0.25, fade: true, side: THREE.DoubleSide }), A, [1.05, 1.05, 1.05]); g.add(zp);
    const mnM = M(0xe05a8a, { em: 0xe05a8a, emI: 0.4, fade: true }), mn = ellip(mnM, A.clone().add(V(-0.25, 0.1, 0.2)), [0.22, 0.22, 0.22]); g.add(mn);
    const pnM = M(0x4a8ae0, { em: 0x4a8ae0, emI: 0.4, fade: true }), pn = ellip(pnM, A.clone(), [0.22, 0.22, 0.22]), pn2 = ellip(pnM, A.clone(), [0.22, 0.22, 0.22]); g.add(pn, pn2);
    const spM = M(0xf4f2ee, { fade: true }), sp = [0, 1].map(() => { const h = ellip(spM, V(), [0.08, 0.06, 0.06]); g.add(h); return h; });
    const B = V(1.4, 0, 0);
    const utM = M(0xb85a5c, { bump: 0.6, op: 0.35, fade: true, side: THREE.DoubleSide }), ut = ellip(utM, B, [1.6, 1.9, 1.4]); g.add(ut);
    const N = 160, vM = M(0xeef0e8, { op: 0.75, fade: true, rough: 0.08, coat: 1 }), ves = new THREE.InstancedMesh(SPHs, vM, N); g.add(ves);
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const pts = Array.from({ length: N }, (_, i) => ({ p: B.clone().add(V((rnd(i, 1) - 0.5) * 2.2, (rnd(i, 2) - 0.5) * 2.8, (rnd(i, 3) - 0.5) * 1.9)), s: 0.08 + 0.12 * rnd(i, 4), part: rnd(i, 5) < 0.3 }));
    const fetM = M(0xe3a88e, { bump: 0.4, fade: true }), fet = ellip(fetM, B.clone().add(V(-0.3, -0.3, 0.2)), [0.35, 0.55, 0.3]), fh = ellip(fetM, B.clone().add(V(-0.3, 0.35, 0.2)), [0.28, 0.28, 0.28]); g.add(fet, fh);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Oocyte loses its maternal nucleus', A.clone().add(V(-0.3, 0.4, 0.5)), 0.2, 0.3, [-44, -10]);
    S.lab('Paternal genome (duplicated)', A.clone().add(V(0.2, 0, 0.4)), 0.24, 0.34, [44, 10]);
    S.lab('Swollen, grape-like villi', B.clone().add(V(0.6, 0.6, 0.8)), 0.36, 0.54, [44, -10]);
    S.lab('No embryo', B.clone().add(V(-0.4, -0.4, 0.8)), 0.4, 0.54, [-44, 10]);
    S.lab('Two sperm + normal oocyte: triploid', A.clone().add(V(0.0, 0.5, 0.5)), 0.56, 0.64, [-44, -10]);
    S.lab('Some swollen villi with fetal tissue', B.clone().add(V(-0.3, 0.0, 0.6)), 0.6, 0.72, [44, 10]);
    return (t) => {
      const s = t * D, cm = win(t, 0.18, 0.54), pm = win(t, 0.54, 0.72), fu = ss(t, 0.74, 0.8);
      setOp(mnM, (t < 0.18 ? 1 : 1 - ss(t, 0.2, 0.26)) * (t < 0.54 ? 1 : 0) + pm);
      const enter = (k) => A.clone().add(V(lerp(1.6, 0.25, k), lerp(0.6, 0, k), 0.2));
      const k1 = t < 0.54 ? ss(t, 0.22, 0.28) : ss(t, 0.56, 0.62), two = pm > 0.5;
      sp[0].position.copy(enter(k1)); sp[1].position.copy(enter(k1).add(V(0.1, -0.35, -0.1))); setOp(spM, (cm + pm) * (1 - ss(k1, 0.9, 1)));
      sp[1].visible = two;
      pn.position.copy(A.clone().add(V(0.15, 0.05, 0.1))); pn2.position.copy(A.clone().add(V(0.15, -0.35, 0.1))); setOp(pnM, ss(k1, 0.85, 1) * (cm + pm));
      pn2.visible = (cm > 0.5 && ss(t, 0.28, 0.32) > 0.5) || two;
      setOp(ooM, 1 - fu);
      for (let i = 0; i < N; i++) { const d = pts[i]; const on = cm > 0.01 && t > 0.34 ? cm * ss(t, 0.34, 0.44) : pm > 0.01 ? (d.part ? pm : 0) : 0; sc.setScalar(d.s * on); ves.setMatrixAt(i, m4.compose(d.p, q, sc)); }
      ves.instanceMatrix.needsUpdate = true; setOp(vM, 1); setOp(utM, Math.max(ss(t, 0.3, 0.36), 0) * (1 - fu * 0.5)); setOp(fetM, pm);
    };
  },
};
