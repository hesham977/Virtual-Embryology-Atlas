/* ---------- 247. Pancreas divisum */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e18';

export default {
  id: 'pdivisum', look: 'real', title: 'Pancreas divisum', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.6, 0.8, 6.4, 0.4, 0, 0], view: keyCam([[0, 0.6, 0.8, 6.4, 0.4, 0, 0], [0.24, -0.6, 0.8, 4.4, -0.4, -0.2, 0], [0.5, 0.6, 0.8, 5.8, 0.4, 0, 0], [0.74, -1.0, 0.4, 4.2, -0.8, 0.0, 0], [1, 0.6, 0.8, 6.4, 0.4, 0, 0]]),
  steps: [
    [0, 'Two pancreatic buds', 'The pancreas develops from a dorsal bud and a ventral bud of the duodenum. When the duodenum rotates, the ventral bud swings behind it and fuses with the dorsal bud in the seventh week: the ventral bud forms the lower head and uncinate process, the dorsal bud the rest.'],
    [0.24, 'Normal fusion of the ducts', 'The ducts normally join. The main pancreatic duct forms from the ventral duct plus the distal part of the dorsal duct, and drains with the common bile duct at the major duodenal papilla. The proximal dorsal duct may persist as the accessory duct, opening at the minor papilla.'],
    [0.5, 'Failure of duct fusion', 'In pancreas divisum, found in up to 10 percent of people, the two duct systems never join. Most of the pancreas, the body, tail and upper head, drains through the small accessory duct and minor papilla, while only the ventral part drains through the major papilla.'],
    [0.74, 'Clinical significance', 'Most people with pancreas divisum have no symptoms. In a few, the minor papilla is too narrow for the volume of secretion, and pressure in the dorsal duct may contribute to recurrent acute or chronic pancreatitis. MRCP shows the separate ducts; endoscopic sphincterotomy of the minor papilla may help selected patients.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const duM = M(0xd8a090, { bump: 0.6, op: 0.75, fade: true }), du = tube([V(-0.6, 1.6, 0), V(-1.3, 1.0, 0.1), V(-1.5, 0.0, 0.1), V(-1.2, -1.0, 0.1), V(0.0, -1.4, 0.0), V(1.0, -1.1, 0)], 0.32, duM, 60); g.add(du);
    const pnM = M(0xe8c080, { bump: 1.0, op: 0.55, fade: true }), pn = tube([V(-1.0, -0.4, -0.1), V(-0.3, 0.2, -0.2), V(0.8, 0.5, -0.2), V(2.0, 0.9, -0.2)], 0.38, pnM, 40); g.add(pn);
    const unc = ellip(pnM, V(-0.8, -0.7, -0.1), [0.35, 0.35, 0.3]); g.add(unc);
    const cbM = M(0x50a060, { bump: 0.3 }), cb = tube([V(-0.5, 2.0, 0.2), V(-0.8, 0.6, 0.15), V(-1.15, -0.35, 0.15)], 0.06, cbM, 20); g.add(cb);
    const dM = M(0xf0e070, { em: 0x908020, emI: 0.3, fade: true });
    const dorsal = tube([V(2.0, 0.9, -0.15), V(0.8, 0.5, -0.15), V(-0.3, 0.25, -0.1), V(-0.9, 0.35, 0.05), V(-1.25, 0.45, 0.15)], 0.045, dM, 40); g.add(dorsal);
    const vM = M(0xf0e070, { em: 0x908020, emI: 0.3 }), ventral = tube([V(-0.6, -0.8, -0.1), V(-0.9, -0.5, 0.05), V(-1.15, -0.35, 0.15)], 0.045, vM, 20); g.add(ventral);
    const jM = M(0xf0e070, { em: 0x908020, emI: 0.3, fade: true }), join = tube([V(-0.3, 0.25, -0.1), V(-0.6, -0.2, -0.05), V(-0.9, -0.5, 0.05)], 0.045, jM, 20); g.add(join);
    const pap = [V(-1.25, 0.45, 0.15), V(-1.17, -0.35, 0.15)].map((p, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(i ? 0.07 : 0.045, 0.02, 8, 20), M(0xc05050, { em: 0x802020, emI: 0.3 })); m.position.copy(p); m.rotation.y = Math.PI / 2; g.add(m); return m; });
    const fl = new Flow(g, [V(2.0, 0.9, -0.15), V(0.8, 0.5, -0.15), V(-0.3, 0.25, -0.1), V(-0.6, -0.2, -0.05), V(-0.9, -0.5, 0.05), V(-1.15, -0.35, 0.15)], 18, 0xffe080, 0.035, 0.5);
    const fl2 = new Flow(g, [V(2.0, 0.9, -0.15), V(0.8, 0.5, -0.15), V(-0.3, 0.25, -0.1), V(-0.9, 0.35, 0.05), V(-1.25, 0.45, 0.15)], 18, 0xffe080, 0.035, 0.5);
    S.lab('Dorsal pancreatic duct', V(0.8, 0.5, -0.1), 0.02, 0.24, [44, -10]);
    S.lab('Ventral duct joins the bile duct', V(-0.9, -0.5, 0.05), 0.02, 0.24, [-44, 10]);
    S.lab('Main duct to the major papilla', () => pap[1].position, 0.26, 0.5, [-44, 10]);
    S.lab('Accessory duct to the minor papilla', () => pap[0].position, 0.3, 0.5, [-44, -10]);
    S.lab('Ducts never join: most drains via the minor papilla', () => pap[0].position, 0.52, 1, [-44, -10]);
    return (t) => {
      const s = t * D, div = ss(t, 0.5, 0.58); setOp(jM, ss(t, 0.18, 0.26) * (1 - div)); setOp(dM, 1); setOp(duM, 0.75); setOp(pnM, 0.55);
      fl.update(s, win(t, 0.26, 0.5)); fl2.update(s, ss(t, 0.54, 0.6)); pap[0].scale.setScalar(1 + 0.3 * ss(t, 0.76, 0.84) * Math.sin(s * 3) ** 2);
    };
  },
};
