/* ---------- 20. Genital system */
import * as THREE from 'three';
import { $, C, Flow, M, V, ball, ellip, keyCam, lerp, mixC, reTube, setOp, ss, tube, tubeG, win } from '../anim.js?v=e21';

export default {
  id: 'genital', look: 'real', title: 'Genital system: indifferent gonad to testis or ovary', ch: 'Systemic embryology', dur: 54, poster: 0.7,
  cam: [0.6, 0.4, 6.4, 0, -0.3, 0], view: keyCam([[0, 0.6, 0.4, 6.4, 0, -0.5, 0.3], [0.14, 1.4, 0.6, 6.0, 0, -0.2, 0], [0.34, 0.2, 0.6, 6.6, 0, -0.3, 0], [0.42, 0.2, 0.8, 10.2, 0, -0.5, 0], [0.56, -1.4, 0.4, 7.4, -2.2, -0.5, 0], [0.7, 1.4, 0.4, 7.4, 2.2, -0.5, 0], [0.78, -1.6, -0.4, 7.0, -2.3, -1.2, 0], [0.9, 0.4, 0.6, 10.6, 0, -0.8, 0], [1, 0.6, 0.8, 10.6, 0, -0.7, 0]]),
  steps: [
    [0, 'Primordial germ cells (weeks 4–6)', 'Germ cells first appear in the wall of the yolk sac. They migrate along the dorsal mesentery of the hindgut into the genital ridges, which form medial to the mesonephros.'],
    [0.14, 'The indifferent stage', 'Until about week 7 male and female embryos look the same. Each has a pair of indifferent gonads and two pairs of ducts: the mesonephric, or Wolffian, ducts, and the paramesonephric, or Müllerian, ducts, which cross in front of them and fuse in the midline before reaching the urogenital sinus.'],
    [0.34, 'Sex determination', 'In an XY embryo the SRY gene on the Y chromosome turns the gonad into a testis. Without SRY, in an XX embryo, the gonad becomes an ovary. From here on, hormones from the testis decide the fate of the ducts.'],
    [0.44, 'Male: testis and ducts', 'Sertoli cells secrete anti-Müllerian hormone, so the paramesonephric ducts regress. Leydig cells secrete testosterone, which keeps the mesonephric duct: it forms the epididymis, ductus deferens, seminal vesicle and ejaculatory duct. Dihydrotestosterone shapes the prostate and external genitalia.'],
    [0.6, 'Female: ovary and Müllerian ducts', 'Without testosterone the mesonephric ducts regress, leaving small remnants such as Gartner cysts. The unfused cranial parts of the paramesonephric ducts become the uterine tubes; the fused caudal parts become the uterus and upper vagina. The lower vagina comes from the urogenital sinus.'],
    [0.76, 'Descent of the testis', 'Guided by the gubernaculum, the testis descends from the posterior abdominal wall through the inguinal canal and reaches the scrotum by about birth, bringing its duct and vessels with it. The ovary descends only into the pelvis.'],
    [0.9, 'Clinical correlations', 'An undescended testis, cryptorchidism, raises the risk of infertility and cancer. Incomplete fusion of the paramesonephric ducts gives a bicornuate or double uterus. In androgen insensitivity syndrome an XY individual has testes and female external genitalia, but no uterus, because AMH still acts.'],
  ],
  build(S) {
    const g = S.root, D = 54, SINUS = V(0, -1.85, 0.3);
    const WOLF = 0xd25a5a, MUL = 0x9b6fd0;
    const mkSys = (male) => {
      const G = new THREE.Group(); g.add(G); const mats = [];
      const MM = (c, o = {}) => { const m = M(c, { fade: true, ...o }); mats.push(m); return m; };
      const sinus = ellip(MM(0xf2be45), SINUS, [0.6, 0.3, 0.35]); G.add(sinus);
      const sides = [-1, 1].map(s => {
        const gon = ellip(MM(0xf4e1a8), V(s * 0.8, 0.7, 0), [0.2, 0.4, 0.2]); G.add(gon);
        const meso = ellip(MM(0xe0524c, { op: 0.3 }), V(s * 1.2, 0.5, -0.05), [0.24, 1.0, 0.22]); G.add(meso);
        const wol = new THREE.Mesh(new THREE.BufferGeometry(), MM(WOLF)); G.add(wol);
        const mul = new THREE.Mesh(new THREE.BufferGeometry(), MM(MUL)); G.add(mul);
        const fun = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 20, 1, true).rotateZ(s * Math.PI / 2), MM(MUL, { side: THREE.DoubleSide })); G.add(fun);
        const epi = new THREE.Mesh(new THREE.TorusKnotGeometry(0.11, 0.035, 64, 8, 2, 5), MM(0x4f7fd8)); G.add(epi);
        const sv = ellip(MM(0xe8b0d0), V(s * 0.38, -1.45, 0.05), [0.09, 0.22, 0.09]); G.add(sv);
        const gub = new THREE.Mesh(new THREE.BufferGeometry(), MM(0xc8b0a0)); G.add(gub);
        return { s, gon, meso, wol, mul, fun, epi, sv, gub };
      });
      const uterus = ellip(MM(0xd8607a), V(0, -0.95, 0.35), [0.4, 0.55, 0.32]); G.add(uterus);
      const vag = new THREE.Mesh(tubeG([V(0, -1.2, 0.35), V(0, -1.55, 0.35), V(0, -1.75, 0.33)], 0.1, 10), MM(0xe58aa0)); G.add(vag);
      const pro = ellip(MM(0xe0a060), V(0, -1.62, 0.28), [0.32, 0.18, 0.3]); G.add(pro);
      return { G, mats, sides, uterus, vag, pro, sinus, male };
    };
    const Ms = mkSys(true), Fs = mkSys(false);
    const ys = ball(0.5, M(C.yolk, { fade: true }), V(0, -2.9, 1.7)); g.add(ys);
    const pgc = [-1, 1].map(s => new Flow(g, [V(0, -2.55, 1.45), V(0, -2.1, 0.6), V(0, -1.3, -0.35), V(s * 0.35, -0.2, -0.3), V(s * 0.8, 0.6, 0)], 14, 0x37b877, 0.05, 0.35));
    const wolPts = (s, d) => {
      const a = [V(s * 1.15, 1.25, 0.05), V(s * 1.22, 0.3, 0.08), V(s * 1.18, -0.6, 0.12), V(s * 0.6, -1.5, 0.15), V(s * 0.18, -1.75, 0.25)];
      const b = [V(s * 0.95, -2.55, 0.62), V(s * 1.05, -1.6, 0.6), V(s * 1.05, -0.8, 0.15), V(s * 0.6, -1.4, 0.15), V(s * 0.18, -1.75, 0.25)];
      return a.map((p, i) => p.lerp(b[i], d));
    };
    const mulPts = (s, f) => {
      const a = [V(s * 1.45, 1.35, 0.18), V(s * 1.45, 0.2, 0.22), V(s * 1.3, -0.55, 0.3), V(s * 0.5, -1.05, 0.38), V(s * 0.06, -1.25, 0.38), V(0, -1.65, 0.36)];
      const b = [V(s * 1.42, -0.05, 0.3), V(s * 1.1, -0.3, 0.32), V(s * 0.7, -0.5, 0.35), V(s * 0.35, -0.68, 0.36), V(s * 0.1, -0.78, 0.36), V(0, -0.9, 0.36)];
      return a.map((p, i) => p.lerp(b[i], f));
    };
    const L = (sys, side, k) => () => sys.sides[side === -1 ? 0 : 1][k].getWorldPosition(V());
    S.lab('Yolk sac', () => ys.position.clone().add(V(0.4, 0, 0)), 0, 0.16, [30, 20]);
    S.lab('Primordial germ cells', V(0.05, -1.6, 0.0), 0.02, 0.16, [36, 26]);
    S.lab('Genital ridge (indifferent gonad)', L(Ms, 1, 'gon'), 0.04, 0.36, [-30, -34]);
    S.lab('Mesonephros', L(Ms, -1, 'meso'), 0.1, 0.36, [-36, -24]);
    S.lab('Mesonephric (Wolffian) duct', () => Ms.G.localToWorld(V(-1.22, 0.0, 0.08)), 0.14, 0.36, [-40, 20]);
    S.lab('Paramesonephric (Müllerian) duct', () => Ms.G.localToWorld(V(1.45, 0.2, 0.22)), 0.16, 0.36, [36, -10]);
    S.lab('Urogenital sinus', () => Ms.G.localToWorld(SINUS.clone().add(V(0.4, -0.1, 0.2))), 0.16, 0.4, [30, 26]);
    S.lab('Male (XY): SRY → testis', () => Ms.G.localToWorld(V(0, 1.25, 0)), 0.38, 1, [0, -30]);
    S.lab('Female (XX): no SRY → ovary', () => Fs.G.localToWorld(V(0, 1.25, 0)), 0.38, 1, [0, -30]);
    S.lab('Testis', L(Ms, 1, 'gon'), 0.42, 1, [36, -10]);
    S.lab('Müllerian ducts regress (AMH)', () => Ms.G.localToWorld(V(1.4, 0.2, 0.22)), 0.44, 0.56, [36, 10]);
    S.lab('Epididymis', L(Ms, -1, 'epi'), 0.5, 1, [-40, -10]);
    S.lab('Ductus deferens', () => Ms.G.localToWorld(wolPts(-1, ss(S.t, 0.76, 0.9))[2]), 0.52, 1, [-40, 10]);
    S.lab('Seminal vesicle', L(Ms, -1, 'sv'), 0.54, 1, [-40, 24]);
    S.lab('Prostate', () => Ms.pro.getWorldPosition(V()), 0.56, 1, [30, 30]);
    S.lab('Ovary', L(Fs, 1, 'gon'), 0.56, 1, [36, -10]);
    S.lab('Wolffian ducts regress', () => Fs.G.localToWorld(V(-1.22, 0.3, 0.08)), 0.6, 0.72, [-40, -10]);
    S.lab('Uterine tube', () => Fs.G.localToWorld(mulPts(1, 1)[1]), 0.64, 1, [36, -20]);
    S.lab('Uterus', () => Fs.uterus.getWorldPosition(V()), 0.66, 1, [36, 10]);
    S.lab('Vagina', () => Fs.G.localToWorld(V(0, -1.55, 0.45)), 0.68, 1, [36, 20]);
    S.lab('Gubernaculum', () => Ms.G.localToWorld(V(0.95, -1.9, 0.5)), 0.74, 0.9, [36, 20]);
    S.lab('Testis in the scrotum', L(Ms, -1, 'gon'), 0.86, 1, [-40, 20]);
    let lastKey = '';
    return (t) => {
      const sec = t * D, split = ss(t, 0.36, 0.46), mk = ss(t, 0.42, 0.56), fk = ss(t, 0.58, 0.74), dsc = ss(t, 0.76, 0.9);
      Ms.G.position.x = -2.3 * split; Fs.G.position.x = 2.3 * split;
      Fs.mats.forEach(m => setOp(m, ss(t, 0.34, 0.4)));
      Fs.G.visible = t > 0.34;
      setOp(ys.material, 1 - ss(t, 0.14, 0.2)); pgc.forEach(f => f.update(sec, win(t, 0.02, 0.16)));
      const key = `${mk.toFixed(2)}|${fk.toFixed(2)}|${dsc.toFixed(3)}|${t > 0.34}`;
      for (const sys of [Ms, Fs]) {
        const male = sys.male, kk = male ? mk : fk;
        for (const sd of sys.sides) {
          const { s } = sd;
          const gp = male ? V(s * 0.8, 0.7, 0).lerp(V(s * 0.95, -2.55, 0.62), dsc) : V(s * 0.8, 0.7, 0).lerp(V(s * 1.15, -0.2, 0.15), fk);
          sd.gon.position.copy(gp);
          sd.gon.scale.set(lerp(0.2, male ? 0.26 : 0.22, kk), lerp(0.4, male ? 0.4 : 0.3, kk), lerp(0.2, 0.24, kk));
          sd.gon.material.color.set(mixC(0xf4e1a8, male ? 0xeadfc8 : 0xf3b8c4, kk));
          setOp(sd.meso.material, (1 - ss(t, 0.34, 0.5)) * (male || t > 0.34 ? 1 : 1));
          if (key !== lastKey) {
            const wr = male ? lerp(0.05, 0.065, kk) : 0.05 * (1 - kk);
            const wp = wolPts(s, male ? dsc : 0); wp[0] = male ? gp.clone().add(V(s * 0.12, 0.25, 0.05)) : wp[0];
            reTube(sd.wol, wp, wr, 40);
            const mr = male ? 0.045 * (1 - kk) : lerp(0.045, 0.07, kk);
            reTube(sd.mul, mulPts(s, male ? 0 : fk), mr, 40);
          }
          sd.wol.material.color.set(male ? mixC(WOLF, 0x4f7fd8, kk) : WOLF);
          setOp(sd.wol.material, male ? 1 : 1 - ss(t, 0.62, 0.7)); setOp(sd.mul.material, male ? 1 - ss(t, 0.46, 0.54) : 1);
          const fp = mulPts(s, male ? 0 : fk)[0]; sd.fun.position.copy(fp).add(V(s * 0.06, 0.05, 0)); sd.fun.scale.setScalar(male ? (1 - mk) * 0.6 + 0.001 : lerp(0.6, 1.1, fk)); setOp(sd.fun.material, male ? 1 - ss(t, 0.46, 0.54) : 1);
          sd.epi.visible = male && t > 0.46; sd.epi.position.copy(gp).add(V(s * 0.24, 0.12, 0.05)); sd.epi.scale.setScalar(ss(t, 0.46, 0.54) + 0.001);
          sd.sv.visible = male && t > 0.5; sd.sv.scale.set(0.09, 0.22 * ss(t, 0.5, 0.58) + 0.001, 0.09);
          sd.gub.visible = male && t > 0.72 && t < 0.92;
          if (sd.gub.visible) reTube(sd.gub, [gp.clone().add(V(0, -0.35, 0)), V(s * 0.98, -2.9, 0.65)], 0.03 * (1 - ss(t, 0.86, 0.92)) + 0.002, 8);
        }
        sys.uterus.visible = !male && t > 0.6; sys.uterus.scale.set(0.4 * ss(t, 0.62, 0.74) + 0.001, 0.55 * ss(t, 0.62, 0.74) + 0.001, 0.32 * ss(t, 0.62, 0.74) + 0.001);
        sys.vag.visible = !male && t > 0.64; setOp(sys.vag.material, ss(t, 0.64, 0.72));
        sys.pro.visible = male && t > 0.54; setOp(sys.pro.material, ss(t, 0.54, 0.6));
      }
      lastKey = key;
    };
  },
};
