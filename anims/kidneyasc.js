/* ---------- 46. Ascent of the kidneys: pelvic and horseshoe kidney */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e34';
import { kidneyE, adrE } from './_kit.js?v=e34';

export default {
  id: 'kidneyasc', look: 'real', title: 'Ascent of the kidneys: pelvic and horseshoe kidney', ch: 'Clinical embryology', sys: 'Urinary system', dur: 46, poster: 0.84,
  cam: [0.6, 0.4, 11.0, 0, -0.4, 0], view: keyCam([[0, 0.8, -0.6, 9.0, 0, -1.6, 0], [0.12, 1.6, 0.2, 11.4, 0, -0.4, 0], [0.3, 0.6, 0.6, 11.6, 0, 0.0, 0], [0.4, 2.4, 0.6, 8.6, 0.6, 0.4, 0], [0.52, -1.8, -0.2, 9.6, -0.3, -1.0, 0], [0.7, 0.6, 0.6, 10.0, 0, -0.8, 0], [0.86, 1.4, 1.6, 8.6, 0, -0.9, 0], [1, 0.6, 0.4, 11.0, 0, -0.5, 0]]),
  steps: [
    [0, 'The kidneys start in the pelvis', 'The permanent kidney, the metanephros, forms in the pelvis, below the bifurcation of the aorta, with its hilum facing forward.'],
    [0.1, 'Ascent and rotation (weeks 6 to 9)', 'As the lower body grows, the kidneys come to lie higher in the abdomen, reaching the suprarenal glands by week 9. On the way they rotate about 90 degrees, so the hilum turns to face medially.'],
    [0.2, 'A changing blood supply', 'During the ascent each kidney is supplied by arteries at successively higher levels: first from the common iliac artery, then from the lower aorta. The lower vessels normally degenerate as new ones form above.'],
    [0.34, 'Accessory renal arteries', 'In about a quarter of adults an earlier vessel persists as an accessory renal artery, often to the lower pole. These are end arteries. An accessory artery to the lower pole can cross the ureter and obstruct it, causing hydronephrosis.'],
    [0.5, 'Pelvic kidney', 'If a kidney fails to ascend, it stays in the pelvis close to the common iliac artery and is supplied by nearby vessels. It usually works normally, but it can be mistaken for a pelvic mass.'],
    [0.68, 'Horseshoe kidney', 'In about 1 in 600 people the lower poles fuse across the midline. The isthmus is caught under the root of the inferior mesenteric artery, so the kidneys stay low. Most cause no symptoms, but obstruction, stones and infection are more common, and it is frequent in Turner syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const AR = 0xbf3544, VE = 0x4c4384, KI = 0x8e3236, UR = 0xe0bf9c;
    const aoM = M(AR, { bump: 0.35 }), ao = tube([V(0, 2.8, -0.4), V(0, 0.5, -0.4), V(0, -1.6, -0.4)], 0.16, aoM, 40); g.add(ao);
    const ilR = tube([V(0, -1.6, -0.4), V(-0.5, -2.4, -0.35), V(-1.0, -3.4, -0.2)], 0.11, aoM, 24), ilL = tube([V(0, -1.6, -0.4), V(0.5, -2.4, -0.35), V(1.0, -3.4, -0.2)], 0.11, aoM, 24); g.add(ilR, ilL);
    const ivc = tube([V(-0.42, 2.8, -0.45), V(-0.42, 0.5, -0.45), V(-0.38, -1.7, -0.45)], 0.15, M(VE, { bump: 0.35 }), 40); g.add(ivc);
    const sma = tube([V(0, 1.9, -0.3), V(0, 1.7, 0.3), V(0.05, 1.2, 0.7)], 0.07, aoM, 16); g.add(sma);
    const ima = tube([V(0, -0.75, -0.28), V(0.05, -0.8, 0.15), V(0.35, -1.25, 0.45)], 0.06, aoM, 16); g.add(ima);
    const adr = [adrE(M(0xd8a24a, { bump: 0.5 }), V(-0.85, 2.15, -0.35), [0.3, 0.2, 0.15]), adrE(M(0xd8a24a, { bump: 0.5 }), V(0.85, 2.2, -0.35), [0.3, 0.2, 0.15])]; adr.forEach(a => g.add(a));
    const blad = ellip(M(0xd69a8c, { bump: 0.35 }), V(0, -3.2, 0.6), [0.6, 0.45, 0.45]); g.add(blad);
    const kM = M(KI, { bump: 0.5, coat: 0.9 }), kR = kidneyE(kM, V(), [0.38, 0.62, 0.26], -1), kL = kidneyE(kM, V(), [0.38, 0.62, 0.26], 1); g.add(kR, kL);
    const hilM = M(0xe8c8a8, { bump: 0.3 }), hR = ellip(hilM, V(), [0.12, 0.16, 0.1]), hL = ellip(hilM, V(), [0.12, 0.16, 0.1]); g.add(hR, hL);
    const isM = M(KI, { bump: 0.5, coat: 0.9, fade: true }), isth = ellip(isM, V(0, -1.15, -0.05), [0.6, 0.2, 0.2]); g.add(isth);
    const urM = M(UR, { bump: 0.3 }), uR = new THREE.Mesh(new THREE.BufferGeometry(), urM), uL = new THREE.Mesh(new THREE.BufferGeometry(), urM); g.add(uR, uL);
    const raM = M(AR, { bump: 0.3 }), raR = new THREE.Mesh(new THREE.BufferGeometry(), raM), raL = new THREE.Mesh(new THREE.BufferGeometry(), raM); g.add(raR, raL);
    const ghM = M(AR, { fade: true, bump: 0.3 }), ghosts = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), ghM); g.add(m); return m; });
    const accM = M(AR, { fade: true, bump: 0.3 }), acc = new THREE.Mesh(new THREE.BufferGeometry(), accM); g.add(acc);
    const hydM = M(0xe6c8b0, { fade: true, op: 0.7 }), hyd = ellip(hydM, V(), [0.22, 0.28, 0.16]); g.add(hyd);
    S.lab('Aorta', V(0, 2.5, -0.3), 0, 1, [-40, -10]);
    S.lab('Metanephros in the pelvis', V(0.85, -2.2, 0), 0.0, 0.1, [40, 0]);
    S.lab('Hilum faces forward', V(-0.85, -2.2, 0.25), 0.02, 0.1, [-44, 0]);
    S.lab('Suprarenal gland', V(0.85, 2.25, -0.25), 0.12, 0.5, [40, -10]);
    S.lab('Hilum turns medially', V(-0.6, 1.1, 0.1), 0.16, 0.34, [-44, 0]);
    S.lab('Lower vessels degenerate', V(0.5, -0.6, -0.3), 0.2, 0.34, [40, 20]);
    S.lab('Accessory artery to the lower pole', V(0.75, 0.45, 0.1), 0.36, 0.5, [40, 20]);
    S.lab('Ureter obstructed: hydronephrosis', V(0.6, 1.3, 0.25), 0.4, 0.5, [40, -20]);
    S.lab('Pelvic kidney', V(0.9, -2.3, 0.1), 0.54, 0.68, [40, 0]);
    S.lab('Inferior mesenteric artery', V(0.3, -1.2, 0.45), 0.68, 1, [40, -10]);
    S.lab('Isthmus (fused lower poles)', V(0, -1.2, 0.15), 0.72, 1, [-44, 20]);
    S.lab('Bladder', V(0, -3.2, 0.9), 0, 1, [40, 10]);
    let last = -1;
    const kp = (t, side) => { // position, rotation, tilt of one kidney
      const asc = ss(t, 0.04, 0.3); let y = lerp(-2.2, 1.3, asc), x = 0.85, rot = ss(t, 0.08, 0.3), tilt = 0;
      if (side > 0 && t > 0.5) { const k = ss(t, 0.5, 0.56) * (1 - ss(t, 0.66, 0.7)); y = lerp(y, -2.2, k); rot = lerp(rot, 0, k); }
      const h = ss(t, 0.68, 0.76); if (h > 0) { y = lerp(y, -0.55, h); x = lerp(x, 0.62, h); tilt = 0.45 * h; rot = lerp(rot, 0.2, h); }
      return { p: V(side * x, y, -0.1), rot, tilt };
    };
    const place = (k, h, st, side) => {
      k.position.copy(st.p); k.rotation.set(0, side * (Math.PI / 2) * st.rot, -side * st.tilt);
      const hp = st.p.clone().add(V(-side * 0.32 * st.rot, 0, 0.24 * (1 - st.rot))); h.position.copy(hp); return hp;
    };
    return (t) => {
      const key = Math.round(t * 300);
      const sR = kp(t, -1), sL = kp(t, 1);
      const hpR = place(kR, hR, sR, -1), hpL = place(kL, hL, sL, 1);
      if (key !== last) {
        last = key;
        reTube(uR, [hpR, hpR.clone().add(V(0.05, -0.5, 0.05)), V(-0.45, Math.min(hpR.y - 0.7, -2.0), 0.2), V(-0.2, -3.05, 0.5)], 0.045, 40);
        reTube(uL, [hpL, hpL.clone().add(V(-0.05, -0.5, 0.05)), V(0.45, Math.min(hpL.y - 0.7, -2.0), 0.2), V(0.2, -3.05, 0.5)], 0.045, 40);
        const art = (hp, side, pel) => pel ? [V(side * 0.45, -2.3, -0.35), V(side * 0.6, -2.25, -0.2), hp] : [V(0, Math.max(Math.min(hp.y, 2.4), -1.5), -0.4), V(side * 0.35, hp.y, -0.25), hp];
        reTube(raR, art(hpR, -1, hpR.y < -1.6), 0.055, 20); reTube(raL, art(hpL, 1, hpL.y < -1.6), 0.055, 20);
        const levels = [-2.0, -1.2, -0.3];
        ghosts.forEach((m, i) => { const yy = levels[i]; const pel = yy < -1.6; reTube(m, pel ? [V(0.45, -2.2, -0.35), V(0.7, yy, -0.2), V(0.85, yy + 0.05, -0.1)] : [V(0, yy, -0.4), V(0.4, yy, -0.25), V(0.75, yy + 0.05, -0.1)], 0.045, 16); });
        reTube(acc, [V(0, -0.15, -0.4), V(0.45, 0.15, -0.1), V(0.72, 0.75, 0.05)], 0.045, 20);
      }
      const asc = ss(t, 0.04, 0.3);
      setOp(ghM, win(t, 0.12, 0.34) * (asc > 0.3 && asc < 0.98 ? 1 : 0.4));
      setOp(accM, win(t, 0.34, 0.5)); hyd.position.copy(hpL.clone().add(V(0.05, 0, 0.08))); setOp(hydM, win(t, 0.4, 0.5));
      setOp(isM, ss(t, 0.7, 0.78));
    };
  },
};
