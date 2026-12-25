/* ---------- 13. Aortic (pharyngeal) arch arteries */
import * as THREE from 'three';
import { C, M, V, ellip, keyCam, lerp, mixC, reTube, setOp, ss, tube } from '../anim.js?v=e25';

export default {
  id: 'archarteries', look: 'real', title: 'Pharyngeal arch arteries and their adult derivatives', ch: 'Systemic embryology', dur: 50, poster: 0.72,
  cam: [3.2, 1.6, 5.6, 0, 0.3, 0], view: keyCam([[0, 3.6, 1.6, 6.6, 0, 0.3, 0], [0.18, 2.6, 1.8, 6.8, 0, 0.5, 0], [0.34, 1.8, 1.2, 7.0, 0, 0.5, 0], [0.5, 0.9, 1.2, 7.4, 0, 0.2, 0], [0.62, 1.5, 0.8, 7.2, 0, 0.0, 0], [0.76, 3.0, 0.6, 6.4, 0, 0.1, 0], [0.88, 1.3, 1.4, 7.4, 0, 0.2, 0], [1, 2.8, 1.6, 7.0, 0, 0.3, 0]]),
  steps: [
    [0, 'Pharyngeal arch arteries (weeks 4–6)', 'Each pharyngeal arch carries an artery from the aortic sac around the pharynx to the paired dorsal aortae. Five pairs form, numbered 1, 2, 3, 4 and 6, though they are never all present at once; the fifth fails to form or soon disappears.'],
    [0.16, 'Arches 1 and 2 regress', 'The first and second arch arteries largely disappear. Small parts remain: part of the maxillary artery from the first; the hyoid and stapedial arteries from the second.'],
    [0.32, 'Third arch: the carotid system', 'The third arches form the common carotid arteries and the first part of the internal carotids; the rest of each internal carotid comes from the dorsal aorta above. The segment of dorsal aorta between arches 3 and 4, the ductus caroticus, disappears. The external carotids sprout from the ventral part.'],
    [0.48, 'Fourth arch: aortic arch and right subclavian', 'On the left, the fourth arch becomes part of the arch of the aorta. On the right, it forms the first part of the right subclavian artery; the rest comes from the right dorsal aorta and the seventh intersegmental artery, and the right dorsal aorta below that regresses. The left subclavian comes from the left seventh intersegmental artery.'],
    [0.6, 'Sixth arch: pulmonary arteries and ductus arteriosus', 'The proximal parts of both sixth arches become the pulmonary arteries. On the left, the distal part persists as the ductus arteriosus, which carries blood from the pulmonary trunk to the aorta before birth. On the right, the distal part disappears.'],
    [0.74, 'Recurrent laryngeal nerves', 'The vagus sends a branch below each sixth arch. On the left, the nerve stays hooked under the ductus arteriosus. On the right, the distal sixth and fifth arches vanish, so the nerve moves up and hooks under the right subclavian artery.'],
    [0.88, 'At birth, and clinical correlations', 'The ductus arteriosus closes after birth and becomes the ligamentum arteriosum. A patent ductus gives a continuous machine-like murmur. Abnormal persistence or regression of these vessels causes coarctation of the aorta, a double aortic arch, or an aberrant right subclavian artery behind the oesophagus.'],
  ],
  build(S) {
    const g = S.root, Y = { 1: 1.75, 2: 1.3, 3: 0.85, 4: 0.35, 6: -0.15 }, R0 = 0x2f7f, INIT = 0xd25a5a;
    const RED = 0xd8434f, PINK = 0xe880a8, ORANGE = 0xf0894b, BLUE = 0x4f7fd8, PURPLE = 0x9b6fd0, GREY = 0xb9b4bd;
    const segs = [];
    const seg = (pts, r, fate) => { const mat = M(INIT, { fade: true }), m = tube(pts, r, mat, 40); g.add(m); const s = { m, mat, pts, r, ...fate }; segs.push(s); return s; };
    const VT = (s, y) => V(s * 0.18, y, 0.8), DA = (s, y) => V(s * 0.62, y, -0.55);
    const sac = ellip(M(INIT), V(0, -0.5, 0.85), [0.32, 0.3, 0.26]); g.add(sac);
    const pharynx = ellip(M(C.endo, { op: 0.25, fade: true }), V(0, 0.8, 0.1), [0.36, 1.4, 0.36]); g.add(pharynx);
    const A = {}, AP = {}, AD = {};
    for (const s of [-1, 1]) {
      for (const k of [1, 2, 3, 4]) {
        const y = Y[k];
        A[k + '' + s] = seg([VT(s, y), V(s * 0.7, y, 0.55), V(s * 0.95, y, 0.0), V(s * 0.82, y, -0.38), DA(s, y)], 0.06, k < 3 ? { reg: [k === 1 ? 0.18 : 0.22, k === 1 ? 0.28 : 0.32] } : k === 3 ? { to: PINK, at: 0.36 } : { to: s > 0 ? RED : ORANGE, at: 0.5 });
      }
      const y = Y[6];
      AP[s] = seg([VT(s, y), V(s * 0.7, y, 0.55), V(s * 0.95, y, 0.02)], 0.06, { to: BLUE, at: 0.62 });
      AD[s] = seg([V(s * 0.95, y, 0.02), V(s * 0.82, y, -0.38), DA(s, y)], 0.06, s > 0 ? { to: PURPLE, at: 0.62, lig: true } : { reg: [0.62, 0.7] });
      // ventral aortae (horns of the sac)
      seg([V(s * 0.12, -0.35, 0.85), VT(s, Y[6])], 0.07, { to: RED, at: 0.5 });
      seg([VT(s, Y[6]), VT(s, Y[4])], 0.07, { to: RED, at: 0.5 });
      seg([VT(s, Y[4]), VT(s, Y[3])], 0.065, { to: PINK, at: 0.36 });
      seg([VT(s, Y[3]), VT(s, Y[2])], 0.05, { to: PINK, at: 0.36 });
      seg([VT(s, Y[2]), VT(s, Y[1]), VT(s, 2.05)], 0.045, { to: PINK, at: 0.36 });
      // dorsal aortae
      seg([DA(s, 2.15), DA(s, Y[1]), DA(s, Y[2]), DA(s, Y[3])], 0.065, { to: PINK, at: 0.36 });
      seg([DA(s, Y[3]), DA(s, Y[4])], 0.07, { reg: [0.36, 0.46], dc: true });
      seg([DA(s, Y[4]), DA(s, Y[6]), DA(s, -0.6)], 0.08, { to: s > 0 ? RED : ORANGE, at: 0.5 });
      seg([DA(s, -0.6), V(s * 0.45, -1.0, -0.55), V(s * 0.08, -1.3, -0.55)], 0.08, s > 0 ? { to: RED, at: 0.5 } : { reg: [0.52, 0.62] });
      seg([DA(s, -0.6), V(s * 1.05, -0.65, -0.5), V(s * 1.6, -0.85, -0.35)], 0.055, { to: ORANGE, at: 0.5 });
      seg([V(s * 0.8, y, 0.33), V(s * 0.95, -0.6, 0.15), V(s * 1.05, -1.0, -0.05)], 0.04, { to: BLUE, at: 0.62 });
    }
    seg([V(0.05, -1.3, -0.55), V(0, -2.4, -0.5)], 0.1, { to: RED, at: 0.5 });
    const pt = tube([V(0, -0.85, 1.0), V(-0.05, -0.5, 1.05), V(0, -0.25, 0.95)], 0.1, M(BLUE, { fade: true }), 20); g.add(pt);
    // vagus and recurrent laryngeal nerves
    const nMat = M(0xf2d64a, { fade: true });
    const vag = [-1, 1].map(s => { const m = tube([V(s * 1.15, 2.2, -0.2), V(s * 1.15, 0.5, -0.15), V(s * 1.15, -1.8, -0.15)], 0.025, nMat, 20); g.add(m); return m; });
    const rln = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), nMat); g.add(m); return m; });
    const rlnPts = (s, h) => [V(s * 1.15, h - 0.25, -0.15), V(s * 1.0, h - 0.32, 0.05), V(s * 0.78, h - 0.22, 0.12), V(s * 0.6, h + 0.25, -0.05), V(s * 0.35, 1.75, -0.2)];
    const st = { hr: Y[6] };
    S.lab('Aortic sac', () => sac.position.clone().add(V(0.25, -0.1, 0.1)), 0, 0.5, [30, 26]);
    S.lab('Arch artery 1', A['1-1'].pts[2], 0, 0.22, [-40, -16]);
    S.lab('Arch artery 2', A['2-1'].pts[2], 0, 0.28, [-40, -8]);
    S.lab('Arch artery 3', A['3-1'].pts[2], 0, 0.34, [-40, 0]);
    S.lab('Arch artery 4', A['4-1'].pts[2], 0, 0.48, [-40, 6]);
    S.lab('Arch artery 6', AD[-1].pts[0], 0, 0.6, [-40, 16]);
    S.lab('Paired dorsal aortae', DA(1, 1.0), 0, 0.3, [36, -20]);
    S.lab('Pharynx', V(0.2, 1.1, 0.4), 0, 0.16, [30, -30]);
    S.lab('Ductus caroticus', DA(1, 0.6), 0.34, 0.46, [36, -10]);
    S.lab('Common carotid artery', A['31'].pts[2], 0.4, 1, [36, -14]);
    S.lab('Internal carotid artery', DA(1, 1.9), 0.42, 1, [36, -20]);
    S.lab('External carotid artery', VT(1, 1.85), 0.42, 1, [30, -30]);
    S.lab('Arch of aorta (left 4th)', A['41'].pts[2], 0.5, 1, [36, 4]);
    S.lab('Right subclavian artery (right 4th)', A['4-1'].pts[2], 0.5, 1, [-40, 0]);
    S.lab('Left subclavian (7th intersegmental)', V(1.55, -0.83, -0.37), 0.52, 1, [30, 20]);
    S.lab('Right dorsal aorta regresses', V(-0.4, -1.0, -0.55), 0.52, 0.66, [-40, 24]);
    S.lab('Pulmonary arteries (6th)', AP[-1].pts[1], 0.62, 1, [-40, 20]);
    S.lab('Ductus arteriosus (left 6th)', AD[1].pts[1], 0.62, 0.9, [36, 20]);
    S.lab('Ligamentum arteriosum', AD[1].pts[1], 0.9, 1, [36, 20]);
    S.lab('Left recurrent laryngeal nerve', V(0.9, Y[6] - 0.3, 0.08), 0.74, 1, [36, 34]);
    S.lab('Right recurrent laryngeal nerve', () => V(-0.9, st.hr - 0.3, 0.08), 0.76, 1, [-40, 34]);
    S.lab('Vagus nerve', V(-1.15, 1.5, -0.2), 0.72, 0.88, [-30, -24]);
    S.lab('Descending aorta', V(0, -2.1, -0.5), 0.5, 1, [30, 10]);
    S.lab('Pulmonary trunk', V(0, -0.8, 1.05), 0.62, 1, [30, 26]);
    let built = -1;
    return (t) => {
      for (const s of segs) {
        if (s.reg) { const k = 1 - ss(t, s.reg[0], s.reg[1]); setOp(s.mat, k); s.m.scale.setScalar(1); }
        else if (s.to !== undefined) { let c = mixC(INIT, s.to, ss(t, s.at, s.at + 0.08)); if (s.lig) c = mixC(c, GREY, ss(t, 0.88, 0.96)); s.mat.color.set(c); }
      }
      sac.material.color.set(mixC(INIT, RED, ss(t, 0.5, 0.58)));
      const lig = ss(t, 0.88, 0.96), key = Math.round(lig * 10);
      if (key !== built) { built = key; reTube(AD[1].m, AD[1].pts, lerp(0.06, 0.028, lig), 40); }
      setOp(pt.material, ss(t, 0.6, 0.68)); setOp(pharynx.material, 1 - ss(t, 0.2, 0.32));
      setOp(nMat, ss(t, 0.7, 0.78));
      const hr = lerp(Y[6], Y[4], ss(t, 0.78, 0.86)); st.hr = hr;
      if (t > 0.69) { reTube(rln[0], rlnPts(-1, hr), 0.022, 30); reTube(rln[1], rlnPts(1, Y[6]), 0.022, 30); }
      rln.forEach(m => { m.visible = t > 0.69; });
    };
  },
};
