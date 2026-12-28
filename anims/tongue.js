/* ---------- 29. Tongue */
import * as THREE from 'three';
import { Blobs, M, V, keyCam, lerp, setOp, ss, tube, reTube } from '../anim.js?v=e60';

export default {
  id: 'tongue', look: 'real', title: 'Development of the tongue', ch: 'Systemic embryology', dur: 46, poster: 0.7,
  cam: [0, 5.4, 2.6, 0, 0, 0.1], view: keyCam([[0, 0, 5.4, 2.6, 0, 0, 0.1], [0.2, 1.4, 4.8, 3.0, 0, 0, 0.3], [0.42, -1.2, 5.0, 2.6, 0, 0, -0.1], [0.62, 0, 5.6, 1.6, 0, 0, 0], [0.8, 2.2, 3.4, 3.6, 0, 0, 0], [1, 0, 5.4, 2.4, 0, 0, 0]]),
  steps: [
    [0, 'Floor of the pharynx (week 4)', 'Looking down on the floor of the pharynx, swellings appear on the inner ends of the pharyngeal arches. They will build the tongue.'],
    [0.14, 'Anterior two thirds: first arch', 'From the first arch come two lateral lingual swellings and a small median tuberculum impar. The lateral swellings overgrow the tuberculum and fuse to form the anterior two thirds, the body of the tongue.'],
    [0.32, 'Posterior third: copula and hypopharyngeal eminence', 'Behind them, the copula from the second arch is overgrown by the hypopharyngeal eminence from the third and fourth arches. The third-arch part forms the root, the posterior third. The epiglottic swelling, from the fourth arch, lies behind it.'],
    [0.5, 'Terminal sulcus and foramen caecum', 'The V-shaped terminal sulcus marks the junction of the two parts. At its apex lies the foramen caecum, where the thyroid diverticulum began.'],
    [0.66, 'Nerve supply follows the arches', 'General sensation of the anterior two thirds: lingual nerve of the mandibular division of the trigeminal, the first-arch nerve. Taste of the anterior two thirds: chorda tympani of the facial. Posterior third: glossopharyngeal, the third-arch nerve, which overgrew the second. The root near the epiglottis: vagus. The tongue muscles come from occipital myotomes and are supplied by the hypoglossal nerve, except palatoglossus, which is supplied by the vagus.'],
    [0.84, 'Clinical correlations', 'A short lingual frenulum gives ankyloglossia, tongue-tie. Failure of the lateral swellings to fuse leaves a bifid tongue. A thyroid that fails to descend can remain as a lingual thyroid at the foramen caecum.'],
  ],
  build(S) {
    const g = S.root, A1 = 0xe8705f, A2 = 0x5aa6e0, A3 = 0x6cc07a, A4 = 0xb68ad8, FLOOR = 0xf3d79a;
    const mat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.45, bump: 0.3 }), B = new Blobs(76, mat, 2.4); g.add(B.mc);
    const sulMat = M(0xffffff, { fade: true, em: 0x444444, emI: 0.2 }), sul = new THREE.Mesh(new THREE.BufferGeometry(), sulMat); g.add(sul);
    const nMats = [0xffe066, 0xff9f43, 0x6cc07a, 0xb68ad8].map(c => M(c, { em: c, emI: 0.4, fade: true }));
    const nerves = nMats.map(m => { const x = new THREE.Mesh(new THREE.BufferGeometry(), m); g.add(x); return x; });
    const st = { tip: V() };
    S.lab('Lateral lingual swelling (arch 1)', V(-0.55, 0.3, 1.0), 0.06, 0.5, [-40, -20]);
    S.lab('Tuberculum impar (arch 1)', V(0, 0.28, 0.75), 0.08, 0.34, [36, -24]);
    S.lab('Copula (arch 2)', V(0, 0.25, -0.05), 0.2, 0.46, [36, -10]);
    S.lab('Hypopharyngeal eminence (arches 3–4)', V(0.55, 0.25, -0.35), 0.22, 0.5, [40, 0]);
    S.lab('Epiglottic swelling (arch 4)', V(0, 0.2, -1.2), 0.3, 1, [36, 10]);
    S.lab('Laryngeal orifice', V(0, 0.05, -1.55), 0.3, 1, [30, 26]);
    S.lab('Anterior two thirds (body)', V(-0.5, 0.35, 0.8), 0.5, 1, [-40, -20]);
    S.lab('Posterior third (root)', V(0.55, 0.35, -0.55), 0.5, 1, [40, 0]);
    S.lab('Terminal sulcus', V(0.45, 0.38, 0.05), 0.5, 0.66, [40, -10]);
    S.lab('Foramen caecum', V(0, 0.35, -0.2), 0.52, 0.86, [-36, -24]);
    S.lab('Lingual nerve (V3): touch', V(-0.55, 0.45, 0.9), 0.68, 0.84, [-40, -24]);
    S.lab('Chorda tympani (VII): taste', V(0.55, 0.45, 0.9), 0.7, 0.84, [40, -24]);
    S.lab('Glossopharyngeal (IX)', V(0.5, 0.45, -0.55), 0.72, 0.84, [40, 0]);
    S.lab('Vagus (X)', V(0, 0.38, -0.95), 0.74, 0.84, [36, 10]);
    let last = -1;
    return (t) => {
      const l1 = ss(t, 0.04, 0.3), ti = ss(t, 0.06, 0.18) * (1 - 0.7 * ss(t, 0.2, 0.32)), co = ss(t, 0.2, 0.3) * (1 - 0.6 * ss(t, 0.3, 0.46)), hy = ss(t, 0.24, 0.46), ep = ss(t, 0.3, 0.44), fz = ss(t, 0.3, 0.5);
      const key = Math.round(t * 500);
      if (key !== last) {
        last = key; B.begin();
        // pharyngeal floor: a U-shaped trough
        for (let i = 0; i <= 10; i++) { const z = lerp(1.6, -1.9, i / 10); B.add(V(0, -0.35, z), [1.3, 0.3, 0.42], FLOOR); for (const s of [-1, 1]) B.add(V(s * 1.25, 0.0, z), [0.3, 0.5, 0.45], FLOOR); }
        // lateral lingual swellings (fuse toward the midline)
        if (l1 > 0.1) for (const s of [-1, 1]) for (let i = 0; i <= 3; i++) { const z = lerp(1.2, 0.25, i / 3); B.add(V(s * lerp(0.48, 0.22, fz) * (i === 0 ? 0.8 : 1), 0.05, z), [0.42 * l1 + 0.02, 0.28 * l1 + 0.02, 0.36 * l1 + 0.02], A1); }
        if (ti > 0.12) B.add(V(0, 0.05, 0.65), [0.22 * ti, 0.18 * ti, 0.22 * ti], A1);
        if (co > 0.12) B.add(V(0, 0.0, -0.05), [0.2 * co, 0.16 * co, 0.25 * co], A2);
        for (const s of [-1, 0, 1]) if (hy > 0.12) B.add(V(s * 0.32, 0.03, lerp(-0.45, -0.35, fz)), [0.36 * hy, 0.24 * hy, 0.3 * hy], A3);
        if (ep > 0.12) B.add(V(0, 0.05, -1.2), [0.42 * ep, 0.2 * ep, 0.18 * ep], A4);
        B.add(V(0, -0.1, -1.55), [0.16, 0.2, 0.18], 0, -2);    // laryngeal orifice
        if (t > 0.5) B.add(V(0, 0.35, -0.2), [0.05, 0.12, 0.05], 0, -2 * ss(t, 0.5, 0.56));   // foramen cecum
        B.end();
        // terminal sulcus as a fine V line
        const sk = ss(t, 0.5, 0.58);
        if (sk > 0.01) reTube(sul, [V(-0.8, 0.32, 0.25), V(-0.4, 0.38, 0.0), V(0, 0.4, -0.2), V(0.4, 0.38, 0.0), V(0.8, 0.32, 0.25)], 0.02 * sk + 0.001, 40);
        sul.visible = sk > 0.01;
        // nerve fields, drawn as glowing curves over the territories
        const nk = ss(t, 0.66, 0.74) * (1 - ss(t, 0.84, 0.9));
        if (nk > 0.01) {
          reTube(nerves[0], [V(-1.0, 0.4, 0.3), V(-0.6, 0.45, 0.7), V(-0.3, 0.45, 1.1)], 0.03, 20);
          reTube(nerves[1], [V(1.0, 0.4, 0.3), V(0.6, 0.45, 0.7), V(0.3, 0.45, 1.1)], 0.03, 20);
          reTube(nerves[2], [V(0.9, 0.35, -0.8), V(0.5, 0.42, -0.45), V(0.15, 0.42, -0.4)], 0.03, 20);
          reTube(nerves[3], [V(-0.4, 0.3, -1.0), V(0, 0.34, -0.9), V(0.4, 0.3, -1.0)], 0.03, 20);
        }
        nerves.forEach((n, i) => { n.visible = nk > 0.01; setOp(nMats[i], nk); });
      }
    };
  },
};
