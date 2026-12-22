/* ---------- 86. Development of the teeth */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e22';

export default {
  id: 'tooth', look: 'real', title: 'Development of the teeth: bud, cap and bell stages', ch: 'Systemic embryology', sys: 'Head and neck', dur: 46, poster: 0.46,
  cam: [3.2, 0.2, 4.6, 0, 0, 0], view: keyCam([[0, 3.0, 0.6, 4.6, 0, 0.6, 0], [0.2, 3.4, 0.4, 4.2, 0, 0.2, 0], [0.4, 3.2, 0.0, 4.4, 0, 0.0, 0], [0.6, 1.6, 0.2, 4.0, 0, -0.2, 0], [0.8, 3.0, 0.8, 4.8, 0, 0.0, 0], [1, 3.2, 0.4, 4.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Dental lamina and bud stage', 'In week 6 the oral ectoderm thickens into a horseshoe-shaped dental lamina along each jaw. At ten sites in each jaw it forms tooth buds that grow into the underlying mesenchyme, which is derived from neural crest.'],
    [0.2, 'Cap stage', 'The deep surface of each bud is invaginated by condensing mesenchyme, the dental papilla, giving a cap-shaped enamel organ. The enamel organ and papilla, enclosed by the dental sac, form the tooth germ.'],
    [0.4, 'Bell stage', 'The enamel organ deepens into a bell. Its inner cells become ameloblasts, which make enamel; the adjacent papilla cells become odontoblasts, which make dentine. The rest of the papilla becomes the dental pulp.'],
    [0.6, 'Root and eruption', 'Hertwig epithelial root sheath grows down to shape the root. Cells of the dental sac form cementum and the periodontal ligament that anchors the tooth in its socket. Deciduous teeth erupt from about 6 months to 2 years; permanent teeth form from the lamina behind them.'],
    [0.8, 'Anomalies', 'Disturbances in enamel formation cause enamel hypoplasia, for example after rickets or high fever. Tetracycline given during tooth development stains the teeth. Extra teeth, missing teeth and abnormal shapes arise from abnormal division or absence of tooth germs.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ep = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.25, 2.0), M(0xe2b48c, { bump: 0.6 })); ep.position.set(0, 1.6, 0); g.add(ep);
    const mes = new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.2, 2.0), M(0xf0d8c8, { op: 0.1, fade: true })); mes.position.set(0, -0.1, 0); g.add(mes);
    const lam = tube([V(0, 1.5, 0), V(0, 1.0, 0)], 0.12, M(0xe2b48c, { bump: 0.5 }), 10); g.add(lam);
    const buM = M(0xe2b48c, { bump: 0.5, fade: true }), bud = ellip(buM, V(0, 0.75, 0), [0.4, 0.4, 0.4]); g.add(bud);
    const enM = M(0xe2b48c, { bump: 0.5, side: THREE.DoubleSide, fade: true }), enamelOrgan = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, Math.PI * 1.005, Math.PI * 1.4, 0, Math.PI * 0.5), enM); enamelOrgan.position.set(0, 0.9, 0); g.add(enamelOrgan);
    const paM = M(0xe8b0a0, { bump: 0.8, fade: true }), pap = ellip(paM, V(0, 0.4, 0), [0.5, 0.6, 0.5]); g.add(pap);
    const amM = M(0xf8f4ec, { coat: 1, rough: 0.15, fade: true, side: THREE.DoubleSide }), enamel = new THREE.Mesh(new THREE.SphereGeometry(0.72, 48, 24, Math.PI * 1.005, Math.PI * 1.4, 0, Math.PI * 0.45), amM); enamel.position.set(0, 0.02, 0); g.add(enamel);
    const deM = M(0xf0e0b8, { bump: 0.3, fade: true, side: THREE.DoubleSide }), dentine = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 24, Math.PI * 1.005, Math.PI * 1.4, 0, Math.PI * 0.45), deM); dentine.position.set(0, 0.02, 0); g.add(dentine);
    const rtM = M(0xf0e0b8, { bump: 0.3, fade: true }), roots = [-1, 1].map(sd => { const r = tube([V(sd * 0.42, 0.02, 0), V(sd * 0.32, -0.6, 0), V(sd * 0.2, -1.4, 0)], 0.16, rtM, 16); g.add(r); return r; });
    const sacM = M(0xc8b0d8, { op: 0.35, fade: true }), sac = ellip(sacM, V(0, 0.1, 0), [1.1, 1.05, 1.05]); g.add(sac);
    S.lab('Oral epithelium', V(1.6, 1.75, 0.6), 0.0, 0.6, [44, -10]);
    S.lab('Dental lamina and bud', V(0.3, 0.9, 0.4), 0.02, 0.2, [44, 0]);
    S.lab('Enamel organ (cap)', V(0.45, 0.74, 0), 0.22, 0.4, [44, -10]);
    S.lab('Dental papilla', () => pap.position.clone().add(V(0.25 * pap.scale.x / 0.55, -0.1, 0.4 * pap.scale.x / 0.55)), 0.22, 0.6, [-44, 10]);
    S.lab('Dental sac', V(-0.78, -0.2, 0.65), 0.24, 0.6, [-44, -10]);
    S.lab('Ameloblasts: enamel', V(0.61, 0.38, 0), 0.42, 0.6, [44, -10]);
    S.lab('Odontoblasts: dentine', V(0.55, 0.24, 0), 0.44, 0.6, [44, 10]);
    S.lab('Root forms', V(0.32, -0.6, 0.2), 0.62, 0.8, [44, 0]);
    S.lab('Enamel hypoplasia, tetracycline staining', V(0.61, 0.38, 0), 0.82, 1, [44, -10]);
    return (t) => {
      const cap = ss(t, 0.2, 0.3), bell = ss(t, 0.4, 0.5), root = ss(t, 0.6, 0.7);
      setOp(buM, 1 - cap); bud.scale.setScalar(lerp(0.15, 0.42, ss(t, 0.02, 0.14)));
      setOp(enM, cap * (1 - 0.7 * root)); enamelOrgan.scale.set(lerp(0.5, 0.95, bell), lerp(0.4, 0.95, bell), lerp(0.5, 0.95, bell));
      enamelOrgan.position.y = 0.95 - enamelOrgan.scale.y; pap.position.y = lerp(0.42, -0.08, bell); setOp(paM, cap); pap.scale.set(lerp(0.3, 0.55, bell), lerp(0.25, 0.6, bell), lerp(0.3, 0.55, bell)); setOp(sacM, cap * 0.8);
      setOp(amM, bell); setOp(deM, bell); setOp(rtM, root); roots.forEach(r => r.scale.set(1, 0.05 + 0.95 * root, 1));
      const stain = ss(t, 0.84, 0.9); amM.color.set(stain > 0.5 ? 0xd8c070 : 0xf8f4ec);
    };
  },
};
