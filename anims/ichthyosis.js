/* ---------- 290. Congenital ichthyosis and the collodion baby */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'ichthyosis', look: 'real', title: 'Congenital ichthyosis and the collodion baby', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.6,
  cam: [2.6, 1.0, 3.6, 0, 0.2, 0], view: keyCam([[0, 2.6, 1.0, 3.6, 0, 0.2, 0], [0.24, 2.0, 0.8, 2.6, 0, 0.3, 0], [0.5, 2.6, 1.6, 3.0, 0, 0.3, 0], [0.74, 2.6, 1.0, 3.4, 0, 0.2, 0], [1, 2.6, 1.0, 3.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Building the skin barrier', 'In the third trimester the epidermis builds its permeability barrier. Keratinocytes in the granular layer make lamellar bodies full of lipids, and the outer cells flatten into a cornified envelope cross-linked by transglutaminase 1, embedded in lipid layers like bricks in mortar.'],
    [0.24, 'Shedding in balance', 'Normally the cornified cells are shed invisibly from the surface as fast as they are formed, because proteases break down the attachments between them.'],
    [0.5, 'Too much scale', 'In the congenital ichthyoses, mutations in barrier genes such as TGM1, ABCA12 or ALOX12B disturb this balance and the cornified layer builds up as scale. A collodion baby is born encased in a shiny, tight membrane like cling film, which cracks and peels over the first weeks. Harlequin ichthyosis, from severe ABCA12 mutations, produces thick plates with deep fissures.'],
    [0.74, 'Neonatal risks and care', 'The defective barrier allows heat and water loss, so babies risk dehydration, hypernatraemia, hypothermia and infection; the tight membrane can evert the eyelids and lips. They are nursed in a humidified incubator with frequent emollients. Later, many develop lifelong scaling, lamellar ichthyosis or congenital ichthyosiform erythroderma, treated with moisturisers and keratolytics or retinoids.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const de = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 2), M(0xe8b8a8, { bump: 0.6 })); de.position.y = -0.4; g.add(de);
    const ly = [0xf0c8b8, 0xe8b8a0, 0xd8a890].map((c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 2), skinMat({ c })); m.position.y = -0.1 + 0.1 * i; g.add(m); return m; });
    const lb = dots(g, 50, M(0xf8e080, { em: 0xa08020, emI: 0.4 }), (i, t) => [V(-1.4 + 2.8 * R(i), 0.1 + 0.03 * Math.sin(i), -0.9 + 1.8 * R(i + 6)), 0.025 * win(t, 0.0, 0.5)]);
    const scM = M(0xf0e8d8, { bump: 1.4, rough: 0.6 }), N = 60;
    const sc = [...Array(N)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.3), scM); m.position.set(-1.35 + (i % 10) * 0.3, 0.22, -0.85 + Math.floor(i / 10) * 0.33); m.rotation.y = R(i) * 0.4; g.add(m); return m; });
    const clM = M(0xfaf4e8, { coat: 1, coatR: 0.03, rough: 0.1, op: 0.8, fade: true }), cl = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.06, 2.02), clM); cl.position.y = 0.3; g.add(cl);
    const fis = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 2.0), M(0xb03040, {})); m.position.set(-1.0 + 0.5 * i, 0.3, 0); m.rotation.y = 0.3 * R(i); g.add(m); return m; });
    S.lab('Lamellar bodies release barrier lipids', V(0.3, 0.12, 0.9), 0.02, 0.24, [44, -10]);
    S.lab('Cornified cells shed in balance', V(-0.6, 0.24, 0.9), 0.24, 0.5, [-44, -10]);
    S.lab('Collodion membrane', V(0.4, 0.32, 1.0), 0.52, 0.7, [44, -10]);
    S.lab('Cracks and peels: water and heat loss', V(0.0, 0.32, 1.0), 0.7, 1, [44, 10]);
    return (t) => {
      const s = t * D; lb.set(t); const shed = win(t, 0.24, 0.5);
      sc.forEach((m, i) => { const u = ((i / N) + s * 0.1) % 1; m.position.y = 0.22 + (shed > 0.1 ? 0.8 * u * shed : 0) + 0.12 * ss(t, 0.5, 0.6) * (i % 3) * 0.3; m.visible = t > 0.2; });
      setOp(clM, 0.8 * ss(t, 0.52, 0.6) * (1 - 0.5 * ss(t, 0.74, 0.9))); fis.forEach(m => m.visible = t > 0.7); fis.forEach(m => m.scale.x = 1 + 3 * ss(t, 0.7, 0.85));
    };
  },
};
