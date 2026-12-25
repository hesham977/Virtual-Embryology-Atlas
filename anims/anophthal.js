/* ---------- 156. Anophthalmia and microphthalmia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e25';
import { face, skinMat } from './_kit.js?v=e25';

export default {
  id: 'anophthal', look: 'real', title: 'Anophthalmia, microphthalmia and cyclopia', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.5,
  cam: [0.4, 0.4, 5.0, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.4, 5.0, 0, 0.2, 0], [0.24, 1.2, 0.5, 3.4, 0.3, 0.3, 0.2], [0.5, -0.4, 0.5, 3.8, -0.1, 0.3, 0], [0.74, 0.2, 0.5, 4.0, 0, 0.35, 0], [1, 0.4, 0.4, 5.0, 0, 0.2, 0]]),
  steps: [
    [0, 'The optic vesicles', 'The eyes begin in week 4 as optic grooves in the forebrain that bulge out as optic vesicles. Each vesicle induces a lens placode in the overlying ectoderm and folds into a two-layered optic cup.'],
    [0.24, 'Microphthalmia', 'If the vesicle grows poorly, the eye is small, microphthalmia, often with coloboma, cataract or retinal defects. Causes include intrauterine infections such as rubella and toxoplasmosis, and genes such as SOX2 and PAX6.'],
    [0.5, 'Anophthalmia', 'If the optic vesicle fails to form at all, there is no eye: anophthalmia. The eyelids form but the orbit is small. Implants and conformers are used to support growth of the orbit and face.'],
    [0.74, 'Cyclopia', 'The eye fields begin as a single field in the forebrain that is split in two by signals, especially sonic hedgehog, from the prechordal plate. If this fails, as in severe holoprosencephaly, a single median eye forms, with a tube-like nose above it.'],
  ],
  build(S) {
    const g = S.root;
    const F = face(g, {}); F.G.scale.setScalar(1.35); F.G.position.y = -0.05;
    const W = (o) => o.getWorldPosition(V());
    const lidM = skinMat({ fade: true }), lid = ellip(lidM, V(), [0.085, 0.06, 0.03]); F.eyes[0].add(lid); lid.position.z = 0.03;
    const cy = F.eyes[0].clone(true); cy.traverse(o => { if (o.material) o.material = o.material.clone(); }); F.G.add(cy); cy.remove(cy.children[cy.children.length - 1]);
    const cyMats = []; cy.traverse(o => { if (o.material) { o.material.transparent = true; cyMats.push(o.material); } });
    const prM = skinMat({ fade: true }), pro = tube([V(0, 0.48, 0.86), V(0, 0.62, 1.0), V(0, 0.66, 1.12)], 0.07, prM, 10); F.G.add(pro);
    S.lab('Normal eye', () => W(F.eyes[1]), 0.02, 0.24, [44, -10]);
    S.lab('Small eye: microphthalmia', () => W(F.eyes[1]), 0.26, 0.5, [44, -10]);
    S.lab('No eye: anophthalmia', () => W(F.eyes[0]), 0.52, 0.74, [-44, -10]);
    S.lab('Single median eye', () => W(cy), 0.76, 1, [44, 10]);
    S.lab('Proboscis', () => F.G.localToWorld(V(0, 0.66, 1.12)), 0.78, 1, [44, -10]);
    const ez = F.eyes[1].position.z; const this_b = { v: '1' };
    return (t) => {
      const mi = ss(t, 0.24, 0.34), an = ss(t, 0.5, 0.58), c = ss(t, 0.74, 0.82);
      F.eyes[1].scale.setScalar(1 - 0.45 * mi); F.eyes[1].position.z = ez + 0.024 * mi; F.eyes[1].visible = c < 0.5;
      F.eyes[0].children.slice(0, 2).forEach(o => o.scale.multiplyScalar(1)); F.eyes[0].children[1].visible = an < 0.5; F.eyes[0].children[0].scale.set(0.075 * (1 - 0.8 * an) + 0.001, 0.055 * (1 - 0.8 * an) + 0.001, 0.05);
      setOp(lidM, an); F.eyes[0].visible = c < 0.5;
      cy.position.set(0, F.eyes[1].position.y - 0.02, F.eyes[1].position.z + 0.12); cy.scale.setScalar(1.35); cy.visible = c > 0.02; cyMats.forEach(m => { m.opacity = c; });
      setOp(prM, c); F.nose.visible = c < 0.5; const bk = c > 0.5 ? '0' : '1'; if (bk !== this_b.v) { this_b.v = bk; F.set({ bridge: c > 0.5 ? 0 : 1 }); }
    };
  },
};
