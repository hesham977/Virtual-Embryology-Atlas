/* ---------- 246. Osteogenesis imperfecta */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';

export default {
  id: 'oi', look: 'real', title: 'Osteogenesis imperfecta', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.62,
  cam: [0.6, 0.6, 5.6, 0, 0.6, 0], view: keyCam([[0, 0.6, 0.6, 5.6, 0, 0.6, 0], [0.24, 0.8, 1.6, 2.6, 0, 1.6, 0], [0.5, 0.6, 0.0, 5.4, 0, -0.6, 0], [0.74, 0.6, 0.0, 5.6, 0, -0.6, 0], [1, 0.6, 0.6, 5.6, 0, 0.6, 0]]),
  steps: [
    [0, 'Type I collagen', 'Bone matrix is mostly type I collagen, laid down by osteoblasts during both endochondral and intramembranous ossification and then mineralised. Each collagen molecule is a triple helix of two alpha-1 chains, encoded by COL1A1, and one alpha-2 chain, encoded by COL1A2.'],
    [0.24, 'A faulty helix', 'Glycine, the smallest amino acid, must occupy every third position for the chains to pack tightly. In most osteogenesis imperfecta a dominant mutation in COL1A1 or COL1A2 either halves the amount of normal collagen, giving mild disease, or substitutes another amino acid for glycine, which distorts every molecule containing the faulty chain and gives severe disease.'],
    [0.5, 'Brittle bones', 'The bone that forms is thin and fragile. Bones fracture with little or no trauma, sometimes before birth, and heal with deformity. Type II, the perinatal lethal form, shows multiple fractures and short, crumpled long bones on prenatal ultrasound.'],
    [0.74, 'Other features and care', 'Collagen is also in the sclera, dentine, ligaments and middle ear, giving blue sclerae, brittle discoloured teeth, joint laxity and hearing loss in adult life. It must be distinguished from non-accidental injury in children with unexplained fractures. Bisphosphonates increase bone density and reduce fractures; rods placed in long bones correct deformity.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const cols = [0xe8d070, 0xe8d070, 0x70b0e8];
    const hx = cols.map((c, k) => { const pts = Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * 14 + k * 2.094; return V(0.12 * Math.cos(a), 1.6 + 1.6 * (u - 0.5), 0.12 * Math.sin(a)); }); const m = tube(pts, 0.035, M(c, { bump: 0.2 }), 120); g.add(m); return m; });
    const bdM = M(0xff4040, { em: 0xc02020, emI: 0.8, fade: true }), bad = ellip(bdM, V(0.12, 1.75, 0), [0.07, 0.07, 0.07]); g.add(bad);
    const bnM = M(0xf0e6d6, { bump: 0.7 }), shaft = tube([V(0, 0.4, 0), V(0.0, -0.8, 0), V(0, -2.0, 0)], 0.16, bnM, 20); g.add(shaft);
    const ep = [0.45, -2.05].map(y => { const m = ellip(bnM, V(0, y, 0), [0.32, 0.22, 0.3]); g.add(m); return m; });
    const frM = M(0x400810, { em: 0x400010, emI: 0.3, fade: true }), fr = [-0.3, -1.1].map(y => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.015, 0.36), frM); m.position.y = y; m.rotation.z = 0.4; g.add(m); return m; });
    const rdM = M(0xc0c8d0, { rough: 0.2, coat: 1, fade: true }), rod = tube([V(0, 0.45, 0), V(0, -2.05, 0)], 0.04, rdM, 8); g.add(rod);
    S.lab('Triple helix: two alpha-1 and one alpha-2 chain', V(0.15, 2.2, 0), 0.02, 0.24, [44, -10]);
    S.lab('Glycine substitution distorts the helix', () => bad.position, 0.24, 0.5, [44, 10]);
    S.lab('Thin, fragile long bone', V(0.16, -0.8, 0), 0.5, 0.74, [44, -10]);
    S.lab('Fractures with little trauma', () => fr[0].position, 0.56, 0.74, [-44, 10]);
    S.lab('Intramedullary rod', V(0, -0.8, 0), 0.8, 1, [-44, -10]);
    return (t) => {
      setOp(bdM, ss(t, 0.24, 0.3)); bad.scale.setScalar(0.07 * (1 + 0.3 * Math.sin(t * 200)));
      const fk = ss(t, 0.56, 0.62); fr.forEach(m => setOp(frM, fk)); setOp(rdM, ss(t, 0.8, 0.86));
      shaft.scale.set(1 - 0.35 * ss(t, 0.46, 0.54), 1, 1 - 0.35 * ss(t, 0.46, 0.54)); shaft.rotation.z = 0.06 * fk * (1 - ss(t, 0.8, 0.9));
    };
  },
};
