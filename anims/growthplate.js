/* ---------- 287. The growth plate: how long bones lengthen */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e21';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e21';

export default {
  id: 'growthplate', look: 'real', title: 'The growth plate: how long bones lengthen', ch: 'Systemic embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [2.4, 0.4, 4.2, 0, 0.2, 0], view: keyCam([[0, 2.4, 0.4, 4.2, 0, 0.2, 0], [0.24, 1.4, 0.4, 2.6, 0, 0.4, 0.3], [0.5, 1.4, 0.4, 2.6, 0, 0.4, 0.3], [0.74, 2.4, 0.4, 4.6, 0, 0.0, 0], [1, 2.4, 0.4, 4.2, 0, 0.2, 0]]),
  steps: [
    [0, 'Between epiphysis and shaft', 'Once secondary ossification centres appear in the epiphyses, a disc of cartilage, the physis or growth plate, remains between each epiphysis and the shaft. Here the bone grows in length until the end of puberty.'],
    [0.24, 'Zones of the plate', 'Reading from the epiphysis toward the shaft: a resting zone of reserve cells; a proliferative zone where chondrocytes divide and stack in columns; a hypertrophic zone where they swell and mineralise the matrix; and a zone of ossification, where vessels invade, the chondrocytes die and osteoblasts lay bone on the cartilage remnants.'],
    [0.5, 'Controlled by signals', 'Indian hedgehog from hypertrophic cells and parathyroid hormone-related peptide from the top of the plate form a feedback loop that sets how long cells keep dividing. FGF receptor 3 slows proliferation; growth hormone, IGF-1, thyroid hormone and sex steroids drive it.'],
    [0.74, 'Closure and disorders', 'At the end of puberty oestrogen, in both sexes, causes the plate to fuse and growth stops, leaving an epiphyseal line. Activating FGFR3 mutations cause achondroplasia; fractures through the growth plate, described by the Salter-Harris classification, can arrest growth and cause limb length difference or angulation.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ep = ellip(M(0xf0e6d6, { bump: 0.8 }), V(0, 1.6, 0), [0.75, 0.45, 0.65]); g.add(ep);
    const zc = [0x9ab8e8, 0x6a90e0, 0xb080e0, 0xe0a060], zh = [0.22, 0.4, 0.3, 0.22]; let y = 1.15; const zones = zc.map((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, zh[i], 40), M(c, { op: 0.55, fade: true, bump: 0.3 })); y -= zh[i] / 2; m.position.y = y; y -= zh[i] / 2; g.add(m); return m; });
    const sh = tube([V(0, 0.0, 0), V(0, -2.4, 0)], 0.5, M(0xf0e6d6, { bump: 0.8 }), 10); g.add(sh);
    const cl = dots(g, 140, M(0xf4f0ff, { em: 0x606080, emI: 0.2 }), (i, t) => { const col = i % 10, row = Math.floor(i / 10), x = -0.45 + col * 0.1, yy = 1.12 - row * 0.08, zoneIdx = yy > 0.93 ? 0 : yy > 0.53 ? 1 : yy > 0.23 ? 2 : 3; const sc = [0.025, 0.03, 0.05, 0.035][zoneIdx] * (zoneIdx === 3 ? 1 - ss(t, 0.3, 0.4) : 1); return [V(x, yy - 0.12 * ((t * 3) % 1) * (zoneIdx > 0 ? 1 : 0), 0.62), [sc, zoneIdx === 1 ? sc * 0.6 : sc, sc]]; });
    const vs = [...Array(5)].map((_, i) => { const m = tube([V(-0.4 + 0.2 * i, -1.2, 0.3), V(-0.4 + 0.2 * i, 0.15, 0.3)], 0.02, M(0xd02030, { fade: true }), 6); g.add(m); return m; });
    const lnM = M(0xf8f0e0, { em: 0x605040, emI: 0.3, fade: true }), line = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.63, 0.04, 40), lnM); line.position.y = 0.6; g.add(line);
    S.lab('Resting zone', () => zones[0].position.clone().add(V(0.62, 0, 0)), 0.24, 0.74, [44, -10]);
    S.lab('Proliferative zone: columns of dividing cells', () => zones[1].position.clone().add(V(0.62, 0, 0)), 0.26, 0.74, [44, 0]);
    S.lab('Hypertrophic zone', () => zones[2].position.clone().add(V(0.62, 0, 0)), 0.28, 0.74, [44, 0]);
    S.lab('Ossification: vessels invade', () => zones[3].position.clone().add(V(0.62, 0, 0)), 0.3, 0.74, [44, 10]);
    S.lab('Ihh and PTHrP feedback loop', V(-0.62, 0.7, 0), 0.5, 0.74, [-44, -10]);
    S.lab('Epiphyseal line after fusion', () => line.position.clone().add(V(0.62, 0, 0)), 0.78, 1, [44, -10]);
    return (t) => { cl.set(t); cl.mesh.visible = t < 0.8; vs.forEach(m => setOp(m.material, win(t, 0.28, 0.8))); const f = ss(t, 0.76, 0.86); zones.forEach(m => setOp(m.material, 0.55 * (1 - f))); setOp(lnM, f); ep.position.y = 1.6 + 0.15 * ss(t, 0.0, 0.7) * (1 - f) ; };
  },
};
