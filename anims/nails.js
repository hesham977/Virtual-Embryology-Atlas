/* ---------- 244. Development of the nails */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp, Blobs } from '../anim.js?v=e17';
import { skinMat } from './_kit.js?v=e17';

export default {
  id: 'nails', look: 'real', title: 'Development of the nails', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [1.6, 2.0, 3.0, 0.5, 0.2, 0], view: keyCam([[0, 1.6, 2.0, 3.0, 0.5, 0.2, 0], [0.24, 1.2, 1.8, 2.2, 0.5, 0.25, 0], [0.5, 0.6, 1.4, 2.6, 0.6, 0.2, 0], [0.74, 2.6, 1.6, 2.0, 0.7, 0.2, 0], [1, 1.6, 2.0, 3.0, 0.5, 0.2, 0]]),
  steps: [
    [0, 'The nail field', 'Nails begin around the tenth week as a thickened area of epidermis, the primary nail field, on the dorsal surface at the tip of each digit. It forms first at the tip and then migrates onto the dorsum of the digit.'],
    [0.24, 'Nail folds and matrix', 'The epidermis surrounding the field folds in, forming the lateral nail folds and the proximal nail fold. Beneath the proximal fold, cells of the nail matrix begin to proliferate and keratinise.'],
    [0.5, 'The nail plate grows', 'From about the fourteenth week the matrix produces a hard plate of keratin that slides forward over the nail bed. The thin covering of epidermis over the plate, the eponychium, regresses except at its base, where it remains as the cuticle.'],
    [0.74, 'A sign of maturity', 'Fingernails reach the fingertips at about 32 weeks and toenails at about 36 weeks, so nails that do not reach the tips suggest prematurity. Absent or small nails occur in nail-patella syndrome, caused by LMX1B mutations, together with small kneecaps and kidney disease, and in ectodermal dysplasias and fetal exposure to warfarin or anticonvulsants.'],
  ],
  build(S) {
    const g = S.root;
    const skM = skinMat({ c: 0xffffff, vc: true, bump: 0.1 }), F = new Blobs(80, skM, 2.4); g.add(F.mc);
    F.begin();
    for (let i = 0; i <= 26; i++) { const x = -2.2 + 3.2 * i / 26, r = 0.42 - 0.08 * (i / 26); F.add(V(x, 0, 0), [r * 0.9, r, r], 0xd38c72); }
    F.add(V(0.85, -0.12, 0), [0.4, 0.3, 0.34], 0xd8907a); F.add(V(1.02, 0.02, 0), [0.24, 0.28, 0.3], 0xd38c72);
    [-0.7, -1.7].forEach(x => F.add(V(x, 0.05, 0), [0.14, 0.42, 0.44], 0xcc8670));
    F.end();
    const nfM = M(0xd8907e, { bump: 0.4, fade: true }), nf = ellip(nfM, V(0.75, 0.44, 0), [0.4, 0.03, 0.26]); g.add(nf);
    const pfM = skinMat({ c: 0xd8968a, fade: true }), pf = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.055, 10, 32, Math.PI), pfM); pf.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); pf.position.set(0.22, 0.43, 0); pf.scale.set(1, 1, 0.6); g.add(pf);
    const mxM = M(0xf0a0a0, { em: 0xc04050, emI: 0.4, fade: true }), mx = ellip(mxM, V(0.12, 0.33, 0), [0.12, 0.04, 0.22]); g.add(mx);
    const shell = (r, w, th) => { const ge = new THREE.CylinderGeometry(r, r, 1, 40, 1, true, -th / 2, th); ge.rotateZ(Math.PI / 2); ge.translate(0.5, 0, 0); return ge; };
    const npM = M(0xeeb8b0, { coat: 0.8, coatR: 0.15, rough: 0.2, op: 0.78, fade: true, side: THREE.DoubleSide }), np = new THREE.Mesh(shell(0.36, 0.5, 1.45), npM); np.position.set(0.24, 0.11, 0); np.rotation.x = 0; g.add(np);
    np.rotation.set(0, 0, 0); np.geometry.rotateX(-Math.PI / 2);
    const luM = M(0xfff6f0, { op: 0.75, fade: true, rough: 0.3 }), lu = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32, 0, Math.PI), luM); lu.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); lu.position.set(0.25, 0.485, 0); g.add(lu);
    S.lab('Primary nail field', () => nf.position, 0.02, 0.24, [44, -10]);
    S.lab('Proximal nail fold and matrix', () => pf.position, 0.24, 0.5, [-44, -10]);
    S.lab('Nail plate grows over the nail bed', () => np.position.clone().add(V(np.scale.x * 0.5, 0.31, 0)), 0.5, 0.74, [44, -10]);
    S.lab('Reaches the fingertip at about 32 weeks', V(1.2, 0.45, 0), 0.76, 1, [44, -10]);
    return (t) => {
      const mg = ss(t, 0.08, 0.24); nf.position.x = lerp(1.15, 0.75, mg); setOp(nfM, ss(t, 0.0, 0.08) * (1 - ss(t, 0.5, 0.6)));
      setOp(pfM, ss(t, 0.24, 0.34)); setOp(mxM, win(t, 0.26, 0.6)); const L = 0.98 * ss(t, 0.46, 0.84);
      np.visible = L > 0.01; np.scale.set(Math.max(0.001, L), 1, 1); setOp(npM, 0.78); setOp(luM, 0.75 * ss(t, 0.6, 0.7));
    };
  },
};
