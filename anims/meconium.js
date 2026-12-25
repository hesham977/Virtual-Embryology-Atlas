/* ---------- 202. Meconium and meconium ileus */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, reTube } from '../anim.js?v=e25';
import { mirrored } from './_kit.js?v=e25';

export default {
  id: 'meconium', look: 'real', title: 'Meconium, meconium ileus and cystic fibrosis', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [-0.4, 0.6, 5.6, 0, 0, 0], view: keyCam([[0, -0.4, 0.6, 5.6, 0, 0, 0], [0.24, -1.4, 0.4, 4.0, -0.4, -0.3, 0], [0.5, -1.6, 0.6, 3.4, -0.8, -0.6, 0], [0.74, -0.4, 0.6, 5.6, 0, 0, 0], [1, -0.4, 0.6, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'What meconium is', 'From about week 12 the fetus swallows amniotic fluid. Shed intestinal cells, lanugo hair, mucus, bile and swallowed debris accumulate as meconium, a sticky dark green material that is normally passed within 48 hours of birth.'],
    [0.24, 'Meconium ileus', 'In meconium ileus the meconium is so thick and dry that it plugs the terminal ileum, causing obstruction at birth: abdominal distension, bilious vomiting and failure to pass meconium. Above the plug the ileum is dilated; below it the colon is small and unused, a microcolon.'],
    [0.5, 'Cystic fibrosis', 'More than 90 percent of babies with meconium ileus have cystic fibrosis. Mutations in the CFTR chloride channel make intestinal and pancreatic secretions thick, and pancreatic enzyme deficiency starts before birth.'],
    [0.74, 'Complications and management', 'The distended bowel may twist, perforate before birth and cause meconium peritonitis, seen as calcification on X-ray. Simple cases can be cleared with water-soluble contrast enemas; complicated cases need surgery. A sweat test and genetic testing confirm cystic fibrosis.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 44, gm = M(0xd8a088, { bump: 0.5, op: 0.7, fade: true });
    const il = new THREE.Mesh(new THREE.BufferGeometry(), gm); g.add(il);
    const cp = [V(1.3, -0.8, 0), V(1.4, 0.6, 0), V(0, 1.1, 0), V(-1.4, 0.6, 0), V(-1.4, -1.2, 0)], col = tube(cp, 0.2, M(0xd8a088, { bump: 0.5 }), 40); g.add(col);
    const plM = M(0x3a5020, { bump: 0.8, coat: 0.5, fade: true }), plug = ellip(plM, V(0.9, -0.85, 0), [0.25, 0.2, 0.2]); g.add(plug);
    const mcM = M(0x3a5020, { fade: true }), mc = [...Array(8)].map((_, i) => { const m = ellip(mcM, V(-0.8 + i * 0.2, -0.75 + 0.1 * Math.sin(i * 2), 0), [0.1, 0.1, 0.1]); g.add(m); return m; });
    const caM = M(0xf4f0e0, { em: 0x808080, emI: 0.3, fade: true }), ca = [...Array(6)].map((_, i) => { const m = ellip(caM, V(-0.6 + i * 0.25, -1.5 + 0.1 * Math.cos(i), 0.3), [0.05, 0.05, 0.05]); g.add(m); return m; });
    S.lab('Meconium in the ileum', V(-0.2, -0.75, 0.3), 0.02, 0.24, [44, 10]);
    S.lab('Thick meconium plug', V(0.9, -0.85, 0.3), 0.26, 0.74, [44, 10]);
    S.lab('Dilated ileum', V(-0.2, -0.75, 0.4), 0.28, 0.5, [-44, 10]);
    S.lab('Small unused colon', V(-1.4, 0.0, 0.3), 0.3, 0.74, [-44, -10]);
    S.lab('Calcified meconium peritonitis', V(0, -1.5, 0.4), 0.76, 1, [44, 10]);
    let last = -1;
    return (t) => {
      const ob = ss(t, 0.24, 0.36), key = Math.round(ob * 20); if (key !== last) { last = key; const pts = [V(-1.0, -0.7, 0), V(-0.4, -0.9, 0.1), V(0.2, -0.65, 0), V(0.7, -0.85, 0), V(1.25, -0.85, 0)]; il.geometry.dispose(); il.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.14 + 0.12 * ob, 12, false); reTube(col, cp, 0.2 - 0.11 * ob, 40); }
      setOp(gm, 0.7); setOp(plM, ss(t, 0.24, 0.3)); mc.forEach(m => setOp(mcM, 1));
      setOp(caM, ss(t, 0.76, 0.82));
    };
  },
};
