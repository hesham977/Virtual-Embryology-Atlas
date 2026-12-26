/* ---------- 28. Spinal cord */
import * as THREE from 'three';
import { M, RoundedBox, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e34';

export default {
  id: 'spinalcord', look: 'real', title: 'Spinal cord: plates, horns and its ascent', ch: 'Systemic embryology', dur: 52, poster: 0.36,
  cam: [1.6, 1.0, 5.4, 0, 0, 0], view: keyCam([[0, 1.6, 1.0, 5.4, 0, 0, 0], [0.18, 2.6, 1.6, 4.6, 0, 0.1, 0], [0.36, -1.4, 1.0, 5.2, 0, 0, 0], [0.52, 2.8, 0.8, 5.0, 0.3, 0, 0], [0.64, 1.4, 0.6, 5.4, 0, 0, 0], [0.7, 4.6, 0.8, 6.4, 0, 0.8, 0], [0.86, 4.4, 0.4, 6.0, 0, 0.2, 0], [1, 4.0, 0.4, 5.4, 0, 0.0, 0.3]]),
  steps: [
    [0, 'Layers of the neural tube', 'In cross-section, the wall of the neural tube has three layers: the neuroepithelial or ventricular layer around the lumen, which makes all the neurons and glia; the mantle layer, the future grey matter; and the marginal layer of growing axons, the future white matter.'],
    [0.16, 'Alar and basal plates', 'The mantle thickens into a dorsal alar plate and a ventral basal plate, separated on each side by a groove in the lumen, the sulcus limitans. Thin roof and floor plates join the two sides. Alar plates become the sensory dorsal horns; basal plates become the motor ventral horns.'],
    [0.34, 'Horns and central canal', 'As the plates grow, the lumen shrinks to the small central canal and the grey matter takes its butterfly shape. Between thoracic 1 and lumbar 2, a small intermediate horn holds the preganglionic sympathetic neurons.'],
    [0.5, 'Nerve roots and ganglia', 'Neural crest cells form the dorsal root ganglia. Their central processes enter the dorsal horn as the dorsal root; axons of ventral horn neurons leave as the ventral root. The two join to make the spinal nerve.'],
    [0.66, 'The cord ascends', 'At week 8 the cord fills the whole vertebral canal. The vertebral column and dura then grow faster than the cord, so its end rises: to about lumbar 3 at birth and lumbar 1 to 2 in the adult. The nerve roots below form the cauda equina, and the pia continues as the filum terminale.'],
    [0.84, 'Clinical correlations', 'Spina bifida is failure of the vertebral arches to close: occulta is hidden under a tuft of hair; in a meningocele the meninges bulge out, and in a myelomeningocele the cord itself lies in the sac, often with hydrocephalus. Folic acid before conception lowers the risk. Lumbar puncture is done below L3 in infants and L2 in adults.'],
  ],
  build(S) {
    const g = S.root, SEC = new THREE.Group(), COL = new THREE.Group(); g.add(SEC, COL);
    const shape = (rf, N = 96) => { const s = new THREE.Shape(); for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = rf(a); const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); } return s; };
    const hole = (rf, N = 64) => { const p = new THREE.Path(); for (let i = N; i >= 0; i--) { const a = i / N * Math.PI * 2, r = rf(a); const x = Math.cos(a) * r, y = Math.sin(a) * r; i === N ? p.moveTo(x, y) : p.lineTo(x, y); } return p; };
    const ext = (sh, d) => { const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2, curveSegments: 4 }); geo.translate(0, 0, -d / 2); return geo; };
    const mMarg = M(0xf3e6c6, { sheen: 0.4, bump: 0.3 }), mAl = M(0x5a8ee0, { bump: 0.3 }), mBa = M(0xe0605a, { bump: 0.3 }), mVen = M(0x9b7fe0, { bump: 0.3 });
    const marg = new THREE.Mesh(new THREE.BufferGeometry(), mMarg), al = new THREE.Mesh(new THREE.BufferGeometry(), mAl), ba = new THREE.Mesh(new THREE.BufferGeometry(), mBa), ven = new THREE.Mesh(new THREE.BufferGeometry(), mVen);
    SEC.add(marg, al, ba, ven);
    const drgMat = M(0x37b877, { fade: true }), rootMat = M(0xf2d64a, { fade: true });
    const drg = [-1, 1].map(s => { const m = ellip(drgMat, V(s * 1.45, 0.55, 0), [0.2, 0.17, 0.2]); SEC.add(m); return m; });
    const roots = []; for (const s of [-1, 1]) { roots.push(tube([V(s * 0.55, 0.62, 0), V(s * 1.0, 0.7, 0), V(s * 1.3, 0.58, 0)], 0.045, rootMat, 16), tube([V(s * 0.45, -0.55, 0), V(s * 1.0, -0.6, 0), V(s * 1.55, -0.2, 0)], 0.05, rootMat, 16), tube([V(s * 1.6, 0.45, 0), V(s * 1.7, 0.0, 0), V(s * 2.0, -0.6, 0)], 0.07, rootMat, 16)); }
    roots.forEach(r => SEC.add(r));
    // vertebral column and cord (side view)
    const NV = 17, verts = [], names = ['T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5', 'Co', 'Co', 'Co', 'Co'];
    const vMat = M(0xece5d6, { sheen: 0.3, bump: 0.4, fade: true });
    for (let i = 0; i < NV; i++) { const m = new THREE.Mesh(RoundedBox(0.6, 0.3, 0.55, 0.08), vMat); m.position.set(0, 0, 0.45); COL.add(m); verts.push(m); }
    const cordMat = M(0xf2d64a, { fade: true }), cord = new THREE.Mesh(new THREE.BufferGeometry(), cordMat); COL.add(cord);
    const filMat = M(0xd9c58a, { fade: true }), fil = new THREE.Mesh(new THREE.BufferGeometry(), filMat); COL.add(fil);
    const cauda = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), filMat); COL.add(m); return m; });
    const duraMat = M(0x9fc8e8, { op: 0.25, fade: true, side: THREE.DoubleSide }), dura = new THREE.Mesh(new THREE.BufferGeometry(), duraMat); COL.add(dura);
    const sacMat = M(0xbfe0f2, { op: 0.6, fade: true }), sac = ellip(sacMat, V(), [0.35, 0.4, 0.4]); COL.add(sac);
    const st = { end: V(), y: [] };
    S.lab('Ventricular (neuroepithelial) layer', V(0.25, 0.1, 0.7), 0.02, 0.34, [36, -30]);
    S.lab('Mantle layer (grey matter)', V(0.4, -0.05, 0.6), 0.03, 0.16, [36, 10]);
    S.lab('Marginal layer (white matter)', V(-1.0, 0.0, 0.55), 0.04, 0.5, [-40, 10]);
    S.lab('Alar plate (sensory)', () => V(-0.32 - 0.18 * ss(S.t, 0.34, 0.5), 0.3 + 0.15 * ss(S.t, 0.34, 0.5), 0.65), 0.16, 0.66, [-40, -24]);
    S.lab('Basal plate (motor)', () => V(-0.32 - 0.18 * ss(S.t, 0.34, 0.5), -0.3 - 0.15 * ss(S.t, 0.34, 0.5), 0.65), 0.17, 0.66, [-40, 24]);
    S.lab('Sulcus limitans', V(0.16, 0.0, 0.7), 0.2, 0.34, [36, 20]);
    S.lab('Roof plate', V(0, 0.95, 0.6), 0.22, 0.34, [30, -24]);
    S.lab('Floor plate', V(0, -0.95, 0.6), 0.23, 0.34, [30, 24]);
    S.lab('Central canal', V(0, 0, 0.7), 0.36, 0.66, [30, -30]);
    S.lab('Dorsal horn', V(0.45, 0.6, 0.65), 0.38, 0.66, [36, -30]);
    S.lab('Ventral horn', V(0.48, -0.55, 0.65), 0.39, 0.66, [36, 30]);
    S.lab('Intermediate horn (T1–L2, sympathetic)', V(0.72, 0.02, 0.65), 0.42, 0.66, [40, 0]);
    S.lab('Dorsal root ganglion', V(1.45, 0.55, 0.2), 0.5, 0.66, [36, -20]);
    S.lab('Ventral root', V(1.0, -0.6, 0.05), 0.52, 0.66, [36, 26]);
    S.lab('Spinal nerve', V(1.8, -0.2, 0.05), 0.54, 0.66, [36, 10]);
    S.lab('End of the cord (conus medullaris)', () => st.end, 0.7, 0.86, [36, -10]);
    S.lab('Filum terminale', () => st.end.clone().add(V(0, -0.8, 0)), 0.74, 0.86, [36, 10]);
    S.lab('Cauda equina', () => st.end.clone().add(V(0.05, -0.4, 0)), 0.76, 0.86, [-40, 10]);
    const vlab = (i, a, b) => S.lab(names[i], () => verts[i].position.clone().add(V(0.32, 0, 0.45)), a, b, [36, 0]);
    [3, 5, 8].forEach(i => vlab(i, 0.68, 1));
    S.lab('Myelomeningocele', () => sac.position, 0.88, 1, [36, -10]);
    let last = -1;
    return (t) => {
      const pl = ss(t, 0.14, 0.36), hn = ss(t, 0.34, 0.5), sec = 1 - ss(t, 0.64, 0.7), col = ss(t, 0.66, 0.72);
      SEC.visible = sec > 0.01; COL.visible = col > 0.01;
      const key = Math.round(t * 400);
      if (key !== last && SEC.visible) {
        last = key;
        const lum = (a) => { const c = Math.cos(a), s = Math.sin(a); const diamond = 0.22 * lerp(1, 0.55, pl) / (Math.abs(c) * 0.8 + Math.abs(s) * 0.45 + 0.2); return lerp(diamond, 0.07, hn) * lerp(1, 1.0, 0); };
        const mant = (a) => { const c = Math.cos(a), s = Math.sin(a); const h = Math.atan2(Math.abs(s), Math.abs(c)), base = lerp(0.5, 0.56, pl); const horn = hn * (0.38 * Math.exp(-(((h - 0.75) / 0.25) ** 2)) * (s > 0 ? 1 : 0) + 0.42 * Math.exp(-(((h - 0.85) / 0.35) ** 2)) * (s < 0 ? 1 : 0)) + 0.12 * hn * Math.exp(-((Math.abs(s) / 0.15) ** 2)); const waist = hn * 0.22 * Math.exp(-((Math.abs(c) / 0.35) ** 2)); return base + horn - waist; };
        const outer = (a) => { const c = Math.cos(a), s = Math.sin(a); return lerp(0.75, 1.0, pl) * (1 + 0.15 * c * c) * (1 - 0.06 * s * s); };
        const sm = shape(outer); sm.holes.push(hole((a) => mant(a) * 0.999)); marg.geometry.dispose(); marg.geometry = ext(sm, 1.0);
        const half = (up) => { const s = new THREE.Shape(), N = 64; for (let i = 0; i <= N; i++) { const a = (up ? 0 : Math.PI) + i / N * Math.PI, r = mant(a); const x = Math.cos(a) * r, y = Math.sin(a) * r * 1; i ? s.lineTo(x, y) : s.moveTo(x, y); } for (let i = N; i >= 0; i--) { const a = (up ? 0 : Math.PI) + i / N * Math.PI, r = lum(a) + 0.12 * (1 - hn) + 0.02; s.lineTo(Math.cos(a) * r, Math.sin(a) * r); } return s; };
        al.geometry.dispose(); al.geometry = ext(half(true), 1.14); ba.geometry.dispose(); ba.geometry = ext(half(false), 1.14);
        const vs = shape((a) => lum(a) + 0.12 * (1 - hn) + 0.02); vs.holes.push(hole(lum)); ven.geometry.dispose(); ven.geometry = ext(vs, 1.28);
        mAl.color.set(pl > 0.05 ? 0x5a8ee0 : 0xc9a8a8); mBa.color.set(pl > 0.05 ? 0xe0605a : 0xc9a8a8);
        mAl.color.lerp(new THREE.Color(0xc9a8a8), 1 - pl); mBa.color.lerp(new THREE.Color(0xc9a8a8), 1 - pl);
      }
      const nr = ss(t, 0.5, 0.58); setOp(drgMat, nr); setOp(rootMat, nr);
      if (COL.visible) {
        [vMat, cordMat, filMat, duraMat].forEach(m => setOp(m, col));
        const gap = lerp(0.34, 0.44, ss(t, 0.7, 0.84)), top = 3.2;
        verts.forEach((m, i) => { m.position.y = top - i * gap; m.scale.set(1, lerp(0.9, 1.15, ss(t, 0.7, 0.84)), 1); });
        // cord end: at the bottom (week 8), then rises relative to the column
        const endY = lerp(top - (NV - 4) * 0.34, top - 4.4 * gap, ss(t, 0.7, 0.84));
        st.end.set(0, endY, -0.05);
        reTube(cord, [V(0, top + 0.6, -0.05), V(0, (top + endY) / 2, -0.05), V(0, endY, -0.05)], 0.13, 30);
        const bottom = top - (NV - 4) * gap;
        reTube(fil, [V(0, endY, -0.05), V(0, (endY + bottom) / 2, -0.05), V(0, bottom, -0.05)], 0.018, 16);
        cauda.forEach((m, i) => { const x = (i - 1.5) * 0.06; reTube(m, [V(x * 0.5, endY + 0.05, -0.05), V(x, endY - 0.6, -0.05), V(x * 1.6, endY - 1.4 - i * 0.3, 0.1)], 0.015, 16); m.visible = ss(t, 0.72, 0.84) > 0.1; });
        dura.geometry.dispose(); dura.geometry = new THREE.CylinderGeometry(0.24, 0.2, top + 0.6 - (top - 9 * gap), 24, 1, true); dura.position.set(0, (top + 0.6 + top - 9 * gap) / 2, -0.05);
        const sk = ss(t, 0.86, 0.94); sac.position.set(0, top - 6 * gap, 0.95); sac.scale.set(0.35 * sk + 0.001, 0.4 * sk + 0.001, 0.4 * sk + 0.001); setOp(sacMat, sk * 0.6);
      }
    };
  },
};
