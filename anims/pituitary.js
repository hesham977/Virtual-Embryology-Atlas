/* ---------- 79. Pituitary gland: Rathke pouch and craniopharyngioma */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e25';

export default {
  id: 'pituitary', look: 'real', title: 'Development of the pituitary gland and craniopharyngioma', ch: 'Systemic embryology', sys: 'Head and neck', dur: 44, poster: 0.5,
  cam: [5.4, 0.4, 2.4, 0, 0.2, 0], view: keyCam([[0, 5.6, 0.6, 2.4, 0, 0.2, 0], [0.22, 4.6, 0.6, 2.0, 0, 0.4, 0], [0.42, 4.2, 0.8, 1.8, 0, 0.6, 0], [0.62, 5.0, 0.2, 2.6, 0, 0.0, 0], [0.82, 3.6, 1.6, 3.2, 0, 1.0, 0], [1, 5.6, 0.6, 2.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Two sources', 'The pituitary forms from two different tissues. An outgrowth of ectoderm from the roof of the stomodeum, the primitive mouth, grows upward as Rathke pouch. A downgrowth of neuroectoderm from the floor of the diencephalon, the infundibulum, grows down to meet it.'],
    [0.22, 'The pouch loses its stalk', 'By week 6 the connection between Rathke pouch and the oral cavity degenerates, and the pouch comes to lie against the infundibulum, separated from the mouth by the developing sphenoid bone.'],
    [0.42, 'Anterior and posterior lobes', 'Cells of the anterior wall of the pouch proliferate to form the anterior lobe, the adenohypophysis, which makes growth hormone, prolactin, TSH, ACTH and the gonadotrophins. The infundibulum forms the pituitary stalk and the posterior lobe, the neurohypophysis, which stores oxytocin and vasopressin made in the hypothalamus.'],
    [0.62, 'Remnants of the pouch', 'Remnants of the stalk of Rathke pouch may persist along its path through the sphenoid, as a pharyngeal hypophysis in the roof of the pharynx or as cell rests above the sella.'],
    [0.82, 'Craniopharyngioma', 'These remnants can give rise to a craniopharyngioma, a slow-growing, often calcified cystic tumour above the sella turcica. In children it may compress the optic chiasm, causing a bitemporal visual field defect, and the hypothalamus and pituitary, causing growth failure and diabetes insipidus.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const di = ellip(M(0xe6c4b8, { bump: 0.6, op: 0.7 }), V(0, 1.7, -0.2), [1.3, 0.7, 1.4]); g.add(di);
    const roof = ellip(M(0xe2b48c, { bump: 0.4, op: 0.75 }), V(0, -1.3, 0.2), [1.4, 0.35, 1.6]); g.add(roof);
    const spM = M(0xeadfcf, { bump: 0.6, rough: 0.6, fade: true }), sph = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.25, 12, 30, Math.PI), spM); sph.position.set(0, -0.1, 0.0); sph.rotation.set(0, Math.PI / 2, Math.PI); g.add(sph);
    const rpM = M(0xe2b48c, { bump: 0.4 }), rp = ellip(rpM, V(), [0.32, 0.32, 0.3]); g.add(rp);
    const stM = M(0xe2b48c, { bump: 0.4, fade: true }), stalk = new THREE.Mesh(new THREE.BufferGeometry(), stM); g.add(stalk);
    const inM = M(0xe6c4b8, { bump: 0.4 }), inf = new THREE.Mesh(new THREE.BufferGeometry(), inM), post = ellip(inM, V(), [0.22, 0.24, 0.22]); g.add(inf, post);
    const remM = M(0xff7a5a, { em: 0xff4a2a, emI: 0.4, fade: true }), rem = ellip(remM, V(0, -0.55, 0.2), [0.08, 0.08, 0.08]), rem2 = ellip(remM, V(0, 0.95, 0.35), [0.08, 0.08, 0.08]); g.add(rem, rem2);
    const cpM = M(0xe8d4a8, { rough: 0.3, coat: 1, op: 0.85, fade: true }), cp = ellip(cpM, V(0, 1.05, 0.45), [0.5, 0.45, 0.45]); g.add(cp);
    const chM = M(0xf0e0c8, { bump: 0.3, fade: true }), ch = tube([V(-0.9, 1.25, 1.0), V(0, 1.2, 0.85), V(0.9, 1.25, 1.0)], 0.09, chM, 20); g.add(ch);
    S.lab('Diencephalon', V(0, 2.3, 0.4), 0.0, 0.42, [44, -10]);
    S.lab('Infundibulum', V(0.08, 0.85, -0.21), 0.02, 0.42, [-44, -10]);
    S.lab('Rathke pouch', () => rp.position.clone().add(V(0.2, 0, 0.1)), 0.02, 0.42, [-44, 10]);
    S.lab('Roof of the stomodeum', V(0, -1.25, 0.9), 0.02, 0.22, [44, 10]);
    S.lab('Sphenoid', V(0, -0.35, 0.6), 0.26, 0.62, [44, 20]);
    S.lab('Anterior lobe (adenohypophysis)', () => rp.position.clone().add(V(0.25, 0, 0.1)), 0.44, 0.62, [-44, 10]);
    S.lab('Posterior lobe (neurohypophysis)', () => post.position.clone().add(V(0.2, 0, 0)), 0.44, 0.62, [44, 0]);
    S.lab('Pouch remnants', V(0, -0.55, 0.3), 0.64, 0.82, [44, 10]);
    S.lab('Craniopharyngioma', V(0.3, 1.1, 0.8), 0.84, 1, [44, -10]);
    S.lab('Optic chiasm compressed', V(0.6, 1.25, 1.0), 0.86, 1, [44, 20]);
    let last = -1;
    return (t) => {
      const key = Math.round(t * 300), up = ss(t, 0.02, 0.18), cut = ss(t, 0.22, 0.32), lob = ss(t, 0.42, 0.52);
      const rpPos = V(0, lerp(-0.95, 0.25, up), lerp(0.25, 0.22, up)); rp.position.copy(rpPos); rp.scale.set(lerp(0.2, 0.36, lob), lerp(0.22, 0.32, lob), lerp(0.2, 0.3, lob));
      if (key !== last) {
        last = key;
        reTube(stalk, [V(0, -1.05, 0.25), V(0, (rpPos.y - 1.05) / 2, 0.25), rpPos], 0.07 * (1 - cut) + 0.002, 12);
        const tip = V(0, lerp(1.0, 0.3, up), -0.25); reTube(inf, [V(0, 1.2, -0.2), V(0, (1.2 + tip.y) / 2, -0.22), tip], 0.09, 12); post.position.copy(tip); post.scale.setScalar(lerp(0.1, 0.24, lob));
      }
      setOp(stM, 1 - cut); setOp(spM, ss(t, 0.24, 0.32)); setOp(remM, win(t, 0.62, 0.84)); setOp(cpM, ss(t, 0.82, 0.88)); setOp(chM, ss(t, 0.82, 0.88));
    };
  },
};
