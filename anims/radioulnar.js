/* ---------- 286. Congenital radioulnar synostosis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e18';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e18';

export default {
  id: 'radioulnar', look: 'real', title: 'Congenital radioulnar synostosis', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 44, poster: 0.6,
  cam: [1.6, 0.6, 4.2, 0, -0.2, 0], view: keyCam([[0, 1.6, 0.6, 4.2, 0, -0.2, 0], [0.24, 1.2, 0.4, 2.8, 0, 0.6, 0], [0.5, 1.6, 0.6, 4.0, 0, 0.0, 0], [0.74, 0.2, -2.4, 3.0, 0, -0.6, 0], [1, 1.6, 0.6, 4.2, 0, -0.2, 0]]),
  steps: [
    [0, 'Two separate cartilages', 'In the forearm, the radius and ulna start in the sixth week as a single field of condensing mesenchyme that soon divides into two cartilage models. A joint, the proximal radioulnar joint, forms between them at the elbow.'],
    [0.24, 'Failure to separate', 'In congenital radioulnar synostosis the two cartilages fail to separate at their upper ends, so the radius and ulna are joined by a bridge of cartilage that later ossifies. The radial head may be absent or dislocated.'],
    [0.5, 'A forearm fixed in rotation', 'Rotation of the forearm needs the radius to turn around the ulna. With the bones fused, the forearm is fixed, usually in some pronation, with the palm facing down. Elbow flexion and extension are normal, and the shoulder and wrist partly compensate.'],
    [0.74, 'Presentation and treatment', 'It is often bilateral and noticed when a child cannot turn the palm up to receive a coin or take food, or holds objects awkwardly. It can occur with chromosomal anomalies such as extra X chromosomes and with fetal alcohol syndrome. Most need no treatment; a rotational osteotomy can place a severely pronated forearm in a more useful position.'],
  ],
  build(S) {
    const g = S.root, D = 44, bM = M(0xf0e6d6, { bump: 0.6 });
    const hu = tube([V(0, 2.6, 0), V(0, 1.1, 0)], 0.16, bM, 10), hk = ellip(bM, V(0, 1.0, 0), [0.32, 0.14, 0.2]); g.add(hu, hk);
    const FA = new THREE.Group(); g.add(FA);
    const ul = tube([V(0.12, 0.9, -0.05), V(0.14, -0.4, 0), V(0.12, -1.6, 0)], 0.07, bM, 20); FA.add(ul);
    const RG = new THREE.Group(); RG.position.set(0.13, 0, 0); FA.add(RG);
    const ra = tube([V(-0.3, 0.85, 0.05), V(-0.3, -0.4, 0.08), V(-0.35, -1.6, 0.05)], 0.07, bM, 20); RG.add(ra); const rh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 20), bM); rh.position.set(-0.3, 0.88, 0.05); RG.add(rh);
    const brM = M(0xf8d890, { bump: 0.5, em: 0x806020, emI: 0.2, fade: true }), br = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.12), brM); br.position.set(-0.08, 0.55, 0.02); FA.add(br);
    const hand = new THREE.Group(); hand.position.set(-0.1, -1.85, 0); FA.add(hand); const sk = skinMat(); hand.add(ellip(sk, V(), [0.28, 0.25, 0.08])); const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), sk); th.position.set(-0.3, -0.05, 0); th.rotation.z = -0.6; hand.add(th);
    [...Array(4)].forEach((_, i) => { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.26, 4, 8), sk); f.position.set(-0.12 + i * 0.08, -0.38, 0); hand.add(f); });
    S.lab('Radius and ulna cartilage models', V(-0.3, -0.4, 0.1), 0.02, 0.24, [-44, 10]);
    S.lab('Bony bar joins the upper ends', () => br.position, 0.26, 0.5, [44, -10]);
    S.lab('Forearm fixed in pronation', () => hand.position, 0.5, 1, [44, 10]);
    S.lab('Cannot turn the palm up', () => hand.position, 0.76, 1, [-44, -10]);
    return (t) => {
      const s = t * D, fu = ss(t, 0.26, 0.36); setOp(brM, fu); const nrm = win(t, 0.04, 0.24) * Math.sin(s * 1.4) * 1.3, fix = 0.9 * ss(t, 0.4, 0.5) + 0.06 * win(t, 0.74, 1) * Math.sin(s * 2);
      FA.rotation.y = fu > 0.5 ? fix : nrm * 0.5; RG.rotation.y = fu > 0.5 ? 0 : nrm * 0.5;
    };
  },
};
