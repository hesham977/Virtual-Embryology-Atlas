/* ---------- 244. Development of the nails */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e16';

export default {
  id: 'nails', look: 'real', title: 'Development of the nails', ch: 'Systemic embryology', sys: 'Skin and integument', dur: 44, poster: 0.62,
  cam: [2.0, 2.4, 3.6, 0.2, 0.2, 0], view: keyCam([[0, 2.0, 2.4, 3.6, 0.2, 0.2, 0], [0.24, 1.4, 2.0, 2.4, 0.4, 0.3, 0], [0.5, 0.4, 0.8, 3.0, 0.4, 0.2, 0], [0.74, 2.0, 2.4, 3.6, 0.2, 0.2, 0], [1, 2.0, 2.4, 3.6, 0.2, 0.2, 0]]),
  steps: [
    [0, 'The nail field', 'Nails begin around the tenth week as a thickened area of epidermis, the primary nail field, on the dorsal surface at the tip of each digit. It forms first at the tip and then migrates onto the dorsum of the digit.'],
    [0.24, 'Nail folds and matrix', 'The epidermis surrounding the field folds in, forming the lateral nail folds and the proximal nail fold. Beneath the proximal fold, cells of the nail matrix begin to proliferate and keratinise.'],
    [0.5, 'The nail plate grows', 'From about the fourteenth week the matrix produces a hard plate of keratin that slides forward over the nail bed. The thin covering of epidermis over the plate, the eponychium, regresses except at its base, where it remains as the cuticle.'],
    [0.74, 'A sign of maturity', 'Fingernails reach the fingertips at about 32 weeks and toenails at about 36 weeks, so nails that do not reach the tips suggest prematurity. Absent or small nails occur in nail-patella syndrome, caused by LMX1B mutations, together with small kneecaps and kidney disease, and in ectodermal dysplasias and fetal exposure to warfarin or anticonvulsants.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const skM = M(0xe0b098, { bump: 0.5 }), fg = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 2.4, 16, 32), skM); fg.rotation.z = Math.PI / 2; fg.position.set(-0.4, 0, 0); g.add(fg);
    const nfM = M(0xd89a88, { bump: 0.5, fade: true }), nf = ellip(nfM, V(0.75, 0.36, 0), [0.45, 0.05, 0.28]); g.add(nf);
    const pfM = M(0xd09080, { bump: 0.6, fade: true }), pf = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 24, Math.PI), pfM); pf.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); pf.position.set(0.25, 0.38, 0); g.add(pf);
    const npM = M(0xf4e4dc, { coat: 1, coatR: 0.1, rough: 0.25, fade: true, op: 0.92 }), np = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 0.5), npM); g.add(np);
    S.lab('Primary nail field', () => nf.position, 0.02, 0.24, [44, -10]);
    S.lab('Proximal nail fold and matrix', () => pf.position, 0.24, 0.5, [-44, -10]);
    S.lab('Nail plate grows over the nail bed', () => np.position, 0.5, 0.74, [44, -10]);
    S.lab('Reaches the fingertip at about 32 weeks', V(1.2, 0.4, 0), 0.76, 1, [44, -10]);
    return (t) => {
      const mg = ss(t, 0.08, 0.24); nf.position.x = lerp(1.15, 0.75, mg); setOp(nfM, ss(t, 0.0, 0.08) * (1 - ss(t, 0.5, 0.6)));
      setOp(pfM, ss(t, 0.24, 0.34)); const L = 0.95 * ss(t, 0.46, 0.84);
      np.visible = L > 0.01; np.scale.set(L, 1, 1); np.position.set(0.25 + L / 2, 0.42, 0); setOp(npM, 0.92);
    };
  },
};
