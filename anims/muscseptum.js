/* ---------- 330. The muscular interventricular septum */
import * as THREE from 'three';
import { V, M, ss, lerp, win, Flow, RBC } from '../anim.js?v=e58';
import { holdCam } from './_repro.js?v=e58';
import { HSec } from './_hsec.js?v=e58';

export default {
  id: 'muscseptum', look: 'real', title: 'The muscular interventricular septum', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 76, poster: 0.5,
  cam: [0, 0, 6, 0, 0, 0], view: holdCam([[0, 0.4, 0.3, 7.4, 0, -0.1, 0], [0.2, 0.2, 0, 6.4, 0, -0.55, 0], [0.42, -0.6, 0.1, 6.0, 0, -0.7, 0], [0.62, 0.6, 0.3, 5.4, 0, -0.35, 0], [0.82, 0.2, 0.1, 6.6, 0, -0.5, 0], [1, 0.2, 0.1, 6.6, 0, -0.5, 0]]),
  steps: [
    [0, 'Two ventricles, one space', 'The heart is opened from in front, in the fifth week; the right side of the embryo is on the left of the picture. The two future ventricles are still one connected space. Only a low ridge of muscle on the floor shows where they will be divided.'],
    [0.2, 'The septum rises', 'The ridge becomes the muscular interventricular septum. It rises from the floor near the apex and grows upward toward the fused endocardial cushions. It is thick and muscular from the beginning, and in the adult it still forms by far the largest part of the septum.'],
    [0.42, 'How it grows', 'Much of its height comes from the ventricles themselves. The two chambers widen outward on each side, and their inner walls come together and fuse between them. At the same time the inner muscle forms a network of beams, the trabeculae, while the outer wall becomes compact.'],
    [0.62, 'The interventricular foramen', 'The septum does not reach the cushions. A gap remains above its free, curved edge: the interventricular foramen. Until the seventh week blood passes through it from one ventricle to the other. The left ventricle even needs it, because its blood reaches the aorta through this opening.'],
    [0.82, 'Muscular defects', 'If the merging of the walls is not complete, or too much muscle is removed during remodelling, a hole remains inside the muscular part. This is a muscular ventricular septal defect. There may be several of them, like the holes of a Swiss cheese. Many small ones close by themselves in the first years of life.'],
  ],
  build(S) {
    const g = S.root, D = 76, H = new HSec(g), rb = (c) => ({ geo: RBC, mat: M(c, { rough: 0.35, coat: 0.8, coatR: 0.2, flat: true }) });
    const fo = new Flow(g, [V(0.8, -1.0, 0.3), V(0.45, -0.55, 0.3), V(0, -0.24, 0.32), V(-0.45, -0.5, 0.3), V(-0.75, -0.95, 0.3)], 34, 0, 0.055, 0.55, rb(0xd02030)), mv = new Flow(g, [V(0.9, -0.75, 0.32), V(0.5, -0.88, 0.32), V(0, -0.98, 0.34), V(-0.5, -0.95, 0.32), V(-0.9, -0.7, 0.32)], 34, 0, 0.055, 0.6, rb(0xd02030));
    const ar = [1, -1].map(s => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 18), M(0x60e0c0, { em: 0x209070, emI: 0.6 })); m.rotation.z = -s * Math.PI / 2; g.add(m); return { m, s }; });
    S.lab('Fused cushions', V(0, 0.1, 0.48), 0.03, 0.82, [120, -110]); S.lab('Future right ventricle', V(-0.75, -0.8, 0), 0.03, 0.42, [-120, 10]); S.lab('Future left ventricle', V(0.75, -0.8, 0), 0.03, 0.42, [120, 10]); S.lab('Low ridge of muscle', () => V(0, H.top - 0.05, 0.46), 0.05, 0.2, [-60, 100]);
    S.lab('Muscular septum', () => V(0, H.top - 0.25, 0.46), 0.26, 0.42, [-70, 120]); S.lab('Muscular septum', () => V(0, H.top - 0.25, 0.46), 0.44, 1, [-160, -20]); S.lab('Chambers widen outward', V(1.35, -0.95, 0.45), 0.47, 0.62, [60, 40]); S.lab('Trabeculae', V(-1.15, -1.05, 0.4), 0.48, 0.62, [-80, 70]);
    S.lab('Interventricular foramen', V(0, -0.23, 0.4), 0.66, 0.82, [170, 20]); S.lab('Muscular VSD', V(0, -0.98, 0.4), 0.87, 1, [150, 60]);
    return (t) => { const s = t * D, a = ss(t, 0.2, 0.36), b = ss(t, 0.42, 0.56); H.set({ cx: 0, cw: 0.78, ven: lerp(0.2, 0.55, a) + 0.45 * b, sep: lerp(0.1, 0.6, a) + 0.4 * b, cu: 1, lat: 0.55, sp: 0.7 + 0.3 * ss(t, 0.6, 0.7), mem: ss(t, 0.8, 0.84), hole: ss(t, 0.83, 0.87) }); fo.update(s, win(t, 0.62, 0.81, 0.02)); mv.update(s, ss(t, 0.86, 0.89)); const w = win(t, 0.43, 0.62, 0.02); ar.forEach(({ m, s: q }) => { m.visible = w > 0.02; m.scale.setScalar(Math.max(0.001, w)); m.position.set(q * (H.vx + 0.52 + 0.08 * Math.sin(s * 3)), -0.95, 0.42); }); };
  },
};
