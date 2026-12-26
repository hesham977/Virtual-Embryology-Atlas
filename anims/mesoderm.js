/* ---------- 303. Partition of the intraembryonic mesoderm (transverse block) */
import * as THREE from 'three';
import { V, M, keyCam, ss, setOp, lerp, slabGeom, stripLoop, Slab, tissue, tube, ellip } from '../anim.js?v=e34';

// The left half is a mirror image: the outline is flipped and re-ordered so that its surfaces still face outward.
class MSlab extends Slab { constructor(m, s) { super(m); this.s = s; } set(loop, a, b) { super.set(this.s > 0 ? loop : loop.map(p => [-p[0], p[1]]).reverse(), a, b); } }

export default {
  id: 'mesoderm', look: 'real', title: 'Partition of the mesoderm: paraxial, intermediate and lateral plate', ch: 'General embryology', sys: 'Early development', dur: 78, poster: 0.55,
  cam: [0, 2.6, 6.4, 0, 0, 0], view: keyCam([[0, 0.8, 3.2, 6.2, 0, 0, 0], [0.2, 0.6, 1.8, 6.2, 0, 0.1, 0], [0.4, 2.4, 1.6, 5.4, 0.6, 0, 0], [0.6, 1.0, 1.4, 5.8, 0.3, 0, 0], [0.8, -0.6, 2.2, 6.2, 0, 0, 0], [1, 0.6, 2.2, 6.4, 0, 0, 0]]),
  steps: [
    [0, 'A sheet between two layers', 'We are looking at a slice across the trilaminar disc in the third week. The ectoderm lies above, the endoderm below, and the notochord marks the midline. Between them the mesoderm has spread out on each side as a loose, continuous sheet of cells.'],
    [0.2, 'Three columns on each side', 'By about day seventeen the sheet begins to divide. The cells next to the midline thicken into the paraxial mesoderm. Lateral to it is a narrow band, the intermediate mesoderm, and the thin outer part is the lateral plate, which continues with the extraembryonic mesoderm covering the amnion and yolk sac.'],
    [0.4, 'The lateral plate splits', 'Small spaces appear in the lateral plate and join together to form the intraembryonic coelom, the future body cavity. The layer that stays with the ectoderm is the somatic, or parietal, mesoderm. The layer that stays with the endoderm is the splanchnic, or visceral, mesoderm.'],
    [0.6, 'What each part forms', 'Paraxial mesoderm forms the somites, which give the vertebrae, ribs, skeletal muscle and dermis of the back. Intermediate mesoderm forms the kidneys, gonads and genital ducts. Lateral plate forms the serous membranes, the limb bones, the smooth muscle of the gut and the heart.'],
    [0.8, 'Why it matters', 'The body cavity is lined by somatic mesoderm outside and splanchnic mesoderm inside, and this explains the parietal and visceral layers of pleura, pericardium and peritoneum. Because kidneys and genital ducts share the intermediate mesoderm, anomalies of the two systems often occur together.'],
  ],
  build(S) {
    const g = S.root, Z = 0.8, sm = [-1, 1];
    const ecM = tissue(0x4f86d8, { glow: 0xb0c8ff }), enM = tissue(0xe8b840, { glow: 0xffe0a0 }), paM = tissue(0xd04a4a), imM = tissue(0xe08a3a), laM = tissue(0xc06a90), spM = tissue(0xa04a80);
    const ec = new Slab(ecM), en = new Slab(enM); g.add(ec.mesh, en.mesh);
    const noto = tube([V(0, -0.1, Z), V(0, -0.1, 0), V(0, -0.1, -Z)], 0.13, tissue(0xc850a0), 12), ncap = ellip(tissue(0xc850a0), V(0, -0.1, Z), [0.13, 0.13, 0.04]); g.add(noto, ncap);
    const col = (m) => sm.map((sd) => { const s = new MSlab(m, sd); g.add(s.mesh); return s; }), pa = col(paM), im = col(imM), so = col(laM), sp = col(spM);
    const line = (x0, x1, f, N = 40) => Array.from({ length: N }, (_, i) => { const x = lerp(x0, x1, i / (N - 1)); return [x, f(x)]; });
    const lens = (x0, x1, h, y) => { const L = []; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, cx = Math.cos(a), sy = Math.sin(a); L.push([(x0 + x1) / 2 + (x1 - x0) / 2 * Math.sign(cx) * Math.abs(cx) ** 0.7, y + h * Math.sign(sy) * Math.abs(sy) ** 0.7]); } return L; };
    [ecM, enM, laM, spM, paM, imM].forEach(m => { m.userData.skin = true; }); let last = '';
    S.lab('Ectoderm', V(-1.7, 0.5, Z), 0.02, 0.4, [-30, -40]); S.lab('Endoderm', V(-1.7, -0.5, Z), 0.02, 0.4, [-30, 40]); S.lab('Notochord', V(0, -0.1, Z + 0.05), 0.02, 0.4, [10, 90]); S.lab('Mesoderm', V(1.4, 0, Z), 0.04, 0.2, [50, -70]); S.lab('Neural groove', V(0, 0.42, Z), 0.24, 0.4, [-10, -70]);
    S.lab('Paraxial mesoderm', V(0.6, 0.02, Z), 0.24, 0.6, [30, -100]); S.lab('Intermediate mesoderm', V(1.22, 0, Z), 0.26, 0.6, [40, 90]); S.lab('Lateral plate', V(2.0, 0, Z), 0.28, 0.42, [30, -50]);
    S.lab('Somatic (parietal) layer', V(2.1, 0.36, Z), 0.48, 0.6, [20, -40]); S.lab('Splanchnic (visceral) layer', V(2.1, -0.36, Z), 0.48, 0.6, [20, 40]); S.lab('Intraembryonic coelom', V(-2.1, 0, Z - 0.1), 0.48, 1, [-10, 90]);
    S.lab('Somites: vertebrae, muscle, dermis', V(0.6, 0.15, Z), 0.64, 0.8, [20, -110]); S.lab('Kidneys, gonads, genital ducts', V(1.22, -0.1, Z), 0.66, 0.8, [30, 100]); S.lab('Limb bones, parietal serosa', V(2.2, 0.36, Z), 0.68, 0.8, [6, -36]); S.lab('Gut wall, heart, visceral serosa', V(2.2, -0.36, Z), 0.68, 0.8, [6, 36]);
    S.lab('Parietal serous membranes', V(2.1, 0.36, Z), 0.84, 1, [20, -40]); S.lab('Visceral serous membranes', V(2.1, -0.36, Z), 0.84, 1, [20, 40]);
    return (t) => { const sq = ss(t, 0.18, 0.3), cl = ss(t, 0.4, 0.52), k = [sq, cl].map(v => v.toFixed(3)).join(); if (k === last) return; last = k;
      const gr = 0.32 * sq, ey = (x) => 0.42 - gr * Math.exp(-(x * x) / 0.05) + 0.14 * sq * Math.exp(-((Math.abs(x) - 0.5) ** 2) / 0.05) + 0.16 * cl * ss(Math.abs(x), 1.3, 1.9), ny = (x) => -0.42 - 0.16 * cl * ss(Math.abs(x), 1.3, 1.9);
      ec.set(stripLoop(line(-2.8, 2.8, ey, 140), -0.06, 0.06), -Z, Z); en.set(stripLoop(line(-2.8, 2.8, ny, 80), -0.05, 0.05), -Z, Z);
      sm.forEach((s, i) => { const q = 0.05 * sq;
        pa[i].set(lens(0.2, 1.02 - q, lerp(0.17, 0.29, sq), lerp(0, 0.02, sq)), -Z, Z); im[i].set(lens(0.95 + q, 1.5 - q, lerp(0.17, 0.2, sq), 0), -Z, Z);
        const sep = 0.38 * cl, a = 0.075, f = (d) => (x) => d * (0.085 + (sep - 0.05 * cl) * ss(x, 1.45, 1.85)); so[i].set(stripLoop(line(1.42 + q, 2.8, f(1)), -a, a), -Z, Z); sp[i].set(stripLoop(line(1.42 + q, 2.8, f(-1)), -a, a), -Z, Z); });
      [paM, imM, laM, spM].forEach((m, i) => m.color.set(0xc85a5a).lerp(new THREE.Color([0xd04a4a, 0xe08a3a, 0xc06a90, 0xa04a80][i]), i === 3 ? cl : sq)); };
  },
};
