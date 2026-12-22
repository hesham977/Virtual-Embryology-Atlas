/* ---------- 199. Neurofibromatosis type 1 */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e17';
import { skinMat, torso, face, torsoPt, torsoR } from './_kit.js?v=e17';

export default {
  id: 'nf1', look: 'real', title: 'Neurofibromatosis type 1: a disorder of neural crest derivatives', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 5.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 5.6, 0, 0.2, 0], [0.26, 0.4, 0.6, 3.6, 0.3, 0.2, 0], [0.5, 1.4, 0.6, 3.6, 0.4, -0.2, 0], [0.74, 0.4, 1.0, 4.0, 0, 1.4, 0], [1, 0.4, 0.6, 5.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Neural crest derivatives', 'Melanocytes and the Schwann cells of peripheral nerves both come from the neural crest. Neurofibromatosis type 1 affects both, because the NF1 gene, encoding neurofibromin, normally restrains cell growth in these lineages.'],
    [0.26, 'Café-au-lait macules and freckling', 'The earliest sign, in infancy, is multiple light-brown café-au-lait macules, six or more being a diagnostic criterion, followed by freckling in the armpits and groin.'],
    [0.5, 'Neurofibromas', 'From late childhood, soft benign tumours of nerve sheath cells, neurofibromas, appear in the skin. Plexiform neurofibromas along larger nerves can be disfiguring and occasionally turn malignant.'],
    [0.74, 'Other features', 'Lisch nodules, harmless pigmented spots on the iris, optic gliomas, learning difficulties, scoliosis and bowing of the tibia are common. It is autosomal dominant, but about half of cases are new mutations; children are followed for vision, blood pressure and tumour growth.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = skinMat({ c: 0xe0b098 });
    const TB = new THREE.Group(); TB.scale.setScalar(0.66); TB.position.y = -0.35; g.add(TB); torso(TB, { mat: sk });
    const F = face(TB, { mat: sk, neck: false }); F.G.position.y = 2.85;
    const onSkin = (x, y, out = 1.02) => { const ly = (y + 0.35) / 0.66, r = torsoR(ly) * 0.66, a = -Math.asin(Math.max(-0.95, Math.min(0.95, x / Math.max(0.05, r)))); return TB.localToWorld(torsoPt(ly, a, out)); };
    const cM = M(0x9a6a48, { fade: true, rough: 0.6 }), cal = [[0.3, 0.6], [-0.4, 0.2], [0.5, -0.5], [-0.2, -0.7], [0.1, 0.0], [-0.55, 0.7]].map(([x, y]) => { const m = ellip(cM, onSkin(x, y, 0.995), [0.13, 0.09, 0.012]); g.add(m); return m; });
    const fM = M(0x9a7050, { fade: true }), frk = [...Array(10)].map((_, i) => { const m = ellip(fM, onSkin(0.52 + 0.02 * Math.sin(i), 0.62 - i * 0.04, 1.0), [0.015, 0.015, 0.01]); g.add(m); return m; });
    const nM = M(0xe0b0a0, { bump: 0.4, fade: true }), nfs = [[0.2, 0.3], [-0.3, -0.2], [0.45, -0.1], [-0.1, 0.8], [0.0, -0.4], [0.6, 0.4]].map(([x, y]) => { const m = ellip(nM, onSkin(x, y, 1.0), [0.07, 0.07, 0.07]); g.add(m); return m; });
    const eye = F.eyes[1]; const EP = () => eye.getWorldPosition(V());
    const lisM = M(0xa08040, { fade: true }), lis = [...Array(5)].map((_, i) => { const m = ellip(lisM, V(0.018 * Math.cos(i * 1.3), 0.018 * Math.sin(i * 1.3), 0.05), [0.006, 0.006, 0.004]); eye.add(m); return m; });
    S.lab('Café-au-lait macules', () => cal[0].position, 0.26, 0.5, [44, -10]);
    S.lab('Axillary freckling', () => frk[2].position, 0.3, 0.5, [44, -10]);
    S.lab('Cutaneous neurofibromas', () => nfs[2].position, 0.52, 0.74, [44, 10]);
    S.lab('Lisch nodules on the iris', EP, 0.76, 1, [44, -10]);
    return (t) => { setOp(cM, ss(t, 0.24, 0.3)); setOp(fM, ss(t, 0.3, 0.36)); setOp(nM, ss(t, 0.5, 0.56)); nfs.forEach(m => m.scale.setScalar(0.07 * (0.3 + 0.7 * ss(t, 0.5, 0.66)))); setOp(lisM, ss(t, 0.74, 0.8)); };
  },
};
