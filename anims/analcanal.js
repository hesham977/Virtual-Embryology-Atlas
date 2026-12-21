/* ---------- 119. The anal canal and the pectinate line */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e15';

export default {
  id: 'analcanal', look: 'real', title: 'The anal canal: two origins and the pectinate line', ch: 'Systemic embryology', sys: 'Digestive system', dur: 44, poster: 0.42,
  cam: [3.4, 0.0, 3.0, 0, -0.4, 0], view: keyCam([[0, 6.12, 0.48, 5.1, 0, -0.2, 0], [0.22, 5.44, -0.26, 4.08, 0, -0.6, 0], [0.42, 5.78, 0.28, 4.42, 0, -0.4, 0], [0.62, 5.1, -0.46, 4.08, 0, -0.8, 0], [0.82, 5.78, 0.28, 5.1, 0, -0.4, 0], [1, 6.12, 0.48, 5.1, 0, -0.2, 0]]),
  steps: [
    [0, 'Two origins', 'The upper two thirds of the anal canal come from the hindgut endoderm, and the lower third from the ectoderm of the anal pit. The junction is marked by the pectinate line, where the anal membrane was.'],
    [0.22, 'Above the pectinate line', 'Above the line the canal is lined by columnar epithelium and supplied like the hindgut: by the superior rectal artery from the inferior mesenteric artery, with venous drainage to the portal system and lymph to the inferior mesenteric nodes. It is innervated by autonomic nerves, so it is insensitive to pain.'],
    [0.42, 'Below the pectinate line', 'Below the line it is lined by stratified squamous epithelium continuous with the skin, supplied by the inferior rectal artery from the internal pudendal artery, with venous drainage to the systemic circulation and lymph to the superficial inguinal nodes. The inferior rectal nerve makes it sensitive to pain.'],
    [0.62, 'Haemorrhoids', 'This explains why internal haemorrhoids, above the line, are painless and bleed, while external haemorrhoids, below the line, are painful. The anal veins also form a portosystemic anastomosis.'],
    [0.82, 'Tumours', 'Adenocarcinomas arise from the columnar epithelium above the line and spread to internal nodes; squamous carcinomas arise below and spread to the inguinal nodes.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const upM = M(0xd48474, { bump: 0.4, op: 0.85, fade: true }), up = tube([V(0, 2.0, 0), V(0, 0.4, 0), V(0, -0.6, 0)], 0.42, upM, 24); g.add(up);
    const loM = M(0xe0a088, { bump: 0.4, op: 0.85, fade: true }), lo = tube([V(0, -0.6, 0), V(0, -1.4, 0), V(0, -2.0, 0)], 0.38, loM, 20); g.add(lo);
    const pl = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 48), M(0xffd24a, { em: 0xffb000, emI: 0.6 })); pl.rotation.x = Math.PI / 2; pl.position.y = -0.6; g.add(pl);
    const saM = M(0xc0394a, { bump: 0.3, fade: true }), sa = tube([V(0.6, 2.4, -0.3), V(0.5, 1.0, -0.4), V(0.45, -0.2, -0.3)], 0.07, saM, 16); g.add(sa);
    const iaM = M(0xc0394a, { bump: 0.3, fade: true }), ia = tube([V(1.6, -1.6, 0.0), V(0.9, -1.3, 0.1), V(0.45, -1.1, 0.1)], 0.06, iaM, 16); g.add(ia);
    const ihM = M(0x6a4aa0, { bump: 0.6, fade: true }), ih = [0, 1, 2].map(i => { const m = ellip(ihM, V(Math.cos(i * 2.1) * 0.38, -0.35, Math.sin(i * 2.1) * 0.38), [0.12, 0.18, 0.12]); g.add(m); return m; });
    const ehM = M(0x6a4aa0, { bump: 0.6, fade: true }), eh = [0, 1].map(i => { const m = ellip(ehM, V(Math.cos(i * 2.6 + 1) * 0.42, -1.75, Math.sin(i * 2.6 + 1) * 0.42), [0.13, 0.13, 0.13]); g.add(m); return m; });
    S.lab('Hindgut endoderm', V(0.45, 1.0, 0.3), 0.02, 0.22, [44, -10]);
    S.lab('Anal pit ectoderm', V(0.42, -1.4, 0.3), 0.02, 0.22, [44, 10]);
    S.lab('Pectinate line', V(0.45, -0.6, 0.0), 0.0, 1, [-44, 0]);
    S.lab('Superior rectal artery: painless', V(0.5, 1.0, -0.4), 0.24, 0.42, [44, -10]);
    S.lab('Inferior rectal artery: painful', V(0.9, -1.3, 0.1), 0.44, 0.62, [44, 10]);
    S.lab('Internal haemorrhoids: painless bleeding', V(0.38, -0.35, 0.4), 0.64, 0.82, [44, -10]);
    S.lab('External haemorrhoids: painful', V(0.42, -1.75, 0.4), 0.66, 0.82, [44, 10]);
    return (t) => {
      setOp(saM, win(t, 0.22, 0.42)); setOp(iaM, win(t, 0.42, 0.62)); setOp(ihM, win(t, 0.62, 0.82)); setOp(ehM, win(t, 0.64, 0.82));
      upM.emissive.set(0x402010); upM.emissiveIntensity = 0.3 * win(t, 0.22, 0.42); loM.emissive.set(0x402010); loM.emissiveIntensity = 0.3 * win(t, 0.42, 0.62);
    };
  },
};
