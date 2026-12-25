/* ---------- 145. Gut duplications and stenosis */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e26';

export default {
  id: 'gutdup', look: 'real', title: 'Recanalisation of the gut and duplication cysts', ch: 'Clinical embryology', sys: 'Digestive system', dur: 42, poster: 0.62,
  cam: [0.6, 1.2, 5.4, 0, 0, 0], view: keyCam([[0, 0.6, 1.2, 5.4, 0, 0, 0], [0.26, 3.6, 0.8, 3.2, 0, 0, 0], [0.5, 0.6, 1.4, 4.4, 0, 0, 0], [0.74, 1.6, 0.8, 4.4, 0.4, 0, 0], [1, 0.6, 1.2, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'A solid stage', 'In parts of the gut, especially the oesophagus and duodenum, the endodermal lining proliferates so much in weeks 5 and 6 that the lumen is temporarily filled. Vacuoles then appear and merge, restoring the lumen by about week 8.'],
    [0.26, 'Vacuoles that stay apart', 'If two lines of vacuoles form and do not merge with each other, a separate parallel channel may remain beside the main lumen.'],
    [0.5, 'Duplication cysts', 'Such enteric duplications are spherical or tubular structures attached to the gut wall, with smooth muscle and an intestinal lining. They are commonest in the ileum but can occur anywhere from the mouth to the anus, and may contain gastric mucosa.'],
    [0.74, 'Presentation', 'A duplication may present as an abdominal mass, cause obstruction or intussusception, or bleed and ulcerate if it contains acid-secreting gastric lining. Thoracic duplications may compress the airway. Treatment is surgical removal, often with the adjacent bowel.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const wallM = M(0xd8a088, { bump: 0.4, op: 0.45, fade: true, side: THREE.DoubleSide }), wall = tube([V(-2.2, 0, 0), V(0, 0, 0), V(2.2, 0, 0)], 0.6, wallM, 20); g.add(wall);
    const epM = M(0xf0c8b8, { bump: 0.6, fade: true }), ep = tube([V(-2.1, 0, 0), V(0, 0, 0), V(2.1, 0, 0)], 0.5, epM, 20); g.add(ep);
    const vac = [...Array(14)].map((_, i) => { const m = ellip(M(0x403030, { op: 0.9, fade: true }), V(-1.9 + i * 0.29, (i % 2 ? 0.18 : -0.18), 0.0), [0.12, 0.12, 0.12]); g.add(m); return m; });
    const cyM = M(0xd8a088, { bump: 0.5, coat: 0.6, fade: true }), cy = ellip(cyM, V(0.4, 0.95, 0.0), [0.6, 0.45, 0.45]); g.add(cy);
    S.lab('Solid stage: lumen filled', V(0, 0.5, 0.5), 0.02, 0.26, [44, -10]);
    S.lab('Vacuoles merge', V(-0.5, 0, 0.6), 0.14, 0.26, [-44, 10]);
    S.lab('Two separate channels', V(0, 0.2, 0.6), 0.28, 0.5, [44, -10]);
    S.lab('Duplication cyst on the gut wall', V(0.4, 1.3, 0.4), 0.52, 1, [44, -10]);
    return (t) => {
      const re = ss(t, 0.06, 0.24), dup = ss(t, 0.26, 0.4);
      setOp(epM, 1 - re); vac.forEach((m, i) => { const sep = dup * (i % 2 ? 1 : 0); m.position.y = (i % 2 ? 0.18 + 0.25 * sep : -0.18 + 0.1 * dup); const r = lerp(0.08, 0.17, re) * (i % 2 ? 1 - 0.4 * dup : 1); m.scale.set(r * 1.2, r * (i % 2 && dup > 0.5 ? 0.5 : 1), r); setOp(m.material, ss(t, 0.02, 0.08) * (1 - ss(t, 0.46, 0.52))); });
      setOp(cyM, ss(t, 0.48, 0.56)); cy.scale.setScalar(lerp(0.3, 0.6, ss(t, 0.5, 0.74)) / 0.6); cy.scale.set(cy.scale.x * 0.6, cy.scale.y * 0.45, cy.scale.z * 0.45);
    };
  },
};
