/* ---------- 291. Prenatal diagnosis: screening, NIPT, CVS and amniocentesis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'prenatal', look: 'real', title: 'Prenatal diagnosis: screening, NIPT, CVS and amniocentesis', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [0.4, 0.4, 6.2, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 6.2, 0, 0, 0], [0.24, 2.4, 1.6, 5.4, 0.6, 1.0, 0], [0.46, 2.0, 1.8, 5.2, 0.6, 1.0, 0], [0.56, -1.2, 0.4, 4.6, 0, -0.2, 0], [0.74, -1.6, 1.4, 5.6, -0.3, 0.6, 0], [1, 0.4, 0.4, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Screening first', 'In the first trimester, combined screening uses maternal age, nuchal translucency on ultrasound and blood markers to estimate the chance of trisomy. Cell-free DNA in maternal blood, mostly shed from the placenta, can be sequenced in non-invasive prenatal testing, which detects trisomies 21, 18 and 13 with high accuracy. These are screening tests: a positive result needs confirmation.'],
    [0.24, 'Chorionic villus sampling', 'From 11 weeks, a small sample of chorionic villi is taken from the placenta, through the abdomen or the cervix under ultrasound guidance. The cells are fetal in origin and give an early diagnosis, but in about one percent the result reflects mosaicism confined to the placenta.'],
    [0.5, 'Amniocentesis', 'From 15 weeks a needle is passed through the abdomen into the amniotic sac and amniotic fluid is withdrawn. It contains fetal cells shed from the skin, airways and urinary tract, which are analysed by microarray or karyotype, and the fluid can be tested for infection or alpha-fetoprotein.'],
    [0.74, 'Risks and choices', 'Both invasive procedures carry a small risk of miscarriage, now estimated at well under one percent in experienced hands. The detailed anomaly scan at around 20 weeks examines fetal structure. Counselling before and after testing helps parents decide what information they want and what to do with it.'],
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

    const ndM = M(0xe4ecf4, { rough: 0.15, coat: 1, fade: true });
    const mkNeedle = (from, to) => {
      const G = new THREE.Group(); G.position.copy(from); g.add(G);
      const L = from.distanceTo(to), dir = to.clone().sub(from).normalize();
      G.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, L, 10), ndM.clone()); shaft.geometry.translate(0, L / 2, 0); G.add(shaft);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.08, 10), shaft.material); tip.position.y = L + 0.04; shaft.add(tip);
      const bM = M(0xf4f8fc, { op: 0.55, fade: true, coat: 1, rough: 0.1 }), barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 20), bM); barrel.position.y = -0.38; G.add(barrel);
      const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 10), M(0x5a6a7a, { fade: true })); plunger.position.y = -0.85; G.add(plunger);
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.6, 20), M(0xffffff, { fade: true, op: 0.8 })); fill.geometry.translate(0, -0.3, 0); fill.position.y = -0.05; fill.scale.y = 0.01; G.add(fill);
      return { G, shaft, L, dir, from, barrel, bM, plunger, fill };
    };
    const ndC = mkNeedle(V(2.1, 2.0, 2.2), V(0.55, 1.38, 0.6)); ndC.fill.material.color.set(0xb04050);
    const ndA = mkNeedle(V(2.5, -0.1, 1.9), V(0.95, -0.55, 0.55)); ndA.fill.material.color.set(0xf2e9b8);
    const wallM = M(0xe8b8a0, { bump: 0.3, op: 0.18, fade: true, side: THREE.DoubleSide }), wall = new THREE.Mesh(new THREE.SphereGeometry(2.15, 48, 32, -0.2, 1.9, 0.3, 1.9), wallM); wall.rotation.y = -0.4; wall.scale.set(1, 1.1, 0.95); g.add(wall);
    const prM = M(0x3a4048, { rough: 0.4, coat: 0.6, fade: true }), probe = new THREE.Group(); g.add(probe);
    const ph = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.5, 6, 16), prM); ph.rotation.z = Math.PI / 2; ph.scale.set(1, 1, 0.6); probe.add(ph);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.55, 20), prM); hd.position.y = 0.3; probe.add(hd);
    const bmM = M(0x9fe0ff, { op: 1, fade: true, em: 0x4ab0e0, emI: 0.6, side: THREE.DoubleSide }), beam = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.0, 32, 1, true, -0.6, 1.2), bmM); beam.position.y = -1.0; probe.add(beam);
    probe.position.set(-1.05, 1.75, 1.45); probe.quaternion.setFromUnitVectors(V(0, -1, 0), V(0, 0.4, 0).sub(probe.position).normalize());
    const nt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 32, Math.PI), M(0xffe070, { em: 0xffc020, emI: 1.2, fade: true })); nt.position.set(0, 0.42, -0.3); nt.rotation.y = Math.PI / 2; fe.add(nt);
    const cf = dots(g, 40, M(0xb070e0, { em: 0x6030a0, emI: 0.5 }), (i, t) => { const u = ((i / 40) + t * 3) % 1; return [V(-0.8 + 1.6 * R(i), 1.5 - 3.3 * u, 1.6 + 0.3 * R(i + 4)), 0.03 * win(t, 0.02, 0.24)]; });
    const vs = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.1), M(0x8a2a3a, { op: 0.5, fade: true })); vs.position.set(0, 2.3, 1.7); g.add(vs);
    S.lab('Cell-free placental DNA in maternal blood', V(0.8, 0.4, 1.7), 0.02, 0.14, [44, -10]);
    S.lab('Nuchal translucency', () => nt.getWorldPosition(V()), 0.14, 0.24, [-44, -10]);
    S.lab('CVS: sample of chorionic villi from 11 weeks', V(0.55, 1.38, 0.6), 0.26, 0.5, [44, -10]);
    S.lab('Amniocentesis: fluid with fetal cells from 15 weeks', V(0.95, -0.55, 0.55), 0.52, 0.74, [44, 10]);
    S.lab('Anomaly scan around 20 weeks', () => fe.position.clone().add(V(0, 0.55, 0.4)), 0.76, 1, [-44, -10]);
    const stab = (n, k, d) => { n.G.position.copy(n.from).addScaledVector(n.dir, -1.6 * (1 - k)); n.fill.scale.y = Math.max(0.01, d); n.plunger.position.y = -0.85 - 0.45 * d; };
    return (t) => {
      cf.set(t); setOp(utM, 0.32); setOp(afM, 0.22); setOp(wallM, 0.18); vs.visible = false;
      const cvs = win(t, 0.26, 0.5, 0.03), am = win(t, 0.52, 0.74, 0.03), us = Math.max(win(t, 0.0, 0.24, 0.03), win(t, 0.76, 1, 0.03));
      [[ndC, cvs, (t - 0.26) / 0.24], [ndA, am, (t - 0.52) / 0.22]].forEach(([n, o, u]) => {
        setOp(n.bM, 0.55 * o); n.G.visible = o > 0.01; u = Math.min(1, Math.max(0, u));
        stab(n, ss(u, 0.05, 0.35), ss(u, 0.45, 0.85)); setOp(n.shaft.material, o); setOp(n.plunger.material, o); setOp(n.fill.material, 0.85 * o);
      });
      probe.visible = us > 0.01; setOp(prM, us); setOp(bmM, 0.35 * us * (0.7 + 0.3 * Math.sin(t * 300)));
      probe.position.x = -1.05 + (t > 0.7 ? 0.12 * Math.sin(t * 60) : 0);
      nt.visible = t < 0.25; setOp(nt.material, win(t, 0.12, 0.24, 0.02));
    };
  },
};
