/* ---------- 310. Brain stem: alar and basal plates, functional columns and cranial nerve nuclei (section of the medulla) */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, setOp, lerp, Slab, tissue } from '../anim.js?v=e33';
import { grow, dots, R } from './_kit.js?v=e33';
const K = [['GSE', 0xd84848], ['SVE', 0xe88a3a], ['GVE', 0xe8c040], ['GVA, SVA', 0x4ab080], ['GSA', 0x4a90e0], ['SSA', 0x9068d0]];

// The left half is a mirror image: the outline is flipped and re-ordered so that its surfaces still face outward.
class MSlab extends Slab { constructor(m, s) { super(m); this.s = s; } set(loop, a, b) { super.set(this.s > 0 ? loop : loop.map(p => [-p[0], p[1]]).reverse(), a, b); } }

export default {
  id: 'brainstem', look: 'real', title: 'The brain stem: plates, columns and cranial nerve nuclei', ch: 'Systemic embryology', sys: 'Nervous system', dur: 86, poster: 0.56,
  cam: [0, 1, 6.4, 0, 0, 0], view: keyCam([[0, 0.8, 0.8, 6.2, 0, 0, 0], [0.18, 0.4, 1.0, 6.6, 0, 0, 0], [0.38, 1.0, 1.2, 5.6, 0.5, 0.1, 0], [0.58, -1.0, 1.2, 5.6, -0.5, 0.1, 0], [0.78, 0.3, 0.7, 6.4, 0, 0, 0], [1, 0.6, 0.9, 6.6, 0, 0, 0]]),
  steps: [
    [0, 'It starts like the spinal cord', 'This is a slice through the hindbrain, with the back of the embryo at the top. At first it looks like the spinal cord. On each side a groove, the sulcus limitans, separates the alar plate behind, which will be sensory, from the basal plate in front, which will be motor.'],
    [0.18, 'The tube opens like a book', 'In the hindbrain the roof plate becomes wide and thin, and the side walls swing outward like the covers of an opening book. The central canal widens into the fourth ventricle. The alar plate now lies lateral to the basal plate, so in the floor of the ventricle sensory nuclei are lateral and motor nuclei are medial.'],
    [0.38, 'Motor columns of the basal plate', 'The basal plate forms three motor columns. The most medial is somatic efferent, for example the hypoglossal nucleus. Next is special visceral efferent, for pharyngeal arch muscles, such as the nucleus ambiguus. The most lateral is general visceral efferent, which is parasympathetic, such as the dorsal nucleus of the vagus.'],
    [0.58, 'Sensory columns of the alar plate', 'The alar plate forms the sensory columns. Nearest the sulcus limitans is the visceral afferent column, the solitary nucleus, which receives taste and sensation from the viscera. Lateral to it is the general somatic afferent column, the trigeminal sensory nuclei, and most lateral is the special somatic afferent column, for hearing and balance.'],
    [0.78, 'Migration and clinical use', 'Some cells leave their place. Alar plate cells migrate forward to form the olivary nuclei, and the nucleus ambiguus moves deeper. In the pons they form the pontine nuclei. This simple map helps to localise a lesion: medial damage affects motor nuclei such as the hypoglossal, and lateral damage affects sensation, balance and swallowing.'],
  ],
  build(S) {
    const g = S.root, Z = 0.55, sd = [-1, 1], alM = tissue(0x7aa8e0, { coat: 0.6, coatR: 0.35, glow: 0xb0c8ff }), baM = tissue(0xe09a88, { coat: 0.6, coatR: 0.35 }), rfM = tissue(0xf0c0b0, { op: 0.75, fade: true, side: THREE.DoubleSide }), csf = tissue(0x5a90c8, { op: 0.4, fade: true });
    const AL = sd.map((k) => { const s = new MSlab(alM, k); g.add(s.mesh); return s; }), BA = sd.map((k) => { const s = new MSlab(baM, k); g.add(s.mesh); return s; }), VE = new Slab(csf), RF = new Slab(rfM); g.add(VE.mesh, RF.mesh);
    // half section: inner (ventricular) and outer outlines, closed tube -> open book
    const I0 = [[0.0, -0.62], [0.06, -0.5], [0.09, -0.3], [0.14, -0.02], [0.09, 0.3], [0.07, 0.6], [0.05, 0.82]], O0 = [[0.0, -1.1], [0.42, -1.05], [0.75, -0.65], [0.72, -0.05], [0.75, 0.4], [0.55, 0.85], [0.08, 1.0]];
    const I1 = [[0.0, 0.2], [0.35, 0.3], [0.72, 0.34], [1.02, 0.3], [1.3, 0.46], [1.6, 0.62], [1.85, 0.78]], O1 = [[0.0, -1.15], [0.55, -1.2], [1.05, -1.0], [1.4, -0.6], [1.75, -0.2], [2.0, 0.25], [1.98, 0.82]];
    const sm = (P, n = 40) => { const c = new THREE.CatmullRomCurve3(P.map(p => V(p[0], p[1], 0))); return Array.from({ length: n + 1 }, (_, i) => { const p = c.getPoint(i / n); return [Math.max(0, p.x), p.y]; }); };
    const mix = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
    let inn = sm(I0), out = sm(O0), last = '';
    const col = K.map(([, c]) => tissue(c, { fade: true })), U = [0.09, 0.24, 0.4, 0.6, 0.77, 0.92], T0 = [0.41, 0.45, 0.49, 0.61, 0.65, 0.69], cs = K.flatMap((_, i) => sd.map(s => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 2 * Z - 0.1, 8, 20), col[i]); m.rotation.x = Math.PI / 2; g.add(m); return { m, i, s }; }));
    const pos = (i, t) => { const n = Math.round(U[i] * 40), a = inn[n], b = out[n], q = i === 1 ? lerp(0.24, 0.62, ss(t, 0.8, 0.88)) : 0.24; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; };
    const at = (i, s) => () => cs[i * 2 + (s > 0 ? 1 : 0)].m.position.clone().add(V(0, 0, Z + 0.08));
    const olM = tissue(0x6a98d8), ol = sd.map(s => { const m = ellip(olM, V(), [0.3, 0.2, Z]); g.add(m); return { m, s }; }), pyr = sd.map(s => { const m = ellip(tissue(0xf4ecd8), V(s * 0.32, -1.2, 0), [0.26, 0.14, Z]); g.add(m); return m; });
    const nM = tissue(0xf8e070, { fade: true }), n12 = sd.map(s => { const m = tube([V(s * 0.2, 0.05, Z), V(s * 0.5, -0.6, Z), V(s * 0.68, -1.3, Z), V(s * 0.85, -1.7, Z)], 0.03, nM, 24); g.add(m); return m; }), n10 = sd.map(s => { const m = tube([V(s * 0.9, 0.1, Z), V(s * 1.3, -0.25, Z), V(s * 1.9, -0.5, Z), V(s * 2.4, -0.7, Z)], 0.03, nM, 24); g.add(m); return m; });
    S.lab('Alar plate (sensory)', () => V((inn[30][0] + out[30][0]) / 2, (inn[30][1] + out[30][1]) / 2, Z), 0.02, 0.38, [60, -40]); S.lab('Basal plate (motor)', () => V((inn[8][0] + out[8][0]) / 2, (inn[8][1] + out[8][1]) / 2, Z), 0.02, 0.38, [60, 50]); S.lab('Sulcus limitans', () => V(-inn[20][0], inn[20][1], Z), 0.03, 0.38, [-90, -60]); S.lab('Roof plate', () => V(0, inn[40][1] + 0.2, Z * 0.9), 0.04, 0.38, [-50, -30]); S.lab('Fourth ventricle', V(0.3, 0.6, 0.4), 0.28, 0.38, [20, -110]);
    [['GSE: hypoglossal nucleus (XII)', [30, 130]], ['SVE: nucleus ambiguus (IX, X)', [70, 90]], ['GVE: dorsal nucleus of vagus (X)', [80, -80]]].forEach(([n, o], i) => S.lab(n, at(i, 1), T0[i] + 0.02, 0.58, o));
    [['Visceral afferent: solitary nucleus', [-30, 110]], ['GSA: trigeminal sensory nuclei (V)', [-50, 40]], ['SSA: vestibular and cochlear nuclei (VIII)', [-30, -50]]].forEach(([n, o], i) => S.lab(n, at(i + 3, -1), T0[i + 3] + 0.02, 0.78, o));
    S.lab('Olivary nucleus', () => ol[1].m.position.clone().add(V(0.1, 0, Z)), 0.86, 1, [70, 50]); S.lab('Motor: medial', at(0, -1), 0.86, 1, [-60, -140]); S.lab('Sensory: lateral', at(4, -1), 0.87, 1, [-40, 60]); S.lab('Nucleus ambiguus moves deeper', at(1, 1), 0.88, 1, [130, 10]); S.lab('Hypoglossal nerve', V(-0.85, -1.65, Z), 0.87, 1, [-60, 10]);
    return (t) => { const o = ss(t, 0.18, 0.34), k = o.toFixed(3);
      if (k !== last) { last = k; inn = sm(mix(I0, I1, o)); out = sm(mix(O0, O1, o)); sd.forEach((s, i) => { BA[i].set([...inn.slice(0, 21), ...out.slice(0, 21).reverse()], -Z, Z); AL[i].set([...inn.slice(20), ...out.slice(20).reverse()], -Z, Z); });
        const top = inn[40], ap = lerp(0.06, 0.5, o), arcP = (h) => Array.from({ length: 25 }, (_, i) => { const u = i / 24 * 2 - 1; return [u * (top[0] + 0.03), top[1] + h * (1 - u * u)]; }); RF.set([...arcP(ap + 0.07), ...arcP(ap).reverse()], -Z, Z); VE.set([...inn.map(p => [p[0], p[1]]), ...arcP(ap).reverse().slice(1, -1), ...inn.slice(1).reverse().map(p => [-p[0], p[1]])], -Z + 0.03, Z - 0.2); }
      cs.forEach(({ m, i, s }) => { const p = pos(i, t), q = ss(t, T0[i], T0[i] + 0.035); m.position.set(p[0] * s, p[1], 0.06); m.scale.set(Math.max(0.001, q), 1, Math.max(0.001, q)); m.visible = q > 0.01; });
      const mg = ss(t, 0.78, 0.88); ol.forEach(({ m, s }) => { m.position.set(s * lerp(1.35, 0.82, mg), lerp(0.0, -0.88, mg), 0.07); m.scale.set(0.27, 0.18, Z).multiplyScalar(Math.max(0.001, ss(t, 0.77, 0.81))); m.visible = t > 0.772; }); pyr.forEach(m => { m.visible = t > 0.79; m.scale.set(0.26 * ss(t, 0.79, 0.86) + 0.001, 0.14 * ss(t, 0.79, 0.86) + 0.001, Z); });
      n12.forEach(m => grow(m, ss(t, 0.42, 0.52))); n10.forEach(m => { const q = ss(t, 0.5, 0.57) * (1 - ss(t, 0.78, 0.8)); grow(m, q); }); };
  },
};
