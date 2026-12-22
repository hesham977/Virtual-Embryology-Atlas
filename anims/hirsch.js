/* ---------- 54. Hirschsprung disease */
import * as THREE from 'three';
import { Flow, M, V, keyCam, lerp, setOp, ss, win, tube, reTube, SPHs, crv } from '../anim.js?v=e21';

export default {
  id: 'hirsch', look: 'real', title: 'Hirschsprung disease (congenital aganglionic megacolon)', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.4, 0.2, 11.0, 0, -0.8, 0], view: keyCam([[0, 0.4, 0.4, 11.2, 0, -0.8, 0], [0.22, -1.8, 0.4, 10.0, 0, -0.9, 0], [0.4, 2.0, -1.0, 7.4, 0.3, -1.8, 0], [0.6, 0.4, 0.4, 11.0, 0, -0.8, 0], [0.8, 2.0, -1.4, 7.2, 0.2, -2.2, 0], [1, 0.4, 0.4, 11.2, 0, -0.8, 0]]),
  steps: [
    [0, 'Neural crest cells colonise the gut', 'The enteric nervous system comes from neural crest cells. Between weeks 4 and 12 they migrate along the wall of the gut from the oesophagus towards the rectum, forming the myenteric and submucosal plexuses.'],
    [0.22, 'Migration stops too early', 'In Hirschsprung disease the cells fail to reach the end of the gut, often because of mutations in the RET gene. A distal segment has no ganglion cells. In about 80 percent of cases only the rectum and sigmoid colon are affected.'],
    [0.4, 'A segment that cannot relax', 'Without ganglion cells the aganglionic segment stays contracted and does not take part in peristalsis. It acts as a functional obstruction. The normal colon above it becomes hugely dilated: megacolon.'],
    [0.6, 'Clinical picture', 'It affects about 1 in 5,000 newborns, more often boys and children with Down syndrome. The baby fails to pass meconium in the first 48 hours, the abdomen is distended, and there is bilious vomiting. Older children have severe constipation.'],
    [0.8, 'Diagnosis and treatment', 'A rectal suction biopsy shows no ganglion cells and thick, acetylcholinesterase-positive nerve fibres. The aganglionic segment is removed and normally innervated bowel is pulled through and joined to the anus.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const P = [V(-1.7, -1.6, 0.3), V(-1.8, 0.0, 0.2), V(-1.5, 1.4, 0.3), V(0.0, 1.6, 0.5), V(1.5, 1.4, 0.3), V(1.8, 0.0, 0.2), V(1.7, -1.4, 0.3), V(1.0, -2.2, 0.5), V(0.3, -2.0, 0.4), V(0.0, -2.8, 0.1), V(0.0, -3.6, -0.1)];
    const C = crv(P), segU = 0.72;
    const colM = M(0xc98c76, { bump: 0.55 }), col = new THREE.Mesh(new THREE.BufferGeometry(), colM); g.add(col);
    const N = 90, nc = new THREE.InstancedMesh(SPHs, M(0xffd24a, { em: 0xffaa00, emI: 0.45 }), N); g.add(nc);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), nrm = Array.from({ length: N }, (_, i) => V(Math.cos(i * 2.4), Math.sin(i * 2.4), Math.cos(i * 1.3)).normalize());
    const stool = new Flow(g, P.slice(0, 7), 26, 0x6b4a2a, 0.09, 0.3);
    const bxM = M(0xe9e2d6, { fade: true, rough: 0.3 }), bx = tube([V(0.6, -4.4, 0.4), V(0.2, -3.6, 0.1), V(0.05, -3.3, 0.0)], 0.04, bxM, 12); g.add(bx);
    S.lab('Neural crest cells', V(-1.8, 0.6, 0.6), 0.02, 0.22, [-44, -10]);
    S.lab('Caecum', V(-1.7, -1.6, 0.6), 0, 0.2, [-40, 10]);
    S.lab('Rectum', V(0.0, -3.4, 0.3), 0, 1, [40, 10]);
    S.lab('Aganglionic segment (rectum and sigmoid)', () => C.getPointAt(0.84).add(V(0, 0, 0.15)), 0.24, 0.6, [44, 0]);
    S.lab('Stays contracted: functional obstruction', () => C.getPointAt(0.92).add(V(0, 0, 0.12)), 0.42, 0.6, [44, 10]);
    S.lab('Dilated proximal colon: megacolon', V(1.9, 0.4, 0.6), 0.44, 0.8, [44, -10]);
    S.lab('Rectal suction biopsy', V(0.3, -3.9, 0.3), 0.82, 1, [-44, 10]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300), reach = lerp(0, 1, ss(t, 0.02, 0.2)) * 1 - (t > 0.22 ? (1 - segU) * ss(t, 0.22, 0.3) : 0), meg = ss(t, 0.4, 0.52);
      const front = Math.min(reach, t > 0.22 ? segU : 1);
      if (key !== last) {
        last = key;
        const pts = [], rr = [];
        for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push(C.getPointAt(u)); }
        const geo = new THREE.TubeGeometry(C, 160, 1, 16, false), pos = geo.attributes.position, cen = V(), pv = V();
        for (let i = 0; i < pos.count; i++) { const seg = Math.floor(i / 17), u = seg / 160; cen.copy(C.getPointAt(Math.min(u, 1))); pv.fromBufferAttribute(pos, i).sub(cen).normalize();
          const dil = u < segU ? 0.26 + 0.24 * meg * ss(u, 0.2, 0.6) * (1 - ss(u, segU - 0.04, segU)) : lerp(0.26, 0.15, ss(t, 0.3, 0.4) * (t < 0.86 ? 1 : 0)); pos.setXYZ(i, cen.x + pv.x * dil, cen.y + pv.y * dil, cen.z + pv.z * dil); }
        geo.computeVertexNormals(); col.geometry.dispose(); col.geometry = geo;
      }
      for (let i = 0; i < N; i++) { const u = (i / N) * 0.98 + 0.01; const on = u < front; const p = C.getPointAt(u).addScaledVector(nrm[i], 0.24 + 0.12 * meg * (u < segU ? ss(u, 0.2, 0.6) : 0)); sc.setScalar(on ? 0.075 : 0); nc.setMatrixAt(i, m4.compose(p, q, sc)); }
      nc.instanceMatrix.needsUpdate = true;
      stool.update(s, win(t, 0.42, 0.8)); setOp(bxM, win(t, 0.82, 0.96));
    };
  },
};
