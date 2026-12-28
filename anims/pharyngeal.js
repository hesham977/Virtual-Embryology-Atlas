/* ---------- 15. Pharyngeal apparatus */
import * as THREE from 'three';
import { Blobs, C, M, V, ball, ellip, keyCam, lerp, reTube, setOp, ss, tube, win } from '../anim.js?v=e61';

export default {
  id: 'pharyngeal', look: 'real', title: 'Pharyngeal arches, pouches and clefts', ch: 'Systemic embryology', dur: 52, poster: 0.2,
  cam: [0.6, 0.3, 8.6, 0, 0, 0], view: keyCam([[0, 0.6, 0.3, 8.6, 0, 0.1, 0], [0.12, 1.8, 0.8, 7.8, 0.3, 0.4, 0], [0.26, -1.6, 0.4, 8.2, -0.4, 0.1, 0], [0.4, -2.6, 0.2, 7.8, -0.6, -0.3, 0], [0.52, 2.0, 0.6, 7.8, 0.5, 0.2, 0], [0.64, 1.8, -0.6, 8.2, 0.4, -0.7, 0], [0.78, 0.6, -0.2, 8.8, 0.1, -0.5, 0], [1, 0.4, 0.0, 9.2, 0, -0.5, 0]]),
  steps: [
    [0, 'The pharyngeal apparatus (weeks 4–5)', 'In a frontal section, the pharynx is flanked by the pharyngeal arches. Each arch is a bar of mesoderm and neural crest, covered by ectoderm outside and lined by endoderm inside. Between the arches, pouches bulge out from the endoderm and clefts dip in from the ectoderm.'],
    [0.12, 'What each arch contains', 'Every arch has the same kit: a cartilage rod, an arch artery, a cranial nerve and muscle-forming mesoderm. Their fates explain the nerve supply of the adult head and neck.'],
    [0.26, 'Arch derivatives', 'First arch, trigeminal nerve: Meckel cartilage, malleus, incus, muscles of mastication. Second arch, facial nerve: stapes, styloid process, lesser horn of the hyoid, muscles of facial expression. Third arch, glossopharyngeal nerve: greater horn of the hyoid, stylopharyngeus. Fourth and sixth arches, vagus: laryngeal cartilages, muscles of the pharynx and larynx.'],
    [0.4, 'Clefts and the cervical sinus', 'The first cleft becomes the external acoustic meatus. The second arch overgrows the others and buries clefts two to four in a temporary cervical sinus, which normally disappears. A remnant gives a lateral cervical cyst or fistula along the front of sternocleidomastoid.'],
    [0.52, 'First and second pouches', 'The first pouch forms the tubotympanic recess: the middle ear cavity and the auditory tube. Where it meets the first cleft, the tympanic membrane forms. The second pouch forms the epithelium and crypts of the palatine tonsil.'],
    [0.64, 'Third and fourth pouches', 'The third pouch gives the thymus and the inferior parathyroid glands, which migrate down together, so the inferior parathyroids end up below the superior ones. The fourth pouch gives the superior parathyroids and the ultimobranchial body, which brings calcitonin-secreting C cells into the thyroid.'],
    [0.78, 'Descent of the thyroid', 'The thyroid starts as a diverticulum at the foramen caecum of the tongue and descends in front of the pharynx, attached by the thyroglossal duct, to lie below the larynx. The duct normally disappears; a remnant forms a midline thyroglossal duct cyst.'],
    [0.9, 'Clinical correlations', 'DiGeorge syndrome, a 22q11 deletion, affects the third and fourth pouches: absent thymus and parathyroids, with T-cell deficiency and low calcium, plus heart defects. First-arch syndromes such as Treacher Collins and Pierre Robin affect the jaw, ear and palate.'],
  ],
  build(S) {
    const g = S.root, AY = [1.25, 0.5, -0.25, -0.95], PY = [0.88, 0.12, -0.6, -1.27], AC = [0xe8705f, 0x5aa6e0, 0x6cc07a, 0xb68ad8], WALL = 0xf3d79a;
    const bMat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.45, bump: 0.22 }), B = new Blobs(76, bMat, 2.45); g.add(B.mc);
    const parts = [];
    for (const s of [-1, 1]) AY.forEach((y, i) => {
      const cart = ellip(M(0xeef0f4, { coat: 0.6 }), V(s * 1.02, y - 0.05, 0.36), [0.12, 0.11, 0.07]);
      const art = ball(0.075, M(C.blood), V(s * 0.72, y + 0.07, 0.36)), nv = ball(0.06, M(0xffe066), V(s * 1.26, y + 0.1, 0.33));
      g.add(cart, art, nv); parts.push({ s, i, cart, art, nv });
    });
    const mk = (col, sc) => { const m = ellip(M(col, { fade: true }), V(), sc); g.add(m); return m; };
    const D = [-1, 1].map(s => ({ s, ton: mk(0xd9707a, [0.17, 0.12, 0.17]), thy: mk(0xf6c3d0, [0.2, 0.42, 0.18]), ipt: mk(0xd9a441, [0.1, 0.08, 0.1]), spt: mk(0xd9a441, [0.1, 0.08, 0.1]), ub: mk(0x8fcfae, [0.09, 0.09, 0.09]), lobe: mk(0x9b7fe0, [0.22, 0.36, 0.16]) }));
    const tdMat = M(0x9b7fe0, { fade: true }), td = new THREE.Mesh(new THREE.BufferGeometry(), tdMat); g.add(td);
    const thyStem = mk(0x9b7fe0, [0.12, 0.12, 0.12]);
    S.lab('Pharynx (endoderm)', V(0, 1.75, 0.3), 0, 0.12, [30, -30]);
    ['1st arch (mandibular)', '2nd arch (hyoid)', '3rd arch', '4th–6th arches'].forEach((n, i) => S.lab(n, V(-1.0, AY[i] + 0.15, 0.36), 0.01 + i * 0.015, 0.26, [-46, -14]));
    ['Pouch 1', 'Pouch 2', 'Pouch 3', 'Pouch 4'].forEach((n, i) => S.lab(n, V(0.5, PY[i], 0.2), 0.04 + i * 0.012, 0.4, [40, 0]));
    S.lab('Pharyngeal cleft (ectoderm)', V(-1.5, PY[1], 0.25), 0.06, 0.4, [-40, 24]);
    S.lab('Arch cartilage', V(1.02, AY[0] - 0.05, 0.42), 0.13, 0.26, [36, -30]);
    S.lab('Arch artery', V(0.72, AY[1] + 0.07, 0.42), 0.15, 0.26, [36, -26]);
    S.lab('Cranial nerve', V(1.26, AY[2] + 0.1, 0.4), 0.17, 0.26, [36, -20]);
    ['1st · CN V: malleus, incus, jaw muscles', '2nd · CN VII: stapes, styloid, facial muscles', '3rd · CN IX: greater horn of hyoid, stylopharyngeus', '4th–6th · CN X: laryngeal cartilages and muscles'].forEach((n, i) => S.lab(n, V(-1.0, AY[i] + 0.15, 0.36), 0.27 + i * 0.02, 0.42, [-46, -14]));
    S.lab('External acoustic meatus (cleft 1)', V(-1.55, PY[0], 0.22), 0.42, 1, [-40, -24]);
    S.lab('2nd arch overgrows (cervical sinus)', V(-1.45, -0.45, 0.3), 0.42, 0.54, [-40, 10]);
    S.lab('Middle ear and auditory tube', V(0.85, PY[0], 0.2), 0.54, 1, [40, -20]);
    S.lab('Tympanic membrane', V(1.27, PY[0], 0.2), 0.56, 0.78, [40, -40]);
    S.lab('Palatine tonsil', () => D[1].ton.position, 0.56, 1, [40, 0]);
    S.lab('Thymus', () => D[1].thy.position, 0.66, 1, [40, 10]);
    S.lab('Inferior parathyroid (pouch 3)', () => D[1].ipt.position, 0.68, 1, [44, 20]);
    S.lab('Superior parathyroid (pouch 4)', () => D[1].spt.position, 0.68, 1, [44, -10]);
    S.lab('Ultimobranchial body (C cells)', () => D[0].ub.position, 0.68, 0.86, [-44, 10]);
    S.lab('Foramen caecum', V(0, 0.88, 0.5), 0.78, 1, [-30, -26]);
    S.lab('Thyroglossal duct', V(0, 0.2, 0.5), 0.8, 0.92, [-36, 0]);
    S.lab('Thyroid gland', () => D[0].lobe.position, 0.86, 1, [-40, 20]);
    let last = -1;
    return (t) => {
      const ov = ss(t, 0.42, 0.52), p1 = ss(t, 0.53, 0.6), p3 = ss(t, 0.64, 0.76), p4 = ss(t, 0.66, 0.76);
      const key = Math.round(t * 500);
      if (key !== last) {
        last = key; B.begin();
        for (let y = -1.55; y <= 1.66; y += 0.23) B.add(V(0, y, 0), [0.46, 0.28, 0.4], WALL);
        AY.forEach((y, i) => {
          const k = ss(t, i * 0.02, 0.06 + i * 0.02), hi = t > 0.26 && t < 0.42 ? 1 + 0.08 * win(t, 0.27 + i * 0.035, 0.31 + i * 0.035) : 1;
          for (const s of [-1, 1]) if (k > 0.05) { B.add(V(s * 0.98, y, 0), [0.5 * k * hi, 0.3 * k * hi, 0.4 * k * hi], AC[i]); B.add(V(s * 0.6, y, 0), [0.34 * k, 0.27 * k, 0.38 * k], AC[i]); }
        });
        if (ov > 0.01) for (const s of [-1, 1]) for (let y = AY[1]; y >= AY[1] - 1.75 * ov; y -= 0.2) B.add(V(s * 1.4, y, 0), [0.2, 0.26, 0.38], AC[1]);
        // cavities: lumen, pouches and clefts
        for (let y = -1.7; y <= 1.8; y += 0.2) B.add(V(0, y, 0.24), [0.15, 0.22, 0.34], 0, -2.2);
        for (const s of [-1, 1]) PY.forEach((y, i) => {
          const x = i === 0 ? lerp(0.42, 0.72, p1) : 0.42, rx = i === 0 ? lerp(0.34, 0.5, p1) : 0.34;
          B.add(V(s * x, y, 0.24), [rx, 0.085, 0.3], 0, -2.2);
          if (i === 0 || ov < 0.6) B.add(V(s * 1.58, y, 0.0), [0.3, 0.085, 0.5], 0, -2.2 * (i === 0 ? 1 : 1 - ov));
          B.add(V(s * (x + 0.05), y, 0), [rx + 0.12, 0.17, 0.42], C.endo, 1, false, 5);
          if (i === 0 || ov < 0.6) B.add(V(s * 1.48, y, 0), [0.3, 0.16, 0.5], C.ecto, 1, false, 5);
        });
        for (let y = -1.7; y <= 1.8; y += 0.2) B.add(V(0, y, 0.2), [0.3, 0.3, 0.45], C.endo, 1, false, 5);
        B.end();
      }
      parts.forEach(({ i, cart, art, nv }) => { const k = ss(t, 0.06 + i * 0.02, 0.1 + i * 0.02); cart.scale.set(0.12 * k + 0.001, 0.11 * k + 0.001, 0.07); art.scale.setScalar(0.075 * k + 0.0001); nv.scale.setScalar(0.06 * k + 0.0001); const hide = ov > 0.5 && i > 0; cart.visible = art.visible = nv.visible = !hide || cart.position.x > 0 === false ? !hide : !hide; });
      for (const d of D) {
        const s = d.s;
        d.ton.position.set(s * 0.5, PY[1], 0.12); setOp(d.ton.material, ss(t, 0.57, 0.61));
        d.thy.position.copy(V(s * 0.5, PY[2], 0.2).lerp(V(s * 0.25, -2.35, 0.3), p3)); setOp(d.thy.material, ss(t, 0.64, 0.67));
        d.ipt.position.copy(V(s * 0.55, PY[2] + 0.05, 0.2).lerp(V(s * 0.42, -1.95, -0.1), p3)); setOp(d.ipt.material, ss(t, 0.64, 0.67));
        d.spt.position.copy(V(s * 0.55, PY[3] + 0.05, 0.2).lerp(V(s * 0.42, -1.5, -0.1), p4)); setOp(d.spt.material, ss(t, 0.66, 0.69));
        d.ub.position.copy(V(s * 0.5, PY[3] - 0.05, 0.25).lerp(V(s * 0.3, -1.65, 0.5), ss(t, 0.7, 0.88))); setOp(d.ub.material, ss(t, 0.66, 0.69) * (1 - ss(t, 0.88, 0.92)));
        const dn = ss(t, 0.8, 0.88); d.lobe.position.set(s * lerp(0.05, 0.3, dn), lerp(-0.2, -1.65, dn), 0.5); d.lobe.scale.set(lerp(0.08, 0.22, dn), lerp(0.08, 0.36, dn), 0.16); setOp(d.lobe.material, ss(t, 0.82, 0.86));
      }
      const tdk = ss(t, 0.78, 0.88), tipY = lerp(0.86, -1.55, tdk);
      thyStem.position.set(0, tipY, 0.5); setOp(thyStem.material, win(t, 0.78, 0.9));
      td.visible = t > 0.79 && t < 0.93; if (td.visible) reTube(td, [V(0, 0.88, 0.45), V(0, (0.88 + tipY) / 2, 0.52), V(0, tipY, 0.5)], 0.03, 20);
      setOp(tdMat, win(t, 0.79, 0.93));
    };
  },
};
