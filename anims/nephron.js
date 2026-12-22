/* ---------- 121. Formation of the nephron */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube, reTube } from '../anim.js?v=e22';

export default {
  id: 'nephron', look: 'real', title: 'Formation of the nephron: from cap mesenchyme to glomerulus', ch: 'Systemic embryology', sys: 'Urinary system', dur: 46, poster: 0.62,
  cam: [0.6, 0.4, 5.6, 0, 0, 0], view: keyCam([[0, 0.6, 0.8, 5.4, 0, 0.6, 0], [0.2, 1.4, 0.6, 4.8, 0.3, 0.2, 0], [0.4, 0.4, 0.4, 5.0, 0.3, 0, 0], [0.6, -1.2, 0.4, 5.2, 0.3, -0.2, 0], [0.8, 0.6, 0.8, 5.6, 0.3, -0.2, 0], [1, 0.6, 0.6, 5.6, 0, 0, 0]]),
  steps: [
    [0, 'Reciprocal induction', 'Each branching tip of the ureteric bud is capped by condensed metanephric mesenchyme. Signals from the bud tip make the cap cells survive and differentiate, and signals from the cap make the bud keep branching.'],
    [0.2, 'Mesenchyme becomes epithelium', 'Cap cells aggregate beside the bud tip into a renal vesicle, changing from mesenchyme to epithelium. The vesicle elongates into a comma-shaped and then an S-shaped body.'],
    [0.4, 'The S-shaped body', 'The distal end of the S-shaped body joins the collecting tubule, creating a continuous passage. The proximal end is invaded by capillaries and becomes the glomerular capsule, while the middle limbs lengthen into the proximal tubule, loop of Henle and distal tubule.'],
    [0.6, 'The glomerulus', 'Endothelial cells form a tuft of capillaries inside Bowman capsule, with podocytes on its surface. The filtration barrier is complete before birth, and the fetal kidneys produce urine from about week 10.'],
    [0.8, 'When nephrons stop forming', 'New nephrons form until about week 36; there are about one million in each kidney at birth and no new ones are made afterward. Preterm birth or growth restriction lowers nephron number, which may predispose to hypertension and kidney disease in adult life.'],
  ],
  build(S) {
    const g = S.root, D = 46;
    const ub = tube([V(0, -2.0, 0), V(0, -0.4, 0), V(0, 0.9, 0)], 0.22, M(0xe2b48c, { bump: 0.4 }), 20), tip = ellip(M(0xe2b48c, { bump: 0.4 }), V(0, 0.95, 0), [0.32, 0.25, 0.32]); g.add(ub, tip);
    const capM = M(0xc9a8b8, { bump: 0.8, op: 0.75, fade: true }), cap = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), capM); cap.position.set(0, 0.85, 0); g.add(cap);
    const ves = ellip(M(0xd8a8c8, { bump: 0.4, fade: true }), V(0.6, 0.6, 0.2), [0.22, 0.22, 0.22]); g.add(ves);
    const sbM = M(0xd8a8c8, { bump: 0.4, fade: true }), sb = new THREE.Mesh(new THREE.BufferGeometry(), sbM); g.add(sb);
    const glM = M(0xc0202e, { bump: 0.6, fade: true }), gl = ellip(glM, V(), [0.22, 0.22, 0.22]); g.add(gl);
    const bcM = M(0xf0dce8, { op: 0.4, fade: true, side: THREE.DoubleSide }), bc = ellip(bcM, V(), [0.32, 0.32, 0.32]); g.add(bc);
    S.lab('Ureteric bud tip', V(0, 1.1, 0.4), 0.0, 0.2, [-44, -10]);
    S.lab('Cap mesenchyme', V(0.5, 1.2, 0.3), 0.02, 0.2, [44, -10]);
    S.lab('Renal vesicle', V(0.6, 0.6, 0.4), 0.2, 0.32, [44, 10]);
    S.lab('S-shaped body joins the collecting tubule', () => mid, 0.34, 0.6, [44, 0]);
    S.lab('Glomerulus in Bowman capsule', () => bc.position.clone().add(V(0.12, 0.1, 0.24)), 0.6, 1, [44, 10]);
    S.lab('Proximal tubule, loop, distal tubule', () => mid2, 0.7, 1, [44, -10]);
    let last = -1; const mid = V(0.8, 0.3, 0.4), mid2 = V(0.9, -0.2, 0.4);
    return (t) => {
      const key = Math.round(t * 300), vs = ss(t, 0.2, 0.28), sh = ss(t, 0.3, 0.42), el = ss(t, 0.42, 0.7), glo = ss(t, 0.56, 0.66);
      setOp(capM, 1 - 0.6 * vs); setOp(ves.material, vs * (1 - sh));
      const pEnd = V(lerp(0.75, 1.3, el), lerp(0.4, -1.0, el), 0.2);
      if (key !== last) {
        last = key; const pts = [V(0.22, 0.75, 0.0)]; for (let i = 1; i <= 24; i++) { const u = i / 24; pts.push(V(lerp(0.3, pEnd.x, u) + 0.35 * Math.sin(u * Math.PI * 2) * lerp(0.4, 1, el), lerp(0.7, pEnd.y, u), 0.2 + 0.1 * Math.cos(u * 6))); }
        mid.copy(pts[14]); mid2.copy(pts[8]); reTube(sb, pts, 0.07 * sh + 0.001, 80);
      }
      setOp(sbM, sh); gl.position.copy(pEnd); bc.position.copy(pEnd); setOp(glM, glo); setOp(bcM, glo * 0.4 / 0.4);
    };
  },
};
