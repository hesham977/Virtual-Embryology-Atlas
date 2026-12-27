/* ---------- 7. Growth series: real Carnegie embryos CS12 to CS23 */
import * as THREE from 'three';
import { $, STAGES, cl, lerp, loadStage, win } from '../anim.js?v=e46';

export default {
  id: 'growth', look: 'real', title: 'Weeks 4–8: the embryo grows (real embryos, Carnegie stages 12–23)', ch: '3D embryo models', dur: 42, poster: 0.55,
  cam: [0, 0, 3.3, 0, 0, 0], view: () => [0, 0, 3.3, 0, 0, 0],
  steps: STAGES.map((s, i) => [i / STAGES.length, `Carnegie stage ${s.cs} · ${s.age} · ${s.len}`, `${s.t}. ${s.d}`]),
  build(S) {
    const g = S.root, meshes = [];
    const mat = () => new THREE.MeshPhysicalMaterial({ color: 0xeab9a3, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.7, sheenColor: 0xffe2d2, sheenRoughness: 0.5, transparent: true });
    const LEN = [4, 6, 9.5, 15, 20, 29];
    STAGES.forEach((s, i) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), mat()); m.rotation.set(s.rot[0], s.rot[1], 0); const p = new THREE.Group(); p.add(m); g.add(p); meshes.push(p);
      loadStage(s.cs).then(geo => { m.geometry = geo; S.kick(); }).catch(() => {});
    });
    const n = STAGES.length;
    return (t) => {
      const x = t * n;
      meshes.forEach((p, i) => {
        const a = win(x / n, i / n - 0.04, (i + 1) / n + 0.04, 0.04);
        const k = i === 0 ? (x < 1 ? 1 : a) : i === n - 1 ? (x > n - 1 ? 1 : a) : a;
        p.visible = k > 0.01; p.children[0].material.opacity = k; p.children[0].material.depthWrite = k > 0.95;
        const sc = 0.55 + 0.45 * (LEN[i] / 29); p.scale.setScalar(sc * lerp(0.94, 1.04, cl(x - i)));
        p.rotation.y = t * Math.PI * 2.2;
      });
    };
  },
};
