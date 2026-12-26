/* ---------- 110. Inner ear development and congenital deafness */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e33';

export default {
  id: 'deafness', look: 'real', title: 'Inner ear development and congenital hearing loss', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 44, poster: 0.5,
  cam: [0.6, 0.6, 5.4, 0, 0, 0], view: keyCam([[0, 0.6, 0.6, 5.2, 0, 0.4, 0], [0.22, 1.8, 0.6, 4.4, 0, 0.2, 0], [0.44, 0.4, 0.4, 4.6, 0, -0.2, 0], [0.64, -1.2, 0.4, 4.8, 0, 0, 0], [0.84, 0.6, 0.8, 5.4, 0, 0, 0], [1, 0.6, 0.6, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'The otic vesicle', 'In week 4 a thickening of surface ectoderm beside the hindbrain, the otic placode, invaginates to form the otic vesicle, which will become the whole membranous labyrinth.'],
    [0.22, 'Utricle and saccule', 'The vesicle divides into a dorsal utricular part, which forms the semicircular ducts, and a ventral saccular part, which forms the saccule and the cochlear duct.'],
    [0.44, 'The cochlea coils', 'The cochlear duct grows and coils two and a half turns by week 8. Its epithelium forms the spiral organ of Corti, with hair cells innervated by the cochlear nerve, and the surrounding mesenchyme becomes the bony labyrinth.'],
    [0.64, 'Congenital sensorineural deafness', 'Congenital deafness is common, about 1 to 2 per 1,000 births. Many cases are genetic, especially mutations in connexin 26, GJB2. Rubella in the first trimester and cytomegalovirus infection damage the organ of Corti, and malformations of the cochlea also occur.'],
    [0.84, 'Early detection', 'Newborn hearing screening identifies affected babies early, so that hearing aids or cochlear implants can be provided in time for normal speech and language development.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ovM = M(0xe8d0c0, { bump: 0.4, op: 0.85, fade: true }), ov = ellip(ovM, V(0, 0.3, 0), [0.6, 0.8, 0.5]); g.add(ov);
    const scM = M(0xe8d0c0, { bump: 0.4, fade: true }), scs = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.06, 10, 40, Math.PI * 1.5), scM); r.position.set(0, 1.0, 0); r.rotation.set(i === 0 ? 0 : Math.PI / 2, i === 2 ? Math.PI / 2 : 0, 0); g.add(r); return r; });
    const coM = M(0xe8d0c0, { bump: 0.4, fade: true }), pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = u * Math.PI * 5, r = lerp(0.6, 0.12, u); pts.push(V(Math.cos(a) * r, -0.6 - u * 0.5, Math.sin(a) * r)); }
    const coch = tube(pts, 0.08, coM, 160); g.add(coch);
    const hcM = M(0xffd24a, { em: 0xffaa00, emI: 0.5, fade: true }), hc = tube(pts.map(p => p.clone().add(V(0, 0.07, 0))), 0.025, hcM, 160); g.add(hc);
    const utr = ellip(scM, V(0, 0.52, 0), [0.32, 0.24, 0.26]), sacc = ellip(scM, V(0.04, 0.06, 0), [0.22, 0.24, 0.22]), reu = tube([V(0, 0.45, 0), V(0.05, 0.05, 0), V(0.3, -0.35, 0), V(0.6, -0.6, 0)], 0.06, scM, 20); g.add(utr, sacc, reu);
    S.lab('Utricle', V(-0.25, 0.55, 0.12), 0.26, 1, [-44, -10]);
    S.lab('Saccule', V(-0.15, 0.05, 0.12), 0.26, 1, [-44, 6]);
    S.lab('Otic vesicle', V(0.6, 0.4, 0.3), 0.0, 0.22, [44, -10]);
    S.lab('Semicircular ducts', V(0.318, 1.318, 0), 0.24, 1, [44, -10]);
    S.lab('Cochlear duct: two and a half turns', V(0.62, -0.6, 0), 0.46, 1, [44, 10]);
    S.lab('Organ of Corti hair cells', () => pts[7].clone().add(V(0, 0.08, 0)), 0.5, 0.64, [-44, -10]);
    S.lab('Hair cells damaged', () => pts[7].clone().add(V(0, 0.08, 0)), 0.66, 0.84, [-44, -10]);
    return (t) => {
      const dv = ss(t, 0.2, 0.32), co = ss(t, 0.4, 0.54), dmg = ss(t, 0.66, 0.74) * (1 - ss(t, 0.86, 0.92));
      setOp(ovM, 1 - dv); setOp(scM, dv); scs.forEach(r => r.scale.setScalar(dv + 0.001));
      setOp(coM, Math.max(dv, 0) * (0.3 + 0.25 * co)); coch.scale.set(lerp(0.3, 1, co), 1, lerp(0.3, 1, co)); setOp(hcM, co); hcM.color.set(dmg > 0.5 ? 0x605040 : 0xffd24a);
    };
  },
};
