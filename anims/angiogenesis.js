/* ---------- 181. Vasculogenesis and angiogenesis */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e33';

export default {
  id: 'angiogenesis', look: 'real', title: 'Formation of blood vessels: vasculogenesis and angiogenesis', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [0.4, 3.0, 3.6, 0, 0, 0], view: keyCam([[0, 0.4, 3.0, 3.6, 0, 0, 0], [0.24, 0.4, 2.6, 3.0, 0, 0, 0], [0.5, 1.4, 2.0, 3.0, 0.6, 0, 0], [0.74, 0.4, 3.0, 3.6, 0, 0, 0], [1, 0.4, 3.0, 3.6, 0, 0, 0]]),
  steps: [
    [0, 'Angioblasts', 'Blood vessels first form in week 3 from mesoderm cells, haemangioblasts and angioblasts, induced by vascular endothelial growth factor, VEGF. They appear first in the yolk sac wall and then within the embryo.'],
    [0.24, 'Vasculogenesis', 'Angioblasts gather into blood islands and cords, flatten into endothelial cells and join into a primitive network of channels. The dorsal aortae and cardinal veins form in this way, by vasculogenesis.'],
    [0.5, 'Angiogenesis', 'Most later vessels form by angiogenesis: new capillaries sprout from existing vessels, led by tip cells that follow VEGF gradients, and then connect, form lumens and are remodelled according to blood flow.'],
    [0.74, 'Maturation and disease', 'Smooth muscle cells and pericytes, recruited by signals such as PDGF, wrap the new vessels. Abnormal vessel development leads to vascular malformations and infantile haemangiomas, and angiogenesis is the target of anti-VEGF drugs used in retinopathy of prematurity and cancer.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const tis = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 3), M(0xe8c0a8, { bump: 0.8 })); tis.position.y = -0.2; g.add(tis);
    const N = 40, ab = new THREE.InstancedMesh(SPHs, M(0xd03040, { em: 0x801020, emI: 0.4, fade: true }), N); g.add(ab); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const vM = M(0xc0302e, { bump: 0.3, coat: 0.6, fade: true });
    const net = [[[-1.6, -1], [1.6, -1]], [[-1.6, 0.2], [1.6, 0.2]], [[-1.0, -1], [-1.0, 0.2]], [[0.2, -1], [0.2, 0.2]], [[1.2, -1], [1.2, 0.2]]].map(([a, b]) => { const m = tube([V(a[0], 0, a[1]), V(b[0], 0, b[1])], 0.06, vM, 10); g.add(m); return m; });
    const spM = M(0xd04050, { bump: 0.3, coat: 0.6, fade: true }), sprouts = [-0.4, 0.7].map((x, i) => { const m = tube([V(x, 0, 0.2), V(x + 0.1, 0, 0.7), V(x + (i ? -0.3 : 0.3), 0, 1.1)], 0.045, spM, 16); g.add(m); return m; });
    const tipM = M(0xffa040, { em: 0xff8020, emI: 0.6, fade: true }), tips = [-0.4, 0.7].map((x, i) => { const m = ellip(tipM, V(x + (i ? -0.3 : 0.3), 0, 1.1), [0.07, 0.07, 0.07]); g.add(m); return m; });
    const pcM = M(0xf0d070, { fade: true }), pc = [...Array(10)].map((_, i) => { const m = ellip(pcM, V(-1.4 + i * 0.3, 0.06, i % 2 ? -1 : 0.2), [0.06, 0.04, 0.1]); g.add(m); return m; });
    S.lab('Angioblasts', V(0, 0.1, -0.4), 0.02, 0.24, [44, -10]);
    S.lab('Primitive vascular network', V(1.2, 0.1, -0.4), 0.26, 0.5, [44, -10]);
    S.lab('Tip cell sprouting toward VEGF', V(0.4, 0.1, 1.1), 0.52, 0.74, [44, 10]);
    S.lab('Pericytes and smooth muscle', V(-0.8, 0.1, 0.2), 0.76, 1, [-44, -10]);
    return (t) => {
      const v = ss(t, 0.24, 0.4), sp = ss(t, 0.5, 0.7);
      setOp(ab.material, 1 - v); for (let i = 0; i < N; i++) { const x = -1.6 + (i % 10) * 0.35, z = [-1, 0.2, -0.4, 0.8][Math.floor(i / 10)]; sc.setScalar(0.06); ab.setMatrixAt(i, m4.compose(V(x + 0.15 * Math.sin(i * 7), 0.05, z + 0.25 * Math.cos(i * 3)), q, sc)); } ab.instanceMatrix.needsUpdate = true;
      setOp(vM, v); sprouts.forEach(m => { setOp(spM, ss(t, 0.5, 0.56)); m.scale.set(1, 1, Math.max(0.02, sp)); m.position.z = 0.2 * (1 - sp); }); setOp(tipM, win(t, 0.5, 0.76)); setOp(pcM, ss(t, 0.74, 0.8));
    };
  },
};
