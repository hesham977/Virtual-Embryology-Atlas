/* ---------- 30. Neural crest */
import * as THREE from 'three';
import { Blobs, Flow, M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e16';

export default {
  id: 'neuralcrest', look: 'real', title: 'Neural crest: migration and derivatives', ch: 'General embryology', dur: 50, poster: 0.6,
  cam: [0.8, 0.6, 7.0, 0, 0, 0], view: keyCam([[0, 0.8, 0.6, 6.4, 0, 0.8, 0], [0.16, 1.6, 1.2, 6.8, 0, 0.5, 0], [0.36, -1.6, 0.8, 7.0, 0, 0.2, 0], [0.56, 1.8, 0.4, 7.2, 0, -0.3, 0], [0.74, 0.6, 0.4, 7.6, 0, -0.2, 0], [1, 1.4, 0.8, 7.4, 0, 0, 0]]),
  steps: [
    [0, 'Origin at the neural folds', 'Neural crest cells arise at the edges of the neural plate. As the neural tube closes, they lose their adhesions, become migratory and leave the dorsal tube. Because they give rise to so many tissues they are sometimes called the fourth germ layer.'],
    [0.14, 'Dorsolateral pathway', 'Cells moving under the surface ectoderm become melanocytes, the pigment cells of the skin and hair.'],
    [0.3, 'Ventral pathway: ganglia', 'Cells moving ventrally through the front of each somite form the dorsal root ganglia, the sympathetic chain ganglia beside the aorta, and Schwann cells that wrap peripheral axons.'],
    [0.48, 'Further ventral: adrenal medulla and gut', 'Some reach the adrenal gland and form its medulla, chromaffin cells that act as modified sympathetic neurons. Vagal and sacral crest cells colonize the gut wall and form the enteric ganglia of the myenteric and submucosal plexuses.'],
    [0.66, 'Cranial neural crest', 'In the head, crest cells form most of the bones and connective tissue of the face and skull, the odontoblasts of the teeth, the cranial nerve ganglia, and the conotruncal septum of the heart.'],
    [0.8, 'Neurocristopathies', 'Hirschsprung disease: crest cells fail to reach the distal colon, which has no ganglia and stays contracted. Neuroblastoma arises from crest cells of the adrenal medulla. DiGeorge syndrome and Waardenburg syndrome, with pigment and hearing defects, also reflect faulty crest cells.'],
  ],
  build(S) {
    const g = S.root, D = 50, EC = 0x4f8de8, NT = 0x7b57d6, SOM = 0xe0524c, CR = 0x37b877;
    const mat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.5, bump: 0.25 }), B = new Blobs(72, mat, 3.0); g.add(B.mc);
    const ao = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.9, 24), M(0xd8434f)); m.rotation.x = Math.PI / 2; m.position.set(s * 0.35, -0.85, 0); g.add(m); return m; });
    const noto = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.92, 20), M(0xd2479a)); noto.rotation.x = Math.PI / 2; noto.position.set(0, -0.15, 0); g.add(noto);
    const dest = (p, r, c) => { const m = ellip(M(c, { fade: true }), p, r); g.add(m); return m; };
    const melan = []; for (let i = 0; i < 9; i++) { const a = -1.1 + i * 0.27; melan.push(dest(V(Math.sin(a) * 1.95, 0.35 + Math.cos(a) * 1.7, 0.42), [0.05, 0.05, 0.03], 0x3a2418)); }
    const drg = [-1, 1].map(s => dest(V(s * 0.95, 0.35, 0), [0.2, 0.24, 0.3], CR));
    const sym = [-1, 1].map(s => dest(V(s * 0.75, -0.75, 0), [0.14, 0.14, 0.22], 0x2f9e78));
    const adr = dest(V(-1.05, -1.4, 0), [0.24, 0.2, 0.28], 0xb5893a);
    const ent = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ent.push(dest(V(Math.cos(a) * 0.36, -2.05 + Math.sin(a) * 0.36, 0.42), [0.05, 0.05, 0.03], 0x1f7a52)); }
    const P0 = V(0, 1.12, 0.2);
    const flows = [
      new Flow(g, [P0, V(0.5, 1.3, 0.3), V(1.2, 1.25, 0.35), V(1.7, 0.8, 0.38)], 14, CR, 0.05, 0.4),
      new Flow(g, [P0, V(-0.5, 1.3, 0.3), V(-1.2, 1.25, 0.35), V(-1.7, 0.8, 0.38)], 14, CR, 0.05, 0.4),
      new Flow(g, [P0, V(0.35, 0.95, 0.3), V(0.7, 0.6, 0.3), V(0.95, 0.35, 0.3)], 12, CR, 0.05, 0.4),
      new Flow(g, [P0, V(-0.35, 0.95, 0.3), V(-0.7, 0.6, 0.3), V(-0.95, 0.35, 0.3)], 12, CR, 0.05, 0.4),
      new Flow(g, [P0, V(0.4, 0.8, 0.3), V(0.6, 0.0, 0.3), V(0.75, -0.75, 0.3)], 12, CR, 0.05, 0.4),
      new Flow(g, [P0, V(-0.4, 0.8, 0.3), V(-0.6, 0.0, 0.3), V(-0.75, -0.75, 0.3)], 12, CR, 0.05, 0.4),
      new Flow(g, [P0, V(-0.45, 0.8, 0.35), V(-0.8, -0.2, 0.35), V(-1.05, -1.4, 0.35)], 12, CR, 0.05, 0.4),
      new Flow(g, [P0, V(0.45, 0.8, 0.4), V(0.7, -0.4, 0.42), V(0.4, -1.55, 0.42), V(0.0, -1.7, 0.44)], 14, CR, 0.05, 0.4),
    ];
    S.lab('Neural crest cells', V(0, 1.2, 0.4), 0.02, 0.3, [30, -30]);
    S.lab('Neural tube', V(-0.3, 0.6, 0.4), 0.02, 0.3, [-40, -10]);
    S.lab('Surface ectoderm', V(-1.4, 1.5, 0.4), 0.02, 0.3, [-40, -20]);
    S.lab('Somite', V(1.2, 0.05, 0.4), 0.02, 0.3, [40, 10]);
    S.lab('Notochord', V(0, -0.15, 0.48), 0.03, 0.3, [30, 20]);
    S.lab('Dorsal aortae', V(0.35, -0.85, 0.48), 0.03, 0.3, [40, 20]);
    S.lab('Gut tube', V(0, -2.05, 0.45), 0.03, 0.46, [36, 20]);
    S.lab('Melanocytes', () => melan[7].position, 0.2, 0.8, [40, -20]);
    S.lab('Dorsal root ganglion', () => drg[1].position, 0.36, 0.8, [40, -10]);
    S.lab('Sympathetic chain ganglion', () => sym[1].position, 0.4, 0.8, [40, 10]);
    S.lab('Adrenal medulla', () => adr.position, 0.52, 0.8, [-40, 10]);
    S.lab('Enteric ganglia', () => ent[1].position, 0.56, 0.8, [40, 20]);
    S.lab('Hirschsprung: no enteric ganglia', V(0.35, -2.05, 0.45), 0.84, 1, [40, 20]);
    S.lab('Neuroblastoma (adrenal medulla)', () => adr.position, 0.86, 1, [-40, 10]);
    let built = false;
    return (t) => {
      const s = t * D;
      if (!built) {
        built = true; B.begin();
        for (let z of [-0.3, 0, 0.3]) {
          // surface ectoderm arch, mesenchyme, neural tube, somites, gut
          for (let i = 0; i <= 14; i++) { const a = -1.35 + i * 2.7 / 14; B.add(V(Math.sin(a) * 2.05, 0.35 + Math.cos(a) * 1.85, z), [0.18, 0.18, 0.2], EC); }
          for (const s2 of [-1, 1]) { B.add(V(s2 * 1.1, 0.05, z), [0.42, 0.5, 0.2], SOM); B.add(V(s2 * 1.45, -1.0, z), [0.42, 0.65, 0.2], 0xf0b7a0); }
          B.add(V(0, 0.55, z), [0.42, 0.55, 0.2], NT);
          B.add(V(0, -2.05, z), [0.42, 0.42, 0.2], 0xf2be45);
        }
        B.add(V(0, 0.55, 0), [0.1, 0.28, 0.6], 0, -2.2);   // lumen of the neural tube
        B.add(V(0, -2.05, 0), [0.17, 0.17, 0.6], 0, -2.2);  // gut lumen
        B.end();
      }
      flows[0].update(s, win(t, 0.12, 0.3)); flows[1].update(s, win(t, 0.12, 0.3));
      flows[2].update(s, win(t, 0.28, 0.44)); flows[3].update(s, win(t, 0.28, 0.44)); flows[4].update(s, win(t, 0.3, 0.48)); flows[5].update(s, win(t, 0.3, 0.48));
      flows[6].update(s, win(t, 0.46, 0.62)); flows[7].update(s, win(t, 0.48, 0.64));
      melan.forEach((m, i) => setOp(m.material, ss(t, 0.2 + i * 0.008, 0.26 + i * 0.008)));
      drg.forEach(m => { const k = ss(t, 0.32, 0.42); m.scale.set(0.2 * k + 0.001, 0.24 * k + 0.001, 0.3 * k + 0.001); setOp(m.material, k); });
      sym.forEach(m => { const k = ss(t, 0.36, 0.46); m.scale.set(0.14 * k + 0.001, 0.14 * k + 0.001, 0.22 * k + 0.001); setOp(m.material, k); });
      { const k = ss(t, 0.52, 0.6); adr.scale.set(0.24 * k + 0.001, 0.2 * k + 0.001, 0.28 * k + 0.001); setOp(adr.material, k); }
      ent.forEach((m, i) => setOp(m.material, ss(t, 0.54 + i * 0.006, 0.6 + i * 0.006) * (t > 0.84 ? 1 - ss(t, 0.84, 0.88) : 1)));
    };
  },
};
