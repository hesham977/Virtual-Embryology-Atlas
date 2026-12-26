/* ---------- 220. Congenital lobar overinflation */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e29';

export default {
  id: 'lobaremph', look: 'real', title: 'Congenital lobar overinflation (lobar emphysema)', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 44, poster: 0.55,
  cam: [0.4, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 7.0, 0, 0, 0], [0.24, -1.6, 1.4, 4.0, -0.6, 0.6, 0], [0.5, 0.2, 0.6, 6.4, 0, 0, 0], [0.74, 0.4, 0.6, 7.0, 0, 0, 0], [1, 0.4, 0.6, 7.0, 0, 0, 0]]),
  steps: [
    [0, 'Cartilage holds the bronchi open', 'Rings and plates of cartilage form in the mesenchyme around the trachea and bronchi from the tenth week. They keep the airways open when pressure outside them rises during expiration.'],
    [0.24, 'A floppy lobar bronchus', 'In congenital lobar overinflation the cartilage of one lobar bronchus is deficient or soft, or the bronchus is compressed from outside, for example by a large vessel. During expiration the bronchus collapses, acting as a one-way valve.'],
    [0.5, 'Air is trapped', 'Air enters the lobe on inspiration but cannot leave, so the lobe overinflates with each breath. It compresses the neighbouring lobes, pushes the mediastinum to the other side and herniates across the midline. The left upper lobe is the most commonly affected, then the right middle lobe.'],
    [0.74, 'Presentation and treatment', 'Babies develop increasing breathlessness in the first weeks or months. The X-ray shows a hyperlucent lobe with lung markings still visible, which distinguishes it from a pneumothorax. Symptomatic infants need lobectomy; milder cases may be watched.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const trM = M(0xe8d0c0, { bump: 0.3 }), tr = tube([V(0, 2.4, 0), V(0, 1.2, 0)], 0.14, trM, 10); g.add(tr);
    const brL = tube([V(0, 1.2, 0), V(0.5, 0.9, 0), V(0.95, 0.6, 0)], 0.09, trM, 14), brR = tube([V(0, 1.2, 0), V(-0.6, 0.6, 0), V(-1.1, -0.2, 0)], 0.09, trM, 14); g.add(brL, brR);
    const rings = [...Array(4)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 6, 18), M(0xf4eee4, { fade: true })); const p = V(0.18 + 0.2 * i, 1.1 - 0.13 * i, 0); m.position.copy(p); m.lookAt(V(0.95, 0.6, 0).add(V(0.5, -0.3, 0))); g.add(m); return m; });
    const luM = M(0xe0a0a8, { bump: 0.6, op: 0.7, fade: true }), lu = ellip(luM, V(1.3, 0.6, 0), [0.75, 0.7, 0.7]); g.add(lu);
    const llM = M(0xd8909a, { bump: 0.6 }), ll = ellip(llM, V(1.35, -0.9, 0), [0.7, 0.7, 0.65]); g.add(ll);
    const rlM = M(0xd8909a, { bump: 0.6 }), rl = ellip(rlM, V(-1.3, -0.1, 0), [0.8, 1.5, 0.75]); g.add(rl);
    const ht = ellip(M(0x8e2830, { bump: 0.6 }), V(0.2, -0.9, 0.5), [0.55, 0.6, 0.5]); g.add(ht);
    const ain = new Flow(g, [V(0, 2.2, 0), V(0, 1.2, 0), V(0.5, 0.9, 0), V(1.2, 0.6, 0)], 12, 0xbfe6ff, 0.05, 0.7);
    S.lab('Cartilage plates of the bronchus', () => rings[1].position, 0.02, 0.24, [44, -20]);
    S.lab('Deficient cartilage: collapses in expiration', () => rings[2].position, 0.24, 0.5, [44, -20]);
    S.lab('Overinflated left upper lobe', () => lu.position, 0.5, 0.74, [44, -10]);
    S.lab('Mediastinum shifted', () => ht.position, 0.55, 0.74, [-44, 10]);
    S.lab('Lung markings still visible, unlike pneumothorax', () => lu.position, 0.76, 1, [44, -10]);
    return (t) => {
      const s = t * D, inf = ss(t, 0.44, 0.66) * (1 - 0.15 * ss(t, 0.9, 1));
      rings.forEach((m, i) => setOp(m.material, i >= 1 && i <= 2 ? 1 - 0.75 * ss(t, 0.24, 0.32) : 1));
      lu.scale.set(0.75 + 0.6 * inf, 0.7 + 0.45 * inf, 0.7 + 0.2 * inf); lu.position.set(1.3 - 0.45 * inf, 0.6 + 0.05 * inf, 0); setOp(luM, 0.7);
      ll.scale.set(0.7, 0.7 - 0.3 * inf, 0.65); ll.position.y = -0.9 - 0.25 * inf; ht.position.x = 0.2 - 0.6 * inf; rl.scale.x = 0.8 - 0.25 * inf; rl.position.x = -1.3 - 0.15 * inf;
      ain.update(s, ss(t, 0.3, 0.36));
    };
  },
};
