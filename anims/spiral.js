/* ---------- 239. Spiral artery remodelling and pre-eclampsia */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e17';
import { R, dots } from './_kit.js?v=e17';

export default {
  id: 'spiral', look: 'real', title: 'Spiral artery remodelling and pre-eclampsia', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.42,
  cam: [3.2, 0.6, 4.8, 0, 0.2, 0], view: keyCam([[0, 3.2, 0.6, 4.8, 0, 0.2, 0], [0.24, 2.4, 0.2, 3.6, 0, 0.0, 0], [0.5, 3.2, 0.6, 4.6, 0, 0.2, 0], [0.74, 3.6, 1.4, 5.0, 0, 0.6, 0], [1, 3.2, 0.6, 4.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Narrow, muscular spiral arteries', 'Maternal blood reaches the intervillous space through 30 to 60 spiral arteries. Before pregnancy they are narrow, coiled and muscular, able to constrict and limit flow.'],
    [0.24, 'Trophoblast invades the arteries', 'From the first trimester, extravillous trophoblast cells invade the decidua and move into the spiral arteries, both along their walls and down their lumens. Between about 8 and 18 weeks this invasion extends into the inner third of the myometrium.'],
    [0.5, 'Wide, low-resistance vessels', 'The trophoblast replaces the smooth muscle and elastic tissue of the wall with fibrinoid. The arteries become wide, flaccid channels that can no longer constrict, delivering a large, steady, slow flow of blood to the placenta.'],
    [0.74, 'When remodelling fails', 'If invasion is shallow, the arteries stay narrow and the placenta is poorly perfused. The stressed placenta releases factors such as soluble fms-like tyrosine kinase-1 that damage maternal endothelium, causing pre-eclampsia: hypertension and proteinuria after 20 weeks, with risk of eclampsia, HELLP syndrome and fetal growth restriction. Low-dose aspirin from early pregnancy reduces the risk in women at high risk.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const deM = M(0xe0b0a0, { bump: 0.6, op: 0.4, fade: true }), de = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.2, 2.0), deM); de.position.y = 0.6; g.add(de);
    const myM = M(0xb05a58, { bump: 0.6, op: 0.35, fade: true }), my = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.4, 2.0), myM); my.position.y = -0.7; g.add(my);
    const ivM = M(0x8a2a3a, { bump: 0.8, op: 0.75, fade: true }), iv = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.4, 2.0), ivM); iv.position.y = 1.4; g.add(iv);
    const pts = (k) => Array.from({ length: 30 }, (_, i) => { const u = i / 29, a = u * 12, amp = 0.18 * (1 - k); return V(amp * Math.cos(a), -1.4 + 2.6 * u, amp * Math.sin(a)); });
    const aM = M(0xb83040, { bump: 0.3, op: 0.8, fade: true }), art = tube(pts(0), 0.06, aM, 60); g.add(art);
    const trM = M(0xc080f0, { em: 0x6030a0, emI: 0.4 }), tr = dots(g, 30, trM, (i, t) => { const k = ss(t, 0.24 + 0.004 * i, 0.46 + 0.004 * i), depth = t > 0.74 ? lerp(1, 0.5, ss(t, 0.74, 0.8)) : 1; const y = lerp(1.2, 1.2 - 2.2 * depth * R(i), k), a = R(i + 5) * 6.28; return [V(0.12 * Math.cos(a) + 0.05, y, 0.12 * Math.sin(a)), 0.045 * ss(t, 0.22, 0.28)]; });
    const fl = new Flow(g, [V(0, -1.4, 0), V(0, 0, 0), V(0, 1.2, 0), V(0, 1.5, 0)], 18, 0xd01a2a, 0.05, 0.6);
    let last = -1;
    S.lab('Narrow, muscular spiral artery', V(0.2, -0.2, 0), 0.02, 0.24, [44, 10]);
    S.lab('Extravillous trophoblast invades', V(0.1, 0.8, 0), 0.24, 0.5, [-44, -10]);
    S.lab('Wide, low-resistance channel', V(0.3, 0.0, 0), 0.52, 0.74, [44, 10]);
    S.lab('Shallow invasion: narrow artery, placental ischaemia', V(0.2, -0.6, 0), 0.76, 1, [44, 10]);
    S.lab('Intervillous space', () => iv.position.clone().add(V(-1.2, 0, 1)), 0.02, 0.5, [-44, -10]);
    return (t) => {
      const s = t * D, k = ss(t, 0.4, 0.62) * (1 - ss(t, 0.76, 0.86)), key = Math.round(k * 30);
      if (key !== last) { last = key; reTube(art, pts(k), 0.06 + 0.18 * k, 60); }
      tr.set(t); fl.update(s * (0.6 + 0.4 * k), 0.6 + 0.6 * k); setOp(deM, 0.4); setOp(myM, 0.35); setOp(ivM, 0.75); setOp(aM, 0.8);
    };
  },
};
