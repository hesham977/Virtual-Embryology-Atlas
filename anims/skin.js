/* ---------- 124. Development of the skin and melanocytes */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, SPHs } from '../anim.js?v=e16';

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
    const der = new THREE.Mesh(new THREE.BoxGeometry(4, 1.2, 2), M(0xe8c0b0, { bump: 0.9 })); der.position.y = -0.8; g.add(der);
    const basM = M(0xd89a88, { bump: 0.6 }), bas = new THREE.Mesh(new THREE.BoxGeometry(4, 0.16, 2), basM); bas.position.y = -0.12; g.add(bas);
    const layM = M(0xe8b8a0, { bump: 0.6, fade: true }), lays = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(4, 0.16, 2), layM); m.position.y = 0.06 + i * 0.18; g.add(m); return m; });
    const kerM = M(0xf0e0c8, { bump: 0.8, fade: true }), ker = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 2), kerM); ker.position.y = 0.66; g.add(ker);
    const pdM = M(0xd8e8f0, { op: 0.7, fade: true }), pd = new THREE.Mesh(new THREE.BoxGeometry(4, 0.08, 2), pdM); pd.position.y = 0.0; g.add(pd);
    const N = 10, mel = new THREE.InstancedMesh(SPHs, M(0x5a3420, { bump: 0.3, fade: true }), N); g.add(mel);
    const grM = M(0x3a2010, { fade: true }), G = 40, gr = new THREE.InstancedMesh(SPHs, grM, G); g.add(gr);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    S.lab('Surface ectoderm: epidermis', V(1.8, 0.2, 1.0), 0.0, 0.22, [44, -10]);
    S.lab('Mesenchyme: dermis', V(1.8, -0.9, 1.0), 0.0, 0.22, [44, 10]);
    S.lab('Periderm', V(1.6, 0.1, 1.0), 0.02, 0.22, [44, -20]);
    S.lab('Keratinised layer', V(1.8, 0.7, 1.0), 0.26, 0.42, [44, -10]);
    S.lab('Melanoblasts from the neural crest', V(-1.2, -0.6, 1.0), 0.44, 0.62, [-44, 10]);
    S.lab('No melanin: albinism', V(0, 0.3, 1.0), 0.64, 0.82, [44, -10]);
    return (t) => {
      const ly = ss(t, 0.22, 0.36), mg = ss(t, 0.44, 0.56), alb = win(t, 0.62, 0.82), ich = ss(t, 0.82, 0.9);
      setOp(layM, ly); setOp(kerM, ss(t, 0.3, 0.4)); setOp(pdM, 1 - ss(t, 0.3, 0.4)); ker.scale.y = 1 + 2 * ich; kerM.color.set(ich > 0.5 ? 0xd8d0c0 : 0xf0e0c8);
      setOp(mel.material, ss(t, 0.42, 0.46));
      for (let i = 0; i < N; i++) { const x = -1.8 + i * 0.4; sc.setScalar(0.07); mel.setMatrixAt(i, m4.compose(V(x, lerp(-1.3, -0.12, mg), 0.3 * Math.sin(i)), q, sc)); } mel.instanceMatrix.needsUpdate = true;
      setOp(grM, ss(t, 0.54, 0.6) * (1 - alb)); for (let i = 0; i < G; i++) { sc.setScalar(0.03); gr.setMatrixAt(i, m4.compose(V(-1.9 + (i % 20) * 0.2, 0.06 + Math.floor(i / 20) * 0.18, 0.6 * Math.sin(i * 1.3)), q, sc)); } gr.instanceMatrix.needsUpdate = true;
    };
  },
};
