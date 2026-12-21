/* ---------- 184. Lymph nodes, tonsils and the thymus */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, SPHs } from '../anim.js?v=e15';

export default {
  id: 'lymphnodes', look: 'real', title: 'Development of lymph nodes, tonsils and the thymus', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 44, poster: 0.62,
  cam: [0.4, 0.6, 6.0, 0, 0.4, 0], view: keyCam([[0, 0.4, 0.6, 6.0, 0, 0.4, 0], [0.24, 1.2, 0.8, 4.0, 0.6, 0.6, 0], [0.5, 0.4, 1.2, 4.6, 0, 1.4, 0], [0.74, 0.6, 0.4, 4.6, 0, 0.0, 0], [1, 0.4, 0.6, 6.0, 0, 0.4, 0]]),
  steps: [
    [0, 'Lymphatic vessels first', 'Lymphatic vessels bud from veins as lymph sacs from week 6 and spread through the body. Lymph nodes then form along these vessels, especially where lymph sacs were.'],
    [0.24, 'Building a lymph node', 'Mesenchyme invades the lymph sac and breaks it into a network of channels, the future sinuses. Lymphocytes from the thymus and bone marrow settle in it, forming the cortex and medulla, and a capsule develops around it. Germinal centres only appear after birth, when the node meets antigens.'],
    [0.5, 'The tonsils', 'The palatine tonsil forms from the endoderm of the second pharyngeal pouch, which is invaded by lymphoid tissue. Lymphoid aggregates also form the adenoids on the roof of the nasopharynx and the lingual tonsil.'],
    [0.74, 'The thymus', 'The thymus develops from the third pharyngeal pouches, which grow down into the chest and fuse. Lymphocyte precursors from the bone marrow enter it and mature into T cells. It is large in infants and involutes after puberty; absence of the thymus in DiGeorge syndrome causes T-cell immunodeficiency.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const body = ellip(M(0xe3a88e, { bump: 0.4, op: 0.25, fade: true }), V(0, 0, 0), [1.2, 1.8, 0.6]); g.add(body);
    const lv = M(0xe0e0a0, { op: 0.8, fade: true }), lvs = [[V(-0.3, 1.6, 0.2), V(-0.5, 0.6, 0.2), V(-0.4, -0.8, 0.2)], [V(0.3, 1.6, 0.2), V(0.6, 0.4, 0.2), V(0.5, -1.0, 0.2)]].map(p => { const m = tube(p, 0.025, lv, 20); g.add(m); return m; });
    const lnM = M(0xc8b0d0, { bump: 0.7, fade: true }), lns = [[0.55, 1.2], [-0.5, 0.9], [0.6, 0.0], [-0.45, -0.5], [0.5, -0.9]].map(([x, y]) => { const m = ellip(lnM, V(x, y, 0.25), [0.1, 0.07, 0.07]); g.add(m); return m; });
    const N = 30, ly = new THREE.InstancedMesh(SPHs, M(0x6080ff, { em: 0x4060c0, emI: 0.5, fade: true }), N); g.add(ly); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V();
    const tonM = M(0xd88aa0, { bump: 0.9, fade: true }), ton = [-1, 1].map(sd => { const m = ellip(tonM, V(sd * 0.2, 1.75, 0.45), [0.07, 0.1, 0.05]); g.add(m); return m; });
    const thM = M(0xe8d0b8, { bump: 0.7, fade: true }), thy = [-1, 1].map(sd => { const m = ellip(thM, V(sd * 0.15, 0.8, 0.4), [0.14, 0.32, 0.1]); g.add(m); return m; });
    S.lab('Lymphatic vessels', V(-0.5, 0.6, 0.3), 0.02, 0.24, [-44, -10]);
    S.lab('Lymph nodes', V(0.6, 0.0, 0.35), 0.24, 0.5, [44, 10]);
    S.lab('Palatine tonsils (pouch 2)', V(0.2, 1.75, 0.55), 0.5, 0.74, [44, -10]);
    S.lab('Thymus (pouch 3)', V(0.15, 0.8, 0.5), 0.74, 1, [44, 0]);
    return (t) => {
      setOp(body.material, 0.25); setOp(lv, 0.8 * ss(t, 0.02, 0.1)); setOp(lnM, ss(t, 0.22, 0.32)); lns.forEach(m => m.scale.setScalar(lerp(0.4, 1, ss(t, 0.24, 0.44)) * 0.1 / 0.1)); lns.forEach(m => m.scale.set(0.1 * lerp(0.4, 1, ss(t, 0.24, 0.44)), 0.07 * lerp(0.4, 1, ss(t, 0.24, 0.44)), 0.07));
      setOp(tonM, ss(t, 0.5, 0.56)); setOp(thM, ss(t, 0.72, 0.78)); thy.forEach(m => m.position.y = lerp(1.4, 0.8, ss(t, 0.74, 0.86)));
      setOp(ly.material, win(t, 0.26, 0.5) + win(t, 0.76, 1)); const tgt = t > 0.7 ? V(0, 0.8, 0.45) : V(0.55, 0.0, 0.3);
      for (let i = 0; i < N; i++) { const u = ((i / N) + t * 8) % 1; sc.setScalar(0.025); ly.setMatrixAt(i, m4.compose(V(lerp(0, tgt.x, u) + 0.1 * Math.sin(i), lerp(-1.4, tgt.y, u), tgt.z), q, sc)); } ly.instanceMatrix.needsUpdate = true;
    };
  },
};
