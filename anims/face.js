/* ---------- 16. Face and palate */
import * as THREE from 'three';
import { Blobs, M, V, ball, ellip, keyCam, lerp, setOp, ss } from '../anim.js?v=e33';

export default {
  id: 'face', look: 'real', title: 'Face and palate formation', ch: 'Systemic embryology', dur: 50, poster: 0.38,
  cam: [0.6, 0.4, 5.4, 0, 0.15, 0], view: keyCam([[0, 0.6, 0.4, 5.4, 0, 0.15, 0], [0.14, -0.4, 0.8, 4.4, 0, 0.5, 0], [0.28, 0.9, 0.3, 5.0, 0, 0.1, 0], [0.5, 0, 0.2, 4.6, 0, 0.1, 0], [0.56, 0, -0.6, 4.6, 0, -0.35, 0], [0.7, 0.8, -0.8, 4.4, 0, -0.35, 0], [0.86, 0.3, -4.0, 1.9, 0, -0.1, 0.1], [1, 0.6, -3.8, 2.2, 0, -0.1, 0.1]]),
  steps: [
    [0, 'Facial prominences (week 4)', 'The face forms around the stomodeum, the primitive mouth. Five prominences surround it: the single frontonasal prominence above, the paired maxillary prominences at the sides and the paired mandibular prominences below. All are filled with neural crest mesenchyme.'],
    [0.12, 'Nasal placodes and pits (week 5)', 'Thickenings of the surface ectoderm on the frontonasal prominence, the nasal placodes, sink to form the nasal pits. A horseshoe of tissue around each pit forms a medial and a lateral nasal prominence.'],
    [0.26, 'Prominences move and fuse (weeks 6–7)', 'The maxillary prominences grow toward the midline and push the medial nasal prominences together. The mandibular prominences have already merged to form the lower lip and jaw. The eyes move from the sides of the head toward the front.'],
    [0.4, 'Upper lip and intermaxillary segment', 'The two medial nasal prominences merge into the intermaxillary segment: the philtrum of the lip, the part of the upper jaw that carries the four incisors, and the primary palate. The maxillary prominences form the rest of the upper lip and the cheeks. The groove between the lateral nasal and maxillary prominences becomes the nasolacrimal duct.'],
    [0.54, 'Secondary palate (week 6)', 'Two palatine shelves grow from the maxillary prominences. At first they hang down vertically on either side of the tongue, seen here in a frontal section.'],
    [0.68, 'Shelves elevate and fuse (weeks 7–10)', 'As the jaw grows the tongue moves down, and the shelves swing up to a horizontal position. They fuse with each other, with the primary palate in front and with the nasal septum above. The incisive foramen marks the junction of the primary and secondary palates.'],
    [0.86, 'Cleft lip and palate', 'Cleft lip results from failed fusion of the medial nasal and maxillary prominences, so it lies to one side of the philtrum. Cleft palate results from failed elevation or fusion of the shelves. Clefts in front of the incisive foramen involve the lip and primary palate; clefts behind it involve the secondary palate.'],
  ],
  build(S) {
    const g = S.root, F = new THREE.Group(), P = new THREE.Group(); g.add(F, P);
    const SKIN = 0xf0c0ab, FNP = 0xa58ae0, MNP = 0xf08fb5, LNP = 0x6cc07a, MXP = 0x5a9ee8, MDP = 0xf2be45, ECT = 0x3f7fe0, SEP = 0xa58ae0, GUM = 0xf0b7a0;
    const fMat = M(0xffffff, { vc: true, sheen: 0.2, rough: 0.45, bump: 0.18, fade: true }), B = new Blobs(68, fMat, 2.3); F.add(B.mc);
    const eyeMat = M(0x1e1a24, { coat: 1, rough: 0.15, fade: true, flat: true }), eyes = [-1, 1].map(s => { const m = ball(1, eyeMat); m.scale.set(0.13, 0.13, 0.07); F.add(m); return { m, s }; });
    const pMat = M(0xffffff, { vc: true, sheen: 0.2, rough: 0.45, bump: 0.18, fade: true }), Bp = new Blobs(64, pMat, 1.8); P.add(Bp.mc);
    const tMat = M(0xd86070, { fade: true }), tongue = ellip(tMat, V(0, -0.6, -0.15), [0.48, 0.34, 0.85]); P.add(tongue);
    const incMat = M(0x3a1a20, { fade: true }), inc = ball(0.05, incMat, V(0, -0.15, 0.45)); P.add(inc);
    const L = (a, b, k) => V().lerpVectors(a, b, k);
    const st = { fnp: V(), mnp: V(), lnp: V(), lnpL: V(), mxp: V(), mxpL: V(), mdp: V(), pit: V(), plac: V(), eye: V(), shelf: V(), sep: V() };
    S.lab('Frontonasal prominence', () => st.fnp.clone().add(V(0.35, 0.3, 0.3)), 0, 0.3, [30, -26]);
    S.lab('Maxillary prominence', () => st.mxp, 0.02, 0.5, [36, 0]);
    S.lab('Mandibular prominence', () => st.mdp, 0.02, 0.5, [36, 20]);
    S.lab('Stomodeum', V(-0.25, -0.36, 0.5), 0, 0.34, [-36, 20]);
    S.lab('Nasal placode', () => st.plac, 0.12, 0.2, [-36, -20]);
    S.lab('Nasal pit', () => st.pit, 0.2, 0.42, [-40, -26]);
    S.lab('Medial nasal prominence', () => st.mnp, 0.2, 0.4, [30, -36]);
    S.lab('Lateral nasal prominence', () => st.lnp, 0.2, 0.5, [36, -26]);
    S.lab('Eye', () => st.eye, 0.26, 0.5, [-30, -20]);
    S.lab('Intermaxillary segment (philtrum)', () => V(0, st.mnp.y, 0.78), 0.42, 0.52, [-40, 26]);
    S.lab('Nasolacrimal groove', () => st.lnpL.clone().lerp(st.mxpL, 0.5).add(V(-0.05, 0, 0.15)), 0.44, 0.52, [-40, 0]);
    S.lab('Palatine shelf', () => st.shelf, 0.56, 0.86, [40, 20]);
    S.lab('Tongue', () => tongue.position.clone().add(V(-0.2, -0.1, 0.4)), 0.56, 0.82, [-40, 20]);
    S.lab('Nasal septum', () => st.sep, 0.6, 0.86, [-36, -26]);
    S.lab('Primary palate', V(0, -0.1, 0.7), 0.86, 1, [36, 20]);
    S.lab('Secondary palate (fused shelves)', V(0.3, -0.12, -0.4), 0.88, 1, [36, -20]);
    S.lab('Incisive foramen', V(0, -0.15, 0.45), 0.88, 1, [-40, 20]);
    let lastF = -1, lastP = -1;
    return (t) => {
      const mv = ss(t, 0.26, 0.46), pz = ss(t, 0.15, 0.24), fade = 1 - ss(t, 0.5, 0.55);
      setOp(fMat, fade); setOp(eyeMat, fade); [pMat, tMat, incMat].forEach(m => setOp(m, ss(t, 0.53, 0.58)));
      F.visible = fade > 0.01; P.visible = t > 0.52;
      const fk = Math.round(t * 600);
      if (F.visible && fk !== lastF) {
        lastF = fk; B.begin();
        B.add(V(0, 0.3, -1.05), [1.5, 1.55, 1.15], SKIN);
        st.fnp.set(0, lerp(1.12, 1.02, mv), 0.22); B.add(st.fnp, [1.0, lerp(0.56, 0.48, mv), 0.45], FNP);
        for (const s of [-1, 1]) {
          const mnp = L(V(s * 0.28, 0.42, 0.5), V(s * 0.1, 0.06, 0.62), mv), lnp = L(V(s * 0.74, 0.55, 0.42), V(s * 0.45, 0.38, 0.5), mv);
          const mxp = L(V(s * 1.12, -0.05, 0.25), V(s * 0.46, -0.04, 0.5), mv), mdp = L(V(s * 0.5, -0.8, 0.35), V(s * 0.28, -0.74, 0.45), mv);
          const pit = L(V(s * 0.5, 0.52, 0.6), V(s * 0.27, 0.3, 0.62), mv), plac = V(s * 0.5, 0.62, 0.58);
          if (pz > 0.05) { B.add(mnp, [0.21 * pz, lerp(0.38, 0.3, mv) * pz, 0.28 * pz], MNP); B.add(lnp, [0.22 * pz, 0.34 * pz, 0.27 * pz], LNP); }
          B.add(mxp, [lerp(0.42, 0.36, mv), 0.3, 0.32], MXP); B.add(mdp, [0.56, 0.28, 0.34], MDP);
          if (t < 0.22) B.add(plac, [0.22, 0.22, 0.1], ECT, 1, false, 6 * (1 - ss(t, 0.16, 0.22)));
          if (pz > 0.05) B.add(pit, [0.1 * pz, 0.13 * pz, 0.3], 0, -1.6);
          if (s > 0) { st.mnp.copy(mnp).add(V(0, 0, 0.2)); st.lnp.copy(lnp).add(V(0, 0, 0.2)); st.mxp.copy(mxp).add(V(0, 0, 0.25)); st.mdp.copy(mdp).add(V(0, 0, 0.25)); }
          else { st.lnpL.copy(lnp).add(V(0, 0, 0.2)); st.mxpL.copy(mxp).add(V(0, 0, 0.2)); st.pit.copy(pit); st.plac.copy(plac).add(V(0, 0, 0.08)); }
        }
        B.add(V(0, lerp(-0.36, -0.4, mv), 0.55), [lerp(0.62, 0.46, mv), lerp(0.14, 0.08, mv), 0.4], 0, -1.6);
        B.end();
      }
      for (const { m, s } of eyes) { m.position.copy(L(V(s * 1.36, 0.62, -0.32), V(s * 0.86, 0.66, 0.24), mv)); m.lookAt(m.position.clone().multiply(V(1.2, 1, 1)).add(V(0, 0, 1.2))); if (s < 0) st.eye.copy(m.position); }
      // palate: frontal section, then seen from below
      const el = ss(t, 0.7, 0.8), fu = ss(t, 0.79, 0.85), pk = Math.round(t * 600);
      if (P.visible && pk !== lastP) {
        lastP = pk; Bp.begin();
        for (let i = 0; i <= 14; i++) { const a = -0.15 + (Math.PI + 0.3) * i / 14; Bp.add(V(Math.cos(a) * 0.95, -0.02, -0.25 + Math.sin(a) * 0.95), [0.2, 0.17, 0.2], GUM); }
        Bp.add(V(0, -0.04, 0.6), [0.42, 0.1, 0.3], MNP);
        const th = (Math.PI / 2) * el;
        for (const s of [-1, 1]) {
          const root = V(s * lerp(0.8, 0.78, fu), -0.04, 0), dir = V(-s * Math.sin(th), -Math.cos(th), 0);
          for (let k = 0; k <= 4; k++) { const l = 0.1 + (0.74 + 0.04 * fu) * k / 4; for (const z of [-1.0, -0.72, -0.44, -0.16, 0.12, 0.38]) Bp.add(V(root.x + dir.x * l, root.y + dir.y * l, z), [0.17, 0.17, 0.3], MXP); }
          if (s > 0) st.shelf.set(root.x + dir.x * 0.5, root.y + dir.y * 0.5, 0.3);
        }
        const sy = lerp(0.42, 0.22, fu);
        for (const z of [-0.95, -0.55, -0.15, 0.25]) Bp.add(V(0, sy, z), [0.07, 0.24, 0.26], SEP);
        st.sep.set(0, sy + 0.1, 0.3);
        Bp.end();
      }
      tongue.position.y = lerp(-0.62, -1.18, ss(t, 0.66, 0.76)); setOp(tMat, ss(t, 0.53, 0.58) * (1 - 0.9 * ss(t, 0.84, 0.88)));
      inc.visible = t > 0.84;
    };
  },
};
