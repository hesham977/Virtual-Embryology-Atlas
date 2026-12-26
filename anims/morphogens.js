/* ---------- 176. Signalling molecules and morphogen gradients */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e34';
import { dots, skinMat } from './_kit.js?v=e34';

export default {
  id: 'morphogens', look: 'real', title: 'Morphogen gradients: sonic hedgehog in the limb and neural tube', ch: 'General embryology', sys: 'Early development', dur: 44, poster: 0.62,
  cam: [1.0, 3.2, 4.4, 0.4, 0, 0], view: keyCam([[0, 1.0, 3.2, 4.4, 0.4, 0, 0], [0.26, 1.2, 3.0, 3.2, 0.5, 0, -0.3], [0.5, 1.0, 3.4, 3.4, 0.6, 0, 0], [0.71, 1.0, 3.4, 3.6, 0.6, 0, 0], [0.79, -2.9, 0.6, 3.8, -2.9, 0, 0.2], [1, -1.0, 2.6, 6.0, -1.0, 0, 0]]),
  steps: [
    [0, 'Signals between cells', 'Embryonic tissues instruct each other through a small set of signalling pathways used again and again: sonic hedgehog, Wnt, fibroblast growth factors, bone morphogenetic proteins, retinoic acid and Notch.'],
    [0.24, 'A morphogen gradient', 'A morphogen is a signal released from a local source that spreads to form a concentration gradient. Cells read their distance from the source by the dose they receive and switch on different genes at different thresholds.'],
    [0.5, 'The zone of polarising activity', 'In the limb bud, sonic hedgehog from the zone of polarising activity on the posterior border specifies the digits: the little finger, nearest the source, receives the highest dose, and the thumb the lowest. Extra hedgehog on the anterior side causes extra digits, preaxial polydactyly.'],
    [0.74, 'The neural tube', 'In the neural tube, sonic hedgehog from the notochord and floor plate patterns the ventral motor neurons, while BMPs from the roof plate pattern the dorsal sensory neurons. Loss of sonic hedgehog signalling causes holoprosencephaly.'],
  ],
  build(S) {
    const g = S.root, D = 44, SK = new THREE.Color(0xe6b096), BL = new THREE.Color(0x2f8cff), OR = new THREE.Color(0xff8a30);
    const fl = ellip(skinMat(), V(-0.55, 0, 0), [0.45, 1.5, 1.3]); g.add(fl);
    const bg = new THREE.SphereGeometry(1, 64, 40); bg.scale(1.05, 0.26, 0.82); bg.translate(0.35, 0, 0);
    const cols = new Float32Array(bg.attributes.position.count * 3); bg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    const bM = skinMat({ vc: true, c: 0xffffff, bump: 0.05 }), bud = new THREE.Mesh(bg, bM); g.add(bud);
    const paint = (k) => { const p = bg.attributes.position.array, c = new THREE.Color(); for (let i = 0; i < cols.length; i += 3) { const z = p[i + 2], x = p[i]; const sh = k * Math.exp(-(((z - 0.8) / (0.25 + 0.55 * k)) ** 2)) * Math.min(1, Math.max(0, (x + 0.2) / 0.6)); c.copy(SK).lerp(BL, Math.min(1, sh)); cols[i] = c.r; cols[i + 1] = c.g; cols[i + 2] = c.b; } bg.attributes.color.needsUpdate = true; };
    paint(0);
    const zpa = ellip(M(0x40c0ff, { em: 0x2080ff, emI: 0.9, fade: true }), V(0.6, 0.12, 0.72), [0.22, 0.08, 0.1]); g.add(zpa);
    const dcol = [0xf3e3a0, 0xeec488, 0xe6a070, 0xd87860, 0xc85050];
    const dg = dcol.map((c, i) => { const a = -0.55 + i * 0.27; const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.5 - (i === 0 ? 0.15 : 0), 6, 12), M(c, { fade: true, coat: 0.6 })); m.rotation.z = -Math.PI / 2; m.rotation.y = a * 0.8; m.position.set(0.75, 0.2, -0.55 + i * 0.29); g.add(m); return m; });
    const NT = new THREE.Group(); NT.position.set(-2.9, 0, 0.2); g.add(NT);
    const tg = new THREE.TorusGeometry(0.42, 0.2, 24, 64); tg.scale(1, 1.35, 1); const tc = new Float32Array(tg.attributes.position.count * 3); tg.setAttribute('color', new THREE.BufferAttribute(tc, 3));
    { const p = tg.attributes.position.array, c = new THREE.Color(); for (let i = 0; i < tc.length; i += 3) { const y = p[i + 1]; const v = Math.exp(-(((y + 0.8) / 0.45) ** 2)), d = Math.exp(-(((y - 0.8) / 0.45) ** 2)); c.copy(SK).lerp(BL, v).lerp(OR, d); tc[i] = c.r; tc[i + 1] = c.g; tc[i + 2] = c.b; } }
    const ntM = skinMat({ vc: true, c: 0xffffff, fade: true }), nt = new THREE.Mesh(tg, ntM); NT.add(nt);
    const nch = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), M(0x2f8cff, { em: 0x1060d0, emI: 0.6, fade: true })); nch.position.y = -1.05; NT.add(nch);
    const N = 70, cl = dots(g, N, M(0x40c0ff, { em: 0x2080ff, emI: 0.6 }), (i, t) => { const s = t * D, gr = ss(t, 0.24, 0.4), u = (i / N + s * 0.04) % 1, r = gr * u * 1.1; return [V(0.55 + Math.cos(i * 2.4) * r * 0.6, 0.3, 0.72 - Math.abs(Math.sin(i * 1.3)) * r), 0.03 * (1 - u * 0.7) * (1 - 0.7 * ss(t, 0.74, 0.8))]; });
    S.lab('Limb bud', V(1.1, 0.2, 0.0), 0.02, 0.24, [44, -10]);
    S.lab('Zone of polarising activity secretes Shh', () => zpa.position, 0.26, 0.5, [44, -10]);
    S.lab('High Shh: little finger', () => dg[4].position, 0.5, 0.74, [44, 10]);
    S.lab('Low or no Shh: thumb', () => dg[0].position, 0.5, 0.74, [44, -10]);
    S.lab('Floor plate and notochord: Shh (ventral)', V(-2.9, -1.05, 0.4), 0.76, 1, [-44, 10]);
    S.lab('Roof plate: BMP (dorsal)', V(-2.9, 0.85, 0.4), 0.76, 1, [-44, -10]);
    let last = -1;
    return (t) => {
      const k = Math.round(ss(t, 0.24, 0.44) * (1 - 0.5 * ss(t, 0.74, 0.8)) * 20) / 20; if (k !== last) { last = k; paint(k); }
      setOp(zpa.material, ss(t, 0.2, 0.26)); cl.set(t); dg.forEach(m => setOp(m.material, ss(t, 0.5, 0.56))); setOp(ntM, ss(t, 0.74, 0.8)); setOp(nch.material, ss(t, 0.74, 0.8)); NT.visible = t > 0.72;
    };
  },
};
