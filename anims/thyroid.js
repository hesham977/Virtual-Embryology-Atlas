/* ---------- 61. Descent of the thyroid and thyroglossal duct cyst */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube, crv } from '../anim.js?v=e34';
import { dots, R } from './_kit.js?v=e34';

export default {
  id: 'thyroid', look: 'real', title: 'Descent of the thyroid gland and thyroglossal duct cyst', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.62,
  cam: [4.4, 0.6, 4.4, 0, 0.2, 0], view: keyCam([[0, 5.98, 1.76, 5.2, 0, 1.5, 0], [0.18, 6.5, 1.16, 4.68, 0, 0.9, 0], [0.38, 2.08, 1.02, 7.68, 0, 0.5, 0.4], [0.58, 5.72, 0.76, 4.82, 0, 0.5, 0.4], [0.78, 1.56, 1.9, 7.28, 0, 1.9, 0], [1, 5.72, 1.22, 5.72, 0, 0.7, 0]]),
  steps: [
    [0, 'The thyroid diverticulum', 'In week 4 the thyroid begins as an endodermal thickening in the floor of the pharynx, between the first and second arch parts of the tongue. The site is marked in the adult by the foramen caecum on the dorsum of the tongue.'],
    [0.18, 'Descent in front of the hyoid', 'The thyroid descends in the neck in front of the hyoid bone and the laryngeal cartilages, still attached to the tongue by a narrow thyroglossal duct. It reaches its final position in front of the trachea by week 7, forming a median isthmus and two lateral lobes.'],
    [0.38, 'The duct disappears', 'The thyroglossal duct normally degenerates. Its lower end may persist as a pyramidal lobe, present in about half of people. Parafollicular C cells, which make calcitonin, come from the ultimopharyngeal body and neural crest.'],
    [0.58, 'Thyroglossal duct cyst', 'A remnant of the duct can fill with fluid and form a cyst, usually just below the hyoid bone in the midline. Because it is attached to the tongue and hyoid, it moves upward when the patient swallows or protrudes the tongue. It can become infected and open on the skin as a fistula.'],
    [0.78, 'Ectopic thyroid and treatment', 'Thyroid tissue can be left anywhere along the path, most often at the base of the tongue as a lingual thyroid, which may be the only functioning thyroid tissue. A cyst is removed with its tract and the middle of the hyoid body, the Sistrunk operation.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const tng = ellip(M(0xc8606a, { bump: 1.2, coat: 0.7, coatR: 0.3 }), V(0, 2.3, 0.4), [0.9, 0.35, 1.2]); g.add(tng); const pap = dots(g, 220, M(0xd87a84, { bump: 0.5 }), (i) => { const a = R(i) * 6.283, r = Math.sqrt(R(i + 1)); const x = 0.82 * r * Math.cos(a), z = 0.4 + 1.1 * r * Math.sin(a); const y = 2.3 + 0.35 * Math.sqrt(Math.max(0, 1 - (x / 0.9) ** 2 - ((z - 0.4) / 1.2) ** 2)); return [V(x, y, z), 0.025]; });
    const fc = ellip(M(0x5a1828, { flat: true }), V(0, 2.62, -0.2), [0.08, 0.04, 0.08]); g.add(fc);
    const hy = tube([V(-0.9, 1.4, -0.1), V(0, 1.45, 0.45), V(0.9, 1.4, -0.1)], 0.09, M(0xeadfcf, { bump: 0.6, rough: 0.6 }), 24); g.add(hy);
    const lx = tube([V(0, 1.1, -0.05), V(0, 0.3, 0.0)], 0.42, M(0xd8c8b8, { bump: 0.5, op: 0.9 }), 20); g.add(lx);
    const tr = tube([V(0, 0.3, -0.05), V(0, -1.8, -0.1)], 0.3, M(0xe4c8b4, { bump: 0.5 }), 20); g.add(tr);
    for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 8, 30), M(0xf1e2d2, {})); r.position.set(0, 0.0 - i * 0.3, -0.05); r.rotation.x = Math.PI / 2; g.add(r); }
    const path = crv([V(0, 2.55, -0.2), V(0, 2.1, 0.45), V(0, 1.5, 0.6), V(0, 0.8, 0.55), V(0, -0.4, 0.35)]);
    const thM = M(0xa8343a, { bump: 1.0, coat: 0.7 }), lobeL = ellip(thM, V(), [0.28, 0.55, 0.25]), lobeR = ellip(thM, V(), [0.28, 0.55, 0.25]), isth = ellip(thM, V(), [0.3, 0.14, 0.14]); g.add(lobeL, lobeR, isth);
    const dM = M(0xe8c4a8, { fade: true, bump: 0.2 }), duct = new THREE.Mesh(new THREE.BufferGeometry(), dM); g.add(duct);
    const pyrM = M(0xb03a3a, { bump: 0.6, fade: true }), pyr = tube([V(0, -0.25, 0.45), V(0.05, 0.2, 0.5), V(0.08, 0.55, 0.52)], 0.07, pyrM, 12); g.add(pyr);
    const cyM = M(0xf0dcc0, { rough: 0.15, coat: 1, op: 0.85, fade: true }), cyst = ellip(cyM, V(0, 1.05, 0.72), [0.3, 0.3, 0.26]); g.add(cyst);
    const lingM = M(0xb03a3a, { bump: 0.6, fade: true }), ling = ellip(lingM, V(0, 2.55, -0.25), [0.28, 0.16, 0.24]); g.add(ling);
    S.lab('Tongue', V(0.6, 2.5, 0.9), 0, 1, [40, -20]);
    S.lab('Foramen caecum', V(0, 2.66, -0.2), 0.0, 0.18, [-44, -20]);
    S.lab('Thyroid diverticulum', V(0, 2.4, 0.0), 0.02, 0.18, [-44, 10]);
    S.lab('Hyoid bone', () => V(0.45, 1.44 + hy.position.y, 0.34), 0.18, 1, [40, -10]);
    S.lab('Thyroglossal duct', V(0, 1.6, 0.62), 0.2, 0.38, [-44, -10]);
    S.lab('Thyroid in front of the trachea', V(0.35, -0.4, 0.4), 0.3, 0.58, [40, 10]);
    S.lab('Pyramidal lobe', V(0.1, 0.4, 0.55), 0.42, 0.58, [-44, 0]);
    S.lab('Midline cyst below the hyoid', V(0, 1.05, 0.95), 0.6, 0.78, [44, 10]);
    S.lab('Moves up on swallowing', V(0, 1.3, 0.95), 0.66, 0.78, [-44, -10]);
    S.lab('Lingual thyroid', V(0, 2.62, -0.25), 0.8, 1, [-44, -20]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), s = t * D;
      const u = ss(t, 0.06, 0.3), p = path.getPointAt(u), bil = ss(t, 0.22, 0.32);
      lobeL.position.set(p.x - 0.32 * bil, p.y, p.z - 0.1); lobeR.position.set(p.x + 0.32 * bil, p.y, p.z - 0.1); isth.position.copy(p).add(V(0, -0.15, 0.05));
      const sc = lerp(0.4, 1, ss(t, 0.04, 0.3)); [lobeL, lobeR].forEach(l => l.scale.set(0.28 * sc, 0.55 * sc * lerp(0.5, 1, bil), 0.25 * sc)); isth.scale.set(0.3 * sc, 0.14 * sc, 0.14 * sc);
      if (key !== last) { last = key; const pts = []; for (let i = 0; i <= 20; i++) pts.push(path.getPointAt((i / 20) * Math.max(u, 0.02))); reTube(duct, pts, 0.03, 30); }
      setOp(dM, ss(t, 0.06, 0.12) * (1 - ss(t, 0.38, 0.46))); setOp(pyrM, win(t, 0.42, 0.58));
      const swallow = t > 0.66 && t < 0.78 ? 0.35 * Math.max(0, Math.sin(s * 2.2)) : 0;
      cyst.position.set(0, 1.05 + swallow, 0.72); hy.position.y = swallow; setOp(cyM, win(t, 0.58, 0.8)); setOp(lingM, ss(t, 0.8, 0.86));
    };
  },
};
