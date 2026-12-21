/* ---------- 191. Dental anomalies */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e15';

export default {
  id: 'teethanom', look: 'real', title: 'Anomalies of the teeth: missing, extra and defective teeth', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.62,
  cam: [0.2, 3.0, 2.6, 0, 0, 0.2], view: keyCam([[0, 0.2, 3.0, 2.6, 0, 0, 0.2], [0.24, 0.2, 3.0, 2.4, 0, 0, 0.2], [0.48, 1.0, 2.4, 2.2, 0.4, 0, 0.4], [0.72, 0.2, 1.2, 3.2, 0, 0, 0.6], [1, 0.2, 3.0, 2.6, 0, 0, 0.2]]),
  steps: [
    [0, 'The dental lamina', 'Each tooth develops from a bud of the dental lamina, a band of oral epithelium, interacting with neural crest mesenchyme. The epithelium forms the enamel organ, which makes enamel; the mesenchyme forms dentine, pulp and cementum. Twenty primary teeth form first, and the permanent teeth bud from the lamina behind them.'],
    [0.24, 'Missing teeth', 'If tooth buds fail to form, teeth are missing, hypodontia, most often the third molars, upper lateral incisors or lower second premolars. Many or all teeth absent, oligodontia or anodontia, occur in ectodermal dysplasias and with mutations in MSX1 or PAX9.'],
    [0.48, 'Extra and early teeth', 'Overactive dental lamina gives supernumerary teeth, such as a mesiodens between the upper central incisors, which is common in cleidocranial dysplasia. Natal teeth are present at birth, usually lower incisors.'],
    [0.72, 'Defective enamel and dentine', 'Amelogenesis imperfecta is an inherited defect of enamel, which is thin, soft or discoloured. Dentinogenesis imperfecta gives translucent grey-brown teeth that wear quickly, and accompanies osteogenesis imperfecta. Tetracyclines taken in pregnancy or childhood stain developing teeth, and excess fluoride causes mottled enamel.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const gum = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.18, 12, 50, Math.PI), M(0xd07078, { bump: 0.6 })); gum.rotation.x = -Math.PI / 2; g.add(gum);
    const tM = () => M(0xf4f0e4, { coat: 1, rough: 0.2 }); const teeth = [];
    for (let i = 0; i < 14; i++) { const a = Math.PI * (0.04 + 0.92 * i / 13); const m = new THREE.Mesh(new THREE.BoxGeometry(0.14 + (Math.abs(i - 6.5) > 4 ? 0.08 : 0), 0.28, 0.14), tM()); m.position.set(Math.cos(a) * 1.2, 0.2, Math.sin(a) * 1.2); m.rotation.y = -a; g.add(m); teeth.push(m); }
    const mes = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.25, 8), M(0xf4f0e4, { coat: 1, fade: true })); mes.position.set(0, 0.25, 1.05); g.add(mes);
    S.lab('Dental arch', V(1.0, 0.3, 0.5), 0.02, 0.24, [44, -10]);
    S.lab('Missing lateral incisors', V(0.4, 0.3, 1.15), 0.26, 0.48, [44, -10]);
    S.lab('Mesiodens (extra tooth)', V(0, 0.35, 1.05), 0.5, 0.72, [44, -20]);
    S.lab('Discoloured, defective enamel', V(0.8, 0.3, 0.9), 0.74, 1, [44, -10]);
    return (t) => {
      const miss = win(t, 0.24, 0.48); teeth[5].visible = teeth[8].visible = miss < 0.5;
      setOp(mes.material, win(t, 0.48, 0.72)); const dis = ss(t, 0.72, 0.8); teeth.forEach(m => m.material.color.set(new THREE.Color(0xf4f0e4).lerp(new THREE.Color(0xb09070), dis)));
    };
  },
};
