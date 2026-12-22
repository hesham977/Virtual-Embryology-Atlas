/* ---------- 150. The caecum and appendix */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube, crv } from '../anim.js?v=e22';

export default {
  id: 'caecum', look: 'real', title: 'Development of the caecum and appendix: subhepatic caecum and mobile caecum', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [0.6, 0.4, 6.8, 0, 0, 0], view: keyCam([[0, 0.6, 0.4, 6.8, 0, 0, 0], [0.24, -1.4, 0.6, 5.4, -0.6, 0.4, 0], [0.5, 0.6, 0.6, 6.4, 0, 0, 0], [0.74, -1.6, 0.8, 5.0, -0.8, 0.6, 0], [1, 0.6, 0.4, 6.8, 0, 0, 0]]),
  steps: [
    [0, 'The caecal bud', 'In week 6 a swelling, the caecal bud, appears on the caudal limb of the midgut loop. Its proximal part forms the caecum and its narrow distal part the appendix.'],
    [0.24, 'Descent of the caecum', 'When the midgut returns to the abdomen at week 10, the caecum lies first beneath the liver. It then descends to the right iliac fossa, drawing out the ascending colon and the hepatic flexure.'],
    [0.5, 'Position of the appendix', 'Because the appendix grows more slowly than the caecum, it ends up attached to its posteromedial side. Its final position varies: most often behind the caecum, retrocaecal, or hanging into the pelvis, which changes where appendicitis pain is felt.'],
    [0.74, 'Subhepatic and mobile caecum', 'If descent fails, the caecum and appendix remain beneath the liver, and appendicitis then causes pain in the right upper quadrant. If the ascending colon does not fuse to the posterior wall, the caecum remains mobile and can twist, causing caecal volvulus.'],
  ],
  build(S) {
    const g = S.root, D = 44, gm = M(0xd8a088, { bump: 0.5 });
    const liver = ellip(M(0x7a2a22, { bump: 0.6, coat: 0.5 }), V(-0.6, 1.7, -0.2), [1.3, 0.55, 0.6]); g.add(liver);
    const tc = tube([V(-1.2, 1.0, 0), V(0, 1.1, 0.1), V(1.2, 1.0, 0)], 0.25, gm, 20), dc = tube([V(1.2, 1.0, 0), V(1.3, -0.4, 0), V(1.0, -1.4, 0)], 0.24, gm, 20); g.add(tc, dc);
    g.add(ellip(gm, V(-1.2, 1.0, 0), [0.25, 0.25, 0.25]), ellip(gm, V(1.2, 1.0, 0), [0.25, 0.25, 0.25])); const ac = new THREE.Mesh(new THREE.BufferGeometry(), gm); g.add(ac);
    const cae = ellip(gm, V(), [0.33, 0.33, 0.33]); g.add(cae);
    const apM = M(0xd89a7a, { bump: 0.4 }), ap = new THREE.Mesh(new THREE.BufferGeometry(), apM); g.add(ap);
    const il = tube([V(0.3, -0.6, 0.4), V(-0.2, -0.8, 0.4), V(-1.0, -0.92, 0.12)], 0.14, gm, 20); g.add(il);
    S.lab('Liver', V(-0.6, 1.9, 0.4), 0.02, 0.5, [-44, -10]);
    S.lab('Caecum', () => cae.position, 0.02, 1, [-44, 10]);
    S.lab('Appendix', () => cae.position.clone().add(V(0.1, -0.4, 0)), 0.04, 1, [-44, 30]);
    S.lab('Ascending colon drawn out', V(-1.25, 0.0, 0.3), 0.3, 0.5, [-44, 0]);
    S.lab('Subhepatic caecum', () => cae.position, 0.76, 1, [44, -20]);
    let last = -1;
    return (t) => {
      const dsc = ss(t, 0.24, 0.42) * (1 - ss(t, 0.74, 0.84)), key = Math.round(t * 200);
      const cp = V(lerp(-1.0, -1.25, dsc), lerp(0.95, -1.0, dsc), 0); cae.position.copy(cp);
      if (key !== last) { last = key; ac.geometry.dispose(); ac.geometry = new THREE.TubeGeometry(crv([cp.clone().add(V(0, 0.1, 0)), V(-1.25, (cp.y + 1.0) / 2, 0), V(-1.2, 1.0, 0)]), 20, 0.24, 12, false);
        const tip = t > 0.5 && t < 0.74 ? (Math.sin(t * 40) > 0 ? V(0.25, -0.1, -0.6) : V(0.3, -0.7, 0.1)) : V(0.15, -0.6, 0.0); ap.geometry.dispose(); ap.geometry = new THREE.TubeGeometry(crv([cp.clone().add(V(0.15, -0.2, 0)), cp.clone().add(tip.clone().multiplyScalar(0.5)), cp.clone().add(tip)]), 16, 0.06, 8, false); }
      il.position.set(cp.x + 1.0, cp.y + 1.0 - 0.1, 0); il.position.set(0, 0, 0); il.visible = dsc > 0.6;
    };
  },
};
