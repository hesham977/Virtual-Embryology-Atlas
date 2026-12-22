/* ---------- 138. Body cavities and serous membranes */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e17';

export default {
  id: 'serous', look: 'real', title: 'Dividing the body cavity: pericardial, pleural and peritoneal cavities', ch: 'General embryology', sys: 'Early development', dur: 46, poster: 0.7,
  cam: [0.4, 0.4, 7.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 7.4, 0, 0, 0], [0.22, 2.4, 1.2, 6.2, 0, 0.6, 0], [0.44, 0.4, 2.2, 5.6, 0, 0.8, 0], [0.66, 2.0, 0.2, 6.0, 0, 0, 0], [1, 0.4, 0.4, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'One intraembryonic coelom', 'The intraembryonic coelom forms in the lateral plate mesoderm and, after folding, becomes a single horseshoe-shaped cavity: the pericardial cavity in front, connected by two pericardioperitoneal canals to the peritoneal cavity below.'],
    [0.22, 'Serous membranes', 'Each cavity is lined by a serous membrane from splanchnic and somatic mesoderm: a visceral layer covering the organs and a parietal layer lining the wall. The septum transversum partly separates the pericardial from the peritoneal cavity.'],
    [0.44, 'Pleuropericardial folds', 'As the lung buds grow into the pericardioperitoneal canals, which become the pleural cavities, pleuropericardial folds carrying the phrenic nerves and common cardinal veins grow medially and fuse, forming the fibrous pericardium.'],
    [0.66, 'Pleuroperitoneal membranes', 'Below, pleuroperitoneal membranes close the canals from the peritoneal cavity, usually by week 7, the left side last. Together with the septum transversum they form much of the diaphragm.'],
    [0.84, 'Clinical points', 'A pleuroperitoneal opening that fails to close, more often on the left, is the cause of a posterolateral (Bochdalek) diaphragmatic hernia. A defect of the pleuropericardial membrane is a rare cause of congenital absence of the pericardium.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const pcM = M(0xd88a8a, { op: 0.45, fade: true, side: THREE.DoubleSide }), pc = ellip(pcM, V(0, 1.3, 0.3), [1.0, 0.7, 0.6]); g.add(pc);
    const peM = M(0xe0b08a, { op: 0.4, fade: true, side: THREE.DoubleSide }), pe = ellip(peM, V(0, -1.3, 0.1), [1.3, 1.1, 0.7]); g.add(pe);
    const plM = M(0x9ab8d8, { op: 0.45, fade: true, side: THREE.DoubleSide }), pl = [-1, 1].map(sd => { const m = ellip(plM, V(sd * 0.9, 0.6, -0.1), [0.35, 0.9, 0.45]); g.add(m); return m; });
    const heart = ellip(M(0x8e2430, { bump: 0.5, coat: 1 }), V(0, 1.25, 0.35), [0.5, 0.45, 0.4]); g.add(heart);
    const lung = [-1, 1].map(sd => { const m = ellip(M(0xd89aa0, { bump: 0.8 }), V(sd * 0.9, 0.6, -0.1), [0.08, 0.15, 0.1]); g.add(m); return m; });
    const stM = M(0xc89a70, { bump: 0.5 }), st = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 1.2), stM); st.position.set(0, 0.25, 0.2); g.add(st);
    const ppM = M(0xe8d0c0, { bump: 0.3, fade: true, side: THREE.DoubleSide }), pp = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), ppM); m.position.set(sd * 0.7, 1.2, 0.2); m.rotation.y = Math.PI / 2; g.add(m); return m; });
    const pmM = M(0xe8c8a8, { bump: 0.3, fade: true }), pm = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.9), pmM); m.position.set(sd * 0.9, 0.22, -0.3); g.add(m); return m; });
    S.lab('Pericardial cavity', V(0.6, 1.5, 0.6), 0.02, 0.44, [44, -10]);
    S.lab('Pericardioperitoneal canals', V(0.9, 0.7, 0.2), 0.02, 0.44, [44, 0]);
    S.lab('Peritoneal cavity', V(0.9, -1.4, 0.6), 0.02, 1, [44, 10]);
    S.lab('Septum transversum', V(0.6, 0.25, 0.8), 0.22, 0.66, [44, 10]);
    S.lab('Pleuropericardial folds', V(-0.7, 1.4, 0.3), 0.46, 0.66, [-44, -10]);
    S.lab('Pleural cavities with lungs', V(-0.9, 0.6, 0.2), 0.46, 1, [-44, 10]);
    S.lab('Pleuroperitoneal membranes', V(0.9, 0.22, -0.2), 0.68, 1, [44, 0]);
    return (t) => {
      const lg = ss(t, 0.44, 0.62), pf = ss(t, 0.46, 0.6), pmc = ss(t, 0.66, 0.78);
      lung.forEach(m => m.scale.set(lerp(0.08, 0.32, lg), lerp(0.15, 0.8, lg), lerp(0.1, 0.4, lg)));
      pl.forEach(m => m.scale.set(lerp(0.3, 0.4, lg), lerp(0.6, 0.9, lg), 0.45)); setOp(plM, 0.45);
      setOp(ppM, ss(t, 0.44, 0.5)); pp.forEach((m, i) => { m.position.x = (i ? 1 : -1) * lerp(0.75, 0.55, pf); });
      setOp(pmM, ss(t, 0.66, 0.7)); pm.forEach((m, i) => { m.scale.x = lerp(0.3, 1, pmc); m.visible = t > 0.65 && !(i === 0 && win(t, 0.84, 1) > 0.5); });
      setOp(pcM, 0.45); setOp(peM, 0.4); stM.opacity = 1;
    };
  },
};
