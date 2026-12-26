/* ---------- 302. Fate of the five dilatations of the heart tube (anterior view: the patient's right is the viewer's left) */
import { V, M, keyCam, ss, setOp, lerp, Blobs, VarTube, crv, tissue, recolor, tube } from '../anim.js?v=e33';
const C = { sv: 0x5a74d0, at: 0xd8a03c, ve: 0xc83a48, bu: 0x4aa86a, tr: 0xb064c0 };

export default {
  id: 'heartfate', look: 'real', title: 'From heart tube to adult heart: the fate of the five dilatations', ch: 'Systemic embryology', sys: 'Cardiovascular system', dur: 84, poster: 0.55,
  cam: [0, 0.2, 7.4, 0, 0, 0], view: keyCam([[0, 0, 0.2, 6.6, -1.3, 0, 0], [0.18, 0, 0.2, 6.8, -1.2, 0, 0], [0.34, 0, 0.2, 7.6, 0, 0, 0], [0.7, 0.3, 0.3, 7.4, 0.1, 0, 0], [1, 0, 0.2, 7.6, 0, 0, 0]]),
  steps: [
    [0, 'Five dilatations of the heart tube', 'Around day twenty-two the heart is a single tube with five swellings. From the caudal, venous end upwards they are the sinus venosus, the primitive atrium, the primitive ventricle, the bulbus cordis and the truncus arteriosus. Each colour here will be followed into the adult heart.'],
    [0.18, 'The tube folds', 'The bulbus cordis and ventricle grow faster than the rest, so the tube bends into a loop. The bulbus cordis moves downward, forward and to the right, the ventricle to the left, and the atrium and sinus venosus move up and behind. The chambers now lie almost in their adult positions.'],
    [0.36, 'Sinus venosus and primitive atrium', 'The right horn of the sinus venosus becomes the smooth part of the right atrium, and the left horn becomes the coronary sinus. The primitive atrium gives only the rough, trabeculated parts: the right and left auricles. The smooth part of the left atrium comes from the absorbed pulmonary veins.'],
    [0.56, 'Primitive ventricle and bulbus cordis', 'The primitive ventricle forms most of the trabeculated left ventricle. The proximal part of the bulbus cordis forms the trabeculated right ventricle. Its middle part, the conus cordis, forms the smooth outflow tracts: the infundibulum on the right, and the aortic vestibule on the left.'],
    [0.76, 'Truncus arteriosus', 'The truncus arteriosus is divided by the spiral septum into the ascending aorta and the pulmonary trunk. Remember the sequence by following the blood, from sinus venosus to truncus. Failure of the truncus to divide leaves a common arterial trunk, and abnormal looping to the left places the ventricles on the wrong sides.'],
  ],
  build(S) {
    const g = S.root;
    const cols = (u) => u < 0.17 ? C.sv : u < 0.37 ? C.at : u < 0.6 ? C.ve : u < 0.81 ? C.bu : C.tr;
    const tb = new VarTube(110, 28, cols, tissue(0xffffff, { vc: true })); g.add(tb.mesh); recolor(tb, cols);
    const c = crv(Array.from({ length: 7 }, () => V())), P0 = [V(0, -1.9, 0), V(0, -1.4, 0), V(0, -0.75, 0), V(0, 0, 0), V(0, 0.7, 0), V(0, 1.35, 0), V(0, 2.0, 0)], P1 = [V(0.15, -0.35, -1.0), V(0.25, 0.35, -0.85), V(0.55, 0.45, -0.35), V(0.45, -0.75, 0.15), V(-0.45, -0.8, 0.4), V(-0.35, 0.35, 0.4), V(0, 1.45, 0.1)];
    const rad = (u) => 0.21 + 0.2 * [0.09, 0.27, 0.485, 0.7].reduce((a, m, i) => a + Math.exp(-(((u - m) / 0.062) ** 2)) * [0.75, 1, 1.15, 0.95][i], 0) + 0.05 * Math.exp(-(((u - 0.92) / 0.07) ** 2));
    const at = (u) => () => c.getPointAt(u).add(tb.mesh.position).add(V(0, 0, 0.3));
    const H = new Blobs(84, tissue(0xffffff, { vc: true, fade: true }), 1.9); H.mc.position.set(1.75, -0.15, 0); g.add(H.mc); const hm = H.mc.material;
    H.begin();
    H.add(V(-0.72, 0.5, -0.1), [0.42, 0.55, 0.42], C.sv); H.add(V(-0.55, 0.62, 0.3), [0.36, 0.34, 0.3], C.at); H.add(V(0.78, 0.68, 0.0), [0.3, 0.32, 0.36], C.at);
    H.add(V(-0.3, -0.45, 0.25), [0.62, 0.62, 0.45], C.bu); H.add(V(-0.1, 0.12, 0.42), [0.34, 0.42, 0.32], 0x8fd0a0); H.add(V(0.5, -0.45, 0.05), [0.55, 0.78, 0.5], C.ve); H.add(V(0.52, -1.05, 0.1), [0.36, 0.4, 0.36], C.ve); H.end();
    const tm = tissue(C.tr, { fade: true }), ao = tube([V(1.75, 0.4, 0.05), V(1.6, 1.0, 0.0), V(1.78, 1.55, -0.1), V(2.2, 1.6, -0.35), V(2.45, 1.2, -0.55)], 0.2, tm, 40), pt = tube([V(1.7, 0.3, 0.5), V(1.85, 0.85, 0.45), V(2.05, 1.15, 0.15), V(2.5, 1.2, -0.05)], 0.19, tm, 30); g.add(ao, pt);
    const svm = tissue(C.sv, { fade: true }), svc = tube([V(1.0, 0.7, -0.15), V(0.95, 1.3, -0.15), V(0.98, 1.85, -0.15)], 0.16, svm, 16), ivc = tube([V(1.02, 0.2, -0.2), V(1.05, -0.7, -0.3), V(1.05, -1.5, -0.3)], 0.17, svm, 16); g.add(svc, ivc);
    S.lab('Truncus arteriosus', at(0.92), 0.02, 0.36, [-40, -6]); S.lab('Bulbus cordis', at(0.7), 0.02, 0.36, [-44, 0]); S.lab('Primitive ventricle', at(0.485), 0.02, 0.36, [44, 6]); S.lab('Primitive atrium', at(0.27), 0.02, 0.36, [44, 0]); S.lab('Sinus venosus', at(0.09), 0.02, 0.36, [44, 14]);
    S.lab('Smooth right atrium', V(0.85, 0.35, 0.35), 0.4, 0.56, [-40, 10]); S.lab('Right auricle', V(1.2, 0.6, 0.6), 0.4, 0.56, [-60, -50]); S.lab('Left auricle', V(2.6, 0.6, 0.3), 0.4, 0.56, [26, -20]);
    S.lab('Trabeculated left ventricle', V(2.45, -0.8, 0.5), 0.6, 0.76, [20, 30]); S.lab('Trabeculated right ventricle', V(1.3, -0.6, 0.7), 0.6, 0.76, [-50, 40]); S.lab('Conus: infundibulum', V(1.65, 0.1, 0.75), 0.6, 0.76, [-80, -60]);
    S.lab('Ascending aorta', V(1.6, 1.15, 0.2), 0.8, 1, [-50, -30]); S.lab('Pulmonary trunk', V(1.95, 0.95, 0.5), 0.8, 1, [60, -10]);
    return (t) => { const k = ss(t, 0.18, 0.33), mv = ss(t, 0.32, 0.4); P0.forEach((p, i) => c.points[i].lerpVectors(p, P1[i], k)); const mid = Math.sin(k * Math.PI) * 0.25; c.points[4].x -= mid; c.points[3].x += mid * 0.3; c.updateArcLengths(); tb.update(c, rad);
      tb.mesh.position.x = lerp(-1.25, -1.75, mv); setOp(hm, mv); H.mc.visible = mv > 0.01; setOp(tm, mv); setOp(svm, mv); };
  },
};
