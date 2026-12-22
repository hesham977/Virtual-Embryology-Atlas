/* ---------- 262. Necrotising enterocolitis in the preterm gut */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e18';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'nec', look: 'real', title: 'Necrotising enterocolitis in the preterm gut', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [2.6, 1.0, 4.8, 0, 0, 0], view: keyCam([[0, 2.6, 1.0, 4.8, 0, 0, 0], [0.24, 1.6, 0.6, 3.0, 0, 0, 0], [0.5, 2.6, 1.0, 4.2, 0, 0, 0], [0.74, 2.6, 1.4, 5.2, 0, 0, 0], [1, 2.6, 1.0, 4.8, 0, 0, 0]]),
  steps: [
    [0, 'An immature gut', 'The gut forms its villi and crypts by about 20 weeks, but in a preterm baby it is still immature: the epithelial barrier is leaky, motility is poor, immune responses are excessive, and blood flow is poorly regulated.'],
    [0.24, 'Bacteria and inflammation', 'After feeds begin, abnormal bacterial colonisation, especially with formula feeding, triggers an exaggerated inflammatory response through Toll-like receptor 4 in the immature epithelium. Mucosal injury lets bacteria invade the bowel wall.'],
    [0.5, 'Necrosis and gas in the wall', 'The bowel wall becomes ischaemic and necrotic, most often in the terminal ileum and colon. Gas-forming bacteria produce gas within the wall, pneumatosis intestinalis, seen on X-ray as bubbles or lines, and gas may track into the portal vein. Perforation causes free air in the abdomen.'],
    [0.74, 'Presentation and prevention', 'Babies develop feeding intolerance, a distended, discoloured abdomen, bloody stools and signs of sepsis. Treatment is bowel rest, nasogastric decompression and antibiotics, with surgery for perforation or deterioration. Breast milk, particularly the mother\'s own, and probiotics reduce the risk. Survivors may have strictures or short bowel syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const wM = M(0xd88a7a, { bump: 0.7, op: 0.55, fade: true, side: THREE.DoubleSide }), wall = tube([V(-2.6, 0, 0), V(-1.0, 0.2, 0), V(1.0, -0.2, 0), V(2.6, 0, 0)], 0.6, wM, 60); g.add(wall);
    const vi = dots(g, 90, M(0xe8a090, { bump: 0.5 }), (i, t) => { const x = -2.4 + 4.8 * R(i), a = R(i + 5) * 6.28, inj = x > -0.4 && x < 1.4 ? ss(t, 0.3, 0.5) : 0; return [V(x, 0.42 * Math.cos(a) + 0.15 * Math.sin(x), 0.42 * Math.sin(a)), [0.05, 0.12 * (1 - 0.8 * inj), 0.05]]; });
    const bac = dots(g, 60, M(0x60c060, { em: 0x208020, emI: 0.4 }), (i, t) => { const x = -2.2 + 4.4 * R(i + 20), a = R(i + 30) * 6.28, inv = ss(t, 0.3, 0.46) * (x > -0.4 && x < 1.4 ? 1 : 0); const r = 0.25 + 0.3 * inv; return [V(x, r * Math.cos(a), r * Math.sin(a)), 0.03 * ss(t, 0.2, 0.26)]; });
    const gas = dots(g, 40, M(0xe8f4ff, { coat: 1, op: 0.85, fade: true }), (i, t) => { const x = -0.3 + 1.6 * R(i + 70), a = R(i + 80) * 6.28; return [V(x, 0.58 * Math.cos(a), 0.58 * Math.sin(a)), 0.06 * ss(t, 0.52, 0.62)]; });
    const nM = M(0x3a1a20, { bump: 0.8, fade: true }), nz = ellip(nM, V(0.5, 0, 0.2), [0.9, 0.55, 0.5]); g.add(nz);
    S.lab('Immature villi and leaky barrier', V(-1.6, 0.45, 0), 0.02, 0.24, [-44, -10]);
    S.lab('Bacteria invade the injured mucosa', V(0.4, 0.4, 0.3), 0.26, 0.5, [44, -10]);
    S.lab('Gas in the bowel wall (pneumatosis)', V(0.6, 0.55, 0.2), 0.52, 0.74, [44, -10]);
    S.lab('Necrotic segment, risk of perforation', () => nz.position, 0.6, 1, [44, 10]);
    return (t) => { vi.set(t); bac.set(t); gas.set(t); setOp(nM, 0.55 * ss(t, 0.5, 0.64)); setOp(wM, 0.55); };
  },
};
