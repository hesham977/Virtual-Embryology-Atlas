/* ---------- 205. Sprengel deformity */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, SPHs } from '../anim.js?v=e16';
import { torso, skinMat } from './_kit.js?v=e16';

export default {
  id: 'sprengel', look: 'real', title: 'Sprengel deformity: failure of descent of the scapula', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 42, poster: 0.62,
  cam: [0.6, 1.0, -6.8, 0, 0.8, 0], view: keyCam([[0, 0.6, 1.0, -6.8, 0, 0.8, 0], [0.26, -1.4, 1.6, -4.6, -0.3, 1.0, 0], [0.5, -1.6, 2.0, -3.6, -0.3, 1.4, 0], [0.74, 1.4, 1.8, -3.8, 0, 1.6, 0], [1, 0.6, 1.0, -6.8, 0, 0.8, 0]]),
  steps: [
    [0, 'The scapula descends', 'The scapula forms in the lower neck, opposite the fourth to sixth cervical segments, alongside the developing upper limb. Between weeks 5 and 8 it descends to its final position over the upper ribs, from the second to the seventh.'],
    [0.26, 'A high scapula', 'In Sprengel deformity the scapula fails to descend fully, so on one side it sits high, small and rotated, with its lower angle pointing toward the spine. The shoulder is raised and its movement, especially lifting the arm sideways, is limited.'],
    [0.5, 'The omovertebral bar', 'In about a third of cases a band of fibrous tissue, cartilage or bone, the omovertebral bar, tethers the upper border of the scapula to the cervical spine.'],
    [0.74, 'Associations and treatment', 'It is often associated with Klippel-Feil syndrome, fused cervical vertebrae, scoliosis and rib anomalies. Mild forms need only physiotherapy; marked deformity or restricted movement is treated surgically by removing the bar and moving the scapula down.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const T = torso(g, { mat: skinMat({ op: 0.4, fade: true }) });
    const bM = M(0xeadfcf, { rough: 0.5, bump: 0.5 });
    const sp = [...Array(17)].map((_, i) => { const y = 2.1 - i * 0.2; const G = new THREE.Group(); G.position.set(0, y, -0.32); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.13, 14), bM); const pr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.22), bM); pr.position.z = -0.14; pr.rotation.x = 0.4; G.add(b, pr); g.add(G); return G; });
    const scShape = () => { const s = new THREE.Shape(); s.moveTo(-0.1, 0.45); s.quadraticCurveTo(0.25, 0.5, 0.42, 0.38); s.lineTo(0.12, -0.6); s.quadraticCurveTo(0.0, -0.68, -0.1, -0.55); s.quadraticCurveTo(-0.18, 0.0, -0.1, 0.45); return s; };
    const mkS = (sd) => { const G = new THREE.Group(); const geo = new THREE.ExtrudeGeometry(scShape(), { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); const m = new THREE.Mesh(geo, bM); m.scale.x = sd; G.add(m);
      const spine = tube([V(sd * -0.05, 0.22, -0.06), V(sd * 0.2, 0.3, -0.12), V(sd * 0.42, 0.38, -0.1)], 0.035, bM, 12); G.add(spine); G.position.set(sd * 0.55, 0.8, -0.56); G.rotation.y = sd * 0.15 + Math.PI; g.add(G); return G; };
    const L = mkS(1), Rr = mkS(-1);
    const barM = M(0xe8d8b8, { bump: 0.6, fade: true }), bar = tube([V(-0.15, 1.75, -0.45), V(-0.35, 1.68, -0.52), V(-0.5, 1.6, -0.6)], 0.045, barM, 12); g.add(bar);
    S.lab('Scapulae start in the neck and descend', V(0.6, 1.2, -0.75), 0.02, 0.26, [44, -10]);
    S.lab('High, small, rotated scapula', () => Rr.position.clone().add(V(0, 0, -0.15)), 0.28, 1, [-44, -10]);
    S.lab('Omovertebral bar', V(-0.35, 1.68, -0.55), 0.52, 0.74, [-44, -20]);
    S.lab('Cervical vertebral fusion (Klippel-Feil)', V(0, 1.9, -0.45), 0.76, 1, [44, -10]);
    return (t) => {
      setOp(T.mat, 0.4); const d = ss(t, 0.02, 0.2), sp2 = ss(t, 0.28, 0.4);
      L.position.y = lerp(1.7, 0.8, d); Rr.position.y = lerp(1.7, 0.8, d) + 0.6 * sp2; Rr.scale.setScalar(1 - 0.18 * sp2); Rr.rotation.z = 0.35 * sp2;
      setOp(barM, ss(t, 0.5, 0.56)); sp.forEach((G, i) => G.children[0].material === bM && null); sp.slice(0, 3).forEach(G => G.scale.y = t > 0.74 ? 1.35 : 1);
    };
  },
};
