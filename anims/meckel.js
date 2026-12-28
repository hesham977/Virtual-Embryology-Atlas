/* ---------- 40. Vitelline duct anomalies */
import * as THREE from 'three';
import { Flow, M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e62';

export default {
  id: 'meckel', look: 'real', title: "Vitelline duct anomalies and Meckel's diverticulum", ch: 'Clinical embryology', sys: 'Digestive system', dur: 46, poster: 0.82,
  cam: [0.6, 0.6, 6.6, 0, 0, 0], view: keyCam([[0, 1.2, 0.8, 7.8, 0, 0.7, 0.4], [0.18, 2.0, 0.8, 7.2, 0, 0.8, 0.5], [0.36, -1.0, 0.8, 7.2, 0, 0.8, 0.5], [0.54, 1.4, 0.6, 6.6, 0, 0.5, 0.3], [0.72, 2.2, 1.0, 5.0, 0.2, 0.5, 0.3], [1, 1.0, 0.8, 7.4, 0, 0.6, 0.3]]),
  steps: [
    [0, 'The vitelline duct', 'In the early embryo the apex of the midgut loop is joined to the yolk sac by the vitelline duct, also called the omphaloenteric or omphalomesenteric duct. It normally narrows and disappears between weeks 5 and 9.'],
    [0.16, 'Vitelline fistula', 'If the whole duct stays open, the ileum opens at the umbilicus, and faecal material can discharge from the navel of a newborn.'],
    [0.34, 'Cyst and fibrous cord', 'If both ends close but the middle stays open, a vitelline cyst forms. A persistent fibrous band from the ileum to the umbilicus can act as a pivot for volvulus or trap bowel loops, causing obstruction.'],
    [0.52, "Meckel's diverticulum", 'The commonest remnant is a pouch on the antimesenteric border of the ileum: the rule of twos. It is found in about 2 percent of people, about 2 feet (60 cm) from the ileocaecal valve, is about 2 inches (5 cm) long, and often causes symptoms before age 2.'],
    [0.7, 'Ectopic tissue and complications', "Its wall may contain ectopic gastric or pancreatic tissue. Acid from gastric mucosa ulcerates the neighbouring ileum and causes painless rectal bleeding in children. It can also become inflamed and mimic appendicitis, or start an intussusception. A technetium scan finds the gastric mucosa."],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ilMat = M(0xe0988a, { sheen: 0.5, bump: 0.5, coat: 0.6 }), il = tube([V(-2.4, -0.3, 0), V(-1.2, 0.2, 0), V(0, 0, 0), V(1.2, 0.2, 0), V(2.4, -0.3, 0)], 0.25, ilMat, 80); g.add(il);
    const mes = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.6), M(0xf8ead0, { op: 0.28, fade: true, side: THREE.DoubleSide, bump: 0.6 })); mes.position.set(0, -0.9, -0.1); g.add(mes);
    const vsM = M(0xb83040, { coat: 0.5 }); [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].forEach((x, i) => { g.add(tube([V(x * 0.3, -1.7, -0.08), V(x * 0.75, -1.0, -0.08), V(x, -0.25 + 0.1 * Math.cos(x), -0.05)], 0.022, vsM, 16)); if (i < 6) g.add(tube([V(x * 0.75, -1.0, -0.08), V((x + 0.3) * 0.85, -0.7, -0.08), V((x + 0.6) * 0.75, -1.0, -0.08)], 0.016, vsM, 12)); });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 48), M(0xe2a28c, { bump: 0.5, op: 0.6, fade: true })); wall.rotation.x = Math.PI / 2 - 0.45; wall.position.set(0, 2.25, 1.55); wall.scale.set(1, 1, 1); g.add(wall);
    const ys = ellip(M(0xf6d26a, { fade: true }), V(0, 2.2, 1.4), [0.45, 0.45, 0.45]); g.add(ys);
    const umb = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 16, 40), M(0xf1bca8, { fade: true })); umb.position.set(0, 2.1, 1.4); umb.rotation.x = Math.PI / 2.4; g.add(umb);
    const ductMat = M(0xe0988a, { fade: true, coat: 0.5 }), duct = new THREE.Mesh(new THREE.BufferGeometry(), ductMat); g.add(duct);
    const bandMat = M(0xc9b8a0, { fade: true }), band = tube([V(0, 0.25, 0.1), V(0, 1.1, 0.7), V(0, 2.05, 1.35)], 0.035, bandMat, 20); g.add(band);
    const cystMat = M(0xe8b090, { fade: true, coat: 0.8 }), cyst = ellip(cystMat, V(0, 1.15, 0.72), [0.25, 0.32, 0.25]); g.add(cyst);
    const divMat = M(0xe0988a, { sheen: 0.5, fade: true, coat: 0.6 }), div = new THREE.Mesh(new THREE.BufferGeometry(), divMat); g.add(div);
    const gasMat = M(0xd86070, { fade: true }), gas = ellip(gasMat, V(0, 0.9, 0.55), [0.13, 0.12, 0.1]); g.add(gas);
    const ulcMat = M(0x8e2f3c, { fade: true }), ulc = ellip(ulcMat, V(0.4, 0.2, 0.22), [0.1, 0.08, 0.05]); g.add(ulc);
    const fis = new Flow(g, [V(0, 0.2, 0.1), V(0, 1.1, 0.7), V(0, 2.1, 1.4), V(0, 2.5, 1.7)], 14, 0x8a6a3a, 0.05, 0.5);
    S.lab('Ileum (apex of the midgut loop)', V(-1.2, 0.3, 0.2), 0, 1, [-40, -20]);
    S.lab('Vitelline duct', V(0, 1.1, 0.75), 0.02, 0.16, [36, 0]);
    S.lab('Yolk sac', V(0.4, 2.3, 1.4), 0.02, 0.14, [36, -10]);
    S.lab('Umbilicus', V(0.35, 2.1, 1.4), 0.16, 0.52, [36, -10]);
    S.lab('Vitelline fistula: discharge at the umbilicus', V(0, 1.6, 1.05), 0.18, 0.34, [36, 0]);
    S.lab('Vitelline cyst', V(0.25, 1.15, 0.72), 0.36, 0.48, [36, 0]);
    S.lab('Fibrous cord: risk of volvulus', V(0, 1.7, 1.1), 0.4, 0.52, [-40, -10]);
    S.lab("Meckel's diverticulum (antimesenteric border)", V(0, 0.9, 0.55), 0.54, 0.7, [36, -20]);
    S.lab('Ectopic gastric mucosa', V(0, 0.9, 0.62), 0.72, 1, [36, -20]);
    S.lab('Ulcer in adjacent ileum: bleeding', V(0.4, 0.2, 0.3), 0.76, 1, [36, 20]);
    S.lab('Mesentery', V(1.5, -1.3, 0), 0.02, 0.3, [36, 20]);
    let last = -1;
    return (t) => {
      const s = t * D, key = Math.round(t * 300);
      const ductOn = 1 - ss(t, 0.12, 0.16) + win(t, 0.16, 0.34);
      if (key !== last) {
        last = key;
        const r = t < 0.12 ? 0.12 : t < 0.34 ? 0.13 : 0.001;
        reTube(duct, [V(0, 0.2, 0.1), V(0, 1.1, 0.7), V(0, 2.05, 1.35)], r, 24);
        const dl = ss(t, 0.52, 0.62); reTube(div, [V(0, 0.15, 0.08), V(0, 0.15 + 0.45 * dl, 0.2 + 0.3 * dl), V(0, 0.2 + 0.8 * dl, 0.35 + 0.25 * dl)], 0.18 * dl + 0.001, 24);
      }
      setOp(ductMat, t < 0.34 ? 1 : 0); setOp(ys.material, 1 - ss(t, 0.1, 0.16)); setOp(umb.material, ss(t, 0.12, 0.18)); setOp(wall.material, 0.6 * ss(t, 0.12, 0.18) * (1 - ss(t, 0.52, 0.56)));
      setOp(cystMat, win(t, 0.36, 0.5)); setOp(bandMat, win(t, 0.38, 0.52)); setOp(divMat, ss(t, 0.52, 0.58));
      setOp(gasMat, ss(t, 0.72, 0.78)); setOp(ulcMat, ss(t, 0.76, 0.82));
      fis.update(s, win(t, 0.18, 0.34));
    };
  },
};
