/* ---------- 229. Nephroblastoma (Wilms tumour) */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';
import { R, dots , kidneyE } from './_kit.js?v=e20';

export default {
  id: 'wilms', look: 'real', title: 'Nephroblastoma (Wilms tumour) and nephrogenic rests', ch: 'Clinical embryology', sys: 'Urinary system', dur: 44, poster: 0.6,
  cam: [0.6, 0.4, 6.2, 0, 0.4, 0], view: keyCam([[0, 0.6, 0.4, 6.2, 0, 0.4, 0], [0.24, 0.4, 0.8, 3.8, -0.3, 0.6, 0], [0.5, 1.6, 0.6, 5.0, 0, 0.4, 0], [0.74, 0.6, 0.4, 6.0, 0, 0.4, 0], [1, 0.6, 0.4, 6.2, 0, 0.4, 0]]),
  steps: [
    [0, 'Blastema should be used up', 'In the developing kidney, metanephric blastema at the periphery is continually converted into nephrons. Nephrogenesis ends at about 36 weeks, when the last of the blastema has been used up.'],
    [0.24, 'Nephrogenic rests', 'In about one percent of infants small clusters of embryonic blastema persist after birth: nephrogenic rests. Most regress harmlessly, but they are the precursor lesion of nephroblastoma and are found in the kidneys of about a third of children with the tumour.'],
    [0.5, 'An embryonal tumour', 'Wilms tumour arises when a rest acquires further mutations and keeps growing. It reproduces the developing kidney, with blastema, tubules and stroma: a triphasic pattern. Genes involved include WT1, which is needed for kidney and gonad development, and genes in the imprinted region at 11p15.'],
    [0.74, 'Clinical features', 'It is the commonest kidney cancer of childhood, peaking at three to four years, and usually presents as a painless abdominal mass, sometimes with haematuria or hypertension. Risk is high in WAGR syndrome, Denys-Drash syndrome and Beckwith-Wiedemann syndrome, in whom ultrasound screening is offered. With surgery and chemotherapy about 90 percent are cured.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const kM = M(0x8e3236, { bump: 0.6, op: 0.85, fade: true }), kd = kidneyE(kM, V(0, 0.4, 0), [1.0, 1.6, 0.8]); g.add(kd);
    const bM = M(0x6070d0, { em: 0x3040a0, emI: 0.5 }), N = 46;
    const bl = dots(g, N, bM, (i, t) => { const a = R(i) * 6.28, b = (R(i + 9) - 0.5) * 2.6; return [V(1.0 * Math.cos(a) * Math.cos(b * 0.6), 0.4 + 1.6 * Math.sin(b * 0.6), 0.8 * Math.sin(a) * Math.cos(b * 0.6)).multiplyScalar(1.0).add(V(0, 0, 0)), 0.06 * (1 - ss(t, 0.05 + 0.003 * i, 0.2 + 0.003 * i))]; });
    const rM = M(0x7080e0, { em: 0x4050c0, emI: 0.7 }), rests = dots(g, 5, rM, (i, t) => { const a = [0.6, 2.2, 3.6, 4.6, 5.4][i], b = [0.3, -0.4, 0.5, 0.1, -0.2][i]; return [V(0.98 * Math.cos(a) * Math.cos(b), 0.4 + 1.55 * Math.sin(b), 0.78 * Math.sin(a) * Math.cos(b)), 0.09 * ss(t, 0.24, 0.32) * (i === 0 ? 1 : 1 - ss(t, 0.4, 0.5))]; });
    const tuM = M(0xe8d8d0, { bump: 0.6 }), tu = ellip(tuM, V(0.7, 0.75, 0.45), [0.1, 0.1, 0.1]); g.add(tu);
    const cpM = M(0xf8f0e8, { op: 0.35, fade: true }), cp = ellip(cpM, V(0.7, 0.75, 0.45), [0.1, 0.1, 0.1]); g.add(cp);
    S.lab('Metanephric blastema forming nephrons', V(0.9, 1.0, 0.4), 0.02, 0.24, [44, -10]);
    S.lab('Nephrogenic rests persist', V(0.8, 0.9, 0.4), 0.26, 0.5, [44, -10]);
    S.lab('Wilms tumour: blastema, tubules, stroma', () => tu.position, 0.52, 1, [44, -10]);
    S.lab('Pseudocapsule', () => cp.position.clone().add(V(0, 0.4 * cp.scale.y, 0)), 0.6, 0.74, [-44, -20]);
    return (t) => {
      bl.set(t); rests.set(t); const gr = ss(t, 0.48, 0.7); const r = lerp(0.1, 0.85, gr);
      tu.visible = gr > 0.01; tu.scale.set(r, r * 1.1, r * 0.9); tu.position.set(0.7 - 0.25 * gr, 0.75 + 0.1 * gr, 0.45 + 0.2 * gr);
      cp.visible = gr > 0.01; cp.scale.set(r * 1.06, r * 1.16, r * 0.96); cp.position.copy(tu.position); setOp(cpM, 0.35 * gr); setOp(kM, 0.85);
    };
  },
};
