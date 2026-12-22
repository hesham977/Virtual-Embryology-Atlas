/* ---------- 157. Congenital glaucoma */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e18';
import { irisSkin } from './_kit.js?v=e18';

export default {
  id: 'glaucoma', look: 'real', title: 'Development of the drainage angle and congenital glaucoma', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.62,
  cam: [3.4, 0.4, 3.0, 0, 0, 0.4], view: keyCam([[0, 3.4, 0.4, 3.0, 0, 0, 0.4], [0.24, 2.4, 0.8, 3.0, 0, 0.3, 0.6], [0.5, 2.2, 0.8, 2.9, 0, 0.3, 0.6], [0.74, 0.4, 0.4, 4.2, 0, 0, 0.4], [1, 3.4, 0.4, 3.0, 0, 0, 0.4]]),
  steps: [
    [0, 'The anterior chamber', 'The cornea, iris stroma and the tissues of the drainage angle develop from neural crest mesenchyme that migrates between the lens and the surface ectoderm. A cleft in this mesenchyme forms the anterior chamber.'],
    [0.24, 'Aqueous humour', 'Aqueous humour is made by the ciliary body behind the iris, flows through the pupil into the anterior chamber, and drains at the angle between iris and cornea through the trabecular meshwork into the canal of Schlemm.'],
    [0.5, 'Primary congenital glaucoma', 'If the trabecular meshwork develops abnormally, aqueous cannot drain and the pressure inside the eye rises. Mutations in CYP1B1 are a common cause, and the condition is more frequent where consanguineous marriage is common.'],
    [0.74, 'Buphthalmos', 'Because the infant eye wall is still elastic, raised pressure stretches it: the eye and cornea enlarge, buphthalmos or ox eye, and the cornea becomes cloudy. The baby has watering, light sensitivity and blepharospasm. Early surgery to open the drainage angle preserves sight.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const globeM = M(0xf4f2ee, { coat: 1, rough: 0.3, op: 0.5, fade: true, side: THREE.DoubleSide }), globe = new THREE.Mesh(new THREE.SphereGeometry(1.0, 48, 24), globeM); g.add(globe);
    const corM = M(0xd8ecff, { op: 0.35, fade: true, rough: 0.05, coat: 1 }), cor = new THREE.Mesh(new THREE.SphereGeometry(0.55, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.4), corM); cor.rotation.x = Math.PI / 2; g.add(cor);
    const iris = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.48, 40), M(0x5a3a20, { side: THREE.DoubleSide })); iris.position.z = 0.82; g.add(iris); irisSkin(iris);
    const lens = ellip(M(0xe8f0f8, { op: 0.7, fade: true, coat: 1 }), V(0, 0, 0.62), [0.35, 0.35, 0.18]); g.add(lens);
    const tmM = M(0xf0c040, { em: 0xc09020, emI: 0.4, fade: true }), tm = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.04, 8, 48), tmM); tm.position.z = 0.86; g.add(tm);
    const N = 30, aq = new THREE.InstancedMesh(SPHs, M(0x80c0ff, { em: 0x4090d0, emI: 0.6, fade: true }), N); g.add(aq); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Cornea', V(0, 0.3, 1.05), 0.02, 0.24, [44, -20]);
    S.lab('Iris and lens', V(0.3, -0.2, 0.85), 0.02, 0.24, [44, 20]);
    S.lab('Trabecular meshwork at the angle', V(0.52, 0, 0.86), 0.26, 0.74, [44, -10]);
    S.lab('Aqueous flow', V(0, 0.1, 0.85), 0.26, 0.5, [-44, -10]);
    S.lab('Enlarged, cloudy eye (buphthalmos)', V(0, 0.6, 1.1), 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, blk = ss(t, 0.5, 0.58), bu = ss(t, 0.74, 0.86);
      setOp(globeM, 0.5); setOp(corM, lerp(0.35, 0.75, bu)); corM.color.set(bu > 0.5 ? 0xe8eef2 : 0xd8ecff); setOp(lens.material, 0.7);
      g.scale.setScalar(1 + 0.3 * bu); tmM.color.set(blk > 0.5 ? 0xa06040 : 0xf0c040); setOp(tmM, ss(t, 0.24, 0.3));
      setOp(aq.material, ss(t, 0.24, 0.3));
      for (let i = 0; i < N; i++) { const u = ((i / N) + s * 0.15) % 1, a = i * 2.4, r = lerp(0.1, blk > 0.5 ? 0.45 : 0.52, u); sc.setScalar(0.03); aq.setMatrixAt(i, m4.compose(V(Math.cos(a) * r, Math.sin(a) * r, lerp(0.72, 0.88, Math.min(1, u * 2))), q, sc)); } aq.instanceMatrix.needsUpdate = true;
    };
  },
};
