/* ---------- 27. Ear */
import * as THREE from 'three';
import { Blobs, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e33';

export default {
  id: 'ear', look: 'real', title: 'Ear development: inner, middle and external ear', ch: 'Systemic embryology', dur: 54, poster: 0.5,
  cam: [0, 0.4, 6.4, 0, 0, 0], view: keyCam([[0, -1.2, 0.6, 4.6, -1.0, 0.2, 0], [0.14, -0.6, 0.8, 4.4, -0.4, 0.2, 0], [0.3, 1.4, 1.6, 4.6, 0.0, 0.3, 0], [0.48, -1.4, 0.8, 4.6, 0.0, 0.0, 0], [0.6, 1.0, 0.6, 5.6, 1.4, 0.0, 0], [0.74, 4.6, 0.6, 3.4, 3.0, 0.1, 0], [0.88, 3.0, 0.8, 7.6, 1.2, 0.1, 0], [1, 3.0, 0.8, 7.6, 1.2, 0.1, 0]]),
  steps: [
    [0, 'Otic placode (week 4)', 'The inner ear starts as a thickening of surface ectoderm beside the hindbrain, the otic placode. It sinks to form the otic pit, then pinches off as the otic vesicle, or otocyst.'],
    [0.14, 'Otic vesicle divides', 'The vesicle divides into a dorsal utricular part and a ventral saccular part. An endolymphatic duct grows from it toward the dura.'],
    [0.28, 'Semicircular canals and utricle', 'Three flattened outpocketings of the utricular part form the semicircular canals: the centres of each fold fuse and disappear, leaving the canals. Each canal widens at one end into an ampulla carrying a crista for balance.'],
    [0.44, 'Cochlear duct', 'The saccular part sends out the cochlear duct, which coils two and a half turns by week 8. Its connection to the saccule narrows to the ductus reuniens, and the spiral organ of Corti develops in its wall. Surrounding mesenchyme forms the bony labyrinth.'],
    [0.58, 'Middle ear', 'The first pharyngeal pouch forms the tympanic cavity and auditory tube. The ossicles come from arch cartilages: malleus and incus from the first arch, stapes from the second. Their muscles follow their arch nerves: tensor tympani from the trigeminal, stapedius from the facial.'],
    [0.72, 'External ear', 'The external acoustic meatus develops from the first pharyngeal cleft, and the tympanic membrane forms where cleft meets pouch. The auricle forms from six hillocks, three on the first arch and three on the second, which fuse; the ears start low on the neck and rise as the mandible grows.'],
    [0.86, 'Clinical correlations', 'Rubella in weeks 7 and 8 damages the organ of Corti and causes deafness. Low-set or malformed ears accompany chromosomal syndromes and first-arch syndromes. Preauricular tags and pits are remnants of the hillocks.'],
  ],
  build(S) {
    const g = S.root, EC = 0xe2b4a0, OT = 0xc8b0d8, COCH = 0xe6c890, AM = 0xe0524c;
    const hb = ellip(M(0xd8b4c4, { bump: 0.8, coat: 0.6, op: 0.3, fade: true }), V(-2.2, 0, 0), [0.9, 1.6, 0.9]); g.add(hb);
    const skin = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.4, 1, 1), M(EC, { op: 0.5, fade: true, side: THREE.DoubleSide })); skin.rotation.y = Math.PI / 2; skin.position.set(-0.4, 0, 0); g.add(skin);
    const oMat = M(0xffffff, { vc: true, sheen: 0.3, rough: 0.45, bump: 0.2 }), O = new Blobs(64, oMat, 1.4); g.add(O.mc);
    const canMat = M(OT, { sheen: 0.4 }), canals = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), canMat); g.add(m); return m; });
    const amp = [0, 1, 2].map(() => { const m = ellip(M(OT), V(), [0.09, 0.09, 0.09]); g.add(m); return m; });
    const cMat = M(COCH, { sheen: 0.4 }), coch = new THREE.Mesh(new THREE.BufferGeometry(), cMat); g.add(coch);
    const edMat = M(OT), ed = new THREE.Mesh(new THREE.BufferGeometry(), edMat); g.add(ed);
    // middle ear: ossicles and tympanic cavity
    const midX = 1.5, ossMat1 = M(0xe8705f, { fade: true }), ossMat2 = M(0x5aa6e0, { fade: true });
    const mall = ellip(ossMat1, V(midX + 0.35, 0.15, 0), [0.08, 0.28, 0.08]), inc = ellip(ossMat1, V(midX + 0.15, 0.25, 0), [0.1, 0.16, 0.08]), stap = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 20), ossMat2);
    stap.position.set(midX - 0.05, 0.12, 0); stap.rotation.y = Math.PI / 2; g.add(mall, inc, stap);
    const tcMat = M(0xf2be45, { op: 0.35, fade: true, side: THREE.DoubleSide }), tc = ellip(tcMat, V(midX + 0.15, 0.1, 0), [0.45, 0.4, 0.35]); g.add(tc);
    const atMat = M(0xf2be45, { fade: true }), at = tube([V(midX, -0.15, 0), V(midX - 0.3, -0.6, 0.2), V(midX - 0.6, -1.1, 0.35)], 0.07, atMat, 20); g.add(at);
    const tmMat = M(0xe9d7c8, { op: 0.8, fade: true, side: THREE.DoubleSide }), tm = new THREE.Mesh(new THREE.CircleGeometry(0.34, 32), tmMat); tm.position.set(midX + 0.62, 0.1, 0); tm.rotation.y = Math.PI / 2 - 0.3; g.add(tm);
    const meMat = M(EC, { fade: true, side: THREE.DoubleSide }), meat = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.8, 24, 1, true), meMat); meat.rotation.z = Math.PI / 2; meat.position.set(midX + 1.05, 0.1, 0); g.add(meat);
    // auricle from six hillocks
    const aMat = M(0xffffff, { vc: true, sheen: 0.3, rough: 0.5, bump: 0.25, fade: true }), A = new Blobs(56, aMat, 1.0); A.mc.position.set(3.05, 0.1, 0); A.mc.rotation.y = Math.PI / 2; g.add(A.mc);
    const st = { ves: V(), coch: V(), can: V() };
    S.lab('Hindbrain (rhombencephalon)', V(-2.2, 1.0, 0.6), 0, 0.3, [-36, -20]);
    S.lab('Otic placode', V(-0.35, 0.2, 0.3), 0.01, 0.08, [36, -20]);
    S.lab('Otic pit → otic vesicle', () => st.ves, 0.06, 0.16, [36, -20]);
    S.lab('Utricular part', () => st.ves.clone().add(V(0, 0.25, 0)), 0.16, 0.3, [36, -24]);
    S.lab('Saccular part', () => st.ves.clone().add(V(0, -0.3, 0)), 0.16, 0.3, [36, 24]);
    S.lab('Endolymphatic duct', V(-0.2, 1.0, -0.1), 0.18, 0.58, [-36, -20]);
    S.lab('Semicircular canals', () => st.can, 0.3, 0.58, [36, -26]);
    S.lab('Ampulla', () => amp[0].position, 0.34, 0.58, [-36, 10]);
    S.lab('Cochlear duct (2½ turns)', () => st.coch, 0.46, 0.6, [36, 20]);
    S.lab('Malleus and incus (1st arch)', V(midX + 0.3, 0.4, 0.1), 0.6, 0.74, [36, -30]);
    S.lab('Stapes (2nd arch)', V(midX - 0.05, 0.12, 0.1), 0.62, 0.74, [-36, -24]);
    S.lab('Tympanic cavity (1st pouch)', V(midX + 0.15, -0.2, 0.3), 0.62, 0.74, [-36, 24]);
    S.lab('Auditory tube', V(midX - 0.6, -1.1, 0.35), 0.64, 0.74, [-36, 10]);
    S.lab('Tympanic membrane', V(midX + 0.62, 0.35, 0.1), 0.72, 0.86, [-30, -30]);
    S.lab('External acoustic meatus (1st cleft)', V(midX + 1.05, -0.15, 0.2), 0.74, 0.9, [30, 30]);
    S.lab('Auricular hillocks (arches 1 and 2)', V(3.1, 0.5, 0.2), 0.74, 0.84, [30, -30]);
    S.lab('Auricle', V(3.1, 0.6, 0.2), 0.84, 1, [30, -30]);
    let last = -1;
    const VES = V(0.2, 0, 0);
    return (t) => {
      const sink = ss(t, 0.02, 0.12), div = ss(t, 0.14, 0.26), cn = ss(t, 0.28, 0.42), co = ss(t, 0.44, 0.58), au = ss(t, 0.74, 0.86);
      const pos = V(lerp(-0.32, 0.2, sink), 0, 0); st.ves.copy(pos);
      const key = Math.round(t * 500);
      if (key !== last) {
        last = key;
        O.begin();
        if (t < 0.12) O.add(V(-0.35 + 0.5 * sink, 0, 0), [lerp(0.08, 0.38, sink), 0.42, 0.42], OT);
        else {
          O.add(V(0.2, lerp(0, 0.22, div), 0), [0.36, lerp(0.38, 0.24, div), 0.34], OT);
          if (div > 0.02) O.add(V(0.2, -0.32 * div, 0), [0.3, 0.24, 0.3], mixCO(OT, COCH, co));
          if (t < 0.14) O.add(V(0.2, 0, 0), [0.15, 0.15, 0.15], 0, -2);   // hollow
        }
        if (t < 0.12) O.add(V(-0.35 + 0.5 * sink - 0.15, 0, 0), [0.15, 0.2, 0.2], 0, -1.2);
        O.end();
        // canals: three arcs at right angles above the utricle
        const R = 0.38 * cn, cpos = V(0.2, 0.45, 0); st.can.copy(cpos).add(V(0, R, 0));
        const arcs = [[V(1, 0, 0), V(0, 1, 0)], [V(0, 0, 1), V(0, 1, 0)], [V(1, 0, 0), V(0, 0, 1)]];
        arcs.forEach(([a, b], i) => {
          const c = cpos.clone().add(i === 2 ? V(0, -0.05, 0) : V(0, 0, 0)), pts = [];
          for (let k = 0; k <= 24; k++) { const th = -0.4 + (Math.PI + 0.8) * k / 24 * cn; pts.push(c.clone().addScaledVector(a, Math.cos(th) * (R + 0.001)).addScaledVector(b, Math.sin(th) * (R + 0.001))); }
          if (cn > 0.02) reTube(canals[i], pts, 0.05 * cn + 0.001, 40); canals[i].visible = cn > 0.02;
          amp[i].position.copy(pts[1]); amp[i].scale.setScalar(0.09 * cn + 0.001);
        });
        // cochlear duct: a cone-shaped helix
        coch.visible = co > 0.02;
        if (coch.visible) { const pts = [], turns = 2.5 * co, N = 80; for (let k = 0; k <= N; k++) { const u = k / N, a = u * turns * Math.PI * 2, r = lerp(0.42, 0.12, u); pts.push(V(0.2 + Math.cos(a) * r * 0.9, -0.45 - u * 0.4, Math.sin(a) * r)); } reTube(coch, pts, 0.07, 120); st.coch.copy(pts[pts.length - 1]); }
        ed.visible = div > 0.02; if (ed.visible) reTube(ed, [V(0.1, 0.2, -0.1), V(-0.05, 0.6 * div + 0.3, -0.1), V(-0.2, 1.0 * div + 0.2, -0.1)], 0.04, 16);
        // auricle hillocks fuse into an ear shape
        if (t > 0.72) {
          A.begin();
          const H = [[0.15, 0.35], [0.28, 0.05], [0.2, -0.25], [-0.2, 0.4], [-0.3, 0.05], [-0.2, -0.3]];
          H.forEach(([x, y], i) => { const fx = lerp(x, x * 0.8, au), fy = lerp(y, y * 1.5, au), ang = Math.atan2(fy, fx), rr = Math.hypot(fx, fy); const p = V(Math.cos(ang) * rr * lerp(1, 1.25, au), Math.sin(ang) * rr * lerp(1, 1.25, au), 0); A.add(p, [lerp(0.14, 0.22, au), lerp(0.14, 0.24, au), 0.12], i < 3 ? 0xe8705f : 0x5aa6e0); });
          A.add(V(0, 0, 0.05), [0.12, 0.16, 0.2], 0, -1.6);
          A.end();
        }
      }
      skin.visible = t < 0.18; setOp(skin.material, 1 - ss(t, 0.08, 0.16));
      const mid = ss(t, 0.58, 0.66); [ossMat1, ossMat2, tcMat, atMat].forEach(m => setOp(m, mid)); setOp(tmMat, ss(t, 0.72, 0.78)); setOp(meMat, ss(t, 0.74, 0.8));
      setOp(aMat, ss(t, 0.72, 0.76)); A.mc.visible = t > 0.72;
      setOp(hb.material, 1 - ss(t, 0.3, 0.4));
    };
  },
};
const mixCO = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), Math.min(1, Math.max(0, k))).getHex();
