/* ---------- 235. Development of the retina */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e33';
import { R, dots } from './_kit.js?v=e33';

const cap = (r, col, o = {}) => new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58), M(col, { side: THREE.DoubleSide, ...o }));

export default {
  id: 'retina', look: 'real', title: 'Development of the retina', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 46, poster: 0.55,
  cam: [3.4, 1.0, 3.4, 0, -0.2, 0], view: keyCam([[0, 3.4, 1.0, 3.4, 0, -0.2, 0], [0.24, 2.4, 0.6, 2.4, 0, -0.6, 0], [0.5, 1.8, 2.4, 1.8, 0.0, -0.7, 0.0], [0.74, 3.4, 1.0, 3.4, 0, -0.2, 0], [1, 3.4, 1.0, 3.4, 0, -0.2, 0]]),
  steps: [
    [0, 'Two layers of the optic cup', 'The optic vesicle folds in to form a double-layered optic cup in the fifth week. The thin outer layer gains melanin and becomes the retinal pigment epithelium; the thick inner layer becomes the neural retina. The space between them, the intraretinal space, disappears as they come together.'],
    [0.24, 'Cells appear in a fixed order', 'Progenitors in the inner layer give rise to the retinal cell types in sequence. Ganglion cells come first, from the seventh week, followed by cones, horizontal and amacrine cells, then rods, bipolar cells and Müller glia.'],
    [0.5, 'Layers and connections', 'The cells settle into three nuclear layers separated by two synaptic layers. Ganglion cell axons converge at the optic disc and grow back along the optic stalk to form the optic nerve. The fovea, packed with cones, is not mature until several years after birth.'],
    [0.74, 'Clinical links', 'The two layers of the cup are never firmly joined, so in a retinal detachment the neural retina separates from the pigment epithelium along this embryonic plane. Failure of the cup to close at the optic fissure leaves a coloboma, and mutations in genes for retinal cell differentiation cause inherited retinal dystrophies.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const rpe = cap(1.2, 0x302020, { bump: 0.4 }); g.add(rpe);
    const nrM = M(0xe8b8b0, { side: THREE.DoubleSide, bump: 0.4 }), nr = new THREE.Mesh(new THREE.SphereGeometry(1.12, 48, 24, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58), nrM); g.add(nr);
    const cols = [0xe04040, 0x4080ff, 0x40c060, 0xf0c040, 0xa060e0, 0x40d0d0, 0xf0f0f0], start = [0.24, 0.28, 0.31, 0.34, 0.37, 0.4, 0.43], depth = [0.86, 1.06, 1.0, 0.93, 1.03, 0.96, 0.99];
    const sets = cols.map((c, k) => dots(g, 50, M(c, { em: c, emI: 0.25 }), (i, t) => { const a = R(i + 100 * k) * 6.28, ph = Math.PI * (0.62 + 0.36 * R(i + 37 + 100 * k)), r = depth[k] * (k === 6 ? 1 : 1); return [V(r * Math.sin(ph) * Math.cos(a), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(a)), 0.05 * ss(t, start[k], start[k] + 0.06)]; }));
    const onM = M(0xf0e8d8, { bump: 0.3 }), on = tube([V(0, -0.86, 0), V(0, -1.6, 0), V(0, -2.4, 0)], 0.12, onM, 10); g.add(on);
    const axM = M(0xf8f0e0, { fade: true }), ax = [...Array(10)].map((_, i) => { const a = i * 0.628, m = tube([V(0.75 * Math.cos(a), -0.6, 0.75 * Math.sin(a)), V(0.3 * Math.cos(a), -0.85, 0.3 * Math.sin(a)), V(0, -0.9, 0)], 0.01, axM, 10); g.add(m); return m; });
    S.lab('Retinal pigment epithelium (outer layer)', V(1.0, -0.6, 0.3), 0.02, 0.3, [44, 10]);
    S.lab('Neural retina (inner layer)', V(-0.8, -0.5, 0.3), 0.02, 0.24, [-44, 10]);
    S.lab('Ganglion cells first', V(0.3, -0.85, 0.2), 0.24, 0.4, [-44, 10]);
    S.lab('Ganglion cell axons form the optic nerve', V(0, -1.6, 0), 0.5, 0.74, [44, 10]);
    S.lab('Detachment along the old intraretinal space', V(-0.8, -0.6, 0.3), 0.76, 1, [-44, 10]);
    return (t) => {
      sets.forEach(s => s.set(t)); ax.forEach(m => setOp(m.material, ss(t, 0.48, 0.56)));
      const det = ss(t, 0.76, 0.84) * (1 - ss(t, 0.94, 1)); nr.scale.setScalar(1 - 0.12 * det); sets.forEach(s => s.mesh.scale.setScalar(1 - 0.12 * det));
      on.scale.set(ss(t, 0.48, 0.56) + 0.01, 1, ss(t, 0.48, 0.56) + 0.01);
    };
  },
};
