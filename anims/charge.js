/* ---------- 274. CHARGE syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e17';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e17';

export default {
  id: 'charge', look: 'real', title: 'CHARGE syndrome', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.6,
  cam: [1.0, 0.4, 4.6, 0, 0.1, 0], view: keyCam([[0, 1.0, 0.4, 4.6, 0, 0.1, 0], [0.24, 0.6, 0.4, 3.0, 0, 0.2, 0], [0.5, 2.6, 0.2, 2.6, 0.5, 0.1, 0], [0.74, 1.0, -0.4, 5.6, 0, -0.8, 0], [1, 1.0, 0.4, 4.6, 0, 0.1, 0]]),
  steps: [
    [0, 'A chromatin remodeller', 'CHARGE syndrome is caused in most cases by a new mutation in CHD7, a gene that remodels chromatin and regulates many genes in neural crest cells and the otic and olfactory placodes. Tissues that depend on these cells are affected together.'],
    [0.24, 'C and H', 'The letters list typical features. C is coloboma of the iris or retina from failure of the optic fissure to close. H is heart defects, often conotruncal such as tetralogy of Fallot, reflecting the cardiac neural crest.'],
    [0.5, 'A, R, G and E', 'A is choanal atresia, a blocked back of the nose. R is retarded growth and development. G is genital hypoplasia, with small genitalia and delayed puberty from hypogonadotrophic hypogonadism, also explaining a poor sense of smell. E is ear anomalies: short, cup-shaped outer ears, deafness and absent semicircular canals, which cause poor balance.'],
    [0.74, 'Diagnosis and care', 'Absent or hypoplastic semicircular canals on CT are one of the most specific signs. Newborns may need urgent airway management for bilateral choanal atresia, as babies breathe through the nose, and heart surgery. Cranial nerve problems cause facial palsy and swallowing difficulty. Care involves many specialists, and intelligence is often better than early delays suggest.'],
  ],
  build(S) {
    const g = S.root, D = 44, F = face(g, { earL: 0.75, earR: 0.75, mat: skinMat({ fade: true }) });
    F.ears.forEach(e => { e.children[0].scale.set(1.2, 0.75, 1); e.position.y -= 0.06; });
    const ir = F.eyes[1].children[1], kM = M(0x101010, {}), key = ellip(kM, V(0, -0.03, 0.06), [0.012, 0.035, 0.01]); F.eyes[1].add(key);
    const chM = M(0xd8b0a0, { bump: 0.5, fade: true }), ch = [-1, 1].map(s => { const m = ellip(chM, V(s * 0.08, 0.15, 0.25), [0.05, 0.07, 0.03]); g.add(m); return m; });
    const scM = M(0xf0d0a0, { em: 0xa08040, emI: 0.4, fade: true }), sc = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 20), scM); m.position.copy(F.ears[1].position).add(V(-0.25, 0.02, 0)); m.rotation.set(i === 1 ? Math.PI / 2 : 0, i === 2 ? Math.PI / 2 : 0, 0); g.add(m); return m; });
    const ht = ellip(M(0x8e2830, { bump: 0.6, fade: true }), V(0, -1.7, 0.2), [0.35, 0.38, 0.3]); g.add(ht);
    S.lab('C: coloboma', () => F.eyes[1].position, 0.24, 0.5, [44, -10]);
    S.lab('H: heart defect (conotruncal)', () => ht.position, 0.28, 0.5, [44, 10]);
    S.lab('A: choanal atresia', V(0.08, 0.15, 0.25), 0.5, 0.74, [-44, 10]);
    S.lab('E: cup-shaped ears, absent semicircular canals', () => F.ears[1].position, 0.52, 0.74, [44, -10]);
    S.lab('CHD7: neural crest and placodes', V(0, 0.9, 0.5), 0.02, 0.24, [44, -10]);
    S.lab('R and G: growth and genital hypoplasia', V(0, -1.1, 0.3), 0.6, 0.74, [-44, 10]);
    return (t) => { setOp(F.sk, 1 - 0.42 * win(t, 0.5, 0.74)); setOp(kM, 1); key.visible = t > 0.24; setOp(ht.material, ss(t, 0.28, 0.34)); setOp(chM, ss(t, 0.5, 0.56)); setOp(scM, ss(t, 0.52, 0.58) * (1 - 0.8 * ss(t, 0.62, 0.7))); };
  },
};
