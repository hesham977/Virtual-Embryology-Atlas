/* ---------- 279. Development of the cornea and anterior chamber */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e33';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e33';

export default {
  id: 'cornea', look: 'real', title: 'Development of the cornea and anterior chamber', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 44, poster: 0.6,
  cam: [2.6, 0.6, 3.6, 0, 0, 0.3], view: keyCam([[0, 2.6, 0.6, 3.6, 0, 0, 0.3], [0.24, 2.0, 0.4, 2.6, 0, 0, 0.6], [0.5, 2.4, 0.4, 2.4, 0, 0, 0.6], [0.74, 2.6, 0.6, 3.4, 0, 0, 0.4], [1, 2.6, 0.6, 3.6, 0, 0, 0.3]]),
  steps: [
    [0, 'Lens vesicle separates from the surface', 'After the lens vesicle pinches off in the sixth week, the overlying surface ectoderm closes over it. This ectoderm becomes the corneal epithelium.'],
    [0.24, 'Waves of neural crest', 'Neural crest cells migrate into the space between the surface ectoderm and the lens in successive waves. The first wave forms the corneal endothelium on the inner surface; the second forms the keratocytes of the corneal stroma, which lay down tightly ordered collagen fibrils that make the cornea transparent. Another wave forms the iris stroma.'],
    [0.5, 'The anterior chamber and drainage angle', 'A space opens between the cornea and the iris and lens: the anterior chamber. At its angle, neural crest mesenchyme forms the trabecular meshwork, and the canal of Schlemm forms from vessels beside it; aqueous humour drains through both. The pupillary membrane over the lens normally breaks down before birth.'],
    [0.74, 'Anterior segment dysgenesis', 'When these crest-derived tissues develop abnormally, the result is anterior segment dysgenesis: in Peters anomaly the cornea has a central opacity where it stays attached to the lens or iris; in Axenfeld-Rieger syndrome strands of iris attach to a prominent Schwalbe line, often with glaucoma. Large corneas suggest congenital glaucoma, while small ones occur with microphthalmia.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const glM = M(0xf2ece4, { bump: 0.3, side: THREE.DoubleSide }), gl = new THREE.Mesh(new THREE.SphereGeometry(1.4, 48, 32, 0, Math.PI * 2, 0.35, Math.PI - 0.35), glM); gl.rotation.x = -Math.PI / 2; gl.position.z = -0.7; g.add(gl);
    const lens = ellip(M(0xe8f0ff, { op: 0.75, fade: true, coat: 1, rough: 0.1 }), V(0, 0, 0.35), [0.5, 0.5, 0.3]); g.add(lens);
    const seM = skinMat({ c: 0xf0d0c0, op: 0.9, fade: true }), se = new THREE.Mesh(new THREE.SphereGeometry(0.95, 40, 20, 0, Math.PI * 2, 0, 0.75), seM); se.rotation.x = Math.PI / 2; se.position.z = 0.0; g.add(se);
    const crestM = M(0xf0b060, { em: 0x905020, emI: 0.3 }), crest = dots(g, 60, crestM, (i, t) => { const a = R(i) * 6.28, r = 0.55 * Math.sqrt(R(i + 4)), w = i % 3, st = 0.22 + 0.08 * w, k = ss(t, st, st + 0.16), from = V(1.4 * Math.cos(a), 1.4 * Math.sin(a), 0.4), to = V(r * Math.cos(a), r * Math.sin(a), [0.86, 0.9, 0.6][w]); return [from.lerp(to, k), 0.035 * ss(t, st - 0.02, st) * (1 - 0.7 * ss(t, 0.5, 0.6))]; });
    const coM = M(0xe8f4ff, { op: 0.4, fade: true, coat: 1, rough: 0.05, side: THREE.DoubleSide }), co = new THREE.Mesh(new THREE.SphereGeometry(0.95, 40, 20, 0, Math.PI * 2, 0, 0.75), coM); co.rotation.x = Math.PI / 2; g.add(co);
    const irM = M(0x6a4a3a, { bump: 0.6, fade: true, side: THREE.DoubleSide }), ir = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.75, 48), irM); ir.position.z = 0.62; g.add(ir);
    const scM = M(0x60a0e0, { em: 0x2060b0, emI: 0.5, fade: true }), sch = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.025, 8, 48), scM); sch.position.z = 0.66; g.add(sch);
    const opM = M(0xf8f8f8, { op: 0.9, fade: true }), op = ellip(opM, V(0, 0, 0.93), [0.25, 0.25, 0.03]); g.add(op);
    S.lab('Surface ectoderm: corneal epithelium', V(0.3, 0.4, 0.88), 0.02, 0.24, [44, -10]);
    S.lab('Neural crest waves: endothelium, stroma, iris', V(0.9, 0.6, 0.5), 0.24, 0.5, [44, -10]);
    S.lab('Trabecular meshwork and Schlemm canal', V(0.76, 0, 0.66), 0.5, 0.74, [44, 10]);
    S.lab('Peters anomaly: central corneal opacity', () => op.position, 0.76, 1, [44, -10]);
    return (t) => { crest.set(t); setOp(seM, 0.9 * (1 - ss(t, 0.3, 0.46))); setOp(coM, 1 * ss(t, 0.36, 0.5)); setOp(irM, ss(t, 0.4, 0.5)); setOp(scM, ss(t, 0.5, 0.56)); setOp(opM, 0.9 * ss(t, 0.76, 0.84)); };
  },
};
