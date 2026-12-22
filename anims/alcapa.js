/* ---------- 134. Coronary arteries and ALCAPA */
import * as THREE from 'three';
import { Flow, V, M, keyCam, ss, win, setOp, tube } from '../anim.js?v=e17';
import { heart4, stdFlows, rbcOpts, REAL } from './_heart4.js?v=e17';

export default {
  id: 'alcapa', look: 'real', title: 'Development of the coronary arteries and anomalous left coronary artery', ch: 'Clinical embryology', sys: 'Cardiovascular system', dur: 46, poster: 0.5,
  cam: [1.4, 1.0, 6.6, 0.1, 0.3, 0], view: keyCam([[0, 1.4, 1.0, 6.6, 0.1, 0.3, 0], [0.22, 0.8, 1.6, 5.0, 0.1, 0.4, 0.3], [0.44, 1.6, 1.8, 4.6, 0.1, 0.6, 0.3], [0.66, 2.6, 0.6, 5.0, 0.4, 0, 0.2], [1, 1.4, 1.0, 6.6, 0.1, 0.3, 0]]),
  steps: [
    [0, 'Where coronary vessels come from', 'The coronary vessels arise from the proepicardium, a cluster of cells near the sinus venosus that spreads over the heart as the epicardium. Epicardial cells and endothelium from the sinus venosus form a plexus of vessels in the heart wall.'],
    [0.22, 'Connecting to the aorta', 'Around week 7 this plexus invades the wall of the aorta at two of its three sinuses, forming the right and left coronary ostia. The arteries then gain a muscular coat from epicardial cells.'],
    [0.44, 'Anomalous left coronary artery', 'Rarely, the left coronary artery connects instead to the pulmonary trunk, a condition called ALCAPA. Before birth and in the first days, pulmonary pressure is high and the left ventricle still receives blood.'],
    [0.66, 'Coronary steal', 'As pulmonary pressure falls after birth, blood flows backward from the left coronary artery into the pulmonary trunk, fed by collaterals from the right coronary. The left ventricle becomes ischaemic, and infants present at a few weeks with feeding distress, sweating, heart failure and an infarct pattern on the ECG.'],
    [0.86, 'Treatment', 'Surgery reimplants the left coronary artery into the aorta, restoring a two-artery supply from the aorta.'],
  ],
  build(S) {
    const g = S.root, D = 46, H = heart4(g, { real: true }), P = H.P; H.update({});
    const F = stdFlows(g, P, { real: true });
    const cM = M(0xc0302e, { bump: 0.3, coat: 1, fade: true }), rca = tube([V(0.05, 0.88, 0.45), V(-0.4, 0.55, 0.65), V(-0.85, 0.0, 0.55), V(-0.6, -1.0, 0.45)], 0.04, cM, 30); g.add(rca);
    const lcaN = tube([V(0.25, 0.9, 0.35), V(0.45, 0.72, 0.6), V(0.4, 0.1, 0.72), V(0.25, -0.9, 0.62)], 0.04, cM, 30); g.add(lcaN);
    const aM = M(0x8a4a8a, { bump: 0.3, fade: true }), lcaA = tube([V(-0.25, 1.05, 0.5), V(0.1, 0.85, 0.7), V(0.45, 0.72, 0.6), V(0.4, 0.1, 0.72), V(0.25, -0.9, 0.62)], 0.045, aM, 30); g.add(lcaA);
    const epM = M(0xf0d8c0, { op: 0.4, fade: true }), ep = new THREE.Mesh(new THREE.SphereGeometry(1.35, 32, 16), epM); ep.position.set(0, -0.1, 0); ep.scale.set(1.1, 1.25, 0.8); g.add(ep);
    const steal = new Flow(g, [V(0.25, -0.9, 0.62), V(0.4, 0.1, 0.72), V(0.45, 0.72, 0.6), V(0.1, 0.85, 0.7), V(-0.25, 1.05, 0.5)], 16, 0, 0.035, 0.4, rbcOpts(REAL.art));
    S.lab('Epicardium from the proepicardium', V(0.9, -0.6, 0.9), 0.02, 0.22, [44, 10]);
    S.lab('Right coronary artery', V(-0.6, 0.4, 0.75), 0.22, 1, [-44, -10]);
    S.lab('Left coronary from the aorta', V(0.45, 0.6, 0.75), 0.24, 0.44, [44, -10]);
    S.lab('Left coronary from the pulmonary trunk', V(0.1, 0.9, 0.8), 0.46, 0.86, [44, -20]);
    S.lab('Reimplanted into the aorta', V(0.45, 0.6, 0.75), 0.88, 1, [44, -10]);
    return (t) => {
      const s = t * D, an = win(t, 0.44, 0.86);
      setOp(epM, 0.4 * (1 - ss(t, 0.16, 0.24))); setOp(cM, ss(t, 0.16, 0.24)); lcaN.visible = an < 0.5; setOp(aM, an);
      F.sv.update(s, 1); F.iv.update(s, 1); F.ar.update(s, 1); steal.update(s, ss(t, 0.66, 0.72) * an);
    };
  },
};
