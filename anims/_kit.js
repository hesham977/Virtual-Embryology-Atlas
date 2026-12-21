/* Small shared helpers for the later animation batches. */
import * as THREE from 'three';
import { SPHs } from '../anim.js?v=e16';
export const R = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
// Reveal a tube (or any indexed geometry built along its length) from its start: f = 0..1.
export function grow(mesh, f) { const g = mesh.geometry, n = g.index ? g.index.count : g.attributes.position.count, k = Math.min(1, Math.max(0, f)); g.setDrawRange(0, Math.floor(n * k / 6) * 6); mesh.visible = k > 0.002; }
// Many small spheres; fn(i, t) returns [position, scale].
export function dots(g, n, mat, fn, geo) {
  const im = new THREE.InstancedMesh(geo || SPHs, mat, n), m4 = new THREE.Matrix4(); im.frustumCulled = false; g.add(im);
  const set = (t) => { for (let i = 0; i < n; i++) { const [p, s] = fn(i, t); const sc = Array.isArray(s) ? s : [s, s, s]; m4.makeScale(sc[0], sc[1], sc[2]).setPosition(p); im.setMatrixAt(i, m4); } im.instanceMatrix.needsUpdate = true; };
  set(0); return { mesh: im, set };
}
