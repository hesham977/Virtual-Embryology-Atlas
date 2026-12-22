/* ---------- 102. External ear: auricular hillocks, preauricular sinus and microtia */
import * as THREE from 'three';
import { M, V, ellip, keyCam, lerp, setOp, ss, win, tube } from '../anim.js?v=e21';

export default {
  id: 'extear', look: 'real', title: 'The auricle: auricular hillocks, preauricular pits and microtia', ch: 'Clinical embryology', sys: 'Eye and ear', dur: 42, poster: 0.5,
  cam: [4.2, -0.6, 1.0, 0.8, -0.6, 0.1], view: keyCam([[0, 4.0, -1.2, 1.4, 0.8, -1.3, 0.1], [0.24, 4.4, -0.6, 1.6, 0.8, -0.6, 0.1], [0.48, 3.8, 0.2, 1.8, 0.8, 0.0, 0.3], [0.72, 4.0, 0.2, 1.2, 0.8, 0.0, 0.1], [1, 4.2, 0.2, 1.4, 0.8, 0.0, 0.1]]),
  steps: [
    [0, 'Six auricular hillocks', 'In week 6 six small swellings, the auricular hillocks, appear around the first pharyngeal cleft: three on the first arch and three on the second. They fuse to form the auricle, while the cleft itself deepens into the external acoustic meatus.'],
    [0.24, 'The auricle moves up', 'The auricle begins low in the neck and is carried upward to the side of the head as the mandible grows. Low-set ears are therefore a sign of many syndromes, including trisomies and the Potter sequence.'],
    [0.48, 'Preauricular pits and tags', 'Small pits or sinuses in front of the ear result from incomplete fusion of the hillocks; they may become infected. Skin tags in front of the ear are accessory hillocks. Isolated tags are common and usually harmless.'],
    [0.72, 'Microtia and anotia', 'A small, malformed auricle, microtia, or an absent one, anotia, results when the hillocks fail to develop. It is often associated with atresia of the external meatus and middle ear anomalies, as in first arch syndromes, and hearing should always be tested.'],
  ],
  build(S) {
    const g = S.root, D = 42;
    const head = ellip(M(0xe3a88e, { bump: 0.4 }), V(-0.6, 0, -0.2), [1.4, 1.8, 1.3]); g.add(head);
    const hM = M(0xd8957c, { bump: 0.5 }), hill = []; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const h = ellip(hM, V(), [0.16, 0.16, 0.12]); h.userData.a = a; g.add(h); hill.push(h); }
    const pinM = M(0xd8957c, { bump: 0.5, fade: true }), pinna = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.13, 16, 48, Math.PI * 1.6), pinM); pinna.rotation.set(0, Math.PI / 2, Math.PI * 0.6); g.add(pinna);
    const lob = ellip(pinM, V(), [0.14, 0.2, 0.09]); g.add(lob);
    const meat = ellip(M(0x3a1418, { flat: true }), V(), [0.1, 0.12, 0.05]); g.add(meat);
    const tagM = M(0xd8957c, { bump: 0.5, fade: true }), tag = ellip(tagM, V(), [0.08, 0.08, 0.08]), pitM = M(0x3a1418, { flat: true, fade: true }), pit = ellip(pitM, V(), [0.04, 0.04, 0.02]); g.add(tag, pit);
    S.lab('Auricular hillocks', () => hill[5].position, 0.02, 0.24, [44, 10]);
    S.lab('Auricle rises with mandible growth', V(0.8, 0.0, 0.3), 0.26, 0.48, [44, -10]);
    S.lab('Preauricular tag and pit', V(0.8, 0.1, 0.65), 0.5, 0.72, [44, -10]);
    S.lab('Microtia', V(0.8, 0.0, 0.3), 0.74, 1, [44, -10]);
    return (t) => {
      const fu = ss(t, 0.1, 0.22), up = ss(t, 0.26, 0.42), mic = ss(t, 0.74, 0.82);
      const c = V(0.8, lerp(-1.3, 0.0, up), 0.1);
      hill.forEach(h => { h.position.copy(c.clone().add(V(0, Math.sin(h.userData.a) * 0.4 * (1 - 0.4 * fu), Math.cos(h.userData.a) * 0.4 * (1 - 0.4 * fu)))); h.visible = fu < 0.95; });
      setOp(pinM, fu); pinna.position.copy(c); const ps = lerp(0.5, 1.0, fu) * (1 - 0.55 * mic); pinna.scale.setScalar(ps); lob.position.copy(c.clone().add(V(0, -0.5 * ps, 0.05))); lob.scale.set(0.09 * ps, 0.2 * ps, 0.14 * ps);
      meat.position.copy(c.clone().add(V(0.12, 0, 0))); meat.visible = mic < 0.5;
      tag.position.copy(c.clone().add(V(0.12, 0.05, 0.55))); pit.position.copy(c.clone().add(V(0.14, 0.25, 0.48))); setOp(tagM, win(t, 0.5, 0.72)); setOp(pitM, win(t, 0.5, 0.72));
    };
  },
};
