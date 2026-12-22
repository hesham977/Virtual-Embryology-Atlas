/* ---------- 124. Development of the skin and melanocytes */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, SPHs, tube } from '../anim.js?v=e20';
import { skinBlock, dots, R } from './_kit.js?v=e20';

export default {
  id: 'skin', look: 'real', title: 'Development of the skin: epidermis, dermis and melanocytes', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [2.6, 1.2, 4.6, 0, 0, 0], view: keyCam([[0, 2.6, 1.4, 4.6, 0, 0.4, 0], [0.22, 2.0, 0.8, 4.0, 0, 0.4, 0], [0.42, 2.8, 0.6, 3.8, 0, 0.2, 0], [0.62, 1.6, 0.6, 4.2, 0, 0, 0], [0.82, 2.6, 1.2, 4.8, 0, 0, 0], [1, 2.6, 1.2, 4.6, 0, 0, 0]]),
  steps: [
    [0, 'Two origins', 'The epidermis develops from surface ectoderm, and the dermis from mesenchyme: from dermomyotomes in the back, lateral plate mesoderm in the body wall and limbs, and neural crest in the face.'],
    [0.22, 'Layers of the epidermis', 'At first the ectoderm is a single layer covered by a periderm. Proliferation of the basal layer produces intermediate layers, and by about week 21 the epidermis has its definitive layers, with keratinisation beginning. Shed periderm cells and sebum form the vernix caseosa.'],
    [0.42, 'Melanocytes from the neural crest', 'Melanoblasts migrate from the neural crest into the dermis and then the basal layer of the epidermis, where they become melanocytes and transfer melanin granules to the surrounding keratinocytes.'],
    [0.62, 'Disorders of pigment', 'In albinism, melanocytes are present but cannot make melanin, so the skin, hair and eyes lack pigment. In piebaldism, melanoblasts fail to migrate to some areas, leaving white patches and a white forelock.'],
    [0.82, 'Disorders of keratinisation', 'In the ichthyoses, abnormal keratinisation produces dry, scaly skin; the severe forms appear at birth, such as the collodion baby encased in a shiny membrane. Ridges on the fingertips form during the third and fourth months and are unique to each person.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const K = skinBlock(g, { w: 4, d: 2 }), L = K.layers, Mt = K.mats;
    [Mt.spM, Mt.grM, Mt.coM, Mt.khM].forEach(m => { m.transparent = true; m.depthWrite = true; });
    const pdM = M(0xcfe4f0, { op: 0.7, fade: true, coat: 0.6 }), pd = dots(g, 300, pdM, (i) => { const x = -1.95 + (i % 30) * 0.135, z = -0.95 + Math.floor(i / 30) * 0.21; return [V(x, 0.36, z), [0.075, 0.025, 0.1]]; });
    const melM = M(0x4a2a1a, { bump: 0.3, fade: true }), N = 9, mel = []; for (let i = 0; i < N; i++) { const c = new THREE.Group(); c.add(ellip(melM, V(), [0.06, 0.05, 0.06])); for (let k = 0; k < 4; k++) { const a = k * 1.57 + i; c.add(tube([V(0, 0, 0), V(0.08 * Math.cos(a), 0.12, 0.08 * Math.sin(a)), V(0.12 * Math.cos(a), 0.22, 0.12 * Math.sin(a))], 0.01, melM, 8)); } g.add(c); mel.push(c); }
    const grM = M(0x3a2010, { fade: true }), gr = dots(g, 200, grM, (i) => { const x = -1.9 + (i % 25) * 0.155, z = -0.9 + Math.floor(i / 25) * 0.24; return [V(x, K.top(x, z) + 0.14 + 0.05 * R(i), z), 0.018]; });
    S.lab('Surface ectoderm: epidermis', V(1.9, 0.3, 1.0), 0.0, 0.22, [44, -10]);
    S.lab('Mesenchyme: dermis', V(1.9, -0.6, 1.0), 0.0, 0.22, [44, 10]);
    S.lab('Periderm', V(1.7, 0.36, 1.0), 0.02, 0.22, [44, -20]);
    S.lab('Keratinised layer', V(1.8, 0.52, 1.0), 0.26, 0.42, [44, -10]);
    S.lab('Melanoblasts from the neural crest', () => mel[2].position, 0.44, 0.62, [-44, 10]);
    S.lab('No melanin: albinism', V(0, 0.3, 1.0), 0.64, 0.82, [44, -10]);
    return (t) => {
      const ly = ss(t, 0.22, 0.36), mg = ss(t, 0.44, 0.56), alb = win(t, 0.62, 0.82), ich = ss(t, 0.82, 0.9);
      Mt.spM.opacity = Mt.grM.opacity = Mt.khM.opacity = Math.max(0.01, ly); Mt.spM.visible = Mt.grM.visible = Mt.khM.visible = ly > 0.01;
      Mt.coM.opacity = Math.max(0.01, ss(t, 0.3, 0.4)); Mt.coM.visible = t > 0.3; L.co.mesh.scale.y = 1 + 2.5 * ich; Mt.coM.color.set(ich > 0.5 ? 0xd8d0c0 : 0xf2e2cc);
      setOp(pdM, 0.7 * (1 - ss(t, 0.3, 0.4)));
      setOp(melM, ss(t, 0.42, 0.46)); mel.forEach((c, i) => { const x = -1.8 + i * 0.45, z = 0.6 * Math.sin(i * 2.1); c.position.set(x, lerp(-1.1, K.top(x, z) + 0.06, mg), z); });
      setOp(grM, ss(t, 0.54, 0.6) * (1 - alb));
    };
  },
};
