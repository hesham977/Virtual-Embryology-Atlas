/* ---------- 39. Omphalocele and gastroschisis */
import * as THREE from 'three';
import { Blobs, M, V, keyCam, lerp, setOp, ss, win, reTube } from '../anim.js?v=e34';

export default {
  id: 'abdwall', look: 'real', title: 'Physiological herniation, omphalocele and gastroschisis', ch: 'Clinical embryology', sys: 'Digestive system', dur: 48, poster: 0.78,
  cam: [0, 0.2, 6.6, 0, -0.2, 0], view: keyCam([[0, 0.8, 0.6, 6.4, 0, -0.3, 0.4], [0.2, 2.0, 0.4, 5.6, 0, -0.4, 0.8], [0.36, 0.6, 0.4, 6.2, 0, -0.3, 0.4], [0.5, 0.0, 0.4, 9.6, 0, -0.3, 0], [0.64, -2.2, 0.2, 5.6, -1.9, -0.4, 0.4], [0.8, 2.2, 0.2, 5.6, 1.9, -0.4, 0.4], [1, 0.0, 0.4, 9.6, 0, -0.3, 0]]),
  steps: [
    [0, 'The umbilical ring (week 6)', 'As the ventral body wall closes, the umbilical ring is left where the umbilical cord leaves the abdomen.'],
    [0.14, 'Physiological umbilical herniation', 'The midgut grows faster than the abdomen, so from week 6 its loop herniates into the extraembryonic coelom inside the umbilical cord, where it rotates.'],
    [0.32, 'Return of the gut (week 10)', 'By week 10 the abdomen has enlarged and the liver and kidneys have grown relatively smaller, so the loops return into the abdomen and the umbilical ring narrows.'],
    [0.48, 'Omphalocele', 'If the gut fails to return, abdominal contents remain in the base of the cord, covered by a sac of amnion and peritoneum. The cord inserts into the sac. Omphalocele is often associated with chromosomal anomalies such as trisomies 13 and 18, and with heart defects.'],
    [0.64, 'Gastroschisis', 'Gastroschisis is a defect of the body wall itself, usually just to the right of a normal umbilical cord. Loops of bowel herniate with no covering sac and float in the amniotic fluid, which inflames and thickens them. It is rarely associated with other anomalies and is linked to young maternal age.'],
    [0.82, 'Telling them apart', 'Omphalocele: central, sac present, cord inserted into the sac, frequent associated anomalies. Gastroschisis: right paraumbilical, no sac, cord separate, isolated. Both are diagnosed on prenatal ultrasound and with raised maternal alpha-fetoprotein, and both are repaired surgically after birth.'],
  ],
  build(S) {
    const g = S.root, SK = 0xf1bca8, GUT = 0xf2be45, INF = 0xd98a6a;
    const mk = () => { const m = M(0xffffff, { vc: true, sheen: 0.3, rough: 0.5, bump: 0.25 }), B = new Blobs(64, m, 1.8); g.add(B.mc); return B; };
    const A = mk(), Bb = mk();
    const gutMat = M(GUT, { sheen: 0.4, bump: 0.3 }), gut2Mat = M(GUT, { sheen: 0.4, bump: 0.3 });
    const loopA = new THREE.Mesh(new THREE.BufferGeometry(), gutMat), loopB = new THREE.Mesh(new THREE.BufferGeometry(), gut2Mat); g.add(loopA, loopB);
    const sacMat = M(0xcfe8f5, { op: 0.4, fade: true, side: THREE.DoubleSide }), sac = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), sacMat); g.add(sac);
    const cordMat = M(0xe8e0f0, { op: 0.85, fade: true }), cordA = new THREE.Mesh(new THREE.BufferGeometry(), cordMat), cordB = new THREE.Mesh(new THREE.BufferGeometry(), cordMat); g.add(cordA, cordB);
    const coil = (base, dir, len, R, turns, n = 90) => { const p = []; const up = Math.abs(dir.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0), a = V().crossVectors(dir, up).normalize(), b = V().crossVectors(dir, a); for (let i = 0; i <= n; i++) { const u = i / n, th = u * turns * Math.PI * 2; p.push(base.clone().addScaledVector(dir, u * len).addScaledVector(a, Math.cos(th) * R * Math.sin(u * Math.PI)).addScaledVector(b, Math.sin(th) * R * Math.sin(u * Math.PI))); } return p; };
    const st = { ax: 0, bx: 0 };
    S.lab('Umbilical ring', () => V(st.ax, -0.3, 0.75), 0, 0.14, [36, -20]);
    S.lab('Midgut loop in the umbilical cord', () => V(st.ax + 0.1, -0.3, 1.5), 0.16, 0.32, [36, -30]);
    S.lab('Umbilical cord', () => V(st.ax + 0.05, -0.84, 2.15), 0.04, 0.48, [30, -20]);
    S.lab('Omphalocele: sac of amnion', () => V(st.ax + 0.45, -0.1, 1.2), 0.5, 1, [36, -26]);
    S.lab('Cord inserts into the sac', () => V(st.ax, -0.3, 1.85), 0.54, 1, [-40, -20]);
    S.lab('Gastroschisis: no sac, right of the cord', () => V(st.bx - 0.45, -0.45, 1.0), 0.66, 1, [-40, 20]);
    S.lab('Normal cord insertion', () => V(st.bx, -0.3, 1.35), 0.68, 1, [36, -20]);
    let last = -1;
    return (t) => {
      const split = ss(t, 0.46, 0.52); st.ax = -1.9 * split; st.bx = 1.9 * split;
      Bb.mc.visible = loopB.visible = cordB.visible = t > 0.46;
      const key = Math.round(t * 400);
      if (key !== last) {
        last = key;
        for (const [B, x] of [[A, st.ax], [Bb, st.bx]]) {
          if (!B.mc.visible) continue;
          B.begin(); B.mc.position.x = x;
          B.add(V(0, 0.1, -0.2), [1.05, 1.35, 0.75], SK); B.add(V(0, -0.3, 0.45), [0.35, 0.32, 0.3], SK);
          if (B === Bb) B.add(V(-0.42, -0.4, 0.62), [0.13, 0.17, 0.35], 0, -2);   // the paraumbilical defect
          B.end();
        }
        // loop A: herniation, return, then omphalocele (stays out)
        const her = ss(t, 0.14, 0.26) * (1 - ss(t, 0.32, 0.42)) + ss(t, 0.48, 0.56);
        reTube(loopA, coil(V(st.ax, -0.3, 0.3), V(0, 0, 1), 0.3 + 1.0 * her, 0.2 + 0.16 * her, 3 + 2 * her), 0.1, 160);
        reTube(cordA, [V(st.ax, -0.3, 0.6), V(st.ax, -0.3, 1.4), V(st.ax + 0.05, -0.9, 2.2), V(st.ax + 0.1, -1.8, 2.6)], 0.11 + 0.1 * her, 30);
        sac.position.set(st.ax, -0.3, 1.05); sac.scale.set(0.42, 0.42, 0.65); setOp(sacMat, 1 * ss(t, 0.5, 0.56));
        if (loopB.visible) {
          const gs = ss(t, 0.64, 0.74);
          reTube(loopB, coil(V(st.bx - 0.42, -0.4, 0.4), V(-0.35, -0.5, 0.8).normalize(), 0.2 + 1.1 * gs, 0.24 + 0.14 * gs, 2 + 2 * gs), 0.11, 150);
          reTube(cordB, [V(st.bx, -0.3, 0.6), V(st.bx, -0.3, 1.4), V(st.bx + 0.05, -0.9, 2.2), V(st.bx + 0.1, -1.8, 2.6)], 0.11, 30);
          gut2Mat.color.set(t > 0.7 ? INF : GUT);
        }
      }
    };
  },
};
