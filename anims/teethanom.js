/* ---------- 191. Dental anomalies */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e21';
import { R, dots } from './_kit.js?v=e21';

export default {
  id: 'teethanom', look: 'real', title: 'Anomalies of the teeth: missing, extra and defective teeth', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.62,
  cam: [0.2, 2.6, 2.6, 0, 0, 0.2], view: keyCam([[0, 0.2, 2.6, 2.6, 0, 0, 0.2], [0.24, 0.4, 2.2, 2.4, 0, 0, 0.5], [0.48, 0.6, 1.8, 2.2, 0, 0, 0.5], [0.72, 1.2, 1.4, 2.6, 0.3, 0, 0.4], [1, 0.2, 2.6, 2.6, 0, 0, 0.2]]),
  steps: [
    [0, 'The dental lamina', 'Each tooth develops from a bud of the dental lamina, a band of oral epithelium, interacting with neural crest mesenchyme. The epithelium forms the enamel organ, which makes enamel; the mesenchyme forms dentine, pulp and cementum. Twenty primary teeth form first, and the permanent teeth bud from the lamina behind them.'],
    [0.24, 'Missing teeth', 'If tooth buds fail to form, teeth are missing, hypodontia, most often the third molars, upper lateral incisors or lower second premolars. Many or all teeth absent, oligodontia or anodontia, occur in ectodermal dysplasias and with mutations in MSX1 or PAX9.'],
    [0.48, 'Extra and early teeth', 'Overactive dental lamina gives supernumerary teeth, such as a mesiodens between the upper central incisors, which is common in cleidocranial dysplasia. Natal teeth are present at birth, usually lower incisors.'],
    [0.72, 'Defective enamel and dentine', 'Amelogenesis imperfecta is an inherited defect of enamel, which is thin, soft or discoloured. Dentinogenesis imperfecta gives translucent grey-brown teeth that wear quickly, and accompanies osteogenesis imperfecta. Tetracyclines taken in pregnancy or childhood stain developing teeth, and excess fluoride causes mottled enamel.'],
  ],
  build(S) {
    const g = S.root;
    // U-shaped maxillary arch, front of the mouth toward +z
    const arch = (u) => V(1.05 * Math.sin(u * 1.45), 0, 1.15 * Math.cos(u * 1.2) - 0.25);
    const ctr = new THREE.CatmullRomCurve3([...Array(41)].map((_, i) => arch(-1 + i / 20)));
    const gumM = M(0xd8848a, { bump: 0.5, coat: 0.6, rough: 0.35 });
    const gum = new THREE.Mesh(new THREE.TubeGeometry(ctr, 120, 0.17, 20, false), gumM); gum.scale.y = 0.75; gum.position.y = -0.02; g.add(gum);
    const pal = new THREE.Shape(); ctr.getPoints(60).forEach((p, i) => i ? pal.lineTo(p.x, -p.z) : pal.moveTo(p.x, -p.z)); pal.closePath();
    const pg = new THREE.ShapeGeometry(pal, 24); pg.rotateX(-Math.PI / 2); const pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), z = pp.getZ(i); pp.setY(i, -0.12 + 0.18 * Math.max(0, 1 - (x * x) / 0.7 - ((z - 0.1) ** 2) / 0.8)); } pg.computeVertexNormals();
    const palate = new THREE.Mesh(pg, M(0xd88890, { bump: 0.9, coat: 0.5, side: THREE.DoubleSide })); g.add(palate);
    for (let k = 0; k < 6; k++) { const r = tube([V(-0.32 + 0.02 * k, 0.03, 0.62 - 0.09 * k), V(0, 0.05, 0.66 - 0.09 * k), V(0.32 - 0.02 * k, 0.03, 0.62 - 0.09 * k)], 0.018, M(0xe098a0, { bump: 0.4 }), 16); g.add(r); }
    // tooth geometries
    const blade = (w, h, pointed) => { const sh = new THREE.Shape(); sh.moveTo(-w * 0.32, 0); sh.bezierCurveTo(-w * 0.55, h * 0.35, -w * 0.5, h * 0.8, -w * 0.45, h * (pointed ? 0.78 : 1)); if (pointed) sh.lineTo(0, h * 1.08); sh.lineTo(w * 0.45, h * (pointed ? 0.78 : 1)); sh.bezierCurveTo(w * 0.5, h * 0.8, w * 0.55, h * 0.35, w * 0.32, 0); sh.closePath(); const ge = new THREE.ExtrudeGeometry(sh, { depth: w * 0.42, bevelEnabled: true, bevelThickness: w * 0.14, bevelSize: w * 0.12, bevelSegments: 5, curveSegments: 12 }); ge.translate(0, 0, -w * 0.21); return ge; };
    const crown = (w, h, cusps) => { const pts = [[0, 0], [w * 0.42, 0.0], [w * 0.5, h * 0.4], [w * 0.47, h * 0.85], [w * 0.3, h], [0, h * 0.9]].map(([r, y]) => new THREE.Vector2(r, y)); const ge = new THREE.LatheGeometry(pts, 32); const p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x); if (y > h * 0.7) p.setY(i, y + h * 0.12 * Math.cos(a * cusps) * ((y - h * 0.7) / (h * 0.3))); } ge.computeVertexNormals(); ge.scale(1, 1, 0.92); return ge; };
    const SPEC = [['m', 0.21], ['m', 0.21], ['p', 0.15], ['p', 0.15], ['c', 0.16], ['l', 0.13], ['i', 0.17], ['i', 0.17], ['l', 0.13], ['c', 0.16], ['p', 0.15], ['p', 0.15], ['m', 0.21], ['m', 0.21]];
    const total = SPEC.reduce((a, [, w]) => a + w + 0.012, 0), L = ctr.getLength();
    const enM = [], teeth = []; let acc = (L - total) / 2;
    SPEC.forEach(([k, w], i) => {
      acc += w / 2 + 0.006; const u = acc / L, p = ctr.getPointAt(u), tg = ctr.getTangentAt(u); acc += w / 2 + 0.006;
      const geo = k === 'i' || k === 'l' ? blade(w, 0.3, false) : k === 'c' ? blade(w, 0.32, true) : crown(w, 0.22, k === 'm' ? 4 : 2);
      const mt = M(0xf6f1e4, { coat: 1, coatR: 0.12, rough: 0.25, sheen: 0.2, bump: 0.06 }); enM.push(mt);
      const m = new THREE.Mesh(geo, mt); m.position.copy(p).add(V(0, 0.05, 0)); m.rotation.y = Math.atan2(tg.x, tg.z) + (k === 'i' || k === 'l' || k === 'c' ? Math.PI / 2 : 0); m.rotation.x = Math.PI; m.rotation.order = 'YXZ';
      m.position.y = 0.08; m.scale.y = -1; g.add(m); teeth.push(m);
    });
    const mes = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 20), M(0xf6f1e4, { coat: 1, rough: 0.25, fade: true })); mes.position.set(0, 0.2, 0.72); g.add(mes);
    const pitM = M(0x8a6a40, { flat: true, fade: true }), pits = dots(g, 40, pitM, (i) => { const tt = teeth[i % 14]; return [tt.position.clone().add(V(0.05 * (R(i) - 0.5), 0.12 + 0.1 * R(i + 3), 0.06 * (R(i + 5) - 0.5))), 0.012]; });
    S.lab('Dental arch', () => teeth[11].position.clone().add(V(0, 0.2, 0)), 0.02, 0.24, [44, -10]);
    S.lab('Missing lateral incisors', () => teeth[8].position.clone().add(V(0, 0.1, 0.05)), 0.26, 0.48, [44, -10]);
    S.lab('Mesiodens (extra tooth)', () => mes.position, 0.5, 0.72, [44, -20]);
    S.lab('Discoloured, defective enamel', () => teeth[10].position.clone().add(V(0, 0.2, 0)), 0.74, 1, [44, -10]);
    const W0 = new THREE.Color(0xf6f1e4), Y = new THREE.Color(0xc8a46a);
    return (t) => {
      const miss = win(t, 0.24, 0.48); teeth[5].visible = teeth[8].visible = miss < 0.5;
      setOp(mes.material, win(t, 0.48, 0.72)); const dis = ss(t, 0.72, 0.8);
      enM.forEach(m => { m.color.copy(W0).lerp(Y, dis); m.roughness = 0.25 + 0.4 * dis; m.clearcoat = 1 - 0.7 * dis; });
      pits.mesh.visible = dis > 0.05; setOp(pitM, dis);
    };
  },
};
