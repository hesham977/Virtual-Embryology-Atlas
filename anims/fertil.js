/* ---------- 94. Fertilization */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e25';

export default {
  id: 'fertil', look: 'real', title: 'Fertilisation: capacitation, acrosome reaction and the zona reaction', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.5,
  cam: [0.6, 0.4, 6.0, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 7.0, 0, 0, 0], [0.2, 2.6, 0.6, 4.6, 1.0, 0.4, 0], [0.4, 2.0, 0.6, 3.4, 1.2, 0.5, 0.2], [0.6, 0.4, 0.6, 5.2, 0, 0, 0], [0.8, 0.6, 1.0, 5.6, 0, 0, 0], [1, 0.6, 0.6, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'Reaching the oocyte', 'Of the millions of sperm deposited, only a few hundred reach the ampulla of the uterine tube, where fertilisation usually occurs within about a day of ovulation.'],
    [0.2, 'Capacitation and the corona', 'In the female tract sperm undergo capacitation: the glycoprotein coat is removed from the acrosomal region over about 7 hours. Capacitated sperm pass through the corona radiata cells around the oocyte.'],
    [0.4, 'The acrosome reaction', 'Binding to the zona pellucida triggers the acrosome reaction: enzymes such as acrosin are released and digest a path through the zona. The sperm head then fuses with the oocyte membrane.'],
    [0.6, 'Blocking polyspermy', 'Entry of the sperm releases cortical granules from the oocyte, which change the zona pellucida so that no other sperm can penetrate: the zona reaction. The oocyte also completes its second meiotic division.'],
    [0.8, 'The zygote', 'The male and female pronuclei approach each other, replicate their DNA and lose their membranes, and the chromosomes come together on the first cleavage spindle. Fertilisation restores the diploid number, determines chromosomal sex and starts cleavage.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const oo = ellip(M(0xf0d0d8, { coat: 1, rough: 0.25, op: 0.85, fade: true }), V(), [1.1, 1.1, 1.1]); g.add(oo);
    const zpM = M(0xe8eef4, { op: 0.3, fade: true, rough: 0.2, side: THREE.DoubleSide }), zp = ellip(zpM, V(), [1.32, 1.32, 1.32]); g.add(zp);
    const N = 40, cor = new THREE.InstancedMesh(SPHs, M(0xe8c8a0, { bump: 0.4 }), N); g.add(cor);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), dirs = Array.from({ length: N }, (_, i) => { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.4; return V(r * Math.cos(a), y, r * Math.sin(a)); });
    const sperm = []; for (let i = 0; i < 6; i++) { const h = ellip(M(0x8ab4e0, { coat: 1 }), V(), [0.065, 0.05, 0.1]), tl = tube([V(0, 0, 0), V(0.5, 0.05, 0)], 0.015, M(0xd8e4f0, {}), 6); g.add(h, tl); sperm.push({ h, tl, a: i * 1.05 + 0.3 }); }
    const cgM = M(0xffe08a, { em: 0xffc040, emI: 0.6, fade: true }), cg = new THREE.InstancedMesh(SPHs, cgM, N); g.add(cg);
    const pnM = M(0x4a8ae0, { em: 0x4a8ae0, emI: 0.3, fade: true }), pf = M(0xe05a8a, { em: 0xe05a8a, emI: 0.3, fade: true }), pnm = ellip(pnM, V(), [0.22, 0.22, 0.22]), pnf = ellip(pf, V(), [0.22, 0.22, 0.22]); g.add(pnm, pnf);
    S.lab('Corona radiata', V(1.5, 0.6, 0.4), 0.02, 0.4, [44, -10]);
    S.lab('Zona pellucida', V(-1.3, 0.3, 0.3), 0.02, 0.6, [-44, -10]);
    S.lab('Acrosome reaction at the zona', V(1.0, 0.6, 0.6), 0.42, 0.6, [44, -10]);
    S.lab('Cortical granules: zona reaction', V(-0.6, -0.8, 0.7), 0.62, 0.8, [-44, 10]);
    S.lab('Male and female pronuclei', V(0, 0.3, 0.6), 0.82, 1, [44, -10]);
    return (t) => {
      const s = t * D, ent = ss(t, 0.44, 0.56), crR = 1 - ss(t, 0.6, 0.7) * 0.6;
      dirs.forEach((d, i) => { sc.setScalar(0.12 * crR); cor.setMatrixAt(i, m4.compose(d.clone().multiplyScalar(1.5), q, sc)); }); cor.instanceMatrix.needsUpdate = true;
      sperm.forEach((sp, i) => { const app = ss(t, 0.04, 0.3); const dir = V(Math.cos(sp.a), Math.sin(sp.a) * 0.7, 0.5).normalize(); let r = lerp(4.0, 1.55, app) + 0.05 * Math.sin(s * 9 + i); if (i === 0) r = lerp(r, 0.4, ent); sp.h.position.copy(dir.clone().multiplyScalar(r)); sp.h.lookAt(0, 0, 0); sp.tl.position.copy(sp.h.position); sp.tl.lookAt(dir.clone().multiplyScalar(r + 1)); sp.tl.rotateY(-Math.PI / 2); sp.h.visible = sp.tl.visible = i !== 0 || ent < 0.95; });
      const cr = ss(t, 0.6, 0.7); dirs.forEach((d, i) => { sc.setScalar(0.05); cg.setMatrixAt(i, m4.compose(d.clone().multiplyScalar(lerp(0.95, 1.2, cr)), q, sc)); }); cg.instanceMatrix.needsUpdate = true; setOp(cgM, win(t, 0.6, 0.8));
      zpM.color.set(cr > 0.5 ? 0xc8d8f0 : 0xe8eef4);
      const pn = ss(t, 0.8, 0.9); pnm.position.set(lerp(0.6, 0.18, pn), 0.1, 0.3); pnf.position.set(lerp(-0.6, -0.18, pn), -0.05, 0.3); setOp(pnM, ss(t, 0.76, 0.82)); setOp(pf, ss(t, 0.76, 0.82));
    };
  },
};
