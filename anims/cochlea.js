/* ---------- 281. Development of the cochlea and the organ of Corti */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'cochlea', look: 'real', title: 'Development of the cochlea and the organ of Corti', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 44, poster: 0.6,
  cam: [0.4, 2.6, 3.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 2.6, 3.6, 0, 0.2, 0], [0.24, 1.6, 1.6, 3.0, 0, 0.3, 0], [0.5, 2.0, 0.6, 2.0, 0.7, 0.1, 0], [0.74, 0.4, 2.6, 3.4, 0, 0.2, 0], [1, 0.4, 2.6, 3.6, 0, 0.2, 0]]),
  steps: [
    [0, 'The cochlear duct grows from the otic vesicle', 'The ventral part of the otic vesicle elongates into the cochlear duct in the sixth week. It grows and coils, completing two and a half turns by the end of the eighth week.'],
    [0.24, 'Surrounded by cartilage, then spaces', 'Mesenchyme around the duct becomes cartilage, which then vacuolates to form two fluid-filled spaces: the scala vestibuli above and the scala tympani below, both filled with perilymph. The cochlear duct, filled with endolymph, lies between them as the scala media.'],
    [0.5, 'The organ of Corti', 'On the floor of the cochlear duct, epithelial cells differentiate into one row of inner hair cells and three rows of outer hair cells, with supporting cells, under the tectorial membrane. Neurons of the spiral ganglion, from the otic vesicle, connect them to the brain. The cochlea works from about 20 weeks, and fetuses respond to sound.'],
    [0.74, 'Congenital hearing loss', 'Hair cell development and the ionic environment of the endolymph depend on many genes: mutations in GJB2, encoding connexin 26, are the commonest genetic cause of deafness. Congenital cytomegalovirus and rubella damage the cochlea, and incomplete coiling, as in Mondini malformation, can be seen on CT. Newborn hearing screening detects these early, and cochlear implants stimulate the spiral ganglion directly.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const sp = (r0, turns, n) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1), a = u * turns * Math.PI * 2, r = r0 * (1 - 0.65 * u); return V(r * Math.cos(a), 0.55 * u, r * Math.sin(a)); });
    const P = sp(1.2, 2.5, 120);
    const cdM = M(0x60b0ff, { em: 0x2060b0, emI: 0.25 }), cd = tube(P, 0.09, cdM, 240); g.add(cd);
    const scM = M(0xf2ead8, { bump: 0.5, op: 0.4, fade: true }), sv = tube(P.map(p => p.clone().add(V(0, 0.18, 0))), 0.15, scM, 240), st2 = tube(P.map(p => p.clone().add(V(0, -0.16, 0))), 0.15, scM, 240); g.add(sv, st2);
    const hcM = M(0xffe060, { em: 0xc0a020, emI: 0.6 }), hc = dots(g, 120, hcM, (i, t) => { const p = P[Math.min(119, i)], k = ss(t, 0.46 + 0.0015 * i, 0.52 + 0.0015 * i); return [p.clone().add(V(0, -0.06, 0)), 0.03 * k]; });
    const sgM = M(0xf0d050, { fade: true }), sg = tube(P.map((p, i) => V(p.x * 0.55, p.y - 0.05, p.z * 0.55)), 0.05, sgM, 240); g.add(sg);
    const ov = ellip(M(0x80c0ff, { op: 0.6, fade: true }), V(1.2, 0, 0), [0.35, 0.3, 0.3]); g.add(ov);
    S.lab('Cochlear duct grows from the otic vesicle', () => P[10], 0.02, 0.24, [44, -10]);
    S.lab('Scala vestibuli and scala tympani (perilymph)', () => P[40].clone().add(V(0, 0.2, 0)), 0.26, 0.5, [44, -10]);
    S.lab('Hair cells of the organ of Corti', () => P[60], 0.5, 0.74, [44, 10]);
    S.lab('Spiral ganglion', () => P[30].clone().multiplyScalar(0.55), 0.54, 0.74, [-44, 10]);
    S.lab('Cochlear implant stimulates the spiral ganglion', () => P[20].clone().multiplyScalar(0.55), 0.78, 1, [-44, 10]);
    return (t) => { grow(cd, ss(t, 0.02, 0.22)); setOp(scM, 0.4 * ss(t, 0.26, 0.36)); hc.set(t); setOp(sgM, ss(t, 0.52, 0.6)); setOp(ov.material, 0.6 * (1 - ss(t, 0.1, 0.24))); };
  },
};
