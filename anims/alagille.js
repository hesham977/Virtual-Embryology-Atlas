/* ---------- 259. Alagille syndrome: too few bile ducts */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e21';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e21';

export default {
  id: 'alagille', look: 'real', title: 'Alagille syndrome: too few bile ducts', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [1.2, 1.0, 4.2, 0, 0, 0], view: keyCam([[0, 1.2, 1.0, 4.2, 0, 0, 0], [0.24, 0.6, 0.8, 3.2, 0, 0, 0.3], [0.5, -1.2, 1.2, 4.0, 0, 0, 0], [0.72, -0.6, 1.0, 4.4, 0, 0, 0], [0.8, 4.9, 0.6, 4.8, 4.8, 0, 0], [1, 4.7, 0.8, 5.0, 4.8, 0, 0]]),
  steps: [
    [0, 'The ductal plate', 'Intrahepatic bile ducts form from hepatoblasts next to the branches of the portal vein. From about the eighth week these cells form a ring, the ductal plate, around each portal vein branch.'],
    [0.24, 'Remodelling into ducts', 'Signals from the portal mesenchyme through the Notch pathway, with the ligand Jagged1 and the receptor Notch2, turn parts of the ductal plate into bile duct cells. These segments form tubes that become the bile ducts, while the rest of the plate regresses.'],
    [0.5, 'Alagille syndrome', 'In Alagille syndrome, usually from a dominant mutation in JAG1 and less often NOTCH2, too few ducts form, giving bile duct paucity. Bile cannot drain, causing cholestasis with jaundice, severe itching, xanthomas and poor growth, usually from infancy.'],
    [0.74, 'A multisystem Notch disorder', 'Notch signalling is used elsewhere too, giving peripheral pulmonary artery stenosis or tetralogy of Fallot, butterfly vertebrae, a white ring at the edge of the cornea called posterior embryotoxon, kidney anomalies and a characteristic face with a broad forehead and pointed chin. Severity varies widely even within one family; some need liver transplantation.'],
  ],
  build(S) {
    const g = S.root;
    // portal tract seen as a short block of liver
    const mesM = M(0xe8c8b0, { bump: 0.5, op: 0.55, fade: true }), mes = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 48), mesM); mes.rotation.x = Math.PI / 2; g.add(mes);
    const pv = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.0, 40), M(0x6a4a9a, { coat: 0.6, bump: 0.3 })); pv.rotation.x = Math.PI / 2; g.add(pv);
    const ha = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.0, 20), M(0xc02a30, { coat: 0.6 })); ha.rotation.x = Math.PI / 2; ha.position.set(0.66, 0.4, 0); g.add(ha);
    // hepatocyte plates radiating out
    const hcM = M(0xb85a48, { bump: 0.9 }), hcY = new THREE.Color(0xb85a48), hcB = new THREE.Color(0x9a9a38);
    const hc = dots(g, 288, hcM, (i) => { const pl = i % 16, k = Math.floor(i / 16) % 6, z = Math.floor(i / 96), a = pl / 16 * Math.PI * 2 + 0.06 * Math.sin(k * 2 + pl), r = 1.08 + 0.19 * k; return [V(Math.cos(a) * r, Math.sin(a) * r, 0.55 - 0.45 * z), [0.085, 0.085, 0.2]]; }, new THREE.DodecahedronGeometry(1, 1));
    // ductal plate: ring of cells around the portal vein, on the front face
    const dpM = M(0x6ac08a, { bump: 0.3, em: 0x2a6a40, emI: 0.25, fade: true }), NC = 26;
    const dp = dots(g, NC * 2, dpM, (i, t) => { const k = i % NC, l = Math.floor(i / NC), a = k / NC * Math.PI * 2, r = 0.5 + 0.09 * l; const keep = (k % 6 === 0 || k % 6 === 1) && l === 0; const fade = keep ? 1 : 1 - ss(t, 0.3, 0.44); return [V(Math.cos(a) * r, Math.sin(a) * r, 0.82), 0.055 * fade]; });
    // bile duct tubes formed from the kept segments
    const bdM = M(0x4aa86a, { coat: 0.6, bump: 0.3, fade: true }), bileM = M(0xc8d040, { em: 0x8a9a10, emI: 0.6, fade: true });
    const ducts = [0, 6, 12, 18, 24].map(k => { const a = (k + 0.5) / NC * Math.PI * 2, x = Math.cos(a) * 0.52, y = Math.sin(a) * 0.52; const d = tube([V(x, y, 0.82), V(x, y, -0.9)], 0.065, bdM, 6); g.add(d); return d; });
    const bile = dots(g, 40, bileM, (i, t) => { const k = [0, 6, 12, 18, 24][i % 5], a = (k + 0.5) / NC * Math.PI * 2, u = (i / 40 + t * 6) % 1; return [V(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.8 - 1.7 * u), 0.03]; });
    // multisystem features, off to the right
    const F = new THREE.Group(); F.position.set(3.6, 0.1, 0); g.add(F);
    const fc = face(F, { jawL: 0.62, jawR: 0.62, eyeGap: 0.36, neck: false }); fc.G.scale.setScalar(0.85);
    const emb = fc.eyes.map(E => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.037, 0.006, 6, 24), M(0xffffff, { em: 0xffffff, emI: 1.2, fade: true })); r.position.z = 0.04; E.add(r); return r; });
    const VB = new THREE.Group(); VB.position.set(5.6, -0.1, 0); g.add(VB);
    const boneM = M(0xeee2c8, { bump: 1.0, fade: true });
    [-1, 1].forEach(sd => { const sh = new THREE.Shape(); sh.moveTo(sd * 0.04, -0.04); sh.lineTo(sd * 0.46, -0.24); sh.quadraticCurveTo(sd * 0.52, 0, sd * 0.46, 0.24); sh.lineTo(sd * 0.04, 0.04); sh.closePath();
      const w = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), boneM); w.position.z = -0.25; VB.add(w); });
    [-1, 1].forEach(sd => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.34, 40), boneM); n.scale.z = 0.6; n.position.y = sd * 0.58; VB.add(n); const dk = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.1, 40), M(0x9ab8d0, { fade: true, bump: 0.3 })); dk.scale.z = 0.6; dk.position.y = sd * 0.355; VB.add(dk); });
    const cleft = { material: boneM };
    S.lab('Ductal plate around the portal vein', V(0.0, 0.59, 0.85), 0.03, 0.24, [44, -10]);
    S.lab('Portal vein branch', V(0, -0.3, 0.9), 0.03, 0.24, [-44, 10]);
    S.lab('Jagged1–Notch2: segments become ducts', () => ducts[1].geometry.boundingSphere ? V(Math.cos(6.5 / NC * 6.283) * 0.52, Math.sin(6.5 / NC * 6.283) * 0.52, 0.85) : V(), 0.28, 0.5, [44, -10]);
    S.lab('The rest of the plate regresses', V(-0.5, -0.2, 0.85), 0.32, 0.5, [-44, 10]);
    S.lab('Too few ducts: bile backs up in liver cells', V(-1.15, 0.2, 0.6), 0.54, 0.74, [-44, -10]);
    S.lab('Broad forehead, pointed chin', () => F.position.clone().add(V(0, -0.45, 0.8)), 0.78, 1, [44, 10]);
    S.lab('Posterior embryotoxon', () => F.position.clone().add(V(-0.3, 0.35, 0.85)), 0.8, 1, [-44, -10]);
    S.lab('Butterfly vertebra', () => VB.position.clone().add(V(0.3, 0.1, 0.3)), 0.82, 1, [44, -10]);
    return (t) => {
      dp.set(t); const keep = ss(t, 0.3, 0.46), lost = ss(t, 0.52, 0.62);
      ducts.forEach((d, i) => { setOp(d.material, keep * (1 - lost * (i === 2 ? 0.0 : 1))); d.scale.setScalar(1); });
      bile.set(t); setOp(bileM, keep * (1 - lost));
      setOp(dpM, 1 - lost * 0.85);
      const yl = ss(t, 0.56, 0.7); hcM.color.copy(hcY).lerp(hcB, yl);
      const ms = ss(t, 0.74, 0.8); F.visible = VB.visible = ms > 0.01; emb.forEach(r => setOp(r.material, ms)); setOp(boneM, ms);
      F.rotation.y = 0.3 * Math.sin(t * 40) * ms;
    };
  },
};
