/* ---------- 78. Sutures, fontanelles and craniosynostosis */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win } from '../anim.js?v=e16';

export default {
  id: 'cranio', look: 'real', title: 'Skull sutures, fontanelles and craniosynostosis', ch: 'Clinical embryology', sys: 'Musculoskeletal system', dur: 46, poster: 0.42,
  cam: [0, 7.2, 1.6, 0, 0, 0], view: keyCam([[0, 0.4, 7.2, 1.6, 0, 0, 0], [0.2, 3.6, 5.0, 3.0, 0, 0, 0], [0.4, 0.2, 7.0, 1.4, 0, 0, 0], [0.6, 0.4, 6.8, 2.4, 0, 0, 0], [0.8, 0.2, 7.0, 1.8, 0, 0, 0], [1, 0.4, 7.2, 1.6, 0, 0, 0]]),
  steps: [
    [0, 'A skull of separate plates', 'The flat bones of the vault form by intramembranous ossification in mesenchyme around the brain, partly from neural crest. At birth they are separated by fibrous sutures and larger soft areas, the fontanelles, so the skull can mould during delivery and expand as the brain grows.'],
    [0.2, 'Fontanelles', 'The anterior fontanelle, where the frontal and parietal bones meet, closes by about the middle of the second year; the posterior fontanelle closes within the first few months. A bulging fontanelle suggests raised intracranial pressure, a sunken one dehydration.'],
    [0.4, 'Sagittal synostosis', 'In craniosynostosis a suture closes too early, and the skull can no longer grow perpendicular to it, so it grows more in other directions. Premature closure of the sagittal suture, the commonest type, gives a long, narrow head: scaphocephaly.'],
    [0.6, 'Coronal and metopic synostosis', 'Closure of both coronal sutures gives a short, broad head, brachycephaly; one coronal suture gives an asymmetrical skull, plagiocephaly. Early closure of the metopic suture gives a triangular forehead, trigonocephaly.'],
    [0.8, 'Causes and treatment', 'Many cases are isolated, but some are part of syndromes with mutations in fibroblast growth factor receptor genes, such as Crouzon and Apert syndromes. Surgery reshapes the skull to allow the brain to grow and to prevent raised intracranial pressure.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const bM = M(0xeadfcf, { bump: 0.6, rough: 0.55, coat: 0.3 });
    const mk = (a, b) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24, a, b, 0, Math.PI / 2), bM); g.add(m); return m; };
    // plates: frontal L/R (front), parietal L/R, occipital
    const fL = mk(Math.PI * 0.5, Math.PI * 0.45), fR = mk(Math.PI * 0.05, Math.PI * 0.45), pL = mk(Math.PI * 1.0, Math.PI * 0.45), pR = mk(Math.PI * 1.55, Math.PI * 0.45);
    const plates = [fL, fR, pL, pR];
    const brain = ellip(M(0xe6c4b8, { bump: 0.7, op: 0.85 }), V(0, -0.05, 0), [1.6, 1.0, 1.9]); g.add(brain);
    const afM = M(0xd8a090, { fade: true, bump: 0.3 }), af = ellip(afM, V(0, 1.02, 0.35), [0.32, 0.03, 0.4]); g.add(af);
    const pfM = M(0xd8a090, { fade: true, bump: 0.3 }), pf = ellip(pfM, V(0, 0.95, -1.55), [0.18, 0.03, 0.15]); g.add(pf);
    const fsM = M(0xff6a4a, { em: 0xff4a2a, emI: 0.6, fade: true }), fs = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 2.6), fsM); fs.position.set(0, 1.04, -0.3); g.add(fs);
    const fcM = M(0xff6a4a, { em: 0xff4a2a, emI: 0.6, fade: true }), fc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.06), fcM); fc.position.set(0, 1.0, 0.3); g.add(fc);
    S.lab('Frontal bones', V(0.6, 0.9, 1.2), 0.0, 0.2, [44, -10]);
    S.lab('Parietal bones', V(0.8, 0.9, -0.6), 0.0, 0.2, [44, 10]);
    S.lab('Anterior fontanelle', V(0, 1.05, 0.35), 0.18, 0.4, [-44, -10]);
    S.lab('Posterior fontanelle', V(0, 0.98, -1.55), 0.2, 0.4, [-44, 10]);
    S.lab('Fused sagittal suture', V(0, 1.06, -0.3), 0.42, 0.6, [44, 0]);
    S.lab('Long, narrow head', V(0.6, 0.6, -1.8), 0.46, 0.6, [44, 10]);
    S.lab('Fused coronal sutures: short, broad head', V(0.9, 1.0, 0.3), 0.62, 0.8, [44, -10]);
    return (t) => {
      const sag = win(t, 0.4, 0.6, 0.04), cor = win(t, 0.6, 0.8, 0.04), open = 1 - ss(t, 0.84, 0.95) * 0.0;
      const sx = 1.55 * (1 - 0.18 * sag + 0.18 * cor), sz = 1.85 * (1 + 0.2 * sag - 0.18 * cor), sy = 1.25;
      const gap = 0.07 * open;
      fL.position.set(gap, 0, gap); fR.position.set(-gap, 0, gap); pL.position.set(gap * (1 - sag), 0, -gap * (1 - cor)); pR.position.set(-gap * (1 - sag), 0, -gap * (1 - cor));
      plates.forEach(p => p.scale.set(sx, sy, sz));
      brain.scale.set(sx * 0.97, 1.0, sz * 0.97);
      setOp(afM, 1 - 0.6 * ss(t, 0.3, 0.38)); setOp(pfM, 1 - ss(t, 0.3, 0.38)); setOp(fsM, sag); setOp(fcM, cor);
    };
  },
};
