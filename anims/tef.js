/* ---------- 44. Esophageal atresia and tracheoesophageal fistula */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e62';

export default {
  id: 'tef', look: 'real', title: 'Oesophageal atresia and tracheoesophageal fistula', ch: 'Clinical embryology', sys: 'Respiratory system', dur: 48, poster: 0.42,
  cam: [6.0, 1.0, 5.0, 0, 0.2, 0], view: keyCam([[0, 4.6, 1.4, 6.4, 0, 0.5, 0], [0.18, 6.4, 1.0, 3.6, 0, 0.6, 0], [0.3, 6.6, 0.6, 3.4, 0, 0.6, 0], [0.42, 6.2, 0.4, 4.6, 0, -0.2, 0], [0.54, 6.6, 0.4, 3.6, 0, 0.0, 0], [0.7, 6.0, 0.8, 3.4, 0, 1.0, 0], [0.86, 6.4, 1.0, 3.2, 0, 1.0, 0], [1, 5.0, 1.2, 6.0, 0, 0.3, 0]]),
  steps: [
    [0, 'Separating the trachea from the oesophagus', 'In week 4 the respiratory diverticulum grows from the ventral wall of the foregut. Tracheoesophageal folds grow in from each side and fuse into the tracheoesophageal septum, dividing the foregut into the ventral trachea and lung buds and the dorsal oesophagus.'],
    [0.22, 'Oesophageal atresia with a distal fistula', 'If the septum deviates, or the foregut fails to grow, the oesophagus ends in a blind upper pouch. In the commonest type, about 85 percent of cases, the lower oesophagus opens into the trachea near the carina.'],
    [0.36, 'What happens after birth', 'The fetus cannot swallow amniotic fluid, so polyhydramnios is common. After birth saliva and milk fill the pouch and spill into the larynx, causing frothing, coughing and choking at the first feed. Air passes through the fistula and distends the stomach, and gastric acid can reflux into the lungs.'],
    [0.52, 'Atresia without a fistula', 'In pure oesophageal atresia, about 8 percent of cases, neither segment joins the trachea. No air reaches the gut, so the abdomen is gasless on X-ray, and the gap between the two ends is often long.'],
    [0.68, 'H-type fistula', 'In about 4 percent the oesophagus is complete but joined to the trachea by a fistula. Symptoms are subtle, coughing with feeds and repeated chest infections, so the diagnosis may be late.'],
    [0.84, 'Diagnosis and associations', 'A feeding tube cannot be passed into the stomach and coils in the upper pouch on X-ray. Look for the VACTERL association: vertebral, anal, cardiac, tracheoesophageal, renal and limb anomalies. The fistula is divided and the oesophagus joined surgically.'],
  ],
  build(S) {
    const g = S.root, D = 48;
    const ES = 0xd58a7c, TR = 0xe4c8b4, LU = 0xd89494, ST = 0xd48272;
    const esN = new THREE.Mesh(new THREE.BufferGeometry(), M(ES, { bump: 0.4, fade: true })); g.add(esN);
    const trM = M(TR, { bump: 0.5 }), tr = new THREE.Mesh(new THREE.BufferGeometry(), trM); g.add(tr);
    const rings = []; for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 10, 32), M(0xf1e2d2, { fade: true })); r.rotation.x = Math.PI / 2; g.add(r); rings.push(r); }
    const brM = M(TR, { bump: 0.5, fade: true }), brR = tube([V(0, 0.2, 0.3), V(-0.35, -0.15, 0.3), V(-0.75, -0.55, 0.28)], 0.13, brM, 24), brL = tube([V(0, 0.2, 0.3), V(0.35, -0.15, 0.3), V(0.75, -0.55, 0.28)], 0.13, brM, 24); g.add(brR, brL);
    const luM = M(LU, { op: 0.55, fade: true, bump: 0.5 }), luR = ellip(luM, V(-1.05, -1.0, 0.25), [0.5, 0.85, 0.45]), luL = ellip(luM, V(1.05, -1.0, 0.25), [0.45, 0.8, 0.42]); g.add(luR, luL);
    const stM = M(ST, { bump: 0.4 }), st = ellip(stM, V(0.35, -2.15, -0.25), [0.6, 0.45, 0.42]); g.add(st);
    const pouchM = M(ES, { bump: 0.4, fade: true }), pouch = tube([V(0, 2.3, -0.28), V(0, 1.6, -0.28), V(0, 0.95, -0.28)], 0.19, pouchM, 24); g.add(pouch);
    const capM = pouchM, cap = ellip(capM, V(0, 0.95, -0.28), [0.19, 0.2, 0.19]); g.add(cap);
    const lowM = M(ES, { bump: 0.4, fade: true }), low = tube([V(0.3, -1.85, -0.25), V(0.05, -1.0, -0.28), V(0, -0.1, -0.26), V(0, 0.18, 0.0), V(0, 0.25, 0.24)], 0.13, lowM, 40); g.add(low);
    const stubM = M(ES, { bump: 0.4, fade: true }), stub = tube([V(0.3, -1.85, -0.25), V(0.05, -1.2, -0.28), V(0, -0.75, -0.28)], 0.13, stubM, 24), stubCap = ellip(stubM, V(0, -0.75, -0.28), [0.13, 0.14, 0.13]); g.add(stub, stubCap);
    const hM = M(ES, { bump: 0.4, fade: true }), hf = tube([V(0, 1.15, -0.2), V(0, 1.2, 0.0), V(0, 1.3, 0.2)], 0.06, hM, 16); g.add(hf);
    const ngM = M(0xf4f2ee, { rough: 0.3, flat: true, fade: true }), ngPts = [V(0, 2.8, -0.1), V(0, 2.3, -0.28)]; for (let i = 0; i <= 14; i++) { const a = i * 1.1; ngPts.push(V(0.08 * Math.cos(a), 1.95 - i * 0.055, -0.28 + 0.08 * Math.sin(a))); }
    const ng = tube(ngPts, 0.03, ngM, 120); g.add(ng);
    const milk = new Flow(g, [V(0, 2.8, -0.28), V(0, 2.0, -0.28), V(0, 1.2, -0.28), V(0, 1.0, -0.28)], 18, 0xf6efe2, 0.06, 0.4);
    const spill = new Flow(g, [V(0, 1.05, -0.28), V(0, 1.6, -0.22), V(0, 2.25, 0.0), V(0, 2.2, 0.28), V(0, 1.2, 0.3)], 14, 0xf6efe2, 0.05, 0.4);
    const air = new Flow(g, [V(0, 2.3, 0.3), V(0, 0.6, 0.3), V(0, 0.25, 0.24), V(0, 0.18, 0.0), V(0, -0.1, -0.26), V(0.05, -1.0, -0.28), V(0.35, -2.0, -0.25)], 26, 0xcfe4ff, 0.05, 0.6);
    const hAir = new Flow(g, [V(0, 2.0, 0.3), V(0, 1.3, 0.22), V(0, 1.2, 0.0), V(0, 1.1, -0.24), V(0, 0.2, -0.28)], 12, 0xf6efe2, 0.05, 0.45);
    S.lab('Foregut', V(0, 1.6, 0.0), 0.0, 0.06, [40, -10]);
    S.lab('Tracheoesophageal septum', V(0, 1.2, 0.0), 0.04, 0.2, [40, 0]);
    S.lab('Trachea (ventral)', V(0, 1.7, 0.32), 0.12, 0.5, [40, -20]);
    S.lab('Oesophagus (dorsal)', V(0, 0.0, -0.28), 0.12, 0.2, [-40, 10]);
    S.lab('Lung buds', V(1.0, -0.8, 0.4), 0.06, 0.2, [40, 10]);
    S.lab('Blind upper pouch', V(0, 1.05, -0.3), 0.24, 0.66, [-44, 0]);
    S.lab('Distal fistula near the carina', V(0, 0.2, 0.02), 0.26, 0.52, [40, 20]);
    S.lab('Stomach distended with air', V(0.6, -2.1, -0.2), 0.4, 0.52, [40, 10]);
    S.lab('Milk spills into the larynx', V(0, 2.1, 0.1), 0.4, 0.52, [-40, -20]);
    S.lab('Lower segment ends blindly', V(0, -0.8, -0.3), 0.54, 0.68, [-44, 10]);
    S.lab('Small stomach: gasless abdomen', V(0.6, -2.1, -0.2), 0.56, 0.68, [40, 10]);
    S.lab('H-type fistula', V(0, 1.2, 0.0), 0.7, 0.84, [40, -10]);
    S.lab('Feeding tube coils in the pouch', V(0.08, 1.4, -0.2), 0.86, 1, [-44, -10]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const sep = ss(t, 0.03, 0.18);
      if (key !== last) {
        last = key;
        const ze = -0.28 * sep, zt = 0.3 * sep, rr = lerp(0.24, 0.17, sep);
        reTube(esN, [V(0, 2.3, ze), V(0, 1.2, ze), V(0, 0.2, lerp(0, -0.27, sep)), V(0.02, -1.0, -0.28), V(0.3, -1.85, -0.25)], rr, 48);
        const trTop = lerp(0.9, 2.3, ss(t, 0.0, 0.14));
        reTube(tr, [V(0, trTop, zt), V(0, lerp(trTop, 0.2, 0.5), zt), V(0, 0.2, lerp(0, 0.3, sep))], lerp(0.2, 0.17, sep), 32);
        rings.forEach((r, i) => { r.position.set(0, 2.1 - i * 0.24, zt); });
      }
      const nOn = t < 0.22 ? 1 - ss(t, 0.2, 0.24) : win(t, 0.68, 0.84);
      const C = win(t, 0.22, 0.52) + win(t, 0.84, 1.01), A = win(t, 0.52, 0.68), H = win(t, 0.68, 0.84);
      setOp(esN.material, Math.max(nOn, 0) * (1 - 0.4 * H)); setOp(pouchM, Math.min(1, C + A) * (1 - 0.45 * ss(t, 0.28, 0.34))); setOp(lowM, C * (1 - 0.45 * ss(t, 0.3, 0.36))); setOp(stubM, A); setOp(hM, H);
      rings.forEach(r => setOp(r.material, ss(t, 0.1, 0.18))); setOp(brM, ss(t, 0.02, 0.1)); setOp(luM, ss(t, 0.05, 0.14));
      const inf = C * ss(t, 0.36, 0.46) * (t < 0.6 ? 1 : 0.6), sh = 1 + 0.35 * inf - 0.3 * A;
      st.scale.set(0.6 * sh, 0.45 * sh, 0.42 * sh);
      setOp(ngM, ss(t, 0.86, 0.9));
      milk.update(s, win(t, 0.3, 0.52) + win(t, 0.54, 0.66)); spill.update(s, win(t, 0.38, 0.52)); air.update(s, win(t, 0.34, 0.52)); hAir.update(s, win(t, 0.72, 0.84));
    };
  },
};
