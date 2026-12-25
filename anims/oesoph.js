/* ---------- 146. The oesophagus: lengthening, stenosis and hiatus hernia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, reTube } from '../anim.js?v=e26';

export default {
  id: 'oesoph', look: 'real', title: 'Development of the oesophagus: stenosis and congenital hiatus hernia', ch: 'Clinical embryology', sys: 'Digestive system', dur: 42, poster: 0.62,
  cam: [2.6, 0.2, 5.6, 0, 0, 0], view: keyCam([[0, 2.6, 0.2, 5.6, 0, 0, 0], [0.26, 2.4, 0.6, 4.4, 0, 0.4, 0], [0.5, 2.4, 0.2, 4.0, 0, 0.6, 0], [0.74, 2.6, -0.4, 4.0, 0, -0.8, 0], [1, 2.6, 0.2, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'Separation from the trachea', 'The oesophagus is the part of the foregut behind the tracheo-oesophageal septum. At first it is short, but it lengthens rapidly as the heart and lungs descend, reaching its final relative length by week 7.'],
    [0.26, 'Its muscle coat', 'The striated muscle of the upper third comes from the mesenchyme of the caudal pharyngeal arches and is supplied by the vagus; the smooth muscle of the lower third comes from splanchnic mesoderm and is supplied by the vagal autonomic plexus.'],
    [0.5, 'Oesophageal stenosis', 'If recanalisation after the solid epithelial stage is incomplete, or blood supply to a segment is poor, a narrowed segment remains, usually in the lower third. Babies present with vomiting once solid food is introduced.'],
    [0.74, 'Short oesophagus and hiatus hernia', 'If the oesophagus fails to lengthen enough, part of the stomach is held up through the oesophageal hiatus into the thorax, a congenital hiatus hernia, causing reflux and vomiting in infancy.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const tr = tube([V(0, 2.4, 0.4), V(0, 0.6, 0.4)], 0.14, M(0xeadfcf, { rough: 0.5 }), 10); g.add(tr);
    const oM = M(0xd89a8a, { bump: 0.4 }), oe = new THREE.Mesh(new THREE.BufferGeometry(), oM); g.add(oe);
    const stM = M(0xd8a088, { bump: 0.5 }), sto = ellip(stM, V(0.4, -1.4, 0), [0.6, 0.45, 0.4]); g.add(sto);
    const di = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.08, 40, 1, false), M(0xb04a4e, { bump: 0.5, op: 0.8, fade: true })); di.position.y = -0.8; g.add(di);
    const skM = M(0xb04a4e, { bump: 0.4, fade: true }), sk = tube([V(0.03, 2.3, 0.0), V(0.03, 1.0, 0.0)], 0.13, skM, 10); g.add(sk);
    S.lab('Trachea', V(0, 1.8, 0.6), 0.02, 0.26, [44, -10]);
    S.lab('Oesophagus lengthens', V(0, 0.4, 0.2), 0.02, 0.26, [-44, 0]);
    S.lab('Striated muscle (upper third)', V(0.1, 1.8, 0.1), 0.28, 0.5, [-44, -10]);
    S.lab('Stenotic segment', V(0, -0.3, 0.2), 0.52, 0.74, [44, 0]);
    S.lab('Stomach pulled above the diaphragm', V(0.3, -0.5, 0.3), 0.76, 1, [44, -10]);
    S.lab('Diaphragm', V(1.2, -0.8, 0.3), 0.02, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const len = ss(t, 0.02, 0.24), sten = win(t, 0.5, 0.74), hh = ss(t, 0.74, 0.86);
      const key = Math.round(t * 300); if (key !== last) { last = key; const top = 2.4, bot = lerp(0.6, -1.1, len) + 0.9 * hh; const pts = []; for (let i = 0; i <= 20; i++) pts.push(V(0, lerp(top, bot, i / 20), 0)); oe.geometry.dispose(); oe.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.12, 12, false); const pa = oe.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i), f = 1 - 0.6 * sten * Math.exp(-(((y + 0.3) / 0.2) ** 2)); pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); } pa.needsUpdate = true; }
      sto.position.y = lerp(lerp(-0.95, -1.4, len), -0.35, hh); setOp(skM, win(t, 0.26, 0.5));
    };
  },
};
