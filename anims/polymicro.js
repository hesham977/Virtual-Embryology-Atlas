/* ---------- 277. Polymicrogyria and schizencephaly */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'polymicro', look: 'real', title: 'Polymicrogyria and schizencephaly', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.6,
  cam: [0.4, 1.4, 5.2, 0, 0.2, 0], view: keyCam([[0, 0.4, 1.4, 5.2, 0, 0.2, 0], [0.24, 1.6, 1.2, 3.6, 0.3, 0.3, 0], [0.5, 2.4, 1.6, 3.4, 0.6, 0.3, 0], [0.74, 0.4, 3.0, 3.4, 0, 0.0, 0], [1, 0.4, 1.4, 5.2, 0, 0.2, 0]]),
  steps: [
    [0, 'Organising the cortex', 'After neurons arrive at the cortical plate, from about the 18th week, the cortex organises into six layers and begins to fold into gyri and sulci. Folding accelerates in the third trimester as the cortex expands faster than the white matter below it.'],
    [0.24, 'Too many small folds', 'In polymicrogyria the cortex forms many excessively small, fused gyri with a bumpy surface, and its layering is abnormal. It is a disorder of late migration and cortical organisation, caused by gene mutations, such as GPR56 in bilateral frontoparietal forms, or by injury in mid-pregnancy, especially congenital cytomegalovirus infection or impaired blood flow.'],
    [0.5, 'Schizencephaly', 'In schizencephaly a cleft runs through the full thickness of the hemisphere, from the ventricle to the surface, lined by polymicrogyric grey matter. The lips of the cleft may be fused, closed-lip, or separated by fluid, open-lip. It is thought to follow early injury to the germinal zone.'],
    [0.74, 'Clinical effects', 'Effects depend on extent and site. Perisylvian polymicrogyria causes problems with mouth and tongue movement, swallowing and speech; widespread forms cause epilepsy, developmental delay and cerebral palsy. MRI shows the abnormal cortex. Treatment is supportive with antiseizure medicines and therapy.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const geo = new THREE.SphereGeometry(1.2, 128, 96), base = geo.attributes.position.array.slice(), br = new THREE.Mesh(geo, M(0xe0b0a8, { bump: 0.4, rough: 0.6 })); br.scale.set(1, 0.85, 1.2); g.add(br);
    const shape = (gyri, poly, cleft) => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = base[i], y = base[i + 1], z = base[i + 2], r = 1.2;
      const nx = x / r, ny = y / r, nz = z / r; let d = 0.035 * gyri * Math.sin(9 * nx + 4 * Math.sin(5 * nz)) * Math.cos(8 * ny + 3 * Math.cos(6 * nx));
      const pw = poly * Math.exp(-(((nx - 0.75) ** 2 + (ny - 0.2) ** 2 + (nz - 0.1) ** 2) / 0.12)); d += pw * 0.04 * Math.sin(30 * nx) * Math.sin(30 * ny) * Math.sin(30 * nz);
      const cw = cleft * Math.exp(-(((nx - 0.85) ** 2 + (nz + 0.1) ** 2) / 0.006)) * (ny > -0.4 && ny < 0.6 ? 1 : 0); d -= 0.45 * cw;
      const k = 1 + d; p[i] = x * k; p[i + 1] = y * k; p[i + 2] = z * k; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
    const vM = M(0x7ab8f0, { op: 0.6, fade: true }), vent = ellip(vM, V(0.3, 0.1, 0.1), [0.25, 0.15, 0.6]); g.add(vent);
    let last = '';
    S.lab('Gyri and sulci form in the third trimester', V(-0.6, 0.8, 0.8), 0.02, 0.24, [-44, -10]);
    S.lab('Polymicrogyria: many tiny fused gyri', V(1.0, 0.25, 0.3), 0.26, 0.5, [44, -10]);
    S.lab('Schizencephaly: cleft from ventricle to surface', V(1.05, 0.1, -0.12), 0.5, 0.74, [44, 10]);
    S.lab('Lined by abnormal grey matter', V(0.9, 0.35, -0.1), 0.54, 0.74, [44, -10]);
    S.lab('Seizures, motor and speech problems', V(0, 1.0, 0.4), 0.76, 1, [44, -10]);
    return (t) => {
      const gy = 0.3 + 0.7 * ss(t, 0.02, 0.2), pm = ss(t, 0.26, 0.4), cl = ss(t, 0.5, 0.62), key = [gy, pm, cl].map(x => Math.round(x * 12)).join();
      if (key !== last) { last = key; shape(gy, pm, cl); } setOp(vM, 0.6 * ss(t, 0.5, 0.6));
    };
  },
};
