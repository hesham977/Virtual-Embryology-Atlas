/* ---------- 268. 5-alpha-reductase deficiency */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e65';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e65';

export default {
  id: 'srd5a2', look: 'real', title: '5-alpha-reductase deficiency', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.6,
  cam: [0.44, -0.75, 7.6, 0.0, -1.05, 0.0], view: keyCam([[0.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0], [0.24, 1.6, -0.15, 5.4, 0.6, -0.55, 0.0], [0.5, 0.3, -1.75, 5.8, 0.0, -1.75, 0.0], [0.74, 0.44, -0.75, 7.2, 0.0, -1.05, 0.0], [1.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0]]),
  steps: [
    [0, 'Two androgens, two jobs', 'Testosterone itself maintains the mesonephric ducts, forming the epididymis, ductus deferens and seminal vesicles. But the external genitalia and prostate respond to dihydrotestosterone, a stronger androgen made from testosterone by the enzyme 5-alpha-reductase type 2 in those tissues.'],
    [0.24, 'No conversion to DHT', 'In 5-alpha-reductase type 2 deficiency, an autosomal recessive condition caused by SRD5A2 mutations, a 46,XY fetus with normal testes cannot make enough dihydrotestosterone in the genital tissues. Anti-Müllerian hormone acts normally, so there is no uterus.'],
    [0.5, 'Undervirilised at birth', 'The internal ducts are male, but the external genitalia are poorly masculinised: a small phallus, perineoscrotal hypospadias, a bifid scrotum and a blind vaginal pouch, and the prostate stays small. Many babies appear female at birth.'],
    [0.74, 'Virilisation at puberty', 'At puberty the large rise in testosterone, partly acting through the androgen receptor directly and partly converted by the type 1 enzyme, causes marked virilisation: the phallus grows, the voice deepens and muscles develop, while facial hair stays sparse. In some communities with many cases, people who were raised as girls have changed to a male gender identity at puberty.'],
  ],
  build(S) {
    const g = S.root, D = 44, gM = M(0xe8d8c8, { bump: 0.5 });
    const ts = [-1, 1].map(s => { const m = ellip(gM, V(s * 1.3, 1.2, 0), [0.32, 0.45, 0.3]); g.add(m); return m; });
    const wM = M(0x80b0e0, { bump: 0.3, fade: true }), wd = [-1, 1].map(s => { const m = tube([V(s * 1.15, 0.8, 0), V(s * 0.8, -0.4, 0.05), V(s * 0.25, -1.4, 0.1)], 0.06, wM, 24); g.add(m); return m; });
    const mM = M(0xe0a0c0, { bump: 0.3, fade: true }), md = [-1, 1].map(s => { const m = tube([V(s * 1.55, 0.9, 0.2), V(s * 1.0, -0.4, 0.25), V(s * 0.12, -1.3, 0.25)], 0.06, mM, 24); g.add(m); return m; });
    const utM = M(0xd88a8a, { bump: 0.5, fade: true }), ut = ellip(utM, V(0, -1.0, 0.25), [0.32, 0.4, 0.22]); g.add(ut);
    const gtM = skinMat({ c: 0xd8a090 }), gt = ellip(gtM, V(0, -2.2, 0.4), [0.18, 0.24, 0.18]); g.add(gt);
    const lb = [-1, 1].map(s => { const m = ellip(skinMat({ c: 0xd09080 }), V(s * 0.36, -2.45, 0.3), [0.15, 0.36, 0.16]); g.add(m); return m; });

    const T = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 0.8, -0.4, 0.15), V(s * 0.3, -1.4, 0.2)], 12, 0xf0c040, 0.045, 0.6));
    const T2 = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 0.7, -0.6, 0.4), V(0, -2.0, 0.5)], 12, 0xf0c040, 0.045, 0.6));
    const dM = M(0xff7040, { em: 0xe04020, emI: 0.7, fade: true }), dht = dots(g, 20, dM, (i, t) => { const a = R(i) * 6.28; return [V(0.35 * Math.cos(a), -2.2 + 0.3 * Math.sin(a), 0.4 + 0.2 * Math.sin(a * 2)), 0.04 * (win(t, 0.02, 0.24) + ss(t, 0.8, 0.88) * 0.6)]; });
    S.lab('Testosterone keeps the mesonephric ducts', V(0.8, -0.4, 0.15), 0.02, 0.5, [44, -10]);
    S.lab('DHT needed by the genital tubercle', () => gt.position, 0.02, 0.24, [44, 10]);
    S.lab('Little DHT: undervirilised external genitalia', () => gt.position, 0.26, 0.74, [44, 10]);
    S.lab('Virilisation at puberty', () => gt.position, 0.78, 1, [44, 10]);
    return (t) => {
      const s = t * D; T.forEach(f => f.update(s, 0.9)); T2.forEach(f => f.update(s, 0.9)); setOp(mM, 1 - ss(t, 0.1, 0.24)); setOp(wM, 1); setOp(utM, 0); dht.set(t);
      const v = ss(t, 0.8, 0.94); gt.scale.set(0.18 + 0.06 * v, 0.24 + 0.24 * v, 0.18 + 0.05 * v); lb.forEach((m, i) => m.position.x = (i ? 1 : -1) * (0.36 - 0.12 * v));
    };
  },
};
