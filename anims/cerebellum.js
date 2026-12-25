/* ---------- 151. Development of the cerebellum */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, SPHs, tube } from '../anim.js?v=e26';

export default {
  id: 'cerebellum', look: 'real', title: 'Development of the cerebellum and cerebellar hypoplasia', ch: 'Systemic embryology', sys: 'Nervous system', dur: 46, poster: 0.62,
  cam: [-2.4, 1.6, -4.4, 0, 0, -0.4], view: keyCam([[0, -2.4, 1.6, -4.4, 0, 0.0, -0.4], [0.22, -0.4, 3.4, -4.0, 0, 0.1, -0.5], [0.44, -1.8, 1.4, -3.6, 0, 0.1, -0.6], [0.66, -1.4, 1.2, -3.4, 0, 0.1, -0.6], [0.84, -0.6, 1.6, -4.0, 0, 0.1, -0.5], [1, -2.4, 1.6, -4.4, 0, 0.0, -0.4]]),
  steps: [
    [0, 'The rhombic lips', 'The cerebellum develops from the dorsal parts of the alar plates of the metencephalon, the rhombic lips, which bulge into the roof of the fourth ventricle from week 6.'],
    [0.22, 'Fusion in the midline', 'The two rhombic lips enlarge and fuse in the midline to form a dumbbell-shaped cerebellar plate. The middle part becomes the vermis and the lateral parts the cerebellar hemispheres. Deep fissures then divide it into lobes and folia.'],
    [0.44, 'Two waves of migration', 'Neuroblasts from the ventricular zone form the Purkinje cells and the deep cerebellar nuclei. A second population migrates over the surface as the external granular layer; after birth these cells move inward past the Purkinje cells to form the internal granular layer.'],
    [0.66, 'A long development', 'Because the external granular layer persists until about 18 months after birth, the cerebellum is one of the last brain regions to mature, and it is vulnerable to undernutrition, alcohol, infections and radiation late in pregnancy and infancy.'],
    [0.84, 'Hypoplasia and malformations', 'Cerebellar hypoplasia causes delayed motor milestones, hypotonia and ataxia. In Dandy-Walker malformation the vermis is underdeveloped and the fourth ventricle cystic; in Joubert syndrome the vermis is absent and the brainstem shows a molar tooth sign on MRI.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const bs = ellip(M(0xe8c0b0, { bump: 0.4 }), V(0, -0.6, -0.2), [0.35, 1.1, 0.35]); g.add(bs);
    const cM = M(0xe0b0a8, { bump: 1.0, coat: 0.4 }), lips = [-1, 1].map(sd => { const m = ellip(cM, V(), [0.3, 0.25, 0.3]); g.add(m); return m; });
    const ver = ellip(M(0xd8a8a0, { bump: 1.0 }), V(0, 0.2, -0.75), [0.3, 0.45, 0.35]); g.add(ver);
    // folia: transverse fissures that follow the back of each hemisphere
    const fol = [-1, 1].flatMap(sd => [...Array(6)].map((_, i) => { const dy = (i - 2.5) * 0.13, k = Math.sqrt(1 - (dy / 0.45) ** 2) * 1.005, pts = [...Array(17)].map((_, j) => { const a = -1.75 + 3.5 * j / 16; return V(sd * 0.45 + 0.55 * k * Math.sin(a), 0.2 + dy, -0.55 - 0.42 * k * Math.cos(a)); }); const m = tube(pts, 0.012, M(0x9a6a62, { fade: true }), 40); g.add(m); return m; }));
    const N = 60, egl = new THREE.InstancedMesh(SPHs, M(0x6a7ad0, { em: 0x4050a0, emI: 0.4, fade: true }), N); g.add(egl); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Rhombic lips', () => lips[0].position, 0.02, 0.22, [44, -10]);
    S.lab('Brainstem (pons and medulla)', V(-0.2, -1.1, -0.42), 0.02, 0.44, [44, 10]);
    S.lab('Vermis', V(0, 0.3, -1.1), 0.24, 0.84, [-44, -10]);
    S.lab('Hemispheres', () => lips[0].position, 0.24, 0.44, [44, -10]);
    S.lab('External granular layer moving inward', V(-0.6, 0.3, -0.85), 0.46, 0.84, [44, 10]);
    S.lab('Small vermis: hypoplasia', V(0, 0.3, -1.1), 0.86, 1, [-44, -20]);
    return (t) => {
      const f = ss(t, 0.2, 0.36), gr = ss(t, 0.02, 0.5), hyp = ss(t, 0.84, 0.92);
      lips.forEach((m, i) => { const sd = i ? 1 : -1; m.position.set(sd * lerp(0.55, 0.45, f), 0.2, lerp(-0.3, -0.55, f)); m.scale.set(lerp(0.25, 0.55, gr), lerp(0.2, 0.45, gr), lerp(0.25, 0.42, gr)); });
      ver.scale.set(0.3 * f * (1 - 0.6 * hyp) + 0.01, 0.45 * f * (1 - 0.5 * hyp) + 0.01, 0.35 * f + 0.01);
      fol.forEach(m => setOp(m.material, ss(t, 0.46, 0.54) * (1 - 0.6 * hyp)));
      const mig = ss(t, 0.5, 0.8); setOp(egl.material, win(t, 0.44, 0.84));
      for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, r = lerp(0.95, 0.55, mig * (0.5 + 0.5 * Math.sin(i * 7.7))); sc.setScalar(0.03); egl.setMatrixAt(i, m4.compose(V(Math.cos(a) * 0.9 * r, 0.2 + Math.sin(a) * 0.55 * r, -0.65 - 0.25 * Math.abs(Math.sin(a * 1.5))), q, sc)); } egl.instanceMatrix.needsUpdate = true;
    };
  },
};
