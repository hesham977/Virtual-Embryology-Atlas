/* ---------- 272. Ankyloglossia (tongue-tie) */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e33';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e33';

export default {
  id: 'tonguetie', look: 'real', title: 'Ankyloglossia (tongue-tie)', ch: 'Clinical embryology', sys: 'Head and neck', dur: 44, poster: 0.6,
  cam: [0.2, 1.4, 2.4, 0, -0.5, 0.2], view: keyCam([[0, 0.7, 0.75, 2.7, 0, -0.45, 0.3], [0.24, 0.9, 0.5, 2.5, 0, -0.5, 0.35], [0.5, 0.4, 1.3, 2.6, 0, -0.5, 0.3], [0.74, 0.9, 0.5, 2.5, 0, -0.5, 0.35], [1, 0.7, 0.75, 2.7, 0, -0.45, 0.3]]),
  steps: [
    [0, 'Freeing the tongue', 'The tongue develops from swellings in the floor of the pharynx. At first it is fused to the floor of the mouth; cells beneath it then die and the tongue separates, leaving only a thin midline fold, the lingual frenulum, attaching it to the floor.'],
    [0.24, 'A tethered tongue', 'In ankyloglossia the separation is incomplete, leaving a short, thick or tight frenulum attached near the tip of the tongue. The tongue cannot protrude past the lower gum, and its tip may look heart-shaped or notched when the baby tries to push it forward.'],
    [0.5, 'Effects on feeding', 'Some babies cannot latch well onto the breast, causing nipple pain for the mother, poor milk transfer and poor weight gain. Many tongue-ties cause no problems at all, so treatment is only considered when there is a clear feeding difficulty. Effects on speech are less certain.'],
    [0.74, 'Frenotomy', 'When needed, the frenulum is divided with sterile scissors, a quick procedure in young babies that rarely bleeds much. Tongue-tie is commoner in boys, often runs in families, and is part of some syndromes such as X-linked cleft palate.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const mo = new THREE.Mesh(new THREE.SphereGeometry(1.0, 48, 24, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), M(0xc06868, { bump: 0.6, side: THREE.DoubleSide, op: 0.55, fade: true })); mo.scale.set(1, 0.55, 1.1); mo.position.y = -0.2; g.add(mo);
    const gum = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 10, 40, Math.PI), M(0xe08a8a, { bump: 0.4, op: 0.3, fade: true })); gum.rotation.x = Math.PI / 2; gum.position.set(0, -0.25, 0.1); gum.scale.y = 1.2; g.add(gum);
    const tM = M(0xd86a74, { bump: 0.9, coat: 0.4 }), tg = ellip(tM, V(0, -0.45, -0.05), [0.55, 0.2, 0.75]); g.add(tg);
    const lobes = [-1, 1].map(() => { const m = new THREE.Mesh(tg.geometry, tM); g.add(m); return m; });   // the two sides of a notched tip
    const fM = M(0xf0a0a4, { bump: 0.3, side: THREE.DoubleSide, fade: true }), edge = new THREE.Mesh(new THREE.BufferGeometry(), fM); g.add(edge);
    const web = new THREE.Mesh(new THREE.BufferGeometry(), M(0xe8909a, { side: THREE.DoubleSide, fade: true })); web.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); web.geometry.setIndex([0, 1, 2, 0, 2, 3]); g.add(web);
    const fp = V();
    S.lab('Lingual frenulum', () => fp, 0.02, 0.24, [44, 10]);
    S.lab('Short, thick frenulum near the tip', () => fp, 0.26, 0.5, [44, 10]);
    S.lab('Notched, heart-shaped tip', () => V(0, 0.12, 0.93).applyMatrix4(tg.matrix), 0.5, 0.74, [44, -10]);
    S.lab('Frenotomy frees the tongue', () => fp, 0.78, 1, [44, 10]);
    return (t) => {
      const s = t * D, tie = ss(t, 0.24, 0.34) * (1 - ss(t, 0.8, 0.86)), push = win(t, 0.46, 0.76) * (0.5 + 0.5 * Math.sin(s * 1.8));
      const reach = 0.75 + (tie > 0.5 ? 0.1 : 0.45) * push; tg.scale.set(0.55, 0.2, reach); tg.position.z = -0.05 + 0.4 * (reach - 0.75);
tg.scale.x = 0.55 - 0.08 * tie * push; tg.rotation.x = -lerp(0.42, 0.1, tie) * (1 - 0.5 * push); tg.updateMatrix();
      const at = (z, y) => V(0, y ?? -Math.sqrt(1 - z * z), z).applyMatrix4(tg.matrix), zt = lerp(0.25, 0.8, tie), A = at(zt), B = V(0, -0.66, lerp(0.42, 0.72, tie)), C = V(0, -0.73, 0.0), E = at(-0.05);
      fp.copy(A).lerp(B, 0.5); reTube(edge, [A, fp.clone().add(V(0, 0, -0.03)), B], lerp(0.022, 0.05, tie), 12);
      web.geometry.attributes.position.array.set([A.x, A.y, A.z, B.x, B.y, B.z, C.x, C.y, C.z, E.x, E.y, E.z]); web.geometry.attributes.position.needsUpdate = true; web.geometry.computeVertexNormals(); web.geometry.computeBoundingSphere();
      lobes.forEach((m, i) => { const n = tie * push; m.visible = n > 0.05; m.position.copy(V((i ? 1 : -1) * 0.42, 0.0, 0.8).applyMatrix4(tg.matrix)); m.rotation.copy(tg.rotation); m.scale.set(0.23, 0.14, 0.12 + 0.16 * n); });
    };
  },
};
