/* ---------- 26. Cloaca, bladder and urethra */
import * as THREE from 'three';
import { Blobs, M, V, keyCam, lerp, mixC, setOp, ss, win, tube, reTube } from '../anim.js?v=e20';

export default {
  id: 'cloaca', look: 'real', title: 'Partition of the cloaca: bladder, urethra and rectum', ch: 'Systemic embryology', dur: 50, poster: 0.6,
  cam: [0.6, 0.2, 6.6, 0, 0, 0], view: keyCam([[0, 0.6, 0.2, 6.6, 0, 0, 0], [0.2, 1.8, 0.6, 5.6, 0, -0.3, 0], [0.4, -0.8, 0.4, 6.0, 0, -0.2, 0], [0.6, 2.2, 0.8, 6.2, 0, 0, 0], [0.8, 0.4, 0.4, 6.8, 0, 0, 0], [1, 1.6, 0.6, 6.6, 0, 0, 0]]),
  steps: [
    [0, 'The cloaca (week 4)', 'Seen from the side, the end of the hindgut widens into the cloaca, an endoderm-lined chamber. The allantois leaves it in front, and the cloacal membrane closes it below. The mesonephric ducts open into it on each side.'],
    [0.16, 'The urorectal septum (weeks 4–7)', 'A wedge of mesoderm, the urorectal septum, grows down from the angle between the allantois and the hindgut toward the cloacal membrane, dividing the cloaca into two parts.'],
    [0.34, 'Urogenital sinus and anorectal canal', 'In front lies the primitive urogenital sinus; behind, the anorectal canal. Where the septum meets the membrane it forms the perineal body, and the cloacal membrane splits into a urogenital membrane in front and an anal membrane behind. The anal membrane ruptures at the end of week 8.'],
    [0.5, 'The urinary bladder', 'The upper part of the urogenital sinus expands into the bladder. The allantois narrows to a thick fibrous cord, the urachus, which becomes the median umbilical ligament in the adult.'],
    [0.64, 'Ureters enter the bladder', 'The ends of the mesonephric ducts are absorbed into the bladder wall. The ureters, which branched from them, come to open separately into the bladder, while the mesonephric ducts move down to open into the urethra. The absorbed mesoderm forms the trigone.'],
    [0.82, 'Clinical correlations', 'Faulty growth of the urorectal septum gives rectourethral or rectovesical fistulas and imperforate anus. A patent urachus drains urine from the umbilicus; partial remnants form urachal cysts or sinuses. Failure of the ventral body wall to close over the bladder gives exstrophy of the bladder.'],
  ],
  build(S) {
    const g = S.root, END = 0xf2be45, GUT = 0x58b86b, URO = 0xf5d46a, SEPT = 0xe0524c, FIB = 0xb9b4bd;
    const mat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.5, bump: 0.25 }), B = new Blobs(76, mat, 2.6); g.add(B.mc);
    const wMat = M(0xd25a5a), bMat = M(0x5b7fd8);
    const wol = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), wMat); g.add(m); return m; });
    const ure = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), M(0xf0a03c)); g.add(m); return m; });
    const memMat = M(0x4f8de8, { fade: true }), mem = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), memMat); g.add(mem);
    const bodyMat = M(0xf1c2ae, { op: 0.1, side: THREE.BackSide, fade: true }), body = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), bodyMat); body.scale.set(2.3, 2.5, 1.4); g.add(body);
    const st = { sep: V(), bl: V() };
    S.lab('Hindgut', V(-1.3, 1.4, 0.2), 0.02, 0.34, [-36, -20]);
    S.lab('Allantois', V(0.95, 1.6, 0.2), 0.02, 0.5, [36, -20]);
    S.lab('Cloaca', V(-0.05, -0.55, 0.45), 0.02, 0.3, [-40, 20]);
    S.lab('Cloacal membrane', V(0, -1.48, 0.1), 0.04, 0.34, [36, 24]);
    S.lab('Mesonephric duct', V(-0.35, 0.2, 0.55), 0.05, 0.6, [-40, -10]);
    S.lab('Urorectal septum', () => st.sep, 0.16, 0.46, [36, -10]);
    S.lab('Urogenital sinus', V(0.55, -0.7, 0.45), 0.36, 0.5, [36, 10]);
    S.lab('Anorectal canal', V(-0.65, -0.75, 0.45), 0.36, 1, [-40, 10]);
    S.lab('Perineal body', V(0, -1.35, 0.3), 0.4, 1, [30, 30]);
    S.lab('Urinary bladder', () => st.bl, 0.52, 1, [36, -10]);
    S.lab('Urachus → median umbilical ligament', V(0.95, 1.6, 0.2), 0.52, 1, [36, -20]);
    S.lab('Ureter opens into the bladder', V(0.15, -0.05, 0.55), 0.66, 0.9, [-40, -20]);
    S.lab('Urethra', V(0.4, -1.25, 0.4), 0.56, 1, [36, 20]);
    S.lab('Trigone', V(0.25, -0.25, 0.5), 0.7, 0.9, [36, 20]);
    S.lab('Rectum', V(-0.85, -0.3, 0.45), 0.6, 1, [-40, -10]);
    let last = -1;
    return (t) => {
      const sp = ss(t, 0.16, 0.36), bl = ss(t, 0.48, 0.62), ur = ss(t, 0.64, 0.8);
      const key = Math.round(t * 600);
      if (key !== last) {
        last = key; B.begin();
        // hindgut from above-behind into the cloaca
        for (let i = 0; i <= 6; i++) { const u = i / 6; B.add(V(lerp(-1.4, -0.45, u), lerp(1.9, -0.1, u), 0), [0.3, 0.3, 0.3], mixC(GUT, END, ss(u, 0.6, 1) * (1 - sp))); }
        // cloaca chamber
        B.add(V(0, -0.65, 0), [0.75, 0.6, 0.45], END);
        // allantois: wide early, then narrow fibrous urachus
        for (let i = 0; i <= 9; i++) { const u = i / 9, r = lerp(lerp(0.24, 0.14, bl), 0.3, ss(u, 0.75, 1)); B.add(V(lerp(1.15, 0.35, u), lerp(1.95, 0.0, u), 0), [r, r, r], mixC(mixC(URO, FIB, bl * (1 - ss(u, 0.6, 0.9))), END, 0.0)); }
        // after partition: anterior (urogenital) part turns paler yellow, posterior part green like gut
        if (sp > 0.02) {
          B.add(V(-0.45, -0.7, 0), [0.4 * sp, 0.5, 0.4], GUT, 1, false, 4 * sp);
          B.add(V(0.45, -0.7, 0), [0.4 * sp, 0.5, 0.4], URO, 1, false, 4 * sp);
        }
        // bladder expands from the upper sinus
        if (bl > 0.02) B.add(V(0.5, -0.1 + 0.15 * bl, 0), [0.55 * bl, 0.62 * bl, 0.5 * bl], URO);
        // urethra
        if (bl > 0.02) B.add(V(0.38, -1.15, 0), [0.15, 0.3 * bl, 0.15], URO);
        // urorectal septum: a wedge growing down between the two
        const tip = lerp(0.15, -1.35, sp); st.sep.set(0.02, (0.15 + tip) / 2, 0.35);
        for (let i = 0; i <= 6; i++) { const u = i / 6, y = lerp(0.25, tip, u); if (sp < 0.03) break; B.add(V(lerp(0.0, 0.02, u), y, 0), [lerp(0.2, 0.1, u), 0.18, 0.5], SEPT, 1, true, 3); }
        B.end();
        st.bl.set(0.5 + 0.55 * bl, -0.05, 0.3);
      }
      // cloacal membrane, later split into urogenital and anal membranes
      mem.scale.set(lerp(1.2, 0.5, sp), 0.06, 0.6); mem.position.set(0, -1.45, 0); setOp(memMat, 1 - ss(t, 0.4, 0.5));
      // mesonephric duct and ureter (one side shown in front, one behind)
      [-1, 1].forEach((s, i) => {
        const z = s * 0.35;
        const endW = V(lerp(0.2, 0.32, ur), lerp(-0.4, -1.0, ur), z), endU = V(lerp(0.2, 0.55, ur), lerp(-0.45, -0.15, ur), z);
        reTube(wol[i], [V(-0.6, 2.2, z * 1.6), V(-0.35, 0.8, z * 1.3), V(0.05, -0.1, z), endW], 0.06, 30);
        const sprout = V(0.05, -0.15, z), mid = ur > 0.05 ? V(0.6, 0.6, z * 1.8) : V(-0.2, 0.3, z * 1.4);
        reTube(ure[i], [V(-0.9, 1.6, z * 2.2), mid, ur > 0.05 ? endU : sprout], 0.05, 30);
      });
    };
  },
};
