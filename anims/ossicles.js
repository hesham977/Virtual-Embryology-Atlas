/* ---------- 308. Middle ear cavity and ossicles (coronal section of the right ear seen from in front: lateral on the viewer's left) */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, setOp, lerp, tissue, Blobs } from '../anim.js?v=e42';
import { dots, R } from './_kit.js?v=e42';
import { vtube } from './_repro.js?v=e42';

export default {
  id: 'ossicles', look: 'real', title: 'The middle ear: tympanic cavity, ossicles and eardrum', ch: 'Systemic embryology', sys: 'Eye and ear', dur: 82, poster: 0.72,
  cam: [0, 0.2, 6, 0, 0, 0], view: keyCam([[0, 0.3, 0.3, 6.6, 0, 0, 0], [0.2, 0.4, 0.3, 5.6, 0.1, 0.1, 0], [0.4, 0.5, 0.4, 4.6, 0, 0.3, 0], [0.6, -0.4, 0.3, 4.6, 0, 0.3, 0], [0.8, 0.4, 0.4, 5.8, 0, 0.1, 0], [0.88, 0.3, 0.5, 6.8, 0, 0.25, 0], [1, 0.3, 0.5, 7.0, 0, 0.25, 0]]),
  steps: [
    [0, 'A pouch meets a cleft', 'This is a section through the developing ear, with the outside of the head on the left of the picture. The first pharyngeal pouch grows outward from the pharynx as the tubotympanic recess. The first pharyngeal cleft grows inward to meet it, and becomes the external acoustic meatus.'],
    [0.2, 'Ossicles form in mesenchyme', 'Above the end of the recess lies loose mesenchyme. In it the three ossicles appear as cartilage: the malleus and incus from the first arch, and the stapes from the second arch. The base of the stapes fits into the oval window and is formed partly from the otic capsule.'],
    [0.4, 'The cavity expands around them', 'In the last months of pregnancy the mesenchyme breaks down and the tympanic cavity expands. Its lining of endoderm wraps around the ossicles, tendons and nerves and holds them to the wall by fine folds. The ossicles are among the first bones to reach adult size.'],
    [0.6, 'Three layers of the eardrum', 'The tympanic membrane forms where the meatus and the cavity come close together. It has three layers from three sources: ectoderm on the outside, a thin fibrous layer of mesenchyme in the middle, and endoderm on the inside. The handle of the malleus is embedded in it.'],
    [0.8, 'Links and clinical points', 'The narrow stem of the recess remains as the auditory tube, which is short and nearly horizontal in infants, so infection spreads easily from the throat. The mastoid antrum forms before birth, but most mastoid air cells appear after it. Fixed or malformed ossicles, for example a fixed stapes, cause conductive hearing loss.'],
  ],
  build(S) {
    const g = S.root;
    const mesM = tissue(0xe0a0a0, { fade: true }), cells = dots(g, 260, mesM, (i, t) => { const k = 1 - ss(t, 0.4 + 0.1 * R(i + 9), 0.5 + 0.1 * R(i + 9)), x = lerp(-0.85, 0.95, R(i)), y = lerp(-0.35, 1.35, R(i + 3)); return [V(x, y, -0.35 + 0.35 * (R(i + 5) - 0.5)), 0.065 * k * ss(t, 0.08, 0.16) * ((x / 1.1) ** 2 + ((y - 0.5) / 1) ** 2 < 0.8 ? 1 : 0)]; });
    const enM = tissue(0xe8b840, { op: 0.55, fade: true, side: THREE.DoubleSide, glow: 0xffe0a0 }), ecM = tissue(0x5a88d8, { op: 0.6, fade: true, side: THREE.DoubleSide, glow: 0xb0c8ff });
    const cav = new THREE.Mesh(new THREE.BufferGeometry(), enM), eam = new THREE.Mesh(new THREE.BufferGeometry(), ecM); cav.position.z = -0.25; eam.position.z = -0.1; g.add(cav, eam);
    const cm = [tissue(0xe06a5a, { fade: true }), tissue(0xd8885a, { fade: true }), tissue(0xf0c050, { fade: true })];
    const os = new THREE.Group(); g.add(os);
    os.add(ellip(cm[0], V(-0.32, 0.92, 0.12), [0.16, 0.18, 0.15]), new THREE.Mesh(vtube([V(-0.32, 0.85, 0.12), V(-0.42, 0.5, 0.12), V(-0.5, 0.15, 0.12), V(-0.46, -0.1, 0.12)], (u) => 0.075 - 0.035 * u, { seg: 24, rad: 14 }), cm[0]));
    os.add(ellip(cm[1], V(-0.04, 0.88, 0.1), [0.17, 0.16, 0.14]), new THREE.Mesh(vtube([V(-0.02, 0.8, 0.1), V(0.0, 0.5, 0.1), V(0.03, 0.28, 0.1), V(0.12, 0.22, 0.1)], (u) => 0.075 - 0.03 * u, { seg: 24, rad: 14 }), cm[1]), tube([V(0, 0.92, 0.1), V(0.12, 0.98, -0.05), V(0.2, 1.0, -0.15)], 0.05, cm[1], 10));
    os.add(ellip(cm[2], V(0.18, 0.22, 0.1), [0.06, 0.05, 0.05]), tube([V(0.2, 0.24, 0.1), V(0.4, 0.38, 0.1), V(0.62, 0.35, 0.1)], 0.028, cm[2], 16), tube([V(0.2, 0.2, 0.1), V(0.4, 0.07, 0.1), V(0.62, 0.09, 0.1)], 0.028, cm[2], 16), ellip(cm[2], V(0.65, 0.22, 0.1), [0.035, 0.2, 0.14]));
    const ie = new Blobs(60, tissue(0x9a7ad0, { op: 0.7, fade: true }), 1.2); ie.begin(); ie.add(V(0.0, 0.1, 0), [0.32, 0.42, 0.3], 0x9a7ad0); for (let i = 0; i < 26; i++) { const u = i / 25, a = u * 4.4 * Math.PI, r = 0.34 * (1 - 0.75 * u); ie.add(V(0.12 + r * Math.cos(a), -0.45 + r * Math.sin(a), 0.1 + 0.3 * u), [0.12, 0.12, 0.12], 0x9a7ad0); } ie.end(); ie.mc.position.set(1.05, 0.1, -0.1); g.add(ie.mc); [[0, 0.4], [1.2, 0.38], [0, 0.34]].forEach(([ry, r], i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r * 0.8, 0.045, 10, 40), ie.mc.material); m.position.set(1.15, 0.65, -0.1); m.rotation.set(i === 2 ? 1.4 : 0.2, ry, 0); g.add(m); });
    const lay = [0x5a88d8, 0xf0e0e0, 0xe8b840].map((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 20, 0, Math.PI * 2, 0, 0.85), tissue(c, { op: [0.75, 0.9, 0.75][i], fade: true, side: THREE.DoubleSide })); m.rotation.z = -Math.PI / 2 - 0.35; g.add(m); return m; });
    const fold = [[V(-0.32, 1.05, 0.12), V(-0.36, 1.3, -0.1)], [V(-0.02, 1.0, 0.1), V(0.0, 1.32, -0.1)]].map(p => { const m = tube(p, 0.018, enM, 8); g.add(m); return m; });
    const air = dots(g, 16, tissue(0xf0d890, { op: 0.6, fade: true }), (i, t) => [V(0.1 + 0.5 * (R(i) - 0.5), 1.65 + 0.4 * R(i + 2), -0.6 - 0.3 * R(i + 4)), 0.1 * ss(t, 0.84 + 0.003 * i, 0.88 + 0.003 * i)]);
    S.lab('First cleft: external meatus', V(-1.7, 0.1, 0.15), 0.02, 0.4, [-20, -80]); S.lab('First pouch: tubotympanic recess', V(0.5, -0.6, 0.1), 0.02, 0.4, [50, 50]); S.lab('Inner ear', V(1.15, 0.3, 0.2), 0.03, 0.2, [50, -20]);
    S.lab('Malleus (arch 1)', V(-0.34, 0.92, 0.26), 0.26, 0.6, [-60, -30]); S.lab('Incus (arch 1)', V(0.0, 0.9, 0.24), 0.27, 0.6, [30, -60]); S.lab('Stapes (arch 2)', V(0.42, 0.36, 0.13), 0.28, 0.6, [40, -60]); S.lab('Loose mesenchyme', V(-0.6, 0.2, -0.1), 0.24, 0.4, [-60, 60]);
    S.lab('Tympanic cavity', V(0.15, -0.2, 0.3), 0.48, 1, [60, 60]); S.lab('Folds of endoderm hold the ossicles', V(-0.34, 1.2, 0.0), 0.5, 0.6, [-60, -40]);
    S.lab('Ectoderm (outside)', () => lay[0].position.clone().add(V(0.42, -0.25, 0.3)), 0.66, 0.8, [-110, 60]); S.lab('Fibrous layer', () => lay[1].position.clone().add(V(0.45, 0.12, 0.35)), 0.66, 0.8, [-140, -30]); S.lab('Endoderm (inside)', () => lay[2].position.clone().add(V(0.5, -0.1, 0.4)), 0.66, 0.8, [90, 50]);
    S.lab('Auditory tube', V(1.0, -1.05, -0.05), 0.83, 1, [50, 20]); S.lab('Mastoid antrum and air cells', V(0.1, 1.75, -0.6), 0.86, 1, [-60, -10]); S.lab('Stapes in the oval window', V(0.65, 0.3, 0.2), 0.86, 1, [60, -50]);
    let last = '';
    return (t) => { const a = ss(t, 0.0, 0.16), b = ss(t, 0.4, 0.56), sep = ss(t, 0.62, 0.68) * (1 - ss(t, 0.78, 0.82)), k = [a, b].map(v => v.toFixed(2)).join();
      if (k !== last) { last = k; cav.geometry.dispose(); const tipx = lerp(0.9, -0.35, a);
        cav.geometry = vtube([V(2.2, -1.7, 0), V(1.5, -1.35, 0), V(lerp(1.3, 0.75, a), -0.95, 0), V(lerp(1.0, 0.1, a), lerp(-0.7, 0.1, b * 0.9), 0), V(tipx, lerp(-0.45, 0.65, b), 0), V(tipx - 0.08, lerp(-0.4, 1.0, b), 0)], (u) => u < 0.5 ? 0.17 - 0.05 * Math.sin(u * 6) : lerp(0.17, lerp(0.24, 0.72, b), Math.sin(Math.min(1, (u - 0.5) / 0.3) * Math.PI / 2)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.8) / 0.2) ** 2)), { seg: 70, rad: 32 });
        eam.geometry.dispose(); const ex = lerp(-1.7, -0.85, a); eam.geometry = vtube([V(-2.9, 0.2, 0), V(-2.3, 0.15, 0), V(lerp(-2.0, -1.5, a), 0.1, 0), V(ex, 0.12, 0)], (u) => lerp(0.42, 0.3, Math.min(1, u * 3)) * (1 + 0.35 * b * u) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.93) / 0.07) ** 2)), { seg: 50, rad: 30 }); }
      const o = ss(t, 0.2, 0.32); cm.forEach(m => { setOp(m, o); m.color.setHex(0xa8c4e4).lerp(new THREE.Color([0xe06a5a, 0xd8885a, 0xf0c050][cm.indexOf(m)]), ss(t, 0.28, 0.36)); }); os.visible = o > 0.01; cells.set(t);
      const d = ss(t, 0.56, 0.62); lay.forEach((m, i) => { m.position.set(-1.12 + (i - 1) * (0.05 + 0.16 * sep), 0.1, 0.05); setOp(m.material, d); m.visible = d > 0.01; }); setOp(enM, 1 - 0.45 * b); setOp(ecM, 1 - 0.4 * d); fold.forEach(m => { m.visible = b > 0.8; }); air.set(t); };
  },
};
