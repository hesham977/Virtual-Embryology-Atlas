/* ---------- 283. Retinoblastoma and the two-hit hypothesis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'retinoblastoma', look: 'real', title: 'Retinoblastoma and the two-hit hypothesis', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 3.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.6, 3.6, 0, 0, 0], [0.24, 2.2, 0.4, 2.6, -0.2, 0, -0.3], [0.5, 2.2, 0.4, 2.6, -0.2, 0, -0.3], [0.74, 0.2, 0.2, 3.0, 0, 0, 0.3], [1, 0.4, 0.6, 3.6, 0, 0, 0]]),
  steps: [
    [0, 'Retinal progenitors divide rapidly', 'During fetal life and early childhood, progenitor cells in the developing retina divide rapidly before differentiating into photoreceptors and other neurons. The RB1 protein restrains this division by holding the E2F transcription factors in check.'],
    [0.24, 'Two hits are needed', 'A retinoblastoma forms when both copies of RB1 are lost in a single retinal cell, likely a cone precursor. In heritable retinoblastoma one faulty copy is inherited and present in every cell, so a single further hit in any retinal cell is enough: tumours are often bilateral, multiple and appear earlier.'],
    [0.5, 'Sporadic retinoblastoma', 'In non-heritable cases both hits must happen by chance in the same cell, so tumours are usually single and one-sided and appear later. This difference in timing led Knudson to propose the two-hit hypothesis for tumour suppressor genes.'],
    [0.74, 'Leukocoria and treatment', 'The commonest sign is a white pupil, leukocoria, noticed in flash photographs, or a squint, usually before the age of three. Treatment includes intra-arterial or systemic chemotherapy, laser, cryotherapy, radiotherapy or removal of the eye, with cure rates above 95 percent in high-income countries. People with heritable disease have lifelong risks of other cancers, especially osteosarcoma, and their children need screening.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const mkEye = (x) => { const G = new THREE.Group(); G.position.x = x; g.add(G); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.75, 40, 28), M(0xf2ece4, { bump: 0.3, op: 0.35, fade: true })); G.add(gl); const ret = new THREE.Mesh(new THREE.SphereGeometry(0.72, 40, 28, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), M(0xd88a7a, { bump: 0.6, side: THREE.DoubleSide })); ret.rotation.x = Math.PI / 2; G.add(ret); const ir = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.3, 32), M(0x4a7aa0, { side: THREE.DoubleSide })); ir.position.z = 0.7; G.add(ir); return G; };
    const L = mkEye(-0.95), Rr = mkEye(0.95);
    const cells = dots(g, 60, M(0x8060c0, { em: 0x402080, emI: 0.3 }), (i, t) => { const s = i < 30 ? -0.95 : 0.95, a = R(i) * 6.28, ph = Math.PI * (0.6 + 0.35 * R(i + 9)); return [V(s + 0.68 * Math.sin(ph) * Math.cos(a), 0.68 * Math.sin(ph) * Math.sin(a), 0.68 * Math.cos(ph)), 0.035 * win(t, 0.0, 0.3)]; });
    const hit = dots(g, 60, M(0xff4040, { em: 0xc02020, emI: 0.6 }), (i, t) => { const s = i < 30 ? -0.95 : 0.95, a = R(i) * 6.28, ph = Math.PI * (0.6 + 0.35 * R(i + 9)); const inh = i >= 30 && t > 0.24; return [V(s + 0.69 * Math.sin(ph) * Math.cos(a), 0.69 * Math.sin(ph) * Math.sin(a), 0.69 * Math.cos(ph)), inh ? 0.02 * ss(t, 0.24, 0.3) * (1 - ss(t, 0.74, 0.8)) : 0.0001]; });
    const tM = M(0xf4f0e0, { bump: 1.0 }), tum = [V(0.95 + 0.4, 0.2, -0.45), V(0.95 - 0.35, -0.3, -0.5), V(0.95 + 0.1, 0.45, -0.5), V(-0.95 + 0.3, -0.25, -0.55)].map((p, i) => { const m = ellip(tM, p, [0.01, 0.01, 0.01]); m.userData.i = i; g.add(m); return m; });
    const lcM = M(0xf8f8f4, { em: 0x606060, emI: 0.3, fade: true }), lc = ellip(lcM, V(0.95, 0, 0.71), [0.12, 0.12, 0.01]); g.add(lc);
    S.lab('Dividing retinal progenitors (RB1 restrains division)', V(-0.95, 0.5, 0.0), 0.02, 0.24, [-44, -10]);
    S.lab('Heritable: first hit in every cell', V(0.95, 0.6, 0.0), 0.26, 0.5, [44, -10]);
    S.lab('Bilateral, multiple tumours', () => tum[0].position, 0.36, 0.74, [44, -10]);
    S.lab('Sporadic: single tumour in one eye', () => tum[3].position, 0.5, 0.74, [-44, 10]);
    S.lab('Leukocoria', () => lc.position, 0.76, 1, [44, 10]);
    return (t) => { cells.set(t); hit.set(t); tum.forEach(m => { const i = m.userData.i, k = i < 3 ? ss(t, 0.34 + 0.04 * i, 0.5 + 0.04 * i) : ss(t, 0.52, 0.66); const r = 0.01 + 0.22 * k; m.scale.set(r, r, r * 0.8); }); setOp(lcM, ss(t, 0.76, 0.84)); };
  },
};
