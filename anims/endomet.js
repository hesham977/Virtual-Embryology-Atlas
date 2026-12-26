/* ---------- 317. The endometrium through one menstrual cycle */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, ball, ss, setOp, lerp, tissue, win } from '../anim.js?v=e34';
import { R, dots } from './_kit.js?v=e34';
import { matte, holdCam } from './_repro.js?v=e34';

export default {
  id: 'endomet', look: 'real', title: 'The endometrium: menstrual, proliferative and secretory phases', ch: 'General embryology', sys: 'Genital system', dur: 80, poster: 0.72,
  cam: [0, 0.6, 7, 0, 0, 0], view: holdCam([[0, 0.8, 0.8, 7.6, 0, -0.35, 0], [0.24, -0.6, 1.0, 6.4, 0, -0.3, 0], [0.46, 0.7, 0.9, 6.6, 0, -0.1, 0], [0.68, 0.5, 0.9, 7.6, 0, -0.2, 0], [0.9, 0.2, 1.6, 6.4, 0, 0.3, 0], [1, 0.2, 1.7, 6.2, 0, 0.3, 0]]),
  steps: [
    [0, 'Layers of the endometrium', 'This block is cut from the wall of the uterus in the second half of the cycle. At the surface is a thin compact layer, and below it a thick spongy layer full of glands. Together they form the functional layer, which is shed at menstruation. The deep basal layer has its own blood supply; it stays and rebuilds the rest.'],
    [0.24, 'Menstrual phase', 'When the corpus luteum fails, progesterone and oestrogen fall. The spiral arteries contract, the functional layer loses its blood supply, dies and is shed. This takes about five days, with a blood loss of twenty to eighty millilitres. The first day of bleeding is day one of the cycle.'],
    [0.46, 'Proliferative phase', 'Oestrogen from the growing follicles now rebuilds the lining. The surface heals from the stumps of the glands, straight glands grow up, and by day fourteen the endometrium is two to three times thicker. Around ovulation the cervical mucus becomes thin and lets sperm pass.'],
    [0.68, 'Secretory phase', 'After ovulation the corpus luteum makes progesterone. The glands become coiled and pour out glycogen and mucus, the spiral arteries grow almost to the surface, and the stroma swells with fluid. About the sixth day of this phase, day twenty or twenty-one, a blastocyst can implant.'],
    [0.9, 'Pregnancy or a new cycle', 'If a blastocyst implants, its hCG keeps the corpus luteum alive, progesterone stays high, and the endometrium becomes the decidua. If not, the corpus luteum fades after about fourteen days, the hormones fall, and the cycle starts again.'],
  ],
  build(S) {
    const g = S.root, D = 80, W = 4.4, Z = 1.0, Y0 = -1.3, B = 0.45;
    const box = (m, h) => { const o = new THREE.Mesh(new THREE.BoxGeometry(W, h, 2 * Z, 30, 1, 14), m); g.add(o); return o; };
    const myo = box(matte(0xc8645c), 0.6); myo.position.set(0, Y0 - 0.3, 0); [...Array(26)].forEach((_, i) => { const y = Y0 - 0.55 + 0.1 * (i % 6); g.add(tube([V(-W / 2, y, Z + 0.01), V(-0.7, y + 0.05 * Math.sin(i), Z + 0.02), V(0.8, y - 0.05 * Math.sin(i), Z + 0.02), V(W / 2, y, Z + 0.01)], 0.028, matte(i % 2 ? 0xd87a70 : 0xb8544e), 30)); });
    const bas = box(matte(0xd88a90), B); bas.position.set(0, Y0 + B / 2, 0);
    const fuM = tissue(0xf0b0b0, { op: 0.42, fade: true, coat: 0.4 }), coM = tissue(0xf4c8c0, { op: 0.55, fade: true, coat: 0.4 }), fu = box(fuM, 1), co = box(coM, 1), epM = matte(0xe07a88), ep = box(epM, 0.05);
    const GX = [-1.75, -1.05, -0.35, 0.35, 1.05, 1.75], glM = matte(0xe8a0b8), gl = GX.flatMap((x, i) => [0.62, -0.3].map((z, j) => { const m = tube([V(x, 0, z), V(x, 0.1, z)], 0.1, glM, 4); g.add(m); return { m, x: x + 0.18 * j, z, i: i * 2 + j }; }));
    const arM = matte(0xd03038), art = [-1.4, -0.7, 0, 0.7, 1.4].map((x, i) => { const m = tube([V(x, 0, 0), V(x, 0.1, 0)], 0.045, arM, 4); g.add(m, tube([V(x, Y0 - 0.6, 0.45), V(x, Y0 + 0.05, 0.45)], 0.055, arM, 8), tube([V(x, Y0 - 0.02, 0.45), V(x + 0.2, Y0 + 0.2, 0.5), V(x + 0.32, Y0 + 0.36, 0.5)], 0.03, arM, 8)); return { m, x }; });
    const H = (t) => t < 0.24 ? 2.1 : t < 0.46 ? lerp(2.1, 0.02, ss(t, 0.29, 0.41)) : t < 0.68 ? lerp(0.02, 1.35, ss(t, 0.47, 0.62)) : lerp(1.35, 2.1, ss(t, 0.69, 0.79)), coil = (t) => t < 0.46 ? 1 : ss(t, 0.69, 0.8);
    const st = dots(g, 220, matte(0xd88088), (i, t) => { const h = B + H(t), y = Y0 + 0.05 + (h - 0.1) * R(i + 300); return [V((R(i) - 0.5) * (W - 0.2), y, Z * (R(i + 90) < 0.6 ? 1.0 : 2 * R(i + 91) - 1)), [0.035, 0.05, 0.02]]; });
    const deb = dots(g, 46, matte(0xc83a44), (i, t) => { const u = ss(t, 0.27 + 0.1 * R(i), 0.37 + 0.1 * R(i)), s = win(t, 0.27 + 0.1 * R(i), 0.38 + 0.08 * R(i), 0.015); return [V((R(i + 5) - 0.5) * W + 0.6 * u, Y0 + B + 2.0 * (1 - 0.75 * ss(t, 0.29, 0.41)) + 0.9 * u, (R(i + 9) - 0.2) * Z + 0.6 * u), [0.13 * s * (0.5 + R(i)), 0.08 * s, 0.1 * s]]; });
    const gly = dots(g, 60, M(0xffe08a, { em: 0xd0a030, emI: 0.5 }), (i, t) => { const u = (R(i) + t * 7) % 1, q = gl[i % gl.length], top = Y0 + B + H(t); return [V(q.x + 0.07 * Math.sin(i * 2), top - 0.1 + 0.45 * u, q.z + 0.06 * Math.cos(i * 3)), 0.032 * ss(t, 0.76, 0.8) * (1 - ss(t, 0.95, 0.98) * 0.5) * Math.sin(u * Math.PI)]; });
    const bl = new THREE.Group(); g.add(bl); bl.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 24), M(0xf0d0a0, { op: 0.45, fade: true, rough: 0.2 }))); const tr = dots(bl, 70, matte(0xe8b070), (i) => { const y = 1 - 2 * (i + 0.5) / 70, r = Math.sqrt(1 - y * y), a = i * 2.4; return [V(0.3 * r * Math.cos(a), 0.3 * y, 0.3 * r * Math.sin(a)), 0.04]; }); bl.add(ellip(matte(0x5a88e0), V(0, -0.17, 0), [0.14, 0.09, 0.14]));
    const L = (n, f, a, b, o) => S.lab(n, f, a, b, o), top = () => Y0 + B + H(S.t);
    L('Compact layer', () => V(W / 2, top() - 0.18, Z), 0.02, 0.24, [40, -20]); L('Spongy layer', () => V(W / 2, top() - 1.1, Z), 0.03, 0.24, [40, 0]); L('Basal layer: stays', V(W / 2, Y0 + 0.2, Z), 0.03, 0.46, [40, 10]); L('Myometrium', V(W / 2, Y0 - 0.3, Z), 0.03, 0.24, [40, 20]); L('Functional layer: shed', V(-W / 2, 0.1, Z), 0.04, 0.24, [-40, -10]); L('Gland', () => V(GX[0], top() - 0.7, 0.75), 0.05, 0.24, [-90, -60]); L('Spiral artery', () => V(-0.7, top() - 1.0, 0.6), 0.06, 0.24, [-160, 40]);
    L('Functional layer is shed', V(0.6, -0.1, Z), 0.32, 0.46, [60, -90]); L('Spiral arteries contract', V(-0.7, Y0 + 0.4, 0.6), 0.29, 0.46, [-120, -90]);
    L('Straight glands', () => V(GX[1], top() - 0.4, 0.75), 0.54, 0.68, [-120, -50]); L('Surface heals and thickens (oestrogen)', () => V(0.7, top(), 0.8), 0.53, 0.68, [60, -50]); L('Basal layer', V(W / 2, Y0 + 0.2, Z), 0.5, 0.68, [40, 10]);
    L('Coiled glands with glycogen', () => V(GX[5], top() - 0.7, 0.75), 0.76, 0.9, [60, 0]); L('Spiral artery', () => V(-0.7, top() - 0.9, 0.6), 0.77, 0.9, [-170, 20]); L('Blastocyst', () => bl.position, 0.84, 1, [60, -40]); L('Endometrium becomes decidua', () => V(-1.4, top() - 0.3, Z), 0.93, 1, [-70, -70]);
    let k0 = '';
    return (t) => { const h = H(t), c = coil(t), top = Y0 + B + h, k = [h, c].map(v => v.toFixed(3)).join(), ch = Math.min(0.32, h * 0.35), sp = t > 0.24 && t < 0.46 ? 1 - 0.55 * ss(t, 0.25, 0.3) : 1; fu.scale.y = Math.max(0.001, h - ch); fu.position.y = Y0 + B + (h - ch) / 2; co.scale.y = Math.max(0.001, ch); co.position.y = top - ch / 2; fu.visible = co.visible = h > 0.03; ep.position.y = top + 0.02; ep.visible = !(t > 0.3 && t < 0.475);
      if (k !== k0) { k0 = k; gl.forEach(({ m, x, z, i }) => reTube(m, Array.from({ length: 46 }, (_, j) => { const u = j / 45, a = 0.13 * c * Math.sin(Math.PI * Math.min(1, u * 1.1)); return V(x + a * Math.sin(u * 24 + i), Y0 + 0.12 + (top - Y0 - 0.1) * u, z + a * 0.5 * Math.cos(u * 24 + i)); }), 0.075 + 0.035 * c, 110)); }
      art.forEach(({ m, x }, i) => reTube(m, Array.from({ length: 60 }, (_, j) => { const u = j / 59, l = (top - Y0) * lerp(0.6, 0.9, c); return V(x + 0.1 * Math.sin(u * 34 * (0.5 + 0.5 * c)), Y0 + l * u, 0.45 + 0.1 * Math.cos(u * 34 * (0.5 + 0.5 * c))); }), 0.045 * sp * (1 - 0), 150)); setOp(fuM, 1); setOp(coM, 1); st.set(t); deb.set(t); gly.set(t); const b = ss(t, 0.8, 0.89); bl.visible = b > 0.01; bl.position.set(0, lerp(2.2, 1.28 - 0.42 * ss(t, 0.91, 0.98), b), 0.7); bl.scale.setScalar(Math.max(0.001, Math.min(1, b * 3))); };
  },
};
