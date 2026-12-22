/* ---------- 231. Neuronal migration and lissencephaly */
import * as THREE from 'three';
import { V, M, ellip, tube, keyCam, ss, win, setOp, lerp } from '../anim.js?v=e20';
import { R, dots } from './_kit.js?v=e20';

export default {
  id: 'lissen', look: 'real', title: 'Neuronal migration and lissencephaly', ch: 'Clinical embryology', sys: 'Nervous system', dur: 46, poster: 0.6,
  cam: [0.6, 0.4, 6.4, 0, 0.2, 0], view: keyCam([[0, 0.6, 0.4, 6.4, 0, 0.2, 0], [0.24, 0.4, 0.2, 5.0, 0, 0.0, 0], [0.5, 0.6, 0.4, 6.0, 0, 0.2, 0], [0.74, 4.2, 1.6, 4.6, 2.4, 0.6, 0], [1, 0.6, 0.4, 6.4, 0, 0.2, 0]]),
  steps: [
    [0, 'Neurons are born deep', 'Cortical neurons are generated in the ventricular zone lining the lateral ventricles, between about the sixth and sixteenth weeks. To reach the cortex they must travel outward through the thickening wall of the cerebral hemisphere.'],
    [0.24, 'Climbing the radial glia', 'Radial glial cells stretch from the ventricle to the surface of the brain, and young neurons climb along their fibres. Each wave passes the earlier ones, so the cortex is built inside out: the deepest layers form first and the most superficial last.'],
    [0.5, 'Migration fails', 'In lissencephaly neurons stop short. Mutations in LIS1 on chromosome 17, deleted in Miller-Dieker syndrome, or in DCX on the X chromosome disrupt the microtubule machinery that moves the nucleus. The cortex is thick with only four disorganised layers, and the surface has few or no gyri: a smooth brain.'],
    [0.74, 'Clinical picture', 'Children have severe developmental delay, low muscle tone, feeding problems and drug-resistant epilepsy, often infantile spasms. MRI shows the smooth, thick cortex. Females with a DCX mutation may have a band of neurons stuck beneath a normal cortex: subcortical band heterotopia, or double cortex.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const vzM = M(0x6a4a80, { bump: 0.5 }), vz = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 1.0), vzM); vz.position.set(0, -1.5, 0); g.add(vz);
    const pM = M(0xd8b0a8, { bump: 0.4, op: 0.5, fade: true }), pia = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.0), pM); pia.position.set(0, 1.6, 0); g.add(pia);
    const rgM = M(0xc0d8f0, { em: 0x6080a0, emI: 0.25 }), XS = [-1.2, -0.6, 0, 0.6, 1.2];
    XS.forEach((x, i) => { const m = tube([V(x, -1.4, 0), V(x + 0.05 * Math.sin(i), 0, 0), V(x, 1.55, 0)], 0.018, rgM, 16); g.add(m); });
    const N = 60, nM = M(0xf0a060, { bump: 0.4 });
    const nr = dots(g, N, nM, (i, t) => { const x = XS[i % 5] + 0.09, wave = Math.floor(i / 5) / 12, start = 0.05 + 0.3 * wave;
      const ok = 1 - ss(t, 0.5, 0.56) * (1 - ss(t, 0.9, 0.98)), target = lerp(0.2, 1.35, wave) * 0 + 1.35 - 0.95 * wave; const top = lerp(-0.2 + 0.4 * R(i), target, ok);
      const k = ss(t, start, start + 0.18); return [V(x + 0.03 * (R(i + 3) - 0.5), lerp(-1.3, top, k), 0.12 * (R(i + 5) - 0.5)), [0.06, 0.1, 0.06]]; });
    const brM = M(0xe0b0a8, { bump: 1.6 }), br = new THREE.Mesh(new THREE.SphereGeometry(0.9, 64, 48), brM); br.position.set(2.6, 0.6, 0); g.add(br);
    const gyr = [...Array(10)].map((_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.03, 6, 40, 2.2), M(0xb88880, { bump: 0.6 })); m.position.copy(br.position); m.rotation.set(R(i) * 3, R(i + 1) * 3, R(i + 2) * 3); g.add(m); return m; });
    S.lab('Ventricular zone', () => vz.position.clone().add(V(-1.2, 0, 0.5)), 0.02, 0.3, [-44, 10]);
    S.lab('Radial glial fibre', V(0.6, 0.6, 0), 0.06, 0.5, [44, -10]);
    S.lab('Each new wave passes the last: inside-out cortex', V(-0.5, 1.2, 0), 0.26, 0.5, [-44, -10]);
    S.lab('Neurons stall in the deep layers', V(0, -0.2, 0), 0.52, 0.74, [44, 10]);
    S.lab('Normal gyri', () => br.position.clone().add(V(0, 0.9, 0)), 0.74, 0.82, [44, -10]);
    S.lab('Smooth brain (agyria)', () => br.position.clone().add(V(0, 0.9, 0)), 0.84, 1, [44, -10]);
    return (t) => { nr.set(t); setOp(pM, 0.5); const sm = ss(t, 0.8, 0.88); gyr.forEach(m => { m.visible = sm < 0.98; m.scale.setScalar(1 - 0.02 * sm); }); br.visible = t > 0.6; gyr.forEach(m => m.visible = m.visible && t > 0.6); };
  },
};
