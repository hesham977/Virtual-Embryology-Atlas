/* ---------- 306. Skeleton of the pharyngeal arches (seen from the left side, face toward the viewer's left) */
import { V, M, ellip, tube, reTube, keyCam, ss, setOp, lerp, tissue, Blobs, win } from '../anim.js?v=e33';
import { grow } from './_kit.js?v=e33';
const A = [0xe05a50, 0xe8b040, 0x4ab080, 0x5a88e0, 0x9a68d8];

export default {
  id: 'archcart', look: 'real', title: 'Cartilages of the pharyngeal arches and what they become', ch: 'Systemic embryology', sys: 'Head and neck', dur: 84, poster: 0.9,
  cam: [0, 0, 7, 0, 0, 0], view: keyCam([[0, 0.4, 0.2, 7.2, 0, 0, 0], [0.2, 0.4, 0.5, 5.8, -0.2, 0.5, 0], [0.42, 0.6, 0.1, 5.2, 0, 0.1, 0], [0.6, 0.2, -0.2, 5.2, -0.1, -0.5, 0], [0.76, -0.4, -0.4, 5.0, -0.1, -0.8, 0], [0.88, 0.2, 0.1, 6.8, 0, 0, 0], [1, 0.6, 0.2, 7.2, 0, 0, 0]]),
  steps: [
    [0, 'One bar of cartilage in each arch', 'We are looking at the head and neck from the left side. Each pharyngeal arch contains a bar of cartilage. In the upper arches it comes from neural crest cells that migrated from the hindbrain region. The fifth arch is absent or rudimentary in humans, so the arches are numbered one, two, three, four and six.'],
    [0.2, 'First arch: Meckel cartilage', 'The cartilage of the first arch is Meckel cartilage. Its dorsal end ossifies to form two ear ossicles, the malleus and the incus. The middle part disappears, but its sheath remains as the anterior ligament of the malleus and the sphenomandibular ligament. The mandible itself forms around it, mainly by membranous ossification.'],
    [0.42, 'Second arch: Reichert cartilage', 'The cartilage of the second arch, Reichert cartilage, forms most of the stapes, the styloid process of the temporal bone, and the lesser horn and upper part of the body of the hyoid bone. Between the styloid process and the hyoid the cartilage disappears and leaves the stylohyoid ligament.'],
    [0.6, 'Third arch', 'The third arch cartilage ossifies to form the greater horn and the lower part of the body of the hyoid bone. The hyoid is therefore a bone built from two arches, the second and the third.'],
    [0.74, 'Fourth and sixth arches', 'The cartilages of the fourth and sixth arches join to form the cartilages of the larynx: thyroid, cricoid, arytenoid, corniculate and cuneiform. The epiglottis is the exception. It develops later, from mesenchyme of the hypopharyngeal eminence.'],
    [0.88, 'Clinical points', 'Failure of neural crest cells to fill the first arch gives a small jaw and abnormal ossicles, as in Treacher Collins syndrome. An unusually long styloid process or an ossified stylohyoid ligament can cause throat pain, known as Eagle syndrome. Fixed or malformed ossicles cause conductive hearing loss.'],
  ],
  build(S) {
    const g = S.root, skM = tissue(0xe0a890, { op: 0.2, fade: true, coat: 0.5 }), sk = new Blobs(76, skM, 2.7); sk.begin();
    [[0.35, 1.45, 1.15, 1.0, 0.85], [-0.45, 1.1, 0.62, 0.8, 0.68], [-0.6, 0.35, 0.5, 0.42, 0.5], [-1.0, 0.75, 0.2, 0.2, 0.2], [0.35, 0.3, 0.7, 0.8, 0.6], [0.35, -0.6, 0.62, 0.9, 0.55], [0.4, -1.6, 0.66, 0.8, 0.58]].forEach(([x, y, a, b, c]) => sk.add(V(x, y, 0), [a, b, c], 0xffffff)); sk.end(); g.add(sk.mc);
    const Y = [0.55, 0.15, -0.3, -0.75, -1.15], bar = (i, pts, r) => { const m = tube(pts, r, tissue(A[i], { fade: true }), 40); g.add(m); return m; };
    const z = 0.42, raw = [[V(0.62, 0.72, z), V(0.2, 0.52, z + 0.08), V(-0.4, 0.22, z), V(-0.85, 0.1, 0.12)], [V(0.62, 0.42, z), V(0.35, 0.05, z + 0.05), V(0, -0.25, z - 0.05), V(-0.35, -0.38, 0.12)], [V(0.6, 0.0, z - 0.04), V(0.3, -0.3, z), V(-0.05, -0.52, z - 0.1), V(-0.35, -0.56, 0.12)], [V(0.55, -0.45, z - 0.08), V(0.2, -0.75, z - 0.04), V(-0.3, -0.85, 0.12)], [V(0.55, -0.9, z - 0.1), V(0.25, -1.15, z - 0.1), V(-0.2, -1.25, 0.12)]];
    const bars = raw.map((p, i) => bar(i, p, 0.085));
    const mt = (c) => tissue(c, { fade: true }), m1 = mt(A[0]), m2 = mt(A[1]), m3 = mt(A[2]), m4 = mt(A[3]), m6 = mt(A[4]), lg1 = tissue(0xf0c0b8, { fade: true }), lg2 = tissue(0xf8e0a8, { fade: true }), bnM = tissue(0xeadfcf, { fade: true, op: 0.8, glow: 0xffe8d0 });
    // ossicles (drawn larger than life)
    const mal = [ellip(m1, V(0.56, 0.82, z), [0.09, 0.1, 0.08]), tube([V(0.55, 0.78, z), V(0.52, 0.6, z + 0.02), V(0.5, 0.5, z + 0.02)], 0.03, m1, 12)], inc = [ellip(m1, V(0.72, 0.8, z - 0.03), [0.09, 0.085, 0.07]), tube([V(0.74, 0.76, z - 0.03), V(0.76, 0.6, z - 0.05), V(0.74, 0.55, z - 0.1)], 0.028, m1, 12)]; const stp = [tube([V(0.74, 0.53, z - 0.12), V(0.66, 0.5, z - 0.2), V(0.68, 0.5, z - 0.3)], 0.02, m2, 12), tube([V(0.74, 0.53, z - 0.12), V(0.83, 0.5, z - 0.2), V(0.81, 0.5, z - 0.3)], 0.02, m2, 12), ellip(m2, V(0.745, 0.5, z - 0.31), [0.12, 0.05, 0.02])]; g.add(...mal, ...inc, ...stp);
    const mand = [tube([V(0.42, 0.62, z + 0.06), V(0.36, 0.2, z + 0.08), V(0.1, 0.0, z + 0.04), V(-0.45, -0.02, z - 0.06), V(-0.9, 0.02, 0.0)], 0.13, bnM, 50)]; g.add(...mand);
    const sml = tube([V(0.52, 0.66, z), V(0.42, 0.42, z), V(0.32, 0.22, z)], 0.025, lg1, 12); g.add(sml);
    const sty = tube([V(0.64, 0.42, z), V(0.52, 0.2, z + 0.02), V(0.42, 0.05, z + 0.02)], 0.05, m2, 16), shl = tube([V(0.42, 0.05, z + 0.02), V(0.15, -0.2, z - 0.05), V(-0.1, -0.36, z - 0.16)], 0.022, lg2, 16), lh = tube([V(-0.1, -0.36, z - 0.16), V(-0.18, -0.44, 0.22)], 0.04, m2, 8), hb2 = ellip(m2, V(-0.32, -0.46, 0.02), [0.13, 0.07, 0.24]); g.add(sty, shl, lh, hb2);
    const gh = tube([V(0.4, -0.44, z), V(0.05, -0.55, z - 0.06), V(-0.26, -0.56, 0.18)], 0.05, m3, 20), hb3 = ellip(m3, V(-0.31, -0.56, 0.02), [0.13, 0.07, 0.24]); g.add(gh, hb3);
    const thy = tube([V(0.22, -0.72, 0.3), V(0.2, -1.05, 0.3)], 0.06, m4, 10), lam = ellip(m4, V(-0.05, -0.95, 0.2), [0.3, 0.2, 0.05]); lam.rotation.y = 0.45; const pr = ellip(m4, V(-0.32, -0.86, 0.0), [0.08, 0.14, 0.12]), sh = tube([V(0.22, -0.72, 0.3), V(0.27, -0.55, 0.32)], 0.03, m4, 8); g.add(thy, lam, pr, sh);
    const cr = [tube([V(-0.2, -1.32, 0), V(-0.05, -1.32, 0.2), V(0.15, -1.28, 0.2), V(0.28, -1.22, 0)], 0.07, m6, 20), ellip(m6, V(0.27, -1.15, 0.02), [0.07, 0.17, 0.16])], ary = ellip(m6, V(0.22, -0.9, 0.08), [0.06, 0.1, 0.06]); g.add(...cr, ary);
    const epi = ellip(tissue(0xf0e0c0, { fade: true }), V(0.0, -0.55, 0), [0.05, 0.25, 0.14]); epi.rotation.z = -0.35; g.add(epi);
    ['Arch 1', 'Arch 2', 'Arch 3', 'Arch 4', 'Arch 6'].forEach((n, i) => S.lab(n, raw[i][raw[i].length - 1], 0.02, 0.2, [-50, 6]));
    S.lab('Malleus', V(0.55, 0.85, z + 0.06), 0.27, 0.42, [-40, -50]); S.lab('Incus', V(0.74, 0.82, z + 0.05), 0.27, 0.42, [44, -30]); S.lab('Sphenomandibular ligament', V(0.42, 0.42, z + 0.03), 0.3, 0.42, [80, 20]); S.lab('Mandible', V(-0.4, 0, z + 0.05), 0.3, 0.42, [-60, 30]);
    S.lab('Stapes', V(0.76, 0.52, z - 0.1), 0.47, 0.6, [44, -20]); S.lab('Styloid process', V(0.54, 0.22, z + 0.06), 0.47, 0.6, [70, 10]); S.lab('Stylohyoid ligament', V(0.15, -0.2, z - 0.02), 0.49, 0.6, [90, 20]); S.lab('Lesser horn, upper body of hyoid', V(-0.25, -0.44, 0.22), 0.49, 0.74, [-60, -10]);
    S.lab('Greater horn, lower body of hyoid', V(0.1, -0.53, z), 0.64, 0.74, [80, 30]); S.lab('Thyroid cartilage', V(-0.1, -0.92, 0.26), 0.78, 0.88, [-70, 0]); S.lab('Cricoid cartilage', V(0, -1.32, 0.26), 0.78, 0.88, [-60, 30]); S.lab('Arytenoid cartilage', V(0.24, -0.88, 0.13), 0.79, 0.88, [80, 0]); S.lab('Epiglottis (not from an arch cartilage)', V(-0.02, -0.4, 0.08), 0.8, 0.88, [80, -40]);
    S.lab('Arch 1: malleus, incus', V(0.6, 0.8, z), 0.9, 1, [50, -30]); S.lab('Arch 2: stapes, styloid, hyoid', V(0.52, 0.2, z), 0.9, 1, [60, 0]); S.lab('Arch 3: hyoid', V(0.3, -0.47, z), 0.9, 1, [60, 0]); S.lab('Arches 4 and 6: larynx', V(0.24, -0.95, 0.3), 0.9, 1, [60, 10]);
    const sets = [[0.22, [m1, lg1, bnM]], [0.44, [m2, lg2]], [0.62, [m3]], [0.75, [m4, m6, epi.material]]], T0 = [0.22, 0.44, 0.62, 0.75, 0.75];
    const vis = [[...mal, ...inc, sml, ...mand], [...stp, sty, shl, lh, hb2], [gh, hb3], [thy, lam, pr, sh, ...cr, ary, epi]];
    return (t) => { bars.forEach((b, i) => { const k = ss(t, T0[i], T0[i] + 0.05); setOp(b.material, i === 0 ? 1 - 0.999 * k : 1 - k); b.visible = k < 0.99; }); sets.forEach(([a, ms], i) => { const k = ss(t, a + 0.01, a + 0.06); ms.forEach(m => setOp(m, k)); vis[i].forEach(o => { o.visible = k > 0.01; }); }); setOp(skM, 1); grow(mand[0], ss(t, 0.24, 0.34)); };
  },
};
