/* ---------- 140. The common pulmonary vein and cor triatriatum */
import * as THREE from 'three';
import { Flow, V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'cortri', look: 'real', title: 'Incorporation of the pulmonary veins and cor triatriatum', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, -6.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, -6.0, 0, 0.2, 0], [0.22, 1.0, 1.2, -4.6, 0, 0.3, 0], [0.44, 0.6, 0.8, -4.0, 0, 0.2, 0], [0.66, 2.2, 0.6, -4.4, 0.2, 0.2, 0], [1, 0.4, 0.6, -6.0, 0, 0.2, 0]]),
  steps: [
    [0, 'One common pulmonary vein', 'The pulmonary veins begin as a single common pulmonary vein that grows out from the back wall of the primitive left atrium to meet the venous plexus of the developing lungs.'],
    [0.22, 'Absorption into the left atrium', 'As the atrium expands, the common vein and its first branches are absorbed into its wall, so that four separate pulmonary veins finally open into the left atrium. This smooth-walled part forms most of the adult left atrium, while the original atrium remains as the trabeculated auricle.'],
    [0.44, 'Cor triatriatum', 'If the common pulmonary vein is not fully absorbed, a membrane with a small opening divides the left atrium into an upper chamber receiving the pulmonary veins and a lower chamber at the mitral valve, giving the heart three atria.'],
    [0.66, 'Effects and treatment', 'A small opening obstructs pulmonary venous return like mitral stenosis, causing pulmonary congestion, breathlessness and pulmonary hypertension. Surgical removal of the membrane is curative.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const la = ellip(M(0xa8424a, { bump: 0.5, op: 0.55, fade: true, side: THREE.DoubleSide }), V(0, 0, 0), [1.1, 0.8, 0.8]); g.add(la);
    const auricle = ellip(M(0x9a3a42, { bump: 0.9 }), V(0.9, 0.5, 0.5), [0.35, 0.25, 0.25]); g.add(auricle);
    const vM = M(0xb0525a, { bump: 0.3 }), cpv = tube([V(0, 0, -0.75), V(0, 0, -1.3)], 0.22, vM, 10); g.add(cpv);
    const veins = [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([x, y]) => { const m = tube([V(x * 0.15, y * 0.1, -1.3), V(x * 0.7, y * 0.5, -1.8), V(x * 1.2, y * 0.7, -2.4)], 0.09, vM, 16); g.add(m); return m; });
    const memM = M(0xf0d8c8, { op: 0.85, fade: true, side: THREE.DoubleSide }), mem = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.75, 40), memM); mem.position.set(0, 0, -0.25); g.add(mem);
    const fl = [[-1, 1], [1, -1]].map(([x, y]) => new Flow(g, [V(x * 1.2, y * 0.7, -2.4), V(x * 0.7, y * 0.5, -1.8), V(x * 0.15, y * 0.1, -1.0), V(0, 0, -0.3), V(0, -0.2, 0.3), V(0, -0.6, 0.6)], 14, 0, 0.045, 0.45, { mat: M(0xd01a2a, { em: 0xd01a2a, emI: 0.3 }) }));
    S.lab('Common pulmonary vein', V(0, 0.2, -1.1), 0.02, 0.22, [44, -10]);
    S.lab('Four pulmonary veins', V(0.7, 0.5, -1.8), 0.24, 1, [44, -10]);
    S.lab('Smooth-walled left atrium', V(-0.6, 0.3, -0.4), 0.24, 0.44, [-44, -10]);
    S.lab('Obstructing membrane', V(0.4, 0.3, -0.25), 0.46, 0.86, [44, 10]);
    return (t) => {
      const s = t * D, ab = ss(t, 0.22, 0.38), mb = win(t, 0.44, 0.88);
      cpv.scale.z = 1 - ab; veins.forEach(m => { m.position.z = 1.0 * ab * (1 - mb) + 0.4 * mb; });
      setOp(memM, mb * 0.85); fl.forEach(f => f.update(s * (mb > 0.5 ? 0.4 : 1), 1));
    };
  },
};
