/* ---------- 259. Alagille syndrome: too few bile ducts */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'alagille', look: 'real', title: 'Alagille syndrome: too few bile ducts', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.6,
  cam: [0.4, 2.6, 4.4, 0, 0, 0], view: keyCam([[0, 0.4, 2.6, 4.4, 0, 0, 0], [0.24, 0.4, 2.2, 3.0, 0, 0, 0], [0.5, 0.4, 2.6, 4.2, 0, 0, 0], [0.74, 2.4, 1.6, 5.0, 1.6, 0, 0], [1, 0.4, 2.6, 4.4, 0, 0, 0]]),
  steps: [
    [0, 'The ductal plate', 'Intrahepatic bile ducts form from hepatoblasts next to the branches of the portal vein. From about the eighth week these cells form a ring, the ductal plate, around each portal vein branch.'],
    [0.24, 'Remodelling into ducts', 'Signals from the portal mesenchyme through the Notch pathway, with the ligand Jagged1 and the receptor Notch2, turn parts of the ductal plate into bile duct cells. These segments form tubes that become the bile ducts, while the rest of the plate regresses.'],
    [0.5, 'Alagille syndrome', 'In Alagille syndrome, usually from a dominant mutation in JAG1 and less often NOTCH2, too few ducts form, giving bile duct paucity. Bile cannot drain, causing cholestasis with jaundice, severe itching, xanthomas and poor growth, usually from infancy.'],
    [0.74, 'A multisystem Notch disorder', 'Notch signalling is used elsewhere too, giving peripheral pulmonary artery stenosis or tetralogy of Fallot, butterfly vertebrae, a white ring at the edge of the cornea called posterior embryotoxon, kidney anomalies and a characteristic face with a broad forehead and pointed chin. Severity varies widely even within one family; some need liver transplantation.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const hx = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.3, 6), M(0xa04a3a, { bump: 0.9, op: 0.55, fade: true })); g.add(hx);
    const cv = tube([V(0, -0.2, 0), V(0, 0.4, 0)], 0.12, M(0x52304c, {}), 6); g.add(cv);
    const pt = [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3, p = V(1.55 * Math.cos(a), 0.2, 1.55 * Math.sin(a)); const G = new THREE.Group(); G.position.copy(p); g.add(G);
      const pv = tube([V(0, -0.1, 0), V(0, 0.3, 0)], 0.11, M(0x5a3a7a, {}), 6); const ha = tube([V(0.16, -0.1, 0.08), V(0.16, 0.3, 0.08)], 0.04, M(0xd02030, {}), 6); G.add(pv, ha); return G; });
    const plM = M(0x40c070, { em: 0x208040, emI: 0.3, fade: true }), plates = pt.map(G => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 30), plM); m.rotation.x = Math.PI / 2; m.position.y = 0.15; G.add(m); return m; });
    const bdM = M(0x40c070, { em: 0x208040, emI: 0.3, fade: true }), ducts = pt.map(G => { const m = tube([V(-0.15, -0.1, -0.1), V(-0.15, 0.32, -0.1)], 0.045, bdM, 6); G.add(m); return m; });
    const bile = dots(g, 40, M(0x60d060, { em: 0x30a030, emI: 0.6 }), (i, t) => { const a = (i % 6) * Math.PI / 3, u = ((i / 40) + t * 5) % 1; return [V((1.55 - 1.4 * (1 - u)) * Math.cos(a), 0.18, (1.55 - 1.4 * (1 - u)) * Math.sin(a)), 0.03 * win(t, 0.3, 0.48)]; });
    const ex = new THREE.Group(); ex.position.set(2.4, 0, 0); g.add(ex);
    const bf = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.35, 20, 1, false, s > 0 ? 0 : Math.PI, Math.PI), M(0xf0e6d6, { bump: 0.5, fade: true })); m.position.x = s * 0.05; m.rotation.y = Math.PI / 2; ex.add(m); return m; });
    S.lab('Ductal plate around the portal vein', () => pt[0].position, 0.02, 0.24, [44, -10]);
    S.lab('Notch signalling: plate remodels into ducts', () => pt[1].position, 0.24, 0.5, [44, -10]);
    S.lab('Bile duct paucity: cholestasis', () => pt[0].position, 0.5, 0.74, [44, -10]);
    S.lab('Butterfly vertebra', () => ex.position, 0.76, 1, [44, -10]);
    return (t) => {
      const r = ss(t, 0.24, 0.4), pa = ss(t, 0.5, 0.62);
      setOp(plM, ss(t, 0.0, 0.08) * (1 - r)); ducts.forEach((m, i) => { m.visible = r > 0.05 && !(pa > 0.5 && i % 3 !== 0); }); setOp(bdM, r); bile.set(t);
      bf.forEach(m => setOp(m.material, ss(t, 0.76, 0.84))); bf[0].position.x = -0.05 - 0.06 * ss(t, 0.8, 0.9); bf[1].position.x = 0.05 + 0.06 * ss(t, 0.8, 0.9);
    };
  },
};
