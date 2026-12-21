/* ---------- 294. Maternal diabetes and the fetus */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'diabetes', look: 'real', title: 'Maternal diabetes and the fetus', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 1.6, 0.6, 4.4, 0, 0.2, 0], [0.5, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, 0.4, 0.8, 5.6, 0, 0.2, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Glucose crosses, insulin does not', 'Glucose crosses the placenta freely by facilitated diffusion, but maternal insulin does not. The fetus therefore receives whatever glucose level the mother has and must make its own insulin, from beta cells that function from the second trimester.'],
    [0.24, 'Early hyperglycaemia and malformations', 'Poorly controlled pre-existing diabetes around conception and during organogenesis raises the risk of major malformations several-fold: heart defects, neural tube defects, sacral agenesis and caudal regression, and kidney anomalies. High glucose causes oxidative stress in embryonic tissues. Good control before conception and high-dose folic acid reduce the risk.'],
    [0.5, 'Fetal hyperinsulinism and macrosomia', 'Later in pregnancy, maternal hyperglycaemia makes the fetal pancreas produce excess insulin, a growth hormone for the fetus. The baby lays down fat and grows large, especially across the shoulders and abdomen, with an enlarged heart and liver and polyhydramnios. Shoulder dystocia and birth injury become more likely.'],
    [0.74, 'After birth', 'When the cord is cut, the glucose supply stops but the high insulin continues, causing neonatal hypoglycaemia in the first hours. Babies may also have respiratory distress from delayed surfactant production, polycythaemia, jaundice and low calcium. Gestational diabetes carries the late risks, and both mother and child have increased long-term risk of type 2 diabetes.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const utM = M(0xc06a66, { bump: 0.6, op: 0.32, fade: true, side: THREE.DoubleSide }), ut = new THREE.Mesh(new THREE.SphereGeometry(1.7, 48, 32), utM); ut.scale.set(1, 1.15, 0.9); g.add(ut);
    const afM = M(0x9ac8f0, { op: 0.22, fade: true }), af = new THREE.Mesh(new THREE.SphereGeometry(1.5, 40, 28), afM); af.scale.set(1, 1.12, 0.88); g.add(af);
    const plM = M(0x8a2a3a, { bump: 0.9 }), pl = new THREE.Mesh(new THREE.SphereGeometry(1.62, 40, 16, 0, Math.PI * 2, 0, 0.75), plM); pl.scale.set(1, 1.15, 0.9); g.add(pl);
    const fe = new THREE.Group(); fe.position.set(0, -0.2, 0); g.add(fe);
    const fsk = skinMat({ c: 0xf0c4ac }), fh = ellip(fsk, V(0, 0.55, 0.05), [0.42, 0.45, 0.42]), fb = ellip(fsk, V(0, -0.2, 0.1), [0.38, 0.55, 0.36]); fe.add(fh, fb);
    const fl = [[-0.3, -0.5, 0.35], [0.3, -0.5, 0.35]].map(p => { const m = tube([V(p[0], -0.5, 0.2), V(p[0] * 0.8, -0.65, 0.55), V(p[0] * 0.5, -0.35, 0.6)], 0.09, fsk, 12); fe.add(m); return m; });
    const fa = [-1, 1].map(s => { const m = tube([V(s * 0.3, 0.15, 0.2), V(s * 0.35, -0.1, 0.5), V(s * 0.1, 0.15, 0.55)], 0.07, fsk, 12); fe.add(m); return m; });
    const cd = tube([V(0, -0.15, 0.45), V(0.6, 0.2, 0.6), V(0.4, 1.0, 0.3), V(0.0, 1.55, 0.1)], 0.05, M(0xe8e0f0, { bump: 0.3 }), 30); g.add(cd);

    const gl = dots(g, 60, M(0xffd040, { em: 0xc09020, emI: 0.5 }), (i, t) => { const u = ((i / 60) + t * 3) % 1; return [V(-0.5 + 1.0 * R(i), 2.6 - 2.4 * u, 0.3 * (R(i + 3) - 0.5)), 0.035 * (0.5 + 0.5 * ss(t, 0.04, 0.2))]; });
    const ins = dots(g, 20, M(0x60c0ff, { em: 0x3080c0, emI: 0.5 }), (i, t) => [V(1.6 + 0.2 * R(i), 2.5 - 0.6 * (((i / 20) + t * 3) % 1), 0.2), 0.04 * win(t, 0.02, 0.24)]);
    const blk = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.04), M(0xff4040, { em: 0xc02020, emI: 0.8, fade: true })); blk.position.set(1.7, 1.75, 0.2); blk.rotation.z = 0.7; g.add(blk);
    const pn = ellip(M(0xe8c080, { bump: 0.6, em: 0x806020, emI: 0.2 }), V(0.15, -0.25, 0.35), [0.12, 0.05, 0.05]); fe.add(pn);
    S.lab('Glucose crosses the placenta', () => pl.position.clone().add(V(0.3, 1.5, 0.4)), 0.02, 0.5, [44, -10]);
    S.lab('Maternal insulin does not', V(1.7, 1.75, 0.2), 0.04, 0.24, [44, -10]);
    S.lab('Organogenesis: heart, neural tube, sacral defects', () => fe.position.clone().add(V(0, -0.5, 0.3)), 0.26, 0.5, [-44, 10]);
    S.lab('Fetal hyperinsulinism: macrosomia', () => fe.position.clone().add(V(0.3, 0, 0.4)), 0.52, 0.74, [44, 10]);
    S.lab('Neonatal hypoglycaemia after the cord is cut', () => fe.position, 0.76, 1, [-44, -10]);
    return (t) => { gl.set(t); ins.set(t); setOp(blk.material, win(t, 0.02, 0.24)); const mc = ss(t, 0.52, 0.66); fe.scale.set(1 + 0.25 * mc, 1 + 0.12 * mc, 1 + 0.25 * mc); fb.scale.set(0.38 * (1 + 0.2 * mc), 0.55, 0.36 * (1 + 0.2 * mc)); setOp(utM, 0.32); setOp(afM, 0.22 * (1 + 0.5 * mc)); };
  },
};
