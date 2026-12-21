/* ---------- 260. The mesenteries: lesser omentum, greater omentum and lesser sac */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'mesentery', look: 'real', title: 'The mesenteries: lesser omentum, greater omentum and lesser sac', ch: 'Systemic embryology', sys: 'Digestive system', dur: 46, poster: 0.6,
  cam: [3.4, 0.8, 4.8, 0, 0.2, 0], view: keyCam([[0, 3.4, 0.8, 4.8, 0, 0.2, 0], [0.24, 0.4, 1.0, 5.4, 0, 0.4, 0], [0.5, 2.6, 2.4, 4.0, 0, 0.6, 0], [0.74, 0.4, 0.4, 5.6, 0, -0.4, 0], [1, 3.4, 0.8, 4.8, 0, 0.2, 0]]),
  steps: [
    [0, 'Dorsal and ventral mesentery', 'The gut tube hangs from the posterior body wall by a dorsal mesentery along its whole length. In the region of the stomach and upper duodenum it also has a ventral mesentery, derived from the septum transversum, into which the liver grows.'],
    [0.24, 'Derivatives of the ventral mesentery', 'The liver divides the ventral mesentery into two parts. Between the stomach and liver it becomes the lesser omentum; between the liver and the anterior body wall it becomes the falciform ligament, whose free edge carries the umbilical vein, later the ligamentum teres.'],
    [0.5, 'Rotation creates the lesser sac', 'As the stomach rotates 90 degrees clockwise about its long axis, the dorsal mesogastrium is pulled to the left and a space opens behind the stomach: the lesser sac, or omental bursa. It communicates with the rest of the peritoneal cavity through the epiploic foramen.'],
    [0.74, 'The greater omentum', 'The dorsal mesogastrium keeps growing and hangs down from the greater curvature as a double-layered apron in front of the transverse colon. Its layers fuse, closing off the lower part of the sac. The spleen develops within the dorsal mesogastrium, which forms its gastrosplenic and splenorenal ligaments.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const gM = M(0xd88a7a, { bump: 0.6 }), gut = tube([V(0, 2.6, 0), V(0, 1.6, 0), V(0, 0.3, 0), V(0, -0.8, 0), V(0, -2.4, 0)], 0.2, gM, 30); g.add(gut);
    const stM = M(0xd88a7a, { bump: 0.7 }), st = ellip(stM, V(0, 0.95, 0), [0.4, 0.75, 0.38]); g.add(st);
    const dmM = M(0xf2e2d0, { op: 0.6, fade: true, side: THREE.DoubleSide }), dm = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 5.0), dmM); dm.rotation.y = Math.PI / 2; dm.position.set(0, 0.1, -0.75); g.add(dm);
    const vmM = M(0xf8e8d8, { op: 0.6, fade: true, side: THREE.DoubleSide }), vm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.7), vmM); vm.rotation.y = Math.PI / 2; vm.position.set(0, 0.95, 0.95); g.add(vm);
    const lv = ellip(M(0x7a2a20, { bump: 0.8 }), V(0, 0.95, 1.1), [0.5, 0.55, 0.32]); g.add(lv);
    const uv = tube([V(0, 0.6, 1.4), V(0, 0.0, 1.75)], 0.04, M(0x6a3a6a, {}), 8); g.add(uv);
    const sp = ellip(M(0x6a2a4a, { bump: 0.7, fade: true }), V(-0.7, 1.1, -0.6), [0.22, 0.32, 0.15]); g.add(sp);
    const lsM = M(0xffd080, { op: 0.45, fade: true }), ls = ellip(lsM, V(-0.4, 0.95, -0.35), [0.35, 0.6, 0.28]); g.add(ls);
    const goM = M(0xf4d890, { bump: 0.9, op: 0.8, fade: true, side: THREE.DoubleSide }), go = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.6, 10, 10), goM); g.add(go);
    S.lab('Dorsal mesentery', V(0, -1.2, -0.75), 0.02, 0.24, [-44, 10]);
    S.lab('Ventral mesentery', V(0, 0.4, 0.95), 0.02, 0.24, [44, 10]);
    S.lab('Lesser omentum (stomach to liver)', V(0, 0.95, 0.65), 0.26, 0.5, [44, -10]);
    S.lab('Falciform ligament with umbilical vein', V(0, 0.2, 1.6), 0.28, 0.5, [44, 10]);
    S.lab('Lesser sac (omental bursa)', () => ls.position, 0.5, 0.74, [-44, -10]);
    S.lab('Spleen in the dorsal mesogastrium', () => sp.position, 0.56, 0.74, [-44, 10]);
    S.lab('Greater omentum hangs as an apron', () => go.position, 0.76, 1, [44, 10]);
    return (t) => {
      const rot = ss(t, 0.46, 0.62), om = ss(t, 0.74, 0.9);
      st.rotation.y = -1.57 * rot; st.position.x = -0.2 * rot; vm.rotation.y = Math.PI / 2 - 0.8 * rot; dm.rotation.y = Math.PI / 2 - 0.5 * rot;
      setOp(dmM, 0.6); setOp(vmM, 0.6 * ss(t, 0.0, 0.1)); setOp(lsM, 0.45 * ss(t, 0.5, 0.6)); setOp(sp.material, ss(t, 0.52, 0.6));
      setOp(goM, 0.8 * ss(t, 0.74, 0.8)); go.scale.set(1, 0.05 + om, 1); go.position.set(0.1, 0.55 - 0.8 * (0.05 + om), 0.45);
    };
  },
};
