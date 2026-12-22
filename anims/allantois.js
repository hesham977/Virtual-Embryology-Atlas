/* ---------- 270. The allantois and its fate */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e22';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e22';

export default {
  id: 'allantois', look: 'real', title: 'The allantois and its fate', ch: 'General embryology', sys: 'Placenta and membranes', dur: 44, poster: 0.6,
  cam: [2.6, 0.6, 5.4, 0, 0, 0], view: keyCam([[0, 2.6, 0.6, 5.4, 0, 0, 0], [0.24, 2.2, 0.4, 3.8, 0.2, -0.4, 0], [0.5, 2.6, 0.6, 4.6, 0, -0.2, 0], [0.74, 2.6, 0.2, 4.8, 0, -0.6, 0], [1, 2.6, 0.6, 5.4, 0, 0, 0]]),
  steps: [
    [0, 'A small diverticulum', 'Around day 16, the allantois appears as a small finger-like outpouching from the caudal wall of the yolk sac, extending into the connecting stalk. In humans it stays small, unlike in reptiles and birds, where it stores waste and helps with gas exchange.'],
    [0.24, 'It guides the umbilical vessels', 'Blood vessels form in the mesoderm around the allantois. These allantoic vessels become the umbilical arteries and vein, linking the embryo to the placenta, which is the allantois\' most important role in humans. Its wall also contributes to early blood formation.'],
    [0.5, 'Taken into the embryo', 'When the embryo folds, the base of the allantois is drawn into the body and connects to the cloaca and then the developing bladder. The part between the bladder and the umbilicus narrows into a tube, the urachus.'],
    [0.74, 'Remnants in the adult', 'The urachus becomes a fibrous cord, the median umbilical ligament, running up from the bladder apex to the umbilicus. Failure to close produces a patent urachus leaking urine at the umbilicus, a urachal cyst or sinus, or a bladder diverticulum.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const ysM = M(0xf0d080, { bump: 0.4, op: 0.8, fade: true }), ys = ellip(ysM, V(0, -0.6, 0), [0.7, 0.7, 0.7]); g.add(ys);
    const emM = skinMat({ c: 0xf0c8b0, fade: true }), em = ellip(emM, V(0, 0.4, 0), [1.0, 0.25, 0.5]); g.add(em);
    const csM = M(0xe8d8c8, { bump: 0.4, op: 0.7, fade: true }), cs = tube([V(-1.0, 0.4, 0), V(-1.8, 0.6, 0), V(-2.6, 0.8, 0)], 0.25, csM, 16); g.add(cs);
    const alM = M(0xf0c060, { em: 0x906020, emI: 0.3, fade: true }), al = tube([V(-0.55, -0.2, 0), V(-1.2, 0.35, 0), V(-2.2, 0.7, 0)], 0.06, alM, 30); g.add(al);
    const vaM = M(0xc02030, { fade: true }), va = [-0.12, 0.12].map(z => { const m = tube([V(-0.6, 0.3, z), V(-1.6, 0.55, z), V(-2.6, 0.8, z)], 0.04, vaM, 16); g.add(m); return m; });
    // later: the folded embryo with the bladder, urachus and umbilical arteries inside it
    const late = new THREE.Group(); g.add(late);
    const bdM = skinMat({ c: 0xf0c8b0, op: 0.22, fade: true }), bd = ellip(bdM, V(0, -0.35, 0), [0.95, 1.75, 0.8]); late.add(bd);
    const ucM = M(0xe8d8c8, { bump: 0.4, op: 0.55, fade: true }), uc = tube([V(0, -0.45, 0.76), V(0.1, -0.45, 1.2), V(0.5, -0.7, 1.7)], 0.2, ucM, 20); late.add(uc);
    const blM = M(0xd69a8c, { bump: 0.5, fade: true }), bl = ellip(blM, V(0, -1.45, 0.25), [0.36, 0.34, 0.28]); late.add(bl);
    const urM = M(0xe8d0a0, { fade: true }), ur = tube([V(0, -1.15, 0.36), V(0, -0.85, 0.55), V(0, -0.45, 0.78)], 0.055, urM, 20); late.add(ur);
    const uaM = M(0xc02030, { fade: true }); [-1, 1].forEach(sd => late.add(tube([V(sd * 0.35, -1.0, -0.35), V(sd * 0.46, -1.5, 0.0), V(sd * 0.36, -1.1, 0.42), V(sd * 0.1, -0.47, 0.76), V(sd * 0.08 + 0.1, -0.45, 1.2)], 0.035, uaM, 30)));
    S.lab('Allantois from the yolk sac into the connecting stalk', V(-1.2, 0.35, 0), 0.02, 0.24, [44, -10]);
    S.lab('Umbilical vessels form along it', V(-1.6, 0.55, 0.12), 0.24, 0.5, [44, 10]);
    S.lab('Connects to the bladder', () => bl.position, 0.5, 0.74, [44, 10]);
    S.lab('Urachus: median umbilical ligament', V(0, -0.82, 0.6), 0.6, 1, [44, -10]);
    return (t) => {
      grow(al, ss(t, 0.02, 0.2)); const f = ss(t, 0.46, 0.6), e = 1 - ss(t, 0.46, 0.54); setOp(vaM, ss(t, 0.24, 0.32) * e); va.forEach(m => grow(m, ss(t, 0.24, 0.44)));
      setOp(ysM, 0.8 * e); [emM, csM, alM].forEach(m => setOp(m, e)); late.visible = f > 0.01; setOp(bdM, f); setOp(ucM, f); setOp(uaM, f); setOp(blM, f); setOp(urM, f); urM.color.set(t > 0.76 ? 0xf0f0e0 : 0xe8d0a0); ur.scale.set(1, 1, 1);
    };
  },
};
