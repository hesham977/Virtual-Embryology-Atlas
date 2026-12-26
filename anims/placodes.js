/* ---------- 275. The ectodermal placodes */
import * as THREE from 'three';
import { V, M, ellip, tube, reTube, keyCam, ss, win, setOp, lerp, Flow, crv, RBC } from '../anim.js?v=e29';
import { R, grow, dots, face, torso, torsoPt, torsoR, skinMat } from './_kit.js?v=e29';

export default {
  id: 'placodes', look: 'real', title: 'The ectodermal placodes', ch: 'General embryology', sys: 'Nervous system', dur: 44, poster: 0.6,
  cam: [0.4, 0.6, 4.6, 0, 0.2, 0], view: keyCam([[0, 0.4, 0.6, 4.6, 0, 0.2, 0], [0.24, 2.6, 0.6, 2.8, 0.4, 0.2, 0], [0.5, 0.4, 0.6, 3.6, 0, 0.2, 0], [0.74, 1.6, 1.2, 3.6, 0, 0.4, 0], [1, 0.4, 0.6, 4.6, 0, 0.2, 0]]),
  steps: [
    [0, 'Thickenings of the surface ectoderm', 'Placodes are local thickenings of the head ectoderm that arise from a band around the anterior neural plate, the pre-placodal region. Together with the neural crest they build the sense organs and cranial sensory ganglia.'],
    [0.24, 'The otic placode', 'Beside the hindbrain the otic placode invaginates to form the otic pit and then the otic vesicle, which becomes the whole membranous inner ear and the neurons of the vestibulocochlear ganglion.'],
    [0.5, 'Lens and nasal placodes', 'Where the optic vesicle touches the surface, the lens placode forms and sinks in as the lens vesicle. On the front of the head the nasal placodes deepen into nasal pits, whose lining becomes the olfactory epithelium; neurons that produce GnRH also migrate from here into the brain.'],
    [0.74, 'Epibranchial placodes and disorders', 'Epibranchial placodes above the pharyngeal clefts give the sensory neurons of the facial, glossopharyngeal and vagus ganglia that carry taste and visceral sensation. Placode defects explain conditions such as Kallmann syndrome, aniridia with PAX6, and the hearing loss of branchio-oto-renal syndrome.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const hd = ellip(skinMat({ c: 0xf0c8b0, fade: true }), V(0, 0.2, 0), [1.0, 0.9, 0.95]); g.add(hd);
    const nb = tube([V(0, 1.2, -0.4), V(0, 0.4, -0.75), V(0, -0.8, -0.8)], 0.22, M(0xe0c8b8, { bump: 0.4 }), 20); g.add(nb);
    const mk = (pos0, col, nrm) => { const c = V(0, 0.2, 0), d = pos0.clone().sub(c), k = 1.01 / Math.sqrt((d.x / 1.0) ** 2 + (d.y / 0.9) ** 2 + (d.z / 0.95) ** 2), pos = c.clone().add(d.multiplyScalar(k)); const G = new THREE.Group(); G.position.copy(pos); G.lookAt(pos.clone().add(nrm)); g.add(G); const m = M(col, { em: col, emI: 0.35, fade: true }); const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 24), m); disc.rotation.x = Math.PI / 2; G.add(disc); const ves = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), m); G.add(ves); return { G, disc, ves, m }; };
    const ot = [-1, 1].map(s => mk(V(s * 0.92, 0.0, -0.2), 0x60c0ff, V(s, 0, -0.2))), ln = [-1, 1].map(s => mk(V(s * 0.55, 0.35, 0.72), 0xf0d040, V(s * 0.6, 0.3, 1))), ns = [-1, 1].map(s => mk(V(s * 0.25, 0.0, 0.9), 0x70e080, V(s * 0.2, -0.1, 1))), eb = [0, 1, 2].map(i => mk(V(0.75, -0.45 - 0.18 * i, 0.3), 0xff9060, V(1, -0.3, 0.5)));
    const ovs = [-1, 1].map(s => { const m = ellip(M(0xe8b8a8, { bump: 0.4, fade: true }), V(s * 0.75, 0.35, 0.5), [0.2, 0.2, 0.2]); g.add(m); return m; });
    const sink = (P, t0) => (t) => { const k = ss(t, t0, t0 + 0.14); P.disc.visible = k < 0.5; P.ves.visible = k >= 0.5; P.ves.position.z = -0.18 * k; setOp(P.m, ss(t, t0 - 0.08, t0 - 0.02)); };
    const U = [...ot.map(p => sink(p, 0.28)), ...ln.map(p => sink(p, 0.52)), ...ns.map(p => sink(p, 0.56)), ...eb.map(p => (t) => { setOp(p.m, ss(t, 0.74, 0.8)); p.ves.visible = false; })];
    S.lab('Pre-placodal ectoderm around the neural plate', V(0, 1.05, 0.2), 0.02, 0.24, [44, -10]);
    S.lab('Otic placode to otic vesicle', () => ot[1].G.position, 0.24, 0.5, [44, -10]);
    S.lab('Lens placode', () => ln[1].G.position, 0.5, 0.74, [44, -10]);
    S.lab('Nasal placode: olfactory epithelium, GnRH neurons', () => ns[1].G.position, 0.52, 0.74, [44, 10]);
    S.lab('Epibranchial placodes: sensory ganglia', () => eb[1].G.position, 0.76, 1, [44, 10]);
    return (t) => { setOp(hd.material, 1 - 0.55 * ss(t, 0.28, 0.4)); U.forEach(f => f(t)); ovs.forEach(m => setOp(m.material, ss(t, 0.46, 0.52))); };
  },
};
