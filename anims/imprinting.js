/* ---------- 177. Genomic imprinting: Prader-Willi and Angelman syndromes */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp } from '../anim.js?v=e33';

export default {
  id: 'imprinting', look: 'real', title: 'Genomic imprinting: Prader-Willi and Angelman syndromes', ch: 'Clinical embryology', sys: 'Early development', dur: 44, poster: 0.5,
  cam: [0.4, 0.4, 5.6, 0, 0, 0], view: keyCam([[0, 0.4, 0.4, 5.6, 0, 0, 0], [0.24, 0.4, 0.4, 4.4, 0, 0.3, 0], [0.5, 0.4, 0.4, 4.6, -0.8, 0, 0], [0.74, 0.4, 0.4, 4.6, 0.8, 0, 0], [1, 0.4, 0.4, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'Two copies, not equal', 'For most genes, the copies inherited from mother and father work equally. For a few imprinted genes, the copy from one parent is silenced by methylation of its DNA, set in the egg or sperm, so only the other parent’s copy is active.'],
    [0.24, 'Why it matters for development', 'Imprinting explains why a human embryo needs both a maternal and a paternal genome. An embryo with only paternal chromosomes forms a complete hydatidiform mole, with placenta but no embryo; with only maternal chromosomes it forms an ovarian teratoma.'],
    [0.5, 'Prader-Willi syndrome', 'On chromosome 15, region q11 to q13, some genes are active only on the paternal copy. Loss of the paternal region, by deletion or by inheriting both copies from the mother, causes Prader-Willi syndrome: neonatal hypotonia and feeding difficulty, then insatiable appetite and obesity, short stature, small hands and hypogonadism.'],
    [0.74, 'Angelman syndrome', 'In the same region the UBE3A gene is active only on the maternal copy in neurons. Loss of the maternal region causes Angelman syndrome: severe learning disability, absent speech, seizures, ataxia and a happy disposition with frequent laughter. Assisted reproduction carries a slightly higher risk of some imprinting disorders.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const chr = (x, c) => { const grp = new THREE.Group(); grp.position.x = x; g.add(grp); const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.2, 8, 16), M(c, { bump: 0.4, coat: 0.5 })); grp.add(arm); return grp; };
    const pat = chr(-0.7, 0x6a8ae0), mat = chr(0.7, 0xe07a9a);
    const reg = (grp, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.45, 20), M(c, { em: c, emI: 0.5, fade: true })); m.position.y = 0.5; grp.add(m); return m; };
    const pr = reg(pat, 0x40ff80), mr = reg(mat, 0xffd040);
    const meP = [...Array(4)].map((_, i) => { const m = ellip(M(0x303030, { fade: true }), V(0.26, 0.35 + i * 0.1, 0), [0.04, 0.04, 0.04]); mat.add(m); return m; });
    const meM = [...Array(4)].map((_, i) => { const m = ellip(M(0x303030, { fade: true }), V(-0.26, 0.35 + i * 0.1, 0), [0.04, 0.04, 0.04]); pat.add(m); return m; });
    S.lab('Paternal chromosome 15', V(-0.7, -1.4, 0.3), 0.02, 1, [-44, 10]);
    S.lab('Maternal chromosome 15', V(0.7, -1.4, 0.3), 0.02, 1, [44, 10]);
    S.lab('Methylated on the maternal copy', V(0.95, 0.5, 0.1), 0.06, 0.24, [44, -10]);
    S.lab('Paternal region lost: Prader-Willi', V(-0.7, 0.5, 0.3), 0.52, 0.74, [-44, -10]);
    S.lab('Maternal region lost: Angelman', V(0.7, 0.5, 0.3), 0.76, 1, [44, -10]);
    return (t) => {
      setOp(pr.material, 1 - win(t, 0.5, 0.74)); setOp(mr.material, 1 - win(t, 0.74, 1));
      meP.forEach(m => setOp(m.material, ss(t, 0.06, 0.12) * (1 - win(t, 0.74, 1)))); meM.forEach(m => { m.visible = false; });   // only the maternal imprinting centre is methylated
      pr.scale.y = 1 - 0.95 * win(t, 0.5, 0.74); mr.scale.y = 1 - 0.95 * win(t, 0.74, 1);
    };
  },
};
