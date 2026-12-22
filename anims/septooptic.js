/* ---------- 193. Septo-optic dysplasia */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e18';

export default {
  id: 'septooptic', look: 'real', title: 'Septo-optic dysplasia: optic nerve hypoplasia and pituitary deficiency', ch: 'Clinical embryology', sys: 'Nervous system', dur: 44, poster: 0.55,
  cam: [0.4, 2.6, 3.4, 0, 0, 0.2], view: keyCam([[0, 0.4, 2.6, 3.4, 0, 0, 0.2], [0.26, 0.2, 2.2, 2.6, 0, 0, 0.6], [0.5, 2.6, 0.6, 2.4, 0, -0.2, 0], [0.74, 0.4, 3.0, 1.4, 0, 0.4, -0.3], [1, 0.4, 2.6, 3.4, 0, 0, 0.2]]),
  steps: [
    [0, 'Midline forebrain structures', 'The optic nerves, optic chiasm, septum pellucidum and hypothalamus all develop from the ventral midline of the forebrain at around weeks 4 to 6, under the influence of signals such as sonic hedgehog and the transcription factor HESX1.'],
    [0.26, 'Small optic nerves', 'In septo-optic dysplasia the optic nerves are small, optic nerve hypoplasia, on one or both sides. Children have reduced vision and often nystagmus, and the optic discs look small and pale.'],
    [0.5, 'Pituitary deficiency', 'The hypothalamus and pituitary are frequently affected, leading to growth hormone deficiency, hypothyroidism, adrenal insufficiency with dangerous hypoglycaemia in newborns, and diabetes insipidus or delayed puberty.'],
    [0.74, 'Absent septum pellucidum', 'The thin septum pellucidum between the lateral ventricles may be absent. The condition is more common with young maternal age, and needs combined eye, endocrine and developmental follow-up.'],
  ],
  build(S) {
    const g = S.root, D = 44;
    const eyes = [-1, 1].map(sd => { const m = ellip(M(0xf4f4f0, { coat: 1 }), V(sd * 0.7, 0, 1.2), [0.3, 0.3, 0.3]); g.add(m); return m; });
    const onM = M(0xf4e8a0, { em: 0xa09040, emI: 0.3 }), on = [-1, 1].map(sd => { const m = tube([V(sd * 0.7, 0, 0.9), V(sd * 0.35, 0, 0.5), V(0, 0, 0.2)], 0.08, onM, 16); m.userData.sd = sd; g.add(m); return m; });
    const chi = ellip(onM, V(0, 0, 0.2), [0.2, 0.06, 0.1]); g.add(chi);
    const tracts = [-1, 1].map(sd => { const m = tube([V(0, 0, 0.2), V(sd * 0.35, 0, -0.2), V(sd * 0.55, 0, -0.6)], 0.06, onM, 16); g.add(m); return m; });
    const pitM = M(0xd0b0e0, { bump: 0.4 }), pit = ellip(pitM, V(0, -0.35, 0.0), [0.15, 0.12, 0.12]); g.add(pit);
    const stalk = tube([V(0, -0.05, 0.05), V(0, -0.25, 0.0)], 0.03, pitM, 6); g.add(stalk);
    const lvM = M(0x9ac8f0, { op: 0.5, fade: true }), lv = [-1, 1].map(sd => { const m = ellip(lvM, V(sd * 0.25, 0.8, -0.2), [0.18, 0.25, 0.6]); g.add(m); return m; });
    const spM = M(0xf0e0d0, { fade: true, side: THREE.DoubleSide }), sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), spM); sp.rotation.y = Math.PI / 2; sp.position.set(0, 0.8, -0.2); g.add(sp);
    S.lab('Optic nerves and chiasm', V(0.35, 0.1, 0.5), 0.02, 0.26, [44, -10]);
    S.lab('Hypoplastic optic nerves', V(0.35, 0.1, 0.5), 0.28, 0.5, [44, -10]);
    S.lab('Pituitary: hormone deficiencies', V(0, -0.35, 0.15), 0.5, 0.74, [44, 10]);
    S.lab('Septum pellucidum absent', V(0, 0.8, -0.2), 0.74, 1, [44, -10]);
    let last = -1;
    return (t) => {
      const hy = ss(t, 0.26, 0.38), key = Math.round(hy * 10); if (key !== last) { last = key; on.forEach(m => { m.scale.set(1 - 0.55 * hy, 1 - 0.55 * hy, 1); }); }
      pitM.color.set(win(t, 0.5, 0.74) > 0.5 ? 0x806080 : 0xd0b0e0); pit.scale.set(0.15 * (1 - 0.35 * ss(t, 0.5, 0.6)), 0.12 * (1 - 0.35 * ss(t, 0.5, 0.6)), 0.12);
      setOp(lvM, 0.5 * ss(t, 0.7, 0.76)); setOp(spM, ss(t, 0.7, 0.74) * (1 - ss(t, 0.8, 0.88)));
    };
  },
};
