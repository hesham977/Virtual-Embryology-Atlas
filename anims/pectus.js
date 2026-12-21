/* ---------- 210. Sternum development and pectus excavatum */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e15';

export default {
  id: 'pectus', look: 'real', title: 'Development of the sternum and ribs: pectus excavatum and carinatum', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [2.6, 0.4, 4.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 5.0, 0, 0.2, 0], [0.24, 0.4, 0.6, 4.6, 0, 0.2, 0], [0.5, 3.6, 0.4, 2.6, 0, 0.2, 0], [0.74, 3.6, 0.4, 2.6, 0, 0.2, 0], [1, 2.6, 0.4, 4.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Ribs and sternal bars', 'Ribs grow from the costal processes of the thoracic vertebrae, derived from sclerotome. The sternum forms separately from a pair of mesenchymal sternal bars in the ventral body wall, which meet the ends of the ribs.'],
    [0.24, 'Fusion in the midline', 'The sternal bars fuse in the midline from head to tail between weeks 7 and 10, forming the manubrium, the body segments and the xiphoid process, which ossify later from several centres. Incomplete fusion leaves a sternal cleft or a foramen in the sternum.'],
    [0.5, 'Pectus excavatum', 'In pectus excavatum, the commonest chest wall deformity, overgrowth of the costal cartilages pushes the lower sternum inward, forming a funnel chest. It often becomes more marked during adolescent growth and is associated with Marfan syndrome. Severe cases compress the heart and lungs.'],
    [0.74, 'Pectus carinatum', 'In pectus carinatum the sternum protrudes forward, a pigeon chest. Both deformities may be treated with bracing, or surgically, for example by placing a curved bar behind the sternum to lift it.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const bone = M(0xeadfcf, { rough: 0.5, bump: 0.4 }), cart = M(0x9ab8d8, { coat: 1, rough: 0.3 });
    const ribs = []; for (let i = 0; i < 7; i++) for (const sd of [-1, 1]) { const y = 1.2 - i * 0.32, w = 0.9 + 0.1 * Math.sin(i * 0.5); const m = tube([V(sd * 0.05, y + 0.15, -0.9), V(sd * w, y, -0.4), V(sd * w * 0.95, y - 0.1, 0.25)], 0.05, bone, 16); g.add(m); const c = tube([V(sd * w * 0.95, y - 0.1, 0.25), V(sd * 0.3, y - 0.15, 0.55), V(sd * 0.12, y - 0.15, 0.6)], 0.045, cart, 10); g.add(c); ribs.push(c); }
    const bars = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 0.1), M(0x9ab8d8, { coat: 1 })); m.position.set(sd * 0.35, 0.2, 0.6); g.add(m); return m; });
    const stM = M(0xeadfcf, { rough: 0.5, bump: 0.4, fade: true }), st = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.2, 0.1, 1, 20, 1), stM); st.position.set(0, 0.2, 0.62); g.add(st);
    const base = st.geometry.attributes.position.array.slice();
    S.lab('Sternal bars', V(0.4, 0.8, 0.7), 0.02, 0.24, [44, -10]);
    S.lab('Sternum fused in the midline', V(0.15, 0.6, 0.7), 0.26, 0.5, [44, -10]);
    S.lab('Lower sternum sunk inward', V(0.15, -0.4, 0.5), 0.52, 0.74, [44, 10]);
    S.lab('Sternum protrudes forward', V(0.15, -0.4, 0.8), 0.76, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const f = ss(t, 0.24, 0.4); bars.forEach((m, i) => { m.position.x = (i ? 1 : -1) * lerp(0.35, 0.0, f); m.visible = f < 0.95; }); setOp(stM, ss(t, 0.36, 0.42));
      const dep = win(t, 0.5, 0.74) - win(t, 0.74, 1) * 0.8, key = Math.round(dep * 30);
      if (key !== last) { last = key; const p = st.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = base[i * 3 + 1]; p.setZ(i, base[i * 3 + 2] - 0.45 * dep * Math.exp(-(((y + 0.6) / 0.45) ** 2))); } p.needsUpdate = true; }
    };
  },
};
