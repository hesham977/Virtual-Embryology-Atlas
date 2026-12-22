/* ---------- 267. Swyer syndrome: 46,XY complete gonadal dysgenesis */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e20';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e20';

export default {
  id: 'swyer', look: 'real', title: 'Swyer syndrome: 46,XY complete gonadal dysgenesis', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.6,
  cam: [0.44, -0.75, 7.6, 0.0, -1.05, 0.0], view: keyCam([[0.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0], [0.24, 1.6, -0.15, 5.4, 0.6, -0.55, 0.0], [0.5, 0.3, -1.75, 5.8, 0.0, -1.75, 0.0], [0.74, 0.44, -0.75, 7.2, 0.0, -1.05, 0.0], [1.0, 0.44, -0.75, 7.6, 0.0, -1.05, 0.0]]),
  steps: [
    [0, 'SRY tips the gonad toward a testis', 'The gonad starts out bipotential. In an XY embryo, SRY on the Y chromosome switches on SOX9 in supporting cells around the sixth week, which makes them Sertoli cells and the gonad a testis.'],
    [0.24, 'The switch fails', 'In Swyer syndrome, about 15 percent from SRY mutations and others from genes such as MAP3K1 and NR5A1, the gonads never become testes. They are left as streaks of fibrous tissue that make neither testosterone nor anti-Müllerian hormone.'],
    [0.5, 'Female development by default', 'Without anti-Müllerian hormone the paramesonephric ducts form a uterus, tubes and upper vagina; without testosterone the mesonephric ducts regress and the external genitalia are female. The person is a 46,XY woman with a normal uterus.'],
    [0.74, 'Presentation and care', 'It usually presents at adolescence with absent puberty and primary amenorrhoea, with high gonadotrophins. The streak gonads carry a high risk of gonadoblastoma and dysgerminoma, so they are removed. Oestrogen and progesterone induce puberty, and pregnancy is possible with a donated egg because the uterus is normal.'],
  ],
  build(S) {
    const g = S.root, D = 44, gM = M(0xe8d8c8, { bump: 0.5 });
    const ts = [-1, 1].map(s => { const m = ellip(gM, V(s * 1.3, 1.2, 0), [0.32, 0.45, 0.3]); g.add(m); return m; });
    const wM = M(0x80b0e0, { bump: 0.3, fade: true }), wd = [-1, 1].map(s => { const m = tube([V(s * 1.15, 0.8, 0), V(s * 0.8, -0.4, 0.05), V(s * 0.25, -1.4, 0.1)], 0.06, wM, 24); g.add(m); return m; });
    const mM = M(0xe0a0c0, { bump: 0.3, fade: true }), md = [-1, 1].map(s => { const m = tube([V(s * 1.55, 0.9, 0.2), V(s * 1.0, -0.4, 0.25), V(s * 0.12, -1.3, 0.25)], 0.06, mM, 24); g.add(m); return m; });
    const utM = M(0xd88a8a, { bump: 0.5, fade: true }), ut = ellip(utM, V(0, -1.0, 0.25), [0.32, 0.4, 0.22]); g.add(ut);
    const gtM = skinMat({ c: 0xd8a090 }), gt = ellip(gtM, V(0, -2.2, 0.4), [0.18, 0.24, 0.18]); g.add(gt);
    const lb = [-1, 1].map(s => { const m = ellip(skinMat({ c: 0xd09080 }), V(s * 0.36, -2.45, 0.3), [0.15, 0.36, 0.16]); g.add(m); return m; });

    const sxM = M(0x40d080, { em: 0x20a050, emI: 0.6, fade: true }), sx = ts.map(m => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 8, 30), sxM); r.position.copy(m.position); g.add(r); return r; });
    const xM = M(0xff4040, { em: 0xc02020, emI: 0.8, fade: true }), xs = ts.map(m => [0.785, -0.785].map(a => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.05), xM); b.rotation.z = a; b.position.copy(m.position).add(V(0, 0, 0.35)); g.add(b); return b; })).flat();
    S.lab('Bipotential gonad: SRY should make a testis', () => ts[1].position, 0.02, 0.24, [44, -10]);
    S.lab('Streak gonads: no hormones', () => ts[1].position, 0.26, 0.5, [44, -10]);
    S.lab('Uterus and tubes form', () => ut.position, 0.5, 0.74, [44, -10]);
    S.lab('Female external genitalia', () => gt.position, 0.52, 0.74, [44, 10]);
    S.lab('Streak gonads removed: tumour risk', () => ts[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      const st = ss(t, 0.26, 0.4); setOp(sxM, win(t, 0.02, 0.3)); setOp(xM, win(t, 0.22, 0.4));
      ts.forEach(m => m.scale.set(0.32 * (1 - 0.6 * st), 0.45 * (1 + 0.3 * st), 0.3 * (1 - 0.7 * st))); gM.color.set(st > 0.5 ? 0xd8c8b0 : 0xe8d8c8);
      setOp(wM, 1 - ss(t, 0.46, 0.6)); setOp(mM, 1); setOp(utM, ss(t, 0.46, 0.58)); ts.forEach(m => m.visible = !(t > 0.86));
    };
  },
};
