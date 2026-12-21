/* ---------- 172. Hormones of the placenta */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e16';

export default {
  id: 'hcg', look: 'real', title: 'The placenta as an endocrine organ: hCG, progesterone and oestrogens', ch: 'General embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.5,
  cam: [0.6, 0.8, 5.6, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.8, 5.6, 0, 0.2, 0], [0.24, 1.6, 1.0, 4.4, -0.6, 0.4, 0], [0.5, 0.6, 0.8, 5.6, 0.4, 0.2, 0], [0.74, -1.4, 0.8, 5.0, 0.2, 0.2, 0], [1, 0.6, 0.8, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The syncytiotrophoblast', 'The outer layer of the chorionic villi, the syncytiotrophoblast, is not only a barrier and exchange surface but also a large endocrine gland that changes the mother’s physiology for pregnancy.'],
    [0.24, 'Human chorionic gonadotropin', 'From the second week, the syncytiotrophoblast secretes hCG. It keeps the corpus luteum in the ovary alive, so it continues making progesterone and the endometrium is not shed. hCG appears in maternal blood and urine within days of implantation, which is the basis of pregnancy tests, and peaks at about week 10.'],
    [0.5, 'Taking over from the ovary', 'By the end of the first trimester the placenta itself makes enough progesterone to maintain the pregnancy, and the corpus luteum declines. Removing it after this time no longer causes miscarriage.'],
    [0.74, 'Other placental hormones', 'The placenta converts fetal adrenal precursors into oestrogens, especially oestriol, and secretes human placental lactogen, which raises maternal blood glucose and prepares the breasts. Very high hCG suggests a molar pregnancy or twins; low or slowly rising hCG suggests ectopic pregnancy or miscarriage.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const pl = new THREE.Mesh(new THREE.SphereGeometry(1.2, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.35), M(0x8e3046, { bump: 0.9, coat: 0.5 })); pl.position.set(0.4, -0.6, 0); g.add(pl);
    const cl = ellip(M(0xf0d060, { bump: 0.6, fade: true }), V(-1.6, 0.9, 0), [0.25, 0.25, 0.25]); g.add(cl);
    const ov = ellip(M(0xe8c8b0, { bump: 0.7 }), V(-1.6, 0.9, -0.15), [0.45, 0.32, 0.3]); g.add(ov);
    const uw = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.15, 1.6), M(0xc87068, { bump: 0.6 })); uw.position.set(0.2, -0.65, 0); g.add(uw);
    const N = 40, hcg = new THREE.InstancedMesh(SPHs, M(0x80c0ff, { em: 0x4090d0, emI: 0.6, fade: true }), N), pr = new THREE.InstancedMesh(SPHs, M(0xff90c0, { em: 0xd04080, emI: 0.6, fade: true }), N); g.add(hcg, pr);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Placenta (syncytiotrophoblast)', V(0.4, -0.2, 0.8), 0.02, 1, [44, 10]);
    S.lab('hCG', V(-0.6, 0.4, 0.3), 0.24, 0.5, [44, -10]);
    S.lab('Corpus luteum in the ovary', V(-1.6, 0.9, 0.3), 0.24, 0.6, [-44, -10]);
    S.lab('Placental progesterone', V(0.6, 0.7, 0.3), 0.5, 0.74, [44, -10]);
    S.lab('Oestrogens and placental lactogen', V(0.6, 0.7, 0.3), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, h = win(t, 0.22, 0.6), p = ss(t, 0.48, 0.56); setOp(hcg.material, h); setOp(pr.material, p); setOp(cl.material, 1 - ss(t, 0.5, 0.64)); cl.scale.setScalar(0.25 * (1 - 0.6 * ss(t, 0.5, 0.64)) + 0.01);
      for (let i = 0; i < N; i++) { const u = ((i / N) + s * 0.08) % 1; sc.setScalar(0.04); hcg.setMatrixAt(i, m4.compose(V(lerp(0.4, -1.5, u) + 0.1 * Math.sin(i), lerp(-0.2, 0.85, u) + 0.1 * Math.cos(i * 2), 0.1 * Math.sin(i * 3)), q, sc)); const r = 0.6 + 0.9 * u; pr.setMatrixAt(i, m4.compose(V(0.4 + r * Math.cos(i * 2.4) * 0.8, -0.3 + r * 0.6 * Math.abs(Math.sin(i * 1.7)), r * Math.sin(i * 2.4) * 0.5), q, sc)); } hcg.instanceMatrix.needsUpdate = true; pr.instanceMatrix.needsUpdate = true;
    };
  },
};
