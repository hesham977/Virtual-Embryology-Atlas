/* Real human embryos of the 3D section (HDBR Atlas and MRI collection, CC BY-NC-SA 4.0, see ATTRIBUTION.md) as actors of an animation. */
import * as THREE from 'three';
import { loadPack } from '../embryo3d.js?v=e61';
const HUE = { ntube: 0xe6c34a, somites: 0xe9e4d8, crest: 0xffb347, drg: 0xff9f3f, nerves: 0xffe6a0, eyes: 0x4a78e0, otic: 0x2fb1cc, heart: 0xc4161f, vessels: 0xc23b6b, lungs: 0xf08ca6, liver: 0x5a2413, stomach: 0x58b39a, gut: 0x67bd78, pancreas: 0xd9c26a, suprarenals: 0xf08a2c, meso: 0xa87be0, kidneys: 0x9a58cc };
/* acts: [{src, cs, a, b, size, show: [organs in full colour], body: opacity}] ; returns update(t) and where(i, organ) for labels */
export function cast(S, acts, turn = () => Math.PI / 2) {
  const A = acts.map((x) => {
    const g = new THREE.Group(); g.visible = false; S.root.add(g); const o = { ...x, g, M: {}, p: null };
    loadPack(x.src, x.cs).then((p) => {
      o.p = p;
      for (const n in p.G) {
        const body = n === 'body', on = !x.show || x.show.includes(n), m = new THREE.Mesh(p.G[n], new THREE.MeshPhysicalMaterial({ color: body ? ((x.body ?? 0.16) > 0.5 ? 0xc68a72 : 0xeab9a3) : on ? HUE[n] : 0x9aa0aa, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.35, side: body ? THREE.FrontSide : THREE.DoubleSide, transparent: true }));
        m.userData.full = body ? x.body ?? 0.16 : on ? 1 : 0.16; m.renderOrder = body ? 3 : on ? 0 : 1; m.userData.noShadow = true; m.castShadow = false; g.add(m); o.M[n] = m;
      }
      S.kick();
    }).catch(() => {});
    return o;
  });
  const V = new THREE.Vector3();
  return {
    set(t) {
      for (const o of A) {
        const up = o.a <= 0 ? 1 : Math.min(1, Math.max(0, (t - o.a + 0.02) / 0.02)), dn = o.b >= 1 ? 1 : Math.min(1, Math.max(0, (o.b - t) / 0.02)), k = Math.min(up, dn), q = Math.min(1, Math.max(0, (t - o.a) / (o.b - o.a)));
        o.g.visible = k > 0.01; o.g.rotation.y = turn(q, o); o.g.scale.setScalar((o.size || 1.3) * (0.965 + 0.035 * Math.min(1, q * 4)));
        for (const n in o.M) { const m = o.M[n], f = m.userData.full, d = o.glow && o.glow === n ? 0.12 * (1 + Math.sin(t * 160)) : 0; m.material.opacity = k * f; m.material.depthWrite = k * f > 0.95; m.material.emissive.setHex(HUE[n] || 0); m.material.emissiveIntensity = d; }
      }
    },
    pt: (i, v) => () => A[i].g.localToWorld(v.clone()),
    at: (i, n, off) => () => { const o = A[i]; if (!o.p || !o.p.at[n]) return V.set(0, 0, 0); V.copy(n === 'body' ? o.p.at.heart : o.p.at[n]); if (off) V.add(off); return o.g.localToWorld(V.clone()); },
  };
}
export const cam = { cam: [0, 0.05, 5.1, 0, 0, 0], view: () => [0, 0.05, 5.1, 0, 0, 0] };
