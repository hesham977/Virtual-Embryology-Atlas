/* ---------- 239. Spiral artery remodelling and pre-eclampsia */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e63';
import { R, dots } from './_kit.js?v=e63';

export default {
  id: 'spiral', look: 'real', title: 'Spiral artery remodelling and pre-eclampsia', ch: 'Clinical embryology', sys: 'Placenta and membranes', dur: 46, poster: 0.42,
  cam: [3.2, 0.6, 4.8, 0, 0.2, 0], view: keyCam([[0, 3.2, 0.6, 4.8, 0, 0.2, 0], [0.24, 2.4, 0.2, 3.6, 0, 0.0, 0], [0.5, 3.2, 0.6, 4.6, 0, 0.2, 0], [0.74, 3.6, 1.4, 5.0, 0, 0.6, 0], [1, 3.2, 0.6, 4.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Narrow, muscular spiral arteries', 'Maternal blood reaches the intervillous space through 80 to 100 spiral arteries. Before pregnancy they are narrow, coiled and muscular, able to constrict and limit flow.'],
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
    const aM = M(0xb83040, { bump: 0.3, op: 0.55, fade: true }), art = tube(pts(0), 0.075, aM, 90); g.add(art);
    const trM = M(0xc080f0, { em: 0x6030a0, emI: 0.4 }), tr = dots(g, 30, trM, (i, t) => { const k = ss(t, 0.24 + 0.004 * i, 0.46 + 0.004 * i), depth = t > 0.74 ? lerp(1, 0.5, ss(t, 0.74, 0.8)) : 1; const y = lerp(1.2, 1.2 - 2.2 * depth * R(i), k), a = R(i + 5) * 6.28; return [V(0.12 * Math.cos(a) + 0.05, y, 0.12 * Math.sin(a)), 0.045 * ss(t, 0.22, 0.28)]; });
    const wide = (t) => ss(t, 0.4, 0.62) * (1 - ss(t, 0.76, 0.86));
    const fl = dots(g, 18, M(0xd01a2a, { em: 0x801018, emI: 0.4 }), (i, t) => { const k = wide(t), u = (i / 18 + t * D * (0.05 + 0.05 * k)) % 1, v = Math.min(1, u * 1.12), a = v * 12, amp = 0.18 * (1 - k), w = u > 0.89 ? (u - 0.89) / 0.11 : 0; return [V(amp * Math.cos(a) + 0.5 * w * Math.sin(i * 2.3), -1.4 + 2.6 * v + 0.25 * w, amp * Math.sin(a) + 0.4 * w * Math.cos(i * 2.3)), 0.045 + 0.035 * k]; });
    let last = -1;
    S.lab('Narrow, muscular spiral artery', () => pts(wide(0))[14].clone().add(V(0, 0, 0.05)), 0.02, 0.24, [44, 10]);
    S.lab('Extravillous trophoblast invades', V(0.1, 0.8, 0), 0.24, 0.5, [-44, -10]);
    S.lab('Wide, low-resistance channel', V(0.15, 0.0, 0.18), 0.52, 0.74, [44, 10]);
    S.lab('Shallow invasion: narrow artery, placental ischaemia', () => pts(0)[9].clone().add(V(0, 0, 0.05)), 0.76, 1, [44, 10]);
    S.lab('Intervillous space', () => iv.position.clone().add(V(-1.2, 0, 1)), 0.02, 0.5, [-44, -10]);
    return (t) => {
      const s = t * D, k = wide(t), key = Math.round(k * 30);
      if (key !== last) { last = key; reTube(art, pts(k), 0.075 + 0.165 * k, 90); }
      tr.set(t); fl.set(t); setOp(deM, 1); setOp(myM, 1); setOp(ivM, 0.75); setOp(aM, 1);
    };
  },
};
