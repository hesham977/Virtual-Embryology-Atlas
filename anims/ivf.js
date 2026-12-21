/* ---------- 95. Assisted reproduction: IVF and ICSI */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e16';

export default {
  id: 'ivf', look: 'real', title: 'Assisted reproduction: in vitro fertilisation and ICSI', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.42,
  cam: [0.4, 0.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 6.6, 0, 0, 0], [0.22, 0.6, 0.4, 5.0, 0, 0, 0], [0.42, 1.6, 0.4, 3.6, 0.6, 0, 0], [0.62, 0.4, 0.6, 5.4, 0, 0, 0], [0.82, 0.6, 1.2, 6.0, 0, 0, 0], [1, 0.4, 0.8, 6.6, 0, 0, 0]]),
  steps: [
    [0, 'Ovarian stimulation', 'In in vitro fertilisation the ovaries are stimulated with gonadotrophins so that several follicles mature. The oocytes are collected by needle aspiration under ultrasound guidance shortly before ovulation would occur.'],
    [0.22, 'Fertilisation in the dish', 'The oocytes are placed with capacitated sperm in culture medium. Fertilisation is confirmed by two pronuclei about 18 hours later.'],
    [0.42, 'Intracytoplasmic sperm injection', 'When sperm are few or poorly motile, a single sperm is injected directly into the cytoplasm of each oocyte with a micropipette, ICSI. Sperm can even be retrieved surgically from the testis or epididymis.'],
    [0.62, 'Culture and transfer', 'The embryos cleave in culture, and usually one is transferred to the uterus at the blastocyst stage, around day 5. Extra embryos can be frozen. Cells can be biopsied for preimplantation genetic testing.'],
    [0.82, 'Outcomes and risks', 'Transferring a single embryo reduces multiple pregnancies, the main risk of assisted reproduction. Ovarian hyperstimulation syndrome and a slightly higher rate of some birth defects and imprinting disorders are also reported.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.2, 64, 1, true), M(0xdfe8f0, { op: 0.25, fade: true, side: THREE.DoubleSide, rough: 0.05, coat: 1 })); dish.position.y = -0.9; g.add(dish);
    const med = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.55, 0.05, 64), M(0xf6d0c0, { op: 0.25, fade: true })); med.position.y = -0.95; g.add(med);
    const ooM = M(0xf0d0d8, { coat: 1, rough: 0.25, op: 0.85, fade: true }), oo = ellip(ooM, V(0, 0, 0), [0.9, 0.9, 0.9]); g.add(oo);
    const zp = ellip(M(0xe8eef4, { op: 0.3, fade: true, side: THREE.DoubleSide }), V(0, 0, 0), [1.05, 1.05, 1.05]); g.add(zp);
    const hold = tube([V(-3.2, 0, 0), V(-1.1, 0, 0)], 0.35, M(0xe8f0f4, { op: 0.45, fade: true, rough: 0.05, coat: 1 }), 12); g.add(hold);
    const pipM = M(0xe8f0f4, { op: 0.6, fade: true, rough: 0.05, coat: 1 }), pip = tube([V(3.2, 0.1, 0), V(1.0, 0.0, 0)], 0.05, pipM, 8); g.add(pip);
    const sp = ellip(M(0x8ab4e0, { coat: 1 }), V(), [0.08, 0.05, 0.05]); g.add(sp);
    const blM = M(0xf0dcc8, { bump: 0.5, fade: true }), N = 24, bl = new THREE.InstancedMesh(SPHs, blM, N); g.add(bl);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const pn = [ellip(M(0x4a8ae0, { em: 0x4a8ae0, emI: 0.3, fade: true }), V(0.2, 0.1, 0.4), [0.18, 0.18, 0.18]), ellip(M(0xe05a8a, { em: 0xe05a8a, emI: 0.3, fade: true }), V(-0.2, 0.0, 0.4), [0.18, 0.18, 0.18])]; pn.forEach(p => g.add(p));
    S.lab('Oocyte', V(0.5, 0.8, 0.4), 0.0, 0.42, [44, -10]);
    S.lab('Two pronuclei: fertilised', V(0, 0.1, 0.6), 0.28, 0.42, [44, 10]);
    S.lab('Holding pipette', V(-2.2, 0.4, 0), 0.44, 0.62, [-44, -10]);
    S.lab('Injection micropipette with one sperm', V(2.0, 0.2, 0), 0.44, 0.62, [44, -10]);
    S.lab('Blastocyst on day 5', V(0.6, 0.6, 0.5), 0.66, 1, [44, -10]);
    return (t) => {
      const ic = win(t, 0.42, 0.62), inj = ss(t, 0.46, 0.56), cl = ss(t, 0.62, 0.74);
      setOp(hold.material, ic); setOp(pipM, ic); pip.position.x = lerp(0.6, -0.5, inj) * ic; sp.position.set(lerp(1.8, 0.1, inj), 0.05, 0); sp.visible = ic > 0.2;
      pn.forEach(p => setOp(p.material, win(t, 0.28, 0.42) + win(t, 0.56, 0.64)));
      setOp(ooM, 1 - cl * 0.7); setOp(blM, cl);
      for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.4; sc.setScalar(0.22 * cl); bl.setMatrixAt(i, m4.compose(V(r * Math.cos(a), y, r * Math.sin(a)).multiplyScalar(0.72), q, sc)); } bl.instanceMatrix.needsUpdate = true;
    };
  },
};
