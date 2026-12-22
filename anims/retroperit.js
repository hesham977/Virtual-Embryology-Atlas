/* ---------- 147. Mesenteries and retroperitoneal organs */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e18';

export default {
  id: 'retroperit', look: 'real', title: 'Mesenteries and secondarily retroperitoneal organs', ch: 'Systemic embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.4, 3.6, 3.6, 0, 0, 0], view: keyCam([[0, 0.4, 3.6, 3.6, 0, 0, 0], [0.24, 0.4, 4.2, 2.6, 0, 0, 0], [0.5, 1.2, 3.6, 3.0, 0, 0, -0.3], [0.76, 0.4, 3.6, 3.6, 0, 0, 0], [1, 0.4, 3.6, 3.6, 0, 0, 0]]),
  steps: [
    [0, 'A gut suspended in the coelom', 'After folding, the gut tube hangs from the back of the body cavity by the dorsal mesentery, a double layer of peritoneum carrying its vessels and nerves. Only the foregut region also has a ventral mesentery.'],
    [0.24, 'Intraperitoneal organs', 'Organs that keep their mesentery, such as the stomach, the jejunum and ileum, the transverse and sigmoid colon, remain mobile and intraperitoneal, wrapped in visceral peritoneum.'],
    [0.5, 'Fusion with the back wall', 'Other parts are pressed against the posterior wall as the gut rotates and grows. The adjacent layers of peritoneum fuse and disappear, fixing the duodenum, pancreas, and ascending and descending colon in place. These are secondarily retroperitoneal organs, covered by peritoneum only in front.'],
    [0.76, 'Clinical relevance', 'Fusion planes are bloodless, so surgeons can mobilise the colon or duodenum along them. If fusion is incomplete, a mobile caecum or mesentery may twist, and in malrotation abnormal bands cross the duodenum.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 1.6), M(0xc89a80, { bump: 0.5 })); wall.position.set(0, 0, -1.4); wall.rotation.x = Math.PI / 2; g.add(wall);
    const kM = M(0x8e3236, { bump: 0.5 }), kid = [-1, 1].map(sd => { const m = ellip(kM, V(sd * 1.2, 0, -1.15), [0.3, 0.5, 0.2]); g.add(m); return m; });
    const aorta = tube([V(0, 1.6, -1.15), V(0, -1.6, -1.15)], 0.12, M(0xc0302e, { bump: 0.3 }), 8); g.add(aorta);
    const mesM = M(0xf0e0c8, { op: 0.55, fade: true, side: THREE.DoubleSide }), mesL = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 2.4), mesM), mesR = mesL.clone(); g.add(mesL, mesR);
    const colM = M(0xd8a088, { bump: 0.5 }), colL = tube([V(0, 1.2, 0), V(0, -1.2, 0)], 0.25, colM, 10), colR = tube([V(0, 1.2, 0), V(0, -1.2, 0)], 0.25, colM, 10); g.add(colL, colR);
    const ileum = tube([V(-0.3, 0.4, 0.2), V(0.3, 0.2, 0.4), V(-0.2, -0.1, 0.5), V(0.3, -0.4, 0.4), V(-0.1, -0.7, 0.2)], 0.12, M(0xd8a088, { bump: 0.4 }), 40); g.add(ileum);
    const iMes = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 1.4), mesM); iMes.position.set(0, -0.15, -0.5); iMes.rotation.y = Math.PI / 2; iMes.scale.x = 14; g.add(iMes);
    S.lab('Dorsal mesentery', V(-0.8, 0.8, -0.5), 0.02, 0.5, [-44, -10]);
    S.lab('Small intestine stays intraperitoneal', V(0.3, 0.2, 0.5), 0.24, 1, [44, -10]);
    S.lab('Colon fuses to the back wall', V(1.1, -0.6, -0.8), 0.52, 1, [44, 10]);
    S.lab('Bloodless fusion plane', V(-1.1, 0.4, -0.95), 0.76, 1, [-44, -10]);
    return (t) => {
      const f = ss(t, 0.5, 0.68);
      [[colL, mesL, -1], [colR, mesR, 1]].forEach(([c, m, sd]) => { const z = lerp(0.0, -0.95, f); c.position.set(sd * 1.1, 0, z); m.position.set(sd * 1.1, 0, lerp(-0.7, -1.2, f)); m.rotation.x = Math.PI / 2; m.scale.y = 1; m.scale.x = lerp(1, 0.05, f); m.rotation.set(0, 0, 0); m.position.z = (z - 1.3) / 2; m.scale.set(0.3, 1, 1); m.rotation.y = Math.PI / 2; m.scale.x = Math.max(0.02, (1.3 + z) / 0.8); });
      setOp(mesM, 0.55);
    };
  },
};
