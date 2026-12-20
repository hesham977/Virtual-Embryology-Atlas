/* Shared four-chamber heart for the congenital heart defect animations.
   A coronal "opened" heart built from blobs (chambers carved open toward the viewer), great arteries as
   variable-radius tubes, and named points for blood-flow paths and labels. Patient's right is the viewer's left. */
import * as THREE from 'three';
import { Blobs, Flow, M, V, VarTube, crv, lerp, mixC, tube, reTube } from '../anim.js?v=e7';

export const RED = 0xd8434f, BLUE = 0x4f7fd8, MIX = 0x9a5fc0, MYO = 0xc4505c;

export function heart4(g) {
  const mat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.5, bump: 0.35 }), B = new Blobs(76, mat, 2.5); g.add(B.mc);
  const ao = new VarTube(70, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.5 })), pt = new VarTube(60, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.5 }));
  g.add(ao.mesh, pt.mesh);
  const paMat = M(BLUE), pas = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), paMat); g.add(m); return m; });
  const cav = [tube([V(-0.8, 2.1, -0.35), V(-0.8, 1.3, -0.3), V(-0.75, 0.75, -0.1)], 0.16, M(BLUE), 16), tube([V(-0.75, -1.9, -0.4), V(-0.8, -0.6, -0.4), V(-0.72, 0.25, -0.12)], 0.18, M(BLUE), 16)];
  cav.forEach(m => g.add(m));
  const pvs = [[-0.2, 1.1], [1.25, 1.0]].map(([x, y]) => { const m = tube([V(x * 1.4, y, -0.5), V(x, y - 0.15, -0.3), V(0.55, 0.78, -0.1)], 0.09, M(RED), 16); g.add(m); return m; });
  const pdaMat = M(MIX, { fade: true }), pda = new THREE.Mesh(new THREE.BufferGeometry(), pdaMat); g.add(pda);
  const P = {
    ra: V(-0.72, 0.5, 0.25), la: V(0.55, 0.74, 0.2), rv: V(-0.42, -0.5, 0.25), lv: V(0.55, -0.55, 0.25), tric: V(-0.6, 0.08, 0.25), mit: V(0.55, 0.22, 0.25),
    asd: V(-0.05, 0.62, 0.25), vsd: V(0.08, -0.05, 0.25), svc: V(-0.8, 1.7, -0.32), ivc: V(-0.78, -1.3, -0.4), pv: V(1.0, 0.95, -0.3),
    aoRoot: V(0.2, 0.82, 0.25), ptRoot: V(-0.3, 0.82, 0.4), aoUp: V(), ptUp: V(), rvOut: V(-0.32, 0.3, 0.35), lvOut: V(0.28, 0.35, 0.3), arch: V(0.45, 1.75, 0.0), desc: V(0.9, 0.5, -0.55), ptBif: V(0.25, 1.3, 0.55), isth: V(0.86, 1.4, -0.35),
  };
  const state = {};
  const aoCurve = crv(Array.from({ length: 6 }, () => V())), ptCurve = crv(Array.from({ length: 4 }, () => V()));
  // params: asd (0..1 size) + asdY, vsd, override (0..1 aorta over the VSD), ps (pulmonary narrowing 0..1), rvh, tga (0/1), coarc (0..1), pda (0..1), hypoLV (0..1), avsd (0..1), shunt colour mixing
  function update(p) {
    const k = JSON.stringify(p); if (k === state.k) return; state.k = k;
    const rvh = p.rvh || 0, hy = p.hypoLV || 0, av = p.avsd || 0;
    B.begin();
    // myocardium
    B.add(V(-0.7, 0.45, 0), [0.66, 0.6, 0.55], MYO); B.add(V(0.55, 0.78, -0.1), [0.6, 0.48, 0.52], MYO);
    B.add(V(-0.45, -0.55, 0.05), [0.72 + 0.06 * rvh, 0.8, 0.56], MYO); B.add(V(0.55, -0.6, 0), [0.74 - 0.12 * hy, 0.88 - 0.15 * hy, 0.58], MYO); B.add(V(0.82, -1.3, 0), [0.42 - 0.12 * hy, 0.42, 0.45], MYO);
    B.add(V(0.05, 0.1, 0.1), [0.45, 0.3, 0.5], MYO);
    // chambers (carved open toward the front), lined in venous blue or arterial red
    const ch = [[P.ra, [0.42, 0.38, 0.42], BLUE], [P.la, [0.36, 0.3, 0.38], RED], [P.rv, [0.4 - 0.1 * rvh, 0.55 - 0.08 * rvh, 0.42], BLUE], [P.lv, [0.36 * (1 - 0.65 * hy), 0.6 * (1 - 0.55 * hy), 0.42], RED]];
    for (const [c, r] of ch) B.add(c, r, 0, -2.4);
    // AV valve openings (or a single common AV canal in AVSD)
    if (av < 0.5) { B.add(P.tric, [0.2, 0.15, 0.3], 0, -2.4); if (hy < 0.8) B.add(P.mit, [0.17 * (1 - 0.7 * hy), 0.19, 0.3], 0, -2.4); }
    else B.add(V(0.0, 0.12, 0.25), [0.75 * av, 0.17, 0.3], 0, -2.4);
    if (p.asd) B.add(V(P.asd.x, p.asdY ?? P.asd.y, P.asd.z), [0.32, 0.16 * p.asd + 0.01, 0.3], 0, -2.4 * Math.min(1, p.asd * 3));
    if (p.vsd) B.add(P.vsd, [0.24, 0.2 * p.vsd + 0.01, 0.3], 0, -2.4 * Math.min(1, p.vsd * 3));
    for (const [c, r, col] of ch) B.add(c, [r[0] + 0.12, r[1] + 0.12, r[2] + 0.1], col, 1, false, 3);
    B.end();
    // great arteries
    const tga = p.tga || 0, ov = p.override || 0;
    const aoR = V().lerpVectors(V(0.2, 0.82, 0.25), V(-0.3, 0.82, 0.4), tga).lerp(V(-0.02, 0.82, 0.3), ov * (1 - tga));
    const ptR = V().lerpVectors(V(-0.3, 0.82, 0.4), V(0.2, 0.82, 0.25), tga);
    P.aoRoot.copy(aoR); P.ptRoot.copy(ptR);
    const aoPts = [aoR, V(aoR.x * 0.7 + 0.04, 1.3, aoR.z + 0.05), V(0.3, 1.78, 0.05), V(0.75, 1.72, -0.3), V(0.98, 1.2, -0.5), V(0.98, 0.3, -0.62)];
    aoPts.forEach((q, i) => aoCurve.points[i].copy(q)); aoCurve.updateArcLengths();
    const ptPts = [ptR, V(ptR.x * 0.8, 1.12, ptR.z + 0.12), V(ptR.x * 0.3 + 0.02, 1.42, 0.5), V(0.1, 1.52, 0.38)];
    ptPts.forEach((q, i) => ptCurve.points[i].copy(q)); ptCurve.updateArcLengths();
    P.ptBif.copy(ptPts[3]); P.isth.copy(aoCurve.getPointAt(0.78)); P.aoUp.copy(aoPts[1]); P.ptUp.copy(ptPts[1]);
    const co = p.coarc || 0, ps = p.ps || 0;
    ao.update(aoCurve, (u) => 0.17 * (1 - 0.55 * hy * (1 - u * 0.4)) * (1 - 0.7 * co * Math.exp(-(((u - 0.8) / 0.04) ** 2))));
    pt.update(ptCurve, (u) => 0.17 * (1 - 0.55 * ps * Math.exp(-(((u - 0.1) / 0.12) ** 2))) * (1 + 0.25 * rvh * ss01(u)));
    ao.mesh.material.color.set(p.aoCol ?? RED); pt.mesh.material.color.set(p.ptCol ?? BLUE);
    reTube(pas[0], [P.ptBif, V(-0.4, 1.62, 0.15), V(-1.1, 1.45, -0.2)], 0.09 * (1 - 0.4 * ps), 20);
    reTube(pas[1], [P.ptBif, V(0.6, 1.55, 0.1), V(1.3, 1.4, -0.25)], 0.09 * (1 - 0.4 * ps), 20);
    pda.visible = (p.pda || 0) > 0.01; if (pda.visible) reTube(pda, [P.ptBif, V(0.6, 1.45, 0.1), aoCurve.getPointAt(0.86)], 0.07 * p.pda + 0.005, 20);
  }
  const ss01 = (u) => Math.max(0, 1 - u * 3);
  return { B, P, update, ao, pt, aoCurve, ptCurve, pdaMat };
}

// Standard paths: venous blood to the right ventricle, then out through whichever artery arises from it.
export const AO_PATH = (P) => [P.aoRoot, P.aoUp, V(0.3, 1.78, 0.05), V(0.75, 1.72, -0.3), V(0.98, 1.2, -0.5), V(0.98, 0.3, -0.62)];
export const PT_PATH = (P) => [P.ptRoot, P.ptUp, P.ptBif];
export function stdFlows(g, P, o = {}) {
  const rvTo = o.tga ? AO_PATH(P) : PT_PATH(P), lvTo = o.tga ? PT_PATH(P) : AO_PATH(P);
  return {
    sv: new Flow(g, [P.svc, V(-0.76, 1.0, -0.1), P.ra, P.tric, P.rv, P.rvOut, ...rvTo], 40, BLUE, 0.045),
    iv: new Flow(g, [P.ivc, V(-0.8, -0.5, -0.35), V(-0.72, 0.2, -0.05), P.ra, P.tric, P.rv], 18, BLUE, 0.045),
    ar: new Flow(g, [P.pv, V(0.8, 0.85, 0.0), P.la, P.mit, P.lv, P.lvOut, ...lvTo], 46, o.tga ? RED : RED, 0.045),
  };
}
