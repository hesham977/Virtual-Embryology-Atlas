/* ---------- 196. Beckwith-Wiedemann syndrome */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e21';
import { skinMat, torso, face } from './_kit.js?v=e21';

export default {
  id: 'bws', look: 'real', title: 'Beckwith-Wiedemann syndrome: overgrowth and an imprinting disorder', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.52, 0.52, 7.8, 0.0, 0.2, 0.0], view: keyCam([[0.0, 0.52, 0.52, 7.8, 0.0, 0.2, 0.0], [0.24, 0.52, 0.78, 4.68, 0.0, 1.4, 0.0], [0.5, 1.3, 0.0, 5.2, 0.0, -0.5, 0.3], [0.74, 0.52, 0.52, 7.8, 0.0, 0.2, 0.0], [1.0, 0.52, 0.52, 7.8, 0.0, 0.2, 0.0]]),
  steps: [
    [0, 'Imprinted growth genes on chromosome 11', 'Chromosome 11p15.5 carries imprinted genes that control growth: IGF2, active on the paternal copy, which promotes growth, and CDKN1C, active on the maternal copy, which restrains it. Beckwith-Wiedemann syndrome results from changes in this balance, most often loss of methylation on the maternal copy or paternal uniparental disomy.'],
    [0.24, 'Overgrowth and a large tongue', 'Babies are large, with macroglossia, a big tongue that can obstruct the airway or feeding, ear lobe creases and pits, and sometimes hemihypertrophy, one side of the body larger than the other.'],
    [0.5, 'Abdominal wall and organs', 'An omphalocele or umbilical hernia is common, and abdominal organs such as the liver, kidneys and pancreas are enlarged. Overgrowth of the pancreatic islets causes neonatal hypoglycaemia, which must be detected and treated early.'],
    [0.74, 'Tumour surveillance', 'Children have an increased risk of embryonal tumours, especially Wilms tumour and hepatoblastoma, in early childhood, so they are screened with abdominal ultrasound and blood alpha-fetoprotein. Assisted reproduction carries a slightly higher risk of this imprinting disorder.'],
  ],
  build(S) {
    const g = S.root, D = 44, sk = skinMat({ c: 0xdc9e86 });
    const TB = new THREE.Group(); TB.scale.setScalar(0.55); TB.position.y = -0.45; g.add(TB); const TT = torso(TB, { mat: skinMat({ c: 0xdc9e86, fade: true }) }); const body = TT.mesh; const F = face(TB, { mat: sk, neck: false }); F.G.position.y = 2.85; F.G.scale.setScalar(1.1); const head = F.head;
    const tg = ellip(M(0xd07878, { bump: 0.6 }), V(0, 0.98, 0.56), [0.14, 0.06, 0.1]); g.add(tg);
    const omM = M(0xf0e6dc, { op: 0.7, fade: true }), om = ellip(omM, V(0, -0.5, 0.6), [0.3, 0.3, 0.3]); g.add(om);
    const lv = ellip(M(0x7a2a22, { bump: 0.6, fade: true }), V(-0.3, 0.1, 0.2), [0.45, 0.3, 0.3]); g.add(lv);
    const kM = M(0x8e3236, { bump: 0.5, fade: true }), kid = [-1, 1].map(sd => { const m = ellip(kM, V(sd * 0.45, -0.4, -0.2), [0.2, 0.32, 0.18]); g.add(m); return m; });
    const wM = M(0xe0d0c0, { bump: 1.0, fade: true }), wt = ellip(wM, V(0.5, -0.3, -0.05), [0.15, 0.15, 0.12]); g.add(wt);
    S.lab('Macroglossia', V(0, 1.05, 0.55), 0.24, 0.5, [44, -10]);
    S.lab('Omphalocele', V(0, -0.5, 0.9), 0.5, 0.74, [44, 10]);
    S.lab('Enlarged liver and kidneys', V(-0.3, 0.1, 0.5), 0.52, 0.74, [-44, -10]);
    S.lab('Wilms tumour risk', V(0.5, -0.3, 0.1), 0.76, 1, [44, 10]);
    return (t) => {
      const big = ss(t, 0.24, 0.36); tg.scale.set(0.14 * (1 + 0.7 * big), 0.06 * (1 + 0.6 * big), 0.1 * (1 + 1.4 * big)); tg.position.z = 0.45 + 0.1 * big;
      setOp(body.material, 1 - 0.6 * ss(t, 0.5, 0.56)); setOp(omM, 0.7 * ss(t, 0.48, 0.54)); setOp(lv.material, ss(t, 0.5, 0.56)); setOp(kM, ss(t, 0.5, 0.56)); setOp(wM, ss(t, 0.76, 0.82));
      g.scale.setScalar(1 + 0.08 * big);
    };
  },
};
