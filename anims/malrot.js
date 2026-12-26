/* ---------- 50. Malrotation of the midgut and volvulus */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e34';

export default {
  id: 'malrot', look: 'real', title: 'Malrotation of the midgut and volvulus', ch: 'Clinical embryology', sys: 'Digestive system', dur: 48, poster: 0.66,
  cam: [0.6, 0.4, 9.2, 0, -0.3, 0], view: keyCam([[0, 0.472, 0.744, 11.092, 0, -0.4, 0], [0.2, 1.652, 0.726, 10.62, 0, -0.3, 0], [0.42, -1.416, 1.616, 8.968, 0, 0, 0], [0.58, 0.708, 2.832, 7.788, 0, -0.2, 0], [0.76, -0.944, 0.708, 8.968, 0, -0.2, 0], [0.9, 1.18, 0.744, 10.148, 0, -0.4, 0], [1, 0.472, 0.744, 11.092, 0, -0.4, 0]]),
  steps: [
    [0, 'Normal rotation', 'While it returns to the abdomen the midgut loop completes a 270 degree counterclockwise rotation around the superior mesenteric artery. The duodenojejunal flexure ends up on the left, the caecum in the right lower quadrant, and the mesentery has a broad attachment running obliquely across the posterior abdominal wall.'],
    [0.2, 'Malrotation', 'If rotation stops early, the caecum lies high, under the liver, near the midline. The duodenum does not cross to the left, and fibrous peritoneal bands, Ladd bands, run from the caecum across the duodenum to the right abdominal wall. In nonrotation the small bowel lies on the right and the colon on the left.'],
    [0.42, 'A narrow mesentery', 'Because its two ends lie close together, the mesentery is attached by a narrow stalk around the superior mesenteric artery. The whole midgut hangs on this pedicle and can twist.'],
    [0.58, 'Midgut volvulus', 'The bowel twists clockwise around the superior mesenteric artery. Its blood supply is cut off and the gut becomes ischaemic. Ladd bands can also compress the duodenum on their own.'],
    [0.76, 'Clinical picture', 'Sudden bilious vomiting in a newborn means malrotation with volvulus until proved otherwise. A contrast study shows the duodenojejunal flexure on the right, and ultrasound may show the whirlpool sign of vessels twisted around the artery.'],
    [0.9, 'Treatment', 'This is a surgical emergency. In the Ladd procedure the volvulus is untwisted, the bands are divided, the mesentery is widened, and the bowel is left in nonrotation, usually with the appendix removed.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const BW = new THREE.Color(0xd88a7a), ISCH = new THREE.Color(0x4e2240);
    const smaM = M(0xbf3544, { bump: 0.3 }), sma = tube([V(0, 2.4, -0.6), V(0, 1.6, -0.2), V(0.05, 0.4, 0.3), V(0.1, -0.8, 0.5)], 0.09, smaM, 30); g.add(sma);
    const stM = M(0xd48474, { bump: 0.5 }), st = ellip(stM, V(0.9, 2.1, 0.1), [0.9, 0.55, 0.5]); st.rotation.z = -0.4; g.add(st);
    const liver = ellip(M(0x7a2a24, { bump: 0.5 }), V(-1.5, 2.6, -0.2), [1.4, 0.6, 0.8]); g.add(liver);
    const duoM = M(0xd48474, { bump: 0.5 }), duo = new THREE.Mesh(new THREE.BufferGeometry(), duoM); g.add(duo);
    const sbM = M(0xd88a7a, { bump: 0.5, coat: 0.9 }), sb = new THREE.Mesh(new THREE.BufferGeometry(), sbM); g.add(sb);
    const coM = M(0xc98c76, { bump: 0.55 }), colon = new THREE.Mesh(new THREE.BufferGeometry(), coM); g.add(colon);
    const caeM = M(0xc98c76, { bump: 0.55 }), cae = ellip(caeM, V(), [0.32, 0.32, 0.3]); g.add(cae);
    const mesM = M(0xf0d8b8, { op: 0.4, fade: true, side: THREE.DoubleSide, flat: true }), mes = new THREE.Mesh(new THREE.BufferGeometry(), mesM); g.add(mes);
    const ladM = M(0xf2e6d6, { fade: true, bump: 0.2 }), lad = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), ladM); g.add(m); return m; });
    const whM = M(0xbf3544, { fade: true, bump: 0.3 }), whirl = new THREE.Mesh(new THREE.BufferGeometry(), whM); g.add(whirl);
    const N = {
      dj: V(0.7, 0.9, 0.2), duo: [V(0.35, 1.75, 0.3), V(-0.5, 1.6, 0.3), V(-0.75, 0.9, 0.3), V(-0.3, 0.55, 0.3), V(0.4, 0.6, 0.2), V(0.7, 0.9, 0.2)],
      sbC: V(0.0, -0.6, 0.8), cae: V(-1.5, -1.7, 0.5), col: [V(-1.55, -0.3, 0.4), V(-1.5, 1.2, 0.5), V(0, 1.3, 0.8), V(1.6, 1.4, 0.5), V(1.7, -0.5, 0.4), V(1.6, -1.9, 0.4), V(0.4, -2.4, 0.5)],
      root: [V(0.6, 0.9, -0.1), V(-1.4, -1.6, -0.1)],
    };
    const R = {
      dj: V(-0.4, -0.3, 0.3), duo: [V(0.35, 1.75, 0.3), V(-0.5, 1.6, 0.3), V(-0.65, 0.9, 0.3), V(-0.55, 0.2, 0.3), V(-0.4, -0.3, 0.3)],
      sbC: V(-0.9, -0.9, 0.8), cae: V(-0.3, 0.8, 0.9), col: [V(0.3, 1.05, 0.9), V(0.9, 1.2, 0.7), V(1.5, 1.0, 0.5), V(1.6, 0.0, 0.4), V(1.6, -1.0, 0.4), V(1.5, -1.9, 0.4), V(0.4, -2.4, 0.5)],
      root: [V(0.1, 0.5, -0.1), V(-0.2, 0.1, -0.1)],
    };
    const L = (a, b, k) => a.clone().lerp(b, k);
    const LA = (a, b, k) => { const n = Math.max(a.length, b.length), o = []; for (let i = 0; i < n; i++) o.push(L(a[Math.min(i, a.length - 1)], b[Math.min(i, b.length - 1)], k)); return o; };
    const axis = V(0.05, -1, 0.35).normalize(), piv = V(0, 0.6, 0.2);
    const twist = (p, ang) => p.clone().sub(piv).applyAxisAngle(axis, ang).add(piv);
    S.lab('Superior mesenteric artery', V(0.0, 1.95, -0.35), 0, 0.42, [40, -20]);
    S.lab('Duodenojejunal flexure (left)', N.dj, 0.02, 0.2, [44, 0]);
    S.lab('Caecum (right lower quadrant)', N.cae, 0.04, 0.2, [-44, 10]);
    S.lab('Broad mesenteric root', V(-0.4, -0.35, 0.1), 0.08, 0.2, [-44, -10]);
    S.lab('Caecum high, near the midline', R.cae, 0.24, 0.58, [-44, -10]);
    S.lab('Ladd bands across the duodenum', V(-1.0, 0.85, 0.7), 0.26, 0.58, [-44, -20]);
    S.lab('Small bowel on the right', R.sbC, 0.3, 0.42, [-44, 20]);
    S.lab('Colon on the left', V(1.6, 0.0, 0.5), 0.3, 0.42, [44, 0]);
    S.lab('Narrow mesenteric pedicle', V(0, 0.3, 0.2), 0.44, 0.58, [44, -10]);
    S.lab('Twist around the SMA', V(0.05, 0.4, 0.5), 0.6, 0.9, [44, -20]);
    const isP = V();
    S.lab('Ischaemic bowel', () => isP, 0.66, 0.9, [-44, 20]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300);
      const k = ss(t, 0.2, 0.3), vol = ss(t, 0.6, 0.72) * (1 - ss(t, 0.9, 0.97)), isch = ss(t, 0.66, 0.78) * (1 - ss(t, 0.92, 0.98));
      const ang = -1.6 * Math.PI * vol;
      if (key !== last) {
        last = key;
        const dj = L(N.dj, R.dj, k), sbC = L(N.sbC, R.sbC, k), caeP = L(N.cae, R.cae, k);
        reTube(duo, LA(N.duo, R.duo, k), 0.17, 60);
        const pts = [dj];
        for (let i = 1; i <= 70; i++) { const u = i / 71, a = i * 0.62, r = 0.62 + 0.28 * Math.sin(i * 0.31); pts.push(sbC.clone().add(V(r * Math.cos(a) + 0.25 * Math.sin(i * 0.23), 0.95 - u * 1.9 + 0.28 * Math.sin(a * 1.37), 0.5 * r * Math.sin(a) + 0.15 * Math.cos(i * 0.41)))); }
        pts.push(caeP.clone().add(V(0.25, 0.1, 0)));
        const tw = pts.map((p, i) => (i === 0 ? p : twist(p, ang * Math.min(1, i / 10))));
        reTube(sb, tw, 0.115, 700); isP.copy(tw[38]);
        const caeT = twist(caeP, ang); cae.position.copy(caeT);
        reTube(colon, [caeT, ...LA(N.col, R.col, k).map((p, i) => (i < 2 ? twist(p, ang * (1 - i * 0.5)) : p))], 0.17, 120);
        const r0 = L(N.root[0], R.root[0], k), r1 = L(N.root[1], R.root[1], k);
        const mg = new THREE.BufferGeometry(); const c = sbC.clone().add(V(0, 0, -0.2)), a = twist(c.clone().add(V(-0.6, 0.6, 0)), ang), b = twist(c.clone().add(V(0.6, -0.6, 0)), ang);
        mg.setAttribute('position', new THREE.Float32BufferAttribute([r0.x, r0.y, r0.z, r1.x, r1.y, r1.z, a.x, a.y, a.z, r1.x, r1.y, r1.z, b.x, b.y, b.z, a.x, a.y, a.z], 3)); mg.computeVertexNormals(); mes.geometry.dispose(); mes.geometry = mg;
        lad.forEach((m, i) => reTube(m, [caeT.clone().add(V(-0.1, 0.1 * i, 0)), V(-1.1, 0.9 + 0.12 * i, 0.7), V(-2.2, 1.0 + 0.15 * i, 0.1)], 0.035, 20));
        const hp = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a2 = u * 6 * Math.PI * vol; hp.push(V(0.05 + 0.22 * Math.cos(a2), 1.2 - u * 1.4, 0.3 + 0.22 * Math.sin(a2))); }
        reTube(whirl, hp, 0.045, 120);
      }
      sbM.color.copy(BW).lerp(ISCH, isch); coM.color.set(0xc98c76).lerp(ISCH, isch * 0.6); caeM.color.copy(coM.color);
      setOp(ladM, ss(t, 0.24, 0.3) * (1 - ss(t, 0.9, 0.95))); setOp(whM, vol); setOp(mesM, 1);
    };
  },
};
