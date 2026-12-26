/* ---------- 53. Extrahepatic biliary atresia */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, setOp, ss, win, tube } from '../anim.js?v=e33';

export default {
  id: 'biliary', look: 'real', title: 'Extrahepatic biliary atresia', ch: 'Clinical embryology', sys: 'Digestive system', dur: 42, poster: 0.42,
  cam: [0.6, 0.4, 7.4, 0, 0, 0], view: keyCam([[0, 0.4, 0.8, 7.8, 0, 0.2, 0], [0.2, 1.8, 0.0, 5.4, 0.3, -0.4, 0], [0.4, -0.4, 0.4, 6.0, 0.2, -0.4, 0], [0.62, 0.6, 1.6, 7.6, 0, 0.2, 0], [0.82, 1.6, 0.0, 5.6, 0.4, -0.6, 0], [1, 0.4, 0.8, 7.8, 0, 0.2, 0]]),
  steps: [
    [0, 'The biliary tree', 'The hepatic diverticulum grows from the foregut in week 4. Its stalk forms the bile duct; a smaller outgrowth forms the gallbladder and cystic duct. Bile made by the liver drains through the hepatic and common bile ducts into the duodenum.'],
    [0.2, 'Biliary atresia', 'In biliary atresia the extrahepatic ducts are progressively destroyed and replaced by fibrous cords. The cause is uncertain: an abnormal remodelling of the ducts at the porta hepatis, or an inflammatory process around the time of birth. It affects about 1 in 10,000 to 15,000 newborns.'],
    [0.4, 'Bile cannot escape', 'Bile stays in the liver and enters the blood. Jaundice persists beyond two weeks after birth, the stools are pale, the urine is dark, and the liver enlarges and becomes fibrotic.'],
    [0.62, 'Time matters', 'Without treatment, biliary cirrhosis develops within months. Prolonged neonatal jaundice with pale stools must be investigated quickly, because the result of surgery is best in the first weeks of life.'],
    [0.8, 'Kasai portoenterostomy', 'The fibrous remnant is excised and a loop of jejunum is joined directly to the porta hepatis, so bile can drain from the tiny ductules there. When this fails, liver transplantation is needed; biliary atresia is the commonest reason for liver transplant in children.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const lvM = M(0x7a2a24, { bump: 0.6 }), lv = ellip(lvM, V(-0.6, 1.4, -0.3), [2.2, 0.9, 1.1]); lv.rotation.z = -0.15; g.add(lv);
    const gb = ellip(M(0x6f8f3a, { bump: 0.4, op: 0.85 }), V(-0.4, 0.45, 0.4), [0.28, 0.5, 0.28]); gb.rotation.z = 0.5; g.add(gb);
    const dM = M(0x8fae46, { bump: 0.3 });
    const hd = [tube([V(-0.9, 1.0, 0.2), V(-0.35, 0.65, 0.3), V(-0.1, 0.4, 0.3)], 0.07, dM, 16), tube([V(0.6, 1.0, 0.2), V(0.15, 0.65, 0.3), V(-0.1, 0.4, 0.3)], 0.07, dM, 16)];
    const cbd = tube([V(-0.1, 0.4, 0.3), V(-0.05, -0.4, 0.3), V(0.05, -1.1, 0.25)], 0.1, dM, 20), cyst = tube([V(-0.32, 0.15, 0.4), V(-0.15, 0.1, 0.35), V(-0.06, 0.0, 0.3)], 0.06, dM, 12);
    const ducts = [...hd, cbd, cyst]; ducts.forEach(d => g.add(d));
    const fibM = M(0xd9cbb8, { bump: 0.3, fade: true }), fib = [tube([V(-0.9, 1.0, 0.2), V(-0.35, 0.65, 0.3), V(-0.1, 0.4, 0.3), V(-0.05, -0.4, 0.3), V(0.05, -1.1, 0.25)], 0.045, fibM, 30), tube([V(0.6, 1.0, 0.2), V(0.15, 0.65, 0.3), V(-0.1, 0.4, 0.3)], 0.045, fibM, 16)]; fib.forEach(f => g.add(f));
    const duo = tube([V(-1.6, -0.6, 0), V(-0.6, -1.2, 0.1), V(0.6, -1.3, 0.1), V(1.4, -0.7, 0)], 0.32, M(0xd48474, { bump: 0.5 }), 40); g.add(duo);
    const rouxM = M(0xd88a7a, { bump: 0.5, fade: true }), roux = tube([V(0.0, 0.75, 0.35), V(0.4, 0.2, 0.7), V(1.2, -0.4, 0.8), V(1.8, -1.6, 0.6), V(1.2, -2.4, 0.4)], 0.22, rouxM, 40); g.add(roux);
    const bile = new Flow(g, [V(-0.9, 1.0, 0.2), V(-0.35, 0.65, 0.3), V(-0.1, 0.4, 0.3), V(-0.05, -0.4, 0.3), V(0.05, -1.1, 0.25), V(0.6, -1.3, 0.2), V(1.4, -0.7, 0.1)], 22, 0xb7d24a, 0.045, 0.5);
    const kas = new Flow(g, [V(-0.4, 0.9, 0.3), V(0.0, 0.75, 0.35), V(0.4, 0.2, 0.7), V(1.2, -0.4, 0.8), V(1.8, -1.6, 0.6)], 18, 0xb7d24a, 0.045, 0.5);
    const base = new THREE.Color(0x7a2a24), sick = new THREE.Color(0x6a5a1c);
    S.lab('Liver', V(-1.8, 1.9, 0.6), 0, 1, [-40, -10]);
    S.lab('Gallbladder', V(-0.45, 0.45, 0.7), 0.02, 0.2, [-44, 10]);
    S.lab('Common bile duct', V(-0.05, -0.4, 0.4), 0.02, 0.2, [40, 0]);
    S.lab('Duodenum', V(0.6, -1.3, 0.4), 0, 0.8, [40, 20]);
    S.lab('Ducts replaced by fibrous cords', V(-0.05, -0.3, 0.35), 0.22, 0.6, [40, 0]);
    S.lab('Bile retained: jaundice, pale stools', V(0.4, 1.6, 0.8), 0.42, 0.62, [40, -20]);
    S.lab('Fibrosis leading to cirrhosis', V(-1.4, 1.5, 0.8), 0.64, 0.8, [-44, -20]);
    S.lab('Jejunal loop joined to the porta hepatis', V(0.6, 0.0, 0.8), 0.82, 1, [40, -10]);
    return (t) => {
      const s = t * D, atr = ss(t, 0.22, 0.34);
      ducts.forEach(d => { d.visible = atr < 0.5; }); setOp(fibM, atr);
      lvM.color.copy(base).lerp(sick, ss(t, 0.4, 0.6) * (1 - 0.6 * ss(t, 0.86, 0.96)));
      lv.scale.set(2.2 * (1 + 0.1 * ss(t, 0.5, 0.7)), 0.9, 1.1); setOp(rouxM, ss(t, 0.8, 0.86));
      bile.update(s, win(t, 0.02, 0.22)); kas.update(s, win(t, 0.86, 1.01));
    };
  },
};
