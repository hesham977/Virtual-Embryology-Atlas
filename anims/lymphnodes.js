/* ---------- 184. Lymph nodes, tonsils and the thymus */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, SPHs } from '../anim.js?v=e33';
import { R, dots, face, torso, skinMat } from './_kit.js?v=e33';

export default {
  id: 'lymphnodes', look: 'real', title: 'Development of lymph nodes, tonsils and the thymus', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [0.6, 1.0, 7.6, 0, 0.6, 0], view: keyCam([[0, 0.6, 1.0, 7.6, 0, 0.6, 0], [0.24, 1.6, 1.0, 5.6, 0.2, 0.6, 0], [0.5, 0.8, 2.4, 3.6, 0, 2.2, 0], [0.74, 1.2, 1.6, 3.8, 0, 1.4, 0], [1, 0.6, 1.0, 7.6, 0, 0.6, 0]]),
  steps: [
    [0, 'Lymphatic vessels first', 'Lymphatic vessels bud from veins as lymph sacs from week 6 and spread through the body. Lymph nodes then form along these vessels, especially where lymph sacs were.'],
    [0.24, 'Building a lymph node', 'Mesenchyme invades the lymph sac and breaks it into a network of channels, the future sinuses. Lymphocytes from the thymus and bone marrow settle in it, forming the cortex and medulla, and a capsule develops around it. Germinal centres only appear after birth, when the node meets antigens.'],
    [0.5, 'The tonsils', 'The palatine tonsil forms from the endoderm of the second pharyngeal pouch, which is invaded by lymphoid tissue. Lymphoid aggregates also form the adenoids on the roof of the nasopharynx and the lingual tonsil.'],
    [0.74, 'The thymus', 'The thymus develops from the third pharyngeal pouches, which grow down into the chest and fuse. Lymphocyte precursors from the bone marrow enter it and mature into T cells. It is large in infants and involutes after puberty; absence of the thymus in DiGeorge syndrome causes T-cell immunodeficiency.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const T = torso(g, { mat: skinMat({ op: 0.3, fade: true, c: 0xf0c8b0 }) });
    const HG = new THREE.Group(); HG.position.y = 2.75; HG.scale.setScalar(0.62); g.add(HG); const F = face(HG, { mat: skinMat({ op: 0.3, fade: true, c: 0xf0c8b0 }) });
    const lv = M(0xe8e090, { op: 0.9, fade: true, em: 0x605010, emI: 0.25 });
    const paths = [[V(-0.25, 2.2, 0.15), V(-0.4, 1.55, 0.25), V(-0.85, 1.4, 0.2), V(-0.6, 0.4, 0.3), V(-0.55, -1.0, 0.3)], [V(0.25, 2.2, 0.15), V(0.4, 1.55, 0.25), V(0.85, 1.4, 0.2), V(0.6, 0.4, 0.3), V(0.55, -1.0, 0.3)], [V(-0.05, -0.8, 0.0), V(-0.05, 0.4, -0.1), V(0.04, 1.3, -0.05), V(0.28, 1.64, 0.05)]];
    const lvs = paths.map(p => { const m = tube(p, 0.028, lv, 30); g.add(m); return m; });
    const lnM = M(0xb898c8, { bump: 0.8, fade: true }), spots = [[-0.4, 1.9, 0.2], [0.4, 1.9, 0.2], [-0.85, 1.35, 0.25], [0.85, 1.35, 0.25], [-0.55, -0.95, 0.35], [0.55, -0.95, 0.35], [0.05, 0.2, -0.05], [-0.3, 2.1, 0.15], [0.3, 2.1, 0.15]];
    const lns = spots.map(([x, y, z]) => { const m = ellip(lnM, V(x, y, z), [0.09, 0.065, 0.065]); g.add(m); return m; });
    const N = 40, ly = dots(g, N, M(0x6080ff, { em: 0x4060c0, emI: 0.5 }), (i, t) => { const p = paths[i % 3], u = ((i / N) + t * 6) % 1, c = Math.min(p.length - 1.001, u * (p.length - 1)), j = Math.floor(c); return [p[j].clone().lerp(p[j + 1], c - j), 0.022 * (win(t, 0.26, 0.5) + win(t, 0.76, 1))]; });
    const tonM = M(0xd88aa0, { bump: 0.9, fade: true }), ton = [-1, 1].map(sd => { const m = ellip(tonM, V(sd * 0.12, 2.45, 0.3), [0.05, 0.08, 0.04]); g.add(m); return m; });
    const thM = M(0xe8d0b8, { bump: 0.8, fade: true }), thy = [-1, 1].map(sd => { const m = ellip(thM, V(sd * 0.13, 1.2, 0.25), [0.13, 0.28, 0.08]); g.add(m); return m; });
    const ht = ellip(M(0x8e2830, { bump: 0.5, fade: true }), V(0.1, 0.75, 0.05), [0.35, 0.38, 0.3]); g.add(ht);
    S.lab('Lymph sacs and vessels bud from veins', V(-0.6, 0.4, 0.35), 0.02, 0.24, [-44, -10]);
    S.lab('Thoracic duct', V(-0.05, 0.2, -0.08), 0.06, 0.24, [44, 10]);
    S.lab('Lymph nodes: mesenchyme invades the sacs', () => lns[3].position, 0.24, 0.5, [44, 10]);
    S.lab('Palatine tonsils (pouch 2)', () => ton[1].position, 0.5, 0.74, [44, -10]);
    S.lab('Thymus descends (pouch 3)', () => thy[1].position, 0.74, 1, [44, 0]);
    return (t) => {
      setOp(T.mat, 0.3); setOp(F.sk, 0.3); setOp(lv, 0.9 * ss(t, 0.02, 0.1)); setOp(lnM, ss(t, 0.22, 0.32)); const k = lerp(0.4, 1, ss(t, 0.24, 0.44)); lns.forEach(m => m.scale.set(0.09 * k, 0.065 * k, 0.065 * k));
      setOp(tonM, ss(t, 0.5, 0.56)); setOp(thM, ss(t, 0.72, 0.78)); thy.forEach(m => m.position.y = lerp(1.8, 1.2, ss(t, 0.74, 0.86))); setOp(ht.material, 0.6); ly.set(t);
    };
  },
};
