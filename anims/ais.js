/* ---------- 221. Androgen insensitivity syndrome */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Flow } from '../anim.js?v=e26';

export default {
  id: 'ais', look: 'real', title: 'Androgen insensitivity syndrome', ch: 'Clinical embryology', sys: 'Genital system', dur: 44, poster: 0.55,
  cam: [0.44, -0.22, 7.7, 0.0, -0.8, 0.0], view: keyCam([[0.0, 0.44, -0.22, 7.7, 0.0, -0.8, 0.0], [0.24, 1.76, 0.22, 5.5, 0.6, -0.4, 0.0], [0.5, 0.22, -1.32, 5.94, 0.0, -1.4, 0.0], [0.74, 0.44, -0.22, 7.26, 0.0, -0.8, 0.0], [1.0, 0.44, -0.22, 7.7, 0.0, -0.8, 0.0]]),
  steps: [
    [0, 'Testes form normally', 'In a 46,XY fetus the SRY gene turns the gonads into testes. Sertoli cells secrete anti-Müllerian hormone, and Leydig cells secrete testosterone, which is converted to dihydrotestosterone in the genital tissues.'],
    [0.24, 'Hormones without a receptor', 'Testosterone and dihydrotestosterone act through the androgen receptor, encoded on the X chromosome. In complete androgen insensitivity the receptor does not work, so the tissues cannot respond although hormone levels are normal or high.'],
    [0.5, 'What develops', 'Without androgen action the mesonephric ducts regress and the external genitalia develop as female. Anti-Müllerian hormone still works, so the paramesonephric ducts also regress: there is no uterus or fallopian tubes, and the vagina is short and blind-ending.'],
    [0.74, 'Presentation', 'Girls with complete insensitivity may present with an inguinal hernia containing a testis, or at puberty with primary amenorrhoea and normal breast development, from oestrogen made from testosterone, but scant pubic and axillary hair. Partial forms cause ambiguous genitalia. Care involves psychological support and decisions on the timing of gonadectomy.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const tsM = M(0xe8d8c8, { bump: 0.5 }), ts = [-1, 1].map(s => { const m = ellip(tsM, V(s * 1.3, 1.2, 0), [0.32, 0.45, 0.3]); g.add(m); return m; });
    const wM = M(0x80b0e0, { bump: 0.3, fade: true }), wd = [-1, 1].map(s => { const m = tube([V(s * 1.15, 0.8, 0), V(s * 0.8, -0.4, 0.05), V(s * 0.25, -1.4, 0.1)], 0.06, wM, 24); g.add(m); return m; });
    const mM = M(0xe0a0c0, { bump: 0.3, fade: true }), md = [-1, 1].map(s => { const m = tube([V(s * 1.55, 0.9, 0.2), V(s * 1.0, -0.4, 0.25), V(s * 0.12, -1.3, 0.25)], 0.06, mM, 24); g.add(m); return m; });
    const gtM = M(0xd8a090, { bump: 0.5 }), gt = ellip(gtM, V(0, -2.2, 0.4), [0.22, 0.32, 0.22]); g.add(gt);
    const lbM = M(0xd09080, { bump: 0.5 }), lb = [-1, 1].map(s => { const m = ellip(lbM, V(s * 0.38, -2.5, 0.3), [0.16, 0.38, 0.16]); g.add(m); return m; });
    const vgM = M(0xc87878, { bump: 0.4, fade: true }), vg = tube([V(0, -2.6, 0.2), V(0, -2.1, 0.15), V(0, -1.7, 0.15)], 0.08, vgM, 10); g.add(vg);
    const T = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 0.7, -0.4, 0.3), V(0, -2.1, 0.45)], 12, 0xf0c040, 0.045, 0.7));
    const A = [-1, 1].map(s => new Flow(g, [V(s * 1.3, 1.2, 0), V(s * 1.4, 0.6, 0.25), V(s * 1.1, -0.3, 0.3)], 8, 0x60c0ff, 0.045, 0.6));
    const rcM = M(0x40d060, { em: 0x20a040, emI: 0.6, fade: true }), rc = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 30), rcM); rc.position.set(0, -2.2, 0.45); g.add(rc);
    const xM = M(0xff4040, { em: 0xc02020, emI: 0.8, fade: true }), xs = [0.785, -0.785].map(a => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), xM); m.rotation.z = a; m.position.set(0, -2.2, 0.75); g.add(m); return m; });
    S.lab('Testes', () => ts[1].position, 0.02, 0.5, [44, -10]);
    S.lab('Testosterone', V(0.7, -0.4, 0.3), 0.06, 0.3, [44, 10]);
    S.lab('Anti-Müllerian hormone', V(-1.4, 0.6, 0.25), 0.06, 0.3, [-44, -10]);
    S.lab('Androgen receptor does not work', () => rc.position, 0.26, 0.5, [44, 10]);
    S.lab('Mesonephric and paramesonephric ducts both regress', V(-0.8, -0.4, 0.1), 0.52, 0.74, [-44, -10]);
    S.lab('Female external genitalia, short blind vagina', () => gt.position, 0.55, 1, [44, -10]);
    S.lab('Testis may lie in the groin', () => ts[0].position, 0.76, 1, [-44, -10]);
    return (t) => {
      const s = t * D, rg = ss(t, 0.5, 0.64); setOp(wM, 1 - rg); setOp(mM, 1 - ss(t, 0.3, 0.5));
      T.forEach(f => f.update(s, win(t, 0.04, 0.6))); A.forEach(f => f.update(s, win(t, 0.04, 0.5)));
      setOp(rcM, win(t, 0.02, 0.5)); setOp(xM, win(t, 0.3, 0.5));
      gt.scale.set(0.22, 0.32 - 0.12 * rg, 0.22); setOp(vgM, ss(t, 0.56, 0.66));
      ts[0].position.set(-1.3 + 0.5 * ss(t, 0.76, 0.86), 1.2 - 2.4 * ss(t, 0.76, 0.86), 0.2 * ss(t, 0.76, 0.86));
    };
  },
};
