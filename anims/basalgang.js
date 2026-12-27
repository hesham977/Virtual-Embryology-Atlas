/* ---------- 309. Basal nuclei and internal capsule (coronal section of the forebrain) */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, setOp, lerp, slabGeom, Slab, tissue } from '../anim.js?v=e47';
import { grow, dots, R } from './_kit.js?v=e47';
import { vtube } from './_repro.js?v=e47';

// The left half is a mirror image: the outline is flipped and re-ordered so that its surfaces still face outward.
class MSlab extends Slab { constructor(m, s) { super(m); this.s = s; } set(loop, a, b) { super.set(this.s > 0 ? loop : loop.map(p => [-p[0], p[1]]).reverse(), a, b); } }

export default {
  id: 'basalgang', look: 'real', title: 'Development of the basal nuclei and the internal capsule', ch: 'Systemic embryology', sys: 'Nervous system', dur: 82, poster: 0.76,
  cam: [0, 0.3, 7, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 7.0, 0, 0, 0], [0.2, 1.2, 0.3, 5.6, 0.6, 0, 0], [0.42, 0.2, 0.3, 6.6, 0.1, 0, 0], [0.62, 0.5, 0.4, 5.4, 0.7, 0, 0], [0.8, 0.6, 0.5, 6.4, 0.3, 0, 0], [0.88, 5.6, 1.0, 3.6, 0.6, 0, -0.2], [1, 6.0, 0.9, 2.6, 0.6, 0, -0.2]]),
  steps: [
    [0, 'Two hemispheres in section', 'This is a coronal section through the forebrain. On each side is a telencephalic vesicle, the future cerebral hemisphere, with a large lateral ventricle inside. In the middle is the diencephalon, with the narrow third ventricle between the two developing thalami.'],
    [0.2, 'The ganglionic eminence', 'In the sixth week the floor of each hemisphere thickens and bulges into the lateral ventricle. This swelling is the ganglionic eminence, the source of the corpus striatum. Many inhibitory interneurons are also born here and migrate from it into the cerebral cortex.'],
    [0.42, 'The internal capsule cuts through', 'The hemisphere then fuses with the lateral wall of the diencephalon. Nerve fibres growing between the cortex, the thalamus, the brain stem and the spinal cord pass through the corpus striatum. They form a thick sheet of white matter, the internal capsule.'],
    [0.62, 'Caudate and lentiform nuclei', 'The capsule divides the striatum into two parts. The medial part, beside the ventricle, is the caudate nucleus. The lateral part is the putamen, which joins the globus pallidus to form the lentiform nucleus. The thalamus lies medial to the capsule, which explains the arrangement seen in every brain section.'],
    [0.82, 'Growth and clinical points', 'As the hemisphere grows backward and downward into a C shape, it carries the ventricle and the caudate nucleus with it, so the tail of the caudate ends in the temporal lobe. The germinal matrix over the caudate is rich in fragile vessels, and is the usual site of bleeding in very preterm babies.'],
  ],
  build(S) {
    const g = S.root, Z = 0.5, sd = [-1, 1], N = 72;
    const wallM = tissue(0xe8c8b0, { glow: 0xffd8c8, coat: 0.6, coatR: 0.35 }), ctxM = tissue(0xb8909a, { coat: 0.6, coatR: 0.35 }), geM = tissue(0xd07850), thM = tissue(0x9a80c0), caM = tissue(0xe07a4a), puM = tissue(0xd05a60), gpM = tissue(0xe8b070), icM = tissue(0xf6f0dc, { fade: true, coat: 0.5, coatR: 0.4 }), csf = tissue(0x5a90c8, { op: 0.5, fade: true });
    const mk = (m) => sd.map((k) => { const s = new MSlab(m, k); g.add(s.mesh); return s; }), H = mk(wallM), C = mk(ctxM), GE = mk(geM), TH = mk(thM), CA = mk(caM), PU = mk(puM), GP = mk(gpM), VE = mk(csf);
    puM.userData.skin = true;
    const ov = (cx, cy, rx, ry, rot = 0, sq = 1, n = N) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), x = rx * Math.sign(c) * Math.abs(c) ** sq, y = ry * Math.sign(s) * Math.abs(s) ** sq; return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; });
    const ring = (o, i) => { const r = []; o.forEach(p => r.push(p)); r.push(o[0]); r.push(i[0]); for (let k = i.length - 1; k >= 0; k--) r.push(i[k]); return r; };
    const third = tube([V(0, 0.35, 0.02), V(0, -0.2, 0.02), V(0, -0.75, 0.02)], 0.05, csf, 12), roof = ellip(wallM, V(0, 0.45, 0), [0.45, 0.1, Z]), hyp = ellip(thM, V(0, -0.9, 0), [0.4, 0.2, Z]); g.add(third, roof, hyp);
    const fib = sd.flatMap(s => Array.from({ length: 16 }, (_, i) => { const z = lerp(-0.42, 0.62, (i % 8) / 7), f = (i < 8 ? 0 : 1), m = tube([V(s * lerp(1.5, 2.3, f), lerp(1.25, 0.9, f), z), V(s * lerp(1.15, 1.45, f), 0.6, z), V(s * 1.02, 0.1, z), V(s * 0.8, -0.45, z), V(s * 0.42, -1.2, z), V(s * 0.3, -1.9, z)], 0.04, icM, 50); g.add(m); return m; }));
    const inter = dots(g, 60, tissue(0x60c090), (i, t) => { const s = i % 2 ? 1 : -1, u = ((R(i) + t * 5) % 1), a = lerp(-1.1, 1.3, u), on = ss(t, 0.26, 0.3) * (1 - ss(t, 0.41, 0.44)); return [V(s * (1.3 + 0.95 * Math.cos(a)), 0.15 + 1.0 * Math.sin(a), Z + 0.05), 0.04 * on * Math.sin(u * Math.PI)]; });
    const cc = new THREE.Group(); g.add(cc); const cmat = tissue(0xe07a4a, { fade: true }), arc = (r0, r1) => new THREE.Mesh(vtube([V(0.98, 0.3, 0.65), V(1.0, 0.85, 0.3), V(1.05, 1.0, -0.4), V(1.15, 0.55, -1.2), V(1.3, -0.3, -1.25), V(1.45, -0.95, -0.7), V(1.5, -1.05, 0.1)], (u) => lerp(r0, r1, Math.min(1, u * 1.6)), { seg: 60, rad: 18 }), cmat); sd.forEach(s => { const m = arc(0.2, 0.06); m.scale.x = s; if (s < 0) m.material.side = THREE.DoubleSide; cc.add(m); });
    S.lab('Lateral ventricle', V(1.25, 0.65, Z), 0.02, 0.42, [70, -60]); S.lab('Third ventricle', V(0, 0, Z), 0.02, 0.42, [-10, -140]); S.lab('Thalamus', V(-0.45, -0.1, Z + 0.05), 0.03, 0.82, [-30, 150]); S.lab('Wall of the hemisphere', V(-2.2, 0.4, Z), 0.03, 0.2, [-30, -40]);
    S.lab('Ganglionic eminence', V(1.3, -0.35, Z + 0.05), 0.25, 0.42, [70, 70]); S.lab('Interneurons migrate to the cortex', V(2.25, 0.2, Z + 0.05), 0.29, 0.41, [20, -60]); S.lab('Internal capsule', V(1.02, 0.1, 0.66), 0.5, 0.82, [-30, -170]);
    S.lab('Caudate nucleus', V(0.78, 0.42, Z + 0.06), 0.66, 0.82, [-60, -110]); S.lab('Head of the caudate', V(1.15, 0.5, 0.62), 0.87, 1, [-70, -50]); S.lab('Lentiform nucleus', V(2.0, -0.1, 0.1), 0.87, 1, [-60, 110]); S.lab('Putamen', V(1.75, -0.1, Z + 0.05), 0.66, 0.82, [70, 10]); S.lab('Globus pallidus', V(1.32, -0.25, Z + 0.05), 0.67, 0.82, [90, 70]); S.lab('Tail of the caudate, temporal lobe', V(1.52, -0.98, -0.4), 0.88, 1, [70, 50]);
    let last = '';
    return (t) => { const e = ss(t, 0.18, 0.34), f = ss(t, 0.42, 0.6), gr = ss(t, 0.05, 0.5), sp = ss(t, 0.56, 0.68), k = [e, f, gr, sp].map(v => v.toFixed(2)).join();
      const tr = ss(t, 0.82, 0.88), th = lerp(0.2, 0.42, gr);
      if (k !== last) { last = k; sd.forEach((s, i) => { const out = ov(1.32, 0.1, 1.22, 1.3), inn = out.map(([x, y]) => { const dx = x - 1.32, dy = y - 0.1, l = Math.hypot(dx, dy); return [1.32 + dx * (1 - th / l), 0.1 + dy * (1 - th / l)]; }), mid = out.map(([x, y]) => { const dx = x - 1.32, dy = y - 0.1, l = Math.hypot(dx, dy); return [1.32 + dx * (1 - 0.1 / l), 0.1 + dy * (1 - 0.1 / l)]; });
          C[i].set(ring(out, mid), -Z, Z); H[i].set(ring(mid, inn), -Z, Z);
          VE[i].set(ov(1.32, 0.1, 1.22 - th - 0.01, 1.3 - th - 0.01), -Z + 0.02, Z - 0.12);
          TH[i].set(ov(lerp(0.32, 0.44, gr), -0.2, lerp(0.24, 0.34, gr), lerp(0.45, 0.52, gr), 0, 0.9), -Z, Z + 0.02);
          GE[i].set(ov(1.35, lerp(-0.85, -0.3, e), lerp(0.4, 0.78, e), lerp(0.12, 0.55, e) * (1 - 0.1 * f), 0, 0.85), -Z, Z + 0.02 - 0.06 * sp);
          CA[i].set(ov(0.84, 0.42, 0.2 * sp + 0.01, 0.3 * sp + 0.01, -0.35), -Z, Z + 0.05); PU[i].set(ov(1.75, -0.12, 0.26 * sp + 0.01, 0.52 * sp + 0.01, -0.1), -Z, Z + 0.05); GP[i].set(ov(1.36, -0.24, 0.19 * sp + 0.01, 0.34 * sp + 0.01, -0.35), -Z, Z + 0.05); [CA, PU, GP].forEach(o => { o[i].mesh.visible = sp > 0.02; }); }); }
      geM.color.set(0xd07850).lerp(new THREE.Color(0xe8c8b0), sp); fib.forEach((m, i) => grow(m, ss(t, 0.42 + (i % 8) * 0.004, 0.56 + (i % 8) * 0.004))); inter.set(t);
      setOp(cmat, tr); setOp(icM, 1 - 0.6 * tr); [PU, GP].forEach(o => o[1].mesh.scale.set(1, lerp(1, 0.85, tr), lerp(1, 0.85, tr))); cc.visible = tr > 0.01; [H, C, VE, GE, CA].forEach(o => { if (o !== CA || tr > 0.4) o[1].mesh.visible = tr < 0.4; else o[1].mesh.visible = sp > 0.02; }); };
  },
};
