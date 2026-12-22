/* ---------- 154. The autonomic nervous system */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e22';

export default {
  id: 'autonomic', look: 'real', title: 'Development of the sympathetic and parasympathetic nervous system', ch: 'Systemic embryology', sys: 'Nervous system', dur: 44, poster: 0.62,
  cam: [0.4, 3.4, 3.4, 0, 0, 0], view: keyCam([[0, 0.4, 3.4, 3.4, 0, 0, 0], [0.24, 1.2, 2.6, 3.2, 0, -0.2, 0], [0.5, 3.4, 1.0, 2.6, 0.6, -0.4, 0.2], [0.74, 0.4, 3.4, 3.4, 0, 0, 0], [1, 0.4, 3.4, 3.4, 0, 0, 0]]),
  steps: [
    [0, 'Neural crest migrants', 'In week 5, neural crest cells from the thoracic region migrate ventrally on each side of the spinal cord and gather beside the dorsal aorta.'],
    [0.24, 'The sympathetic chains', 'These cells form a row of segmentally arranged sympathetic ganglia linked by longitudinal fibres into the sympathetic trunks, which extend up into the neck and down into the sacral region. Preganglionic fibres from the lateral horn of T1 to L2 reach them through the white rami.'],
    [0.5, 'Pre-aortic ganglia and adrenal medulla', 'Some crest cells migrate further, in front of the aorta, to form the coeliac and mesenteric ganglia, and others enter the developing adrenal gland to become the chromaffin cells of the medulla.'],
    [0.74, 'The parasympathetic system', 'Parasympathetic ganglia lie near or in the organs they supply. They come from neural crest cells of the brainstem and sacral region, which also form the enteric nervous system along the whole gut. Failure of this enteric migration causes Hirschsprung disease. Tumours of sympathetic precursors, neuroblastomas, are a common childhood cancer.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const sc = tube([V(0, 0.2, -2.2), V(0, 0.2, 2.2)], 0.35, M(0xf0e0c8, { bump: 0.3 }), 10); g.add(sc);
    const ao = tube([V(0, -0.9, -2.2), V(0, -0.9, 2.2)], 0.22, M(0xc0302e, { bump: 0.3 }), 10); g.add(ao);
    const gM = M(0xf4e060, { em: 0xd0a030, emI: 0.4, fade: true }), gang = []; for (const sd of [-1, 1]) for (let i = 0; i < 7; i++) { const m = ellip(gM, V(sd * 0.55, -0.55, -1.8 + i * 0.6), [0.1, 0.1, 0.12]); g.add(m); gang.push(m); }
    const trM = M(0xf4e060, { fade: true }), trk = [-1, 1].map(sd => { const m = tube([V(sd * 0.55, -0.55, -2.1), V(sd * 0.55, -0.55, 2.1)], 0.025, trM, 10); g.add(m); return m; });
    const paM = M(0xf4b040, { em: 0xc08020, emI: 0.4, fade: true }), pa = [-0.6, 0.4].map(z => { const m = ellip(paM, V(0, -1.25, z), [0.25, 0.1, 0.12]); g.add(m); return m; });
    const adM = M(0xe8c060, { bump: 0.5, fade: true }), ad = ellip(adM, V(0.9, -1.0, 1.2), [0.2, 0.18, 0.2]); g.add(ad);
    const N = 40, cr = new THREE.InstancedMesh(SPHs, M(0x80d0ff, { em: 0x4090c0, emI: 0.5, fade: true }), N); g.add(cr); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s3 = V();
    const mg = { k: 0 };
    S.lab('Spinal cord', V(0, 0.6, 1.6), 0.02, 0.24, [44, -10]);
    S.lab('Neural crest cells migrating', () => V(lerp(0.2, 0.55, mg.k) + 0.03, lerp(0.55, -0.55, mg.k), 0.48), 0.02, 0.24, [44, 0]);
    S.lab('Dorsal aorta', V(0, -0.9, 1.9), 0.02, 0.5, [44, 10]);
    S.lab('Sympathetic trunk ganglia', V(0.55, -0.55, -0.6), 0.26, 0.74, [44, -10]);
    S.lab('Pre-aortic ganglia', V(0, -1.3, -0.6), 0.52, 0.74, [-44, 10]);
    S.lab('Adrenal medulla', V(0.9, -1.0, 1.3), 0.52, 0.74, [44, 10]);
    return (t) => {
      const mig = mg.k = ss(t, 0.02, 0.22);
      setOp(cr.material, win(t, 0, 0.3)); for (let i = 0; i < N; i++) { const sd = i % 2 ? 1 : -1, z = -1.8 + (i >> 1) * 0.19; s3.setScalar(0.04); cr.setMatrixAt(i, m4.compose(V(sd * lerp(0.2, 0.55, mig), lerp(0.55, -0.55, mig), z), q, s3)); } cr.instanceMatrix.needsUpdate = true;
      setOp(gM, ss(t, 0.22, 0.3)); setOp(trM, ss(t, 0.28, 0.34)); setOp(paM, ss(t, 0.5, 0.56)); setOp(adM, ss(t, 0.5, 0.56));
    };
  },
};
