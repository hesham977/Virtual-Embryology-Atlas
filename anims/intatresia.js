/* ---------- 120. Jejunoileal atresia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e22';

export default {
  id: 'intatresia', look: 'real', title: 'Intestinal atresia: a vascular accident', ch: 'Clinical embryology', sys: 'Digestive system', dur: 42, poster: 0.62,
  cam: [0.4, 0.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 6.4, 0, 0, 0], [0.24, 1.4, 0.6, 5.0, 0.4, 0, 0], [0.48, 0.6, 0.8, 5.4, 0.2, -0.2, 0], [0.72, -1.0, 0.6, 5.8, 0, 0, 0], [1, 0.4, 0.8, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'Not a failure of recanalisation', 'Unlike duodenal atresia, atresia of the jejunum and ileum is thought to result from an interruption of the blood supply to a segment of bowel later in fetal life, after the gut has formed and returned to the abdomen.'],
    [0.24, 'A segment dies', 'A volvulus, intussusception, a tight gastroschisis defect or a thrombosed mesenteric vessel cuts off the blood to a loop. The ischaemic segment necroses and is reabsorbed, leaving blind ends, a gap in the mesentery, or a thin cord.'],
    [0.48, 'Apple-peel atresia', 'In the severe apple-peel type, the superior mesenteric artery is occluded beyond its proximal branches, and the distal small bowel coils around a single retrograde vessel, with a short gut.'],
    [0.72, 'Clinical picture and repair', 'Newborns have bilious vomiting and abdominal distension, often with multiple dilated loops on X-ray and little meconium. The bowel above the atresia is dilated. The atretic segment is resected and the ends joined; multiple or extensive atresias can leave short bowel syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const bwM = M(0xd88a7a, { bump: 0.5, coat: 0.9 }), prox = new THREE.Mesh(new THREE.BufferGeometry(), bwM), dist = new THREE.Mesh(new THREE.BufferGeometry(), bwM); g.add(prox, dist);
    const isM = M(0x4e2240, { bump: 0.5, fade: true }), isc = new THREE.Mesh(new THREE.BufferGeometry(), isM); g.add(isc);
    const mesM = M(0xf0d8b8, { op: 0.4, fade: true, side: THREE.DoubleSide }), mes = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.0), mesM); mes.position.set(0, -0.2, -0.5); g.add(mes);
    const smM = M(0xc0394a, { bump: 0.3 }), sma = tube([V(0, 1.4, -0.6), V(0, -1.4, -0.6)], 0.08, smM, 12); g.add(sma);
    const brs = [-1.4, -0.7, 0, 0.7, 1.4].map(x => { const b = tube([V(0, 0.3 - Math.abs(x) * 0.2, -0.6), V(x, -0.2, -0.4)], 0.04, M(0xc0394a, { bump: 0.3, fade: true }), 10); g.add(b); return b; });
    const path = (u) => V(-1.8 + u * 3.6, 0.5 * Math.sin(u * 9), 0.3 * Math.cos(u * 9));
    S.lab('Mesenteric artery branch occluded', V(0, 0.05, -0.5), 0.24, 0.48, [44, -30]);
    S.lab('Ischaemic segment', V(0.02, -0.49, 0.12), 0.26, 0.44, [44, 20]);
    S.lab('Blind ends with a mesenteric gap', V(0, -0.35, 0), 0.46, 0.72, [44, -10]);
    S.lab('Dilated proximal bowel', V(-1.3, 0.6, 0.5), 0.5, 1, [-44, -10]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), occ = ss(t, 0.24, 0.32), gone = ss(t, 0.42, 0.5), dil = ss(t, 0.48, 0.6);
      if (key !== last) {
        last = key; const P = [], Q = [], R = []; for (let i = 0; i <= 40; i++) { const u = i / 40; (u < 0.42 ? P : u > 0.58 ? R : Q).push(path(u)); }
        Q.unshift(P[P.length - 1]); Q.push(R[0]);
        reTube(prox, P, 0.2 * (1 + 0.6 * dil), 80); reTube(dist, R, 0.2 * (1 - 0.35 * dil), 80); reTube(isc, Q, 0.2 * (1 - gone) + 0.001, 30);
      }
      setOp(isM, occ * (1 - gone)); setOp(brs[2].material, 1 - occ); setOp(mesM, 1);
    };
  },
};
