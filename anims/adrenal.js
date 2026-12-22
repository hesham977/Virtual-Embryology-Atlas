/* ---------- 84. Development of the suprarenal (adrenal) gland */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, SPHs } from '../anim.js?v=e22';
import { kidneyGeo, adrenalGeo } from './_kit.js?v=e22';

export default {
  id: 'adrenal', look: 'real', title: 'Development of the suprarenal gland: cortex and medulla', ch: 'Systemic embryology', sys: 'Urinary system', dur: 42, poster: 0.5,
  cam: [0.6, 0.6, 6.2, 0, 0.4, 0], view: keyCam([[0, 0.6, 0.6, 6.4, 0, 0.4, 0], [0.22, 2.0, 0.8, 5.2, 0, 0.6, 0], [0.44, 0.4, 1.0, 4.6, 0, 0.8, 0], [0.66, -1.4, 0.4, 5.6, 0, 0.4, 0], [0.84, 0.6, 0.6, 6.4, 0, 0.4, 0], [1, 0.6, 0.6, 6.4, 0, 0.4, 0]]),
  steps: [
    [0, 'Two origins', 'The cortex of the suprarenal gland develops from mesoderm of the posterior abdominal wall, near the developing gonad. The medulla comes from neural crest cells, which migrate into the cortex from nearby sympathetic ganglia.'],
    [0.22, 'Neural crest cells become chromaffin cells', 'The invading neural crest cells become chromaffin cells, modified postganglionic sympathetic neurons that secrete adrenaline and noradrenaline into the blood. Tumours of these cells are phaeochromocytomas, and in children neuroblastoma can arise from the same lineage.'],
    [0.44, 'A large fetal cortex', 'The fetal cortex is very large and makes the precursors from which the placenta forms oestrogens. At birth the suprarenal glands are about 10 to 20 times larger relative to body weight than in the adult.'],
    [0.66, 'Rapid regression after birth', 'After birth the fetal cortex regresses quickly, and the glands shrink in the first year. The adult cortex then differentiates into its three zones: glomerulosa, fasciculata and, by about age 3, reticularis.'],
    [0.84, 'Congenital adrenal hyperplasia', 'Because the fetal cortex is active, enzyme defects such as 21-hydroxylase deficiency already have effects before birth, causing virilisation of female fetuses and, after birth, salt loss.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const kid = new THREE.Mesh(kidneyGeo(1, 1.35), M(0x8e3236, { bump: 0.5, coat: 0.9 })); kid.position.set(0, -0.95, 0); kid.rotation.z = 0.15; g.add(kid);
    const cxM = M(0xd8a24a, { bump: 0.6, op: 0.6, fade: true }), cx = new THREE.Mesh(adrenalGeo(2), cxM); cx.position.set(-0.05, 0.45, 0); g.add(cx); cx.userData.b = [1, 1, 1];
    const fzM = M(0xe8c06a, { bump: 0.6, op: 0.5, fade: true }), fz = ellip(fzM, V(0, 0.7, 0), [0.72, 0.48, 0.36]); g.add(fz);
    const mdM = M(0x8a4a5a, { bump: 0.6, fade: true }), md = ellip(mdM, V(0, 0.7, 0), [0.25, 0.18, 0.15]); g.add(md);
    const gang = ellip(M(0xf0e0b8, { bump: 0.4 }), V(-1.8, 0.5, -0.6), [0.25, 0.25, 0.25]); g.add(gang);
    const nc = new Flow(g, [V(-1.8, 0.5, -0.6), V(-1.2, 0.8, -0.4), V(-0.5, 0.75, -0.15), V(0, 0.7, 0)], 16, 0xffd24a, 0.05, 0.4, {});
    const zM = M(0xf0d080, { fade: true, op: 0.6, side: THREE.DoubleSide }), zones = [0.62, 0.52, 0.42].map((r, i) => { const z = ellip(M([0xf0d890, 0xe8b85a, 0xc8803a][i], { fade: true, op: 0.55 }), V(0, 0.7, 0), [r * 1.2, r * 0.75, r * 0.6]); g.add(z); return z; });
    S.lab('Kidney', V(0.7, -1.1, 0.5), 0, 1, [44, 10]);
    S.lab('Cortex from mesoderm', V(0.8, 0.9, 0.3), 0.02, 0.22, [44, -10]);
    S.lab('Neural crest cells from sympathetic ganglia', V(-1.8, 0.7, -0.4), 0.02, 0.44, [-44, -10]);
    S.lab('Medulla: chromaffin cells', V(0, 0.75, 0.3), 0.24, 0.44, [44, 0]);
    S.lab('Large fetal cortex', V(0.9, 1.1, 0.3), 0.46, 0.66, [44, -20]);
    S.lab('Fetal cortex regresses', V(0.7, 0.9, 0.3), 0.68, 0.84, [44, -10]);
    S.lab('Glomerulosa, fasciculata, reticularis', V(0.6, 0.7, 0.5), 0.74, 1, [44, 10]);
    return (t) => {
      const s = t * D, big = ss(t, 0.44, 0.56) * (1 - ss(t, 0.66, 0.78)), reg = ss(t, 0.66, 0.78);
      const sc = 1 + 0.6 * big - 0.25 * reg; cx.scale.set(sc, sc, sc * 1.6); fz.scale.set(0.72 * sc * (1 - reg), 0.48 * sc * (1 - reg) + 0.001, 0.36 * sc * (1 - reg) + 0.001);
      setOp(fzM, ss(t, 0.4, 0.46) * (1 - reg)); setOp(mdM, ss(t, 0.22, 0.34)); md.scale.setScalar(lerp(0.1, 0.25, ss(t, 0.22, 0.4)));
      zones.forEach((z, i) => setOp(z.material, ss(t, 0.74 + i * 0.03, 0.8 + i * 0.03) * 0.55)); setOp(cxM, 1 - 0.4 * ss(t, 0.74, 0.8));
      nc.update(s, win(t, 0.04, 0.4));
    };
  },
};
