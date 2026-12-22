/* ---------- 290. Congenital ichthyosis and the collodion baby */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'ichthyosis', look: 'real', title: 'Congenital ichthyosis and the collodion baby', ch: 'Clinical embryology', sys: 'Skin and integument', dur: 44, poster: 0.6,
  cam: [2.6, 1.2, 3.6, 0, 0.1, 0], view: keyCam([[0, 2.6, 1.2, 3.6, 0, 0.1, 0], [0.24, 2.0, 1.0, 3.0, 0, 0.3, 0], [0.47, 2.4, 1.4, 3.4, 0, 0.3, 0], [0.54, 6.2, 1.0, 6.8, 5.2, 0.6, 0], [0.62, 5.8, 1.8, 4.4, 5.2, 1.5, 0], [0.74, 6.0, 1.2, 6.4, 5.2, 0.7, 0], [0.86, 6.8, 0.9, 6.8, 5.2, 0.6, 0], [1, 6.0, 1.0, 7.0, 5.2, 0.6, 0]]),
  steps: [
    [0, 'Building the skin barrier', 'In the third trimester the epidermis builds its permeability barrier. Keratinocytes in the granular layer make lamellar bodies full of lipids, and the outer cells flatten into a cornified envelope cross-linked by transglutaminase 1, embedded in lipid layers like bricks in mortar.'],
    [0.24, 'Shedding in balance', 'Normally the cornified cells are shed invisibly from the surface as fast as they are formed, because proteases break down the attachments between them.'],
    [0.5, 'Too much scale', 'In the congenital ichthyoses, mutations in barrier genes such as TGM1, ABCA12 or ALOX12B disturb this balance and the cornified layer builds up as scale. A collodion baby is born encased in a shiny, tight membrane like cling film, which cracks and peels over the first weeks. Harlequin ichthyosis, from severe ABCA12 mutations, produces thick plates with deep fissures.'],
    [0.74, 'Neonatal risks and care', 'The defective barrier allows heat and water loss, so babies risk dehydration, hypernatraemia, hypothermia and infection; the tight membrane can evert the eyelids and lips. They are nursed in a humidified incubator with frequent emollients. Later, many develop lifelong scaling, lamellar ichthyosis or congenital ichthyosiform erythroderma, treated with moisturisers and keratolytics or retinoids.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    // ---- skin block (barrier) ----
    const SK = new THREE.Group(); g.add(SK);
    const de = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 2), M(0xe8b0a0, { bump: 0.6, fade: true })); de.position.y = -0.4; SK.add(de);
    const ly = [0xf0c8b8, 0xe8b8a0, 0xdcae94].map((c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 2), skinMat({ c })); m.position.y = -0.1 + 0.1 * i; SK.add(m); return m; });
    const mortar = new THREE.Mesh(new THREE.BoxGeometry(3, 0.24, 2), M(0xf8e6a0, { op: 0.35, fade: true, em: 0x806010, emI: 0.3 })); mortar.position.y = 0.27; SK.add(mortar);
    const lb = dots(SK, 70, M(0xf8e080, { em: 0xa08020, emI: 0.6 }), (i, t) => { const u = ((i / 70) + t * 4) % 1; return [V(-1.4 + 2.8 * R(i), 0.05 + 0.12 * u, -0.9 + 1.8 * R(i + 6)), 0.025 * win(t, 0.0, 0.3)]; });
    const scM = M(0xf2ead8, { bump: 1.2, rough: 0.6 }), NR = 3, NC = 9, NZ = 6, N = NR * NC * NZ;
    const sc = [...Array(N)].map((_, i) => { const r = Math.floor(i / (NC * NZ)), c = i % NC, z = Math.floor(i / NC) % NZ; const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.3), scM); m.userData.b = V(-1.32 + c * 0.33 + (r % 2) * 0.16, 0.2 + r * 0.075, -0.82 + z * 0.33); m.position.copy(m.userData.b); SK.add(m); return m; });
    // ---- the baby ----
    const B = new THREE.Group(); B.position.set(5.2, -0.3, 0); B.scale.setScalar(0.62); g.add(B);
    const skM = skinMat({ c: 0xe89a88 }), tr = torso(B, { mat: skM });
    const fc = face(B, { mat: skM, neck: false }); fc.G.position.y = 2.95; fc.G.scale.setScalar(1.3);
    const ect = fc.eyes.map(E => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 8, 24), M(0xd02a3a, { coat: 0.8, fade: true })); r.position.z = 0.02; E.add(r); return r; });
    const lipR = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 24), M(0xd02a3a, { coat: 0.8, fade: true })); lipR.scale.y = 0.5; fc.mouth.add(lipR);
    const clM = M(0xfff6ea, { coat: 1, coatR: 0.02, rough: 0.05, op: 0.55, fade: true, side: THREE.DoubleSide });
    const memT = new THREE.Mesh(tr.mesh.geometry, clM); memT.scale.set(1.04, 1.01, 1.04); B.add(memT);
    tr.arms.forEach(a => { const m = new THREE.Mesh(a.geometry, clM); m.scale.setScalar(1.0); m.position.copy(a.position); B.add(m); });
    const memH = new THREE.Mesh(fc.head.geometry, clM); memH.position.copy(fc.head.position); memH.scale.setScalar(1.035); fc.G.add(memH);
    const crM = M(0xc02838, { em: 0x801020, emI: 0.5, fade: true });
    const cracks = [...Array(14)].map((_, i) => { const y0 = -1.3 + 3.0 * R(i), a0 = -1.2 + 2.4 * R(i + 3), pts = []; for (let k = 0; k <= 6; k++) pts.push(torsoPt(y0 + 0.12 * k * (R(i + k) - 0.5), a0 + 0.1 * k, 1.05)); const m = tube(pts, 0.025, crM, 24); B.add(m); return m; });
    const flakes = dots(B, 60, clM, (i, t) => { const y = -1.2 + 2.8 * R(i), a = -1.4 + 2.8 * R(i + 4), u = ((i / 60) + t * 3) % 1, p = torsoPt(y, a, 1.06 + 0.5 * u * ss(t, 0.62, 0.7)); return [p, [0.12, 0.02, 0.1]]; });
    const vapM = M(0xbfe0ff, { em: 0x6ab0ff, emI: 0.6, op: 0.7, fade: true }), heatM = M(0xffa040, { em: 0xff7a10, emI: 1, op: 0.7, fade: true });
    const vap = dots(B, 40, vapM, (i, t) => { const u = ((i / 40) + t * 5) % 1, p = torsoPt(-1.0 + 2.6 * R(i), -1 + 2 * R(i + 2), 1.1); p.y += 1.6 * u; p.z += 0.4 * u; return [p, 0.07 * (1 - u)]; });
    const heat = dots(B, 30, heatM, (i, t) => { const u = ((i / 30) + t * 4) % 1, p = torsoPt(-1.0 + 2.6 * R(i + 50), -1.5 + 3 * R(i + 52), 1.1); p.y += 1.3 * u; p.x += 0.3 * Math.sin(u * 9 + i); return [p, 0.06 * (1 - u)]; });
    const incM = M(0xdff2ff, { op: 0.16, fade: true, coat: 1, rough: 0.05, side: THREE.DoubleSide }), inc = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 6.0, 48, 1, true, -Math.PI / 2, Math.PI), incM); inc.rotation.z = Math.PI / 2; inc.rotation.y = Math.PI / 2; inc.position.set(0, 0.6, -0.4); inc.scale.set(1, 1, 1); B.add(inc);
    S.lab('Lamellar bodies release barrier lipids', V(0.3, 0.12, 0.95), 0.02, 0.24, [44, -10]);
    S.lab('Corneocytes in lipid mortar', V(-0.9, 0.3, 0.9), 0.06, 0.24, [-44, -10]);
    S.lab('Cornified cells shed as fast as they form', V(-0.4, 0.6, 0.5), 0.26, 0.5, [-44, -10]);
    S.lab('Collodion membrane: shiny and tight', () => B.localToWorld(torsoPt(0.6, 0.5, 1.05)), 0.54, 0.74, [-44, -10]);
    S.lab('Ectropion: eyelids and lips turn out', () => fc.eyes[1].getWorldPosition(V()), 0.6, 0.74, [44, -10]);
    S.lab('Cracks: water and heat escape', () => B.localToWorld(torsoPt(0.2, -0.4, 1.05)), 0.76, 1, [44, 10]);
    S.lab('Humidified incubator, emollients', () => B.localToWorld(V(1.8, 3.0, 0.6)), 0.82, 1, [-44, -10]);
    return (t) => {
      const s = t * D; lb.set(t); const shed = win(t, 0.24, 0.5);
      sc.forEach((m, i) => { const top = Math.floor(i / (NC * NZ)) === NR - 1, u = ((i / N) * 3 + s * 0.08) % 1; m.position.copy(m.userData.b); if (top && shed > 0.05) { m.position.y += 0.9 * u * shed; m.rotation.z = 0.8 * u * shed * (R(i) - 0.5); } else m.rotation.z = 0; });
      const bb = ss(t, 0.5, 0.56), cr = ss(t, 0.74, 0.86); SK.visible = t < 0.56;
      setOp(clM, 0.55 * bb * (1 - 0.4 * cr)); cracks.forEach(m => { m.visible = cr > 0.01; m.scale.setScalar(1); }); setOp(crM, cr);
      flakes.set(t); flakes.mesh.visible = cr > 0.01;
      ect.forEach(r => setOp(r.material, ss(t, 0.58, 0.64))); setOp(lipR.material, ss(t, 0.58, 0.64));
      vap.set(t); heat.set(t); setOp(vapM, 0.7 * cr); setOp(heatM, 0.7 * cr); setOp(incM, 0.16 * ss(t, 0.82, 0.88));
      fc.G.rotation.y = 0.15 * Math.sin(t * 30);
    };
  },
};
