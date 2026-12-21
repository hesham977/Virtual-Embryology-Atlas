/* ---------- 265. Development of the prostate and the male urethra */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e16';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e16';

export default {
  id: 'prostate', look: 'real', title: 'Development of the prostate and the male urethra', ch: 'Systemic embryology', sys: 'Genital system', dur: 44, poster: 0.6,
  cam: [2.6, 0.4, 5.0, 0, -0.4, 0], view: keyCam([[0, 2.6, 0.4, 5.0, 0, -0.4, 0], [0.24, 2.2, 0.2, 3.4, 0, -0.6, 0], [0.5, 0.6, 2.6, 3.4, 0, -0.6, 0], [0.74, 2.6, 0.0, 4.6, 0, -0.6, 0], [1, 2.6, 0.4, 5.0, 0, -0.4, 0]]),
  steps: [
    [0, 'The urogenital sinus', 'The cloaca is divided by the urorectal septum, and its front part, the urogenital sinus, forms the bladder and urethra. In the male, the pelvic part of the sinus becomes the prostatic and membranous urethra, and the ejaculatory ducts from the mesonephric ducts open into it.'],
    [0.24, 'Buds driven by DHT', 'From about the tenth week, dihydrotestosterone, made from testosterone by 5-alpha-reductase in the surrounding mesenchyme, induces solid buds to grow out from the endoderm of the urethra. The mesenchyme carries the androgen receptor and instructs the epithelium.'],
    [0.5, 'Glands, stroma and muscle', 'The buds branch and canalise into the prostatic glands, and the mesenchyme forms the smooth muscle and fibrous stroma. Similar buds below form the bulbourethral glands. In the female the equivalent buds form the urethral and paraurethral glands of Skene.'],
    [0.74, 'Clinical relevance', 'Without DHT action, as in 5-alpha-reductase deficiency, the prostate stays small. The zones laid down in development matter later: benign prostatic hyperplasia arises in the transition zone around the urethra, compressing it, while most carcinomas arise in the peripheral zone, which is why they can be felt on rectal examination. Drugs that block 5-alpha-reductase shrink the gland.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const blM = M(0xd69a8c, { bump: 0.5, op: 0.7, fade: true }), bl = ellip(blM, V(0, 1.2, 0), [0.8, 0.7, 0.65]); g.add(bl);
    const urM = M(0xe8c0b0, { bump: 0.4, op: 0.85, fade: true }), ur = tube([V(0, 0.5, 0), V(0, -0.8, 0.05), V(0, -2.0, 0.3), V(0, -2.8, 1.0)], 0.1, urM, 40); g.add(ur);
    const ej = [-1, 1].map(s => { const m = tube([V(s * 0.6, 0.6, -0.6), V(s * 0.25, -0.2, -0.3), V(0.0, -0.5, -0.05)], 0.035, M(0x80b0e0, {}), 16); g.add(m); return m; });
    const bdM = M(0xf0c890, { em: 0x906020, emI: 0.2 }), N = 22;
    const buds = [...Array(N)].map((_, i) => { const a = (i / N) * Math.PI * 2, y = -0.2 - 0.6 * R(i), m = tube([V(0, y, 0), V(0.25 * Math.cos(a), y - 0.05, 0.25 * Math.sin(a)), V(0.5 * Math.cos(a + 0.3), y - 0.12, 0.5 * Math.sin(a + 0.3))], 0.035, bdM, 10); g.add(m); return m; });
    const prM = M(0xd8a070, { bump: 0.8, op: 0.45, fade: true }), pr = ellip(prM, V(0, -0.5, 0), [0.62, 0.5, 0.55]); g.add(pr);
    const tzM = M(0xf0a060, { em: 0x804020, emI: 0.3, fade: true }), tz = ellip(tzM, V(0, -0.4, 0), [0.25, 0.3, 0.25]); g.add(tz);
    const bu = [-1, 1].map(s => { const m = ellip(M(0xf0c890, { bump: 0.5, fade: true }), V(s * 0.25, -1.6, 0.15), [0.08, 0.08, 0.08]); g.add(m); return m; });
    const dht = dots(g, 30, M(0xffe060, { em: 0xc0a020, emI: 0.6 }), (i, t) => { const a = R(i) * 6.28, r = 0.9 - 0.5 * (((i / 30) + t * 3) % 1); return [V(r * Math.cos(a), -0.5 + 0.4 * (R(i + 3) - 0.5), r * Math.sin(a)), 0.03 * win(t, 0.24, 0.5)]; });
    S.lab('Urogenital sinus: prostatic urethra', V(0, -0.9, 0.12), 0.02, 0.24, [44, 10]);
    S.lab('DHT in the mesenchyme drives budding', V(0.8, -0.5, 0.2), 0.24, 0.5, [44, -10]);
    S.lab('Branching prostatic glands', V(0.45, -0.6, 0.2), 0.5, 0.74, [44, -10]);
    S.lab('Bulbourethral glands', () => bu[1].position, 0.52, 0.74, [44, 10]);
    S.lab('Transition zone: site of benign hyperplasia', () => tz.position, 0.76, 1, [-44, -10]);
    return (t) => {
      const b = ss(t, 0.26, 0.5); buds.forEach((m, i) => grow(m, ss(t, 0.26 + 0.008 * i, 0.46 + 0.008 * i))); dht.set(t);
      setOp(prM, 0.45 * ss(t, 0.5, 0.62)); bu.forEach(m => setOp(m.material, ss(t, 0.52, 0.6))); setOp(tzM, ss(t, 0.76, 0.82)); tz.scale.set(0.25, 0.3, 0.25).multiplyScalar(1 + 0.6 * ss(t, 0.8, 0.95)); setOp(blM, 0.7); setOp(urM, 0.85);
    };
  },
};
