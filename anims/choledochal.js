/* ---------- 203. Choledochal cyst */
import * as THREE from 'three';
import { V, M, ellip, keyCam, lerp, ss, win, setOp, tube } from '../anim.js?v=e25';
import { mirrored } from './_kit.js?v=e25';

export default {
  id: 'choledochal', look: 'real', title: 'Choledochal cyst and the pancreaticobiliary junction', ch: 'Clinical embryology', sys: 'Digestive system', dur: 44, poster: 0.62,
  cam: [-0.4, 0.4, 5.0, 0, 0.2, 0], view: keyCam([[0, -0.4, 0.4, 5.0, 0, 0.2, 0], [0.26, -1.2, 0.2, 3.0, -0.4, -0.6, 0], [0.5, -0.4, 0.4, 4.4, 0, 0.0, 0], [0.74, -0.6, 0.4, 5.0, 0, 0.2, 0], [1, -0.4, 0.4, 5.0, 0, 0.2, 0]]),
  steps: [
    [0, 'The bile duct and pancreatic duct', 'The bile duct develops from the stalk of the hepatic diverticulum and the main pancreatic duct from the ventral pancreatic bud. They normally join in a short common channel inside the duodenal wall, surrounded by the sphincter of Oddi.'],
    [0.26, 'A long common channel', 'If the ducts join outside the duodenal wall, the common channel is long and lacks a sphincter, so pancreatic juice can flow back into the bile duct. This anomalous pancreaticobiliary junction is found in most children with choledochal cysts.'],
    [0.5, 'Choledochal cyst', 'Pancreatic enzymes damage the bile duct wall, which dilates into a cyst, most often a fusiform or spherical dilatation of the common bile duct. It is commoner in girls and in East Asian populations.'],
    [0.74, 'Presentation and treatment', 'Children present with abdominal pain, jaundice, a mass, pancreatitis or cholangitis; in infants it may mimic biliary atresia. Because of the long-term risk of bile duct cancer, the cyst is removed completely and the liver drained into a loop of jejunum.'],
  ],
  build(S0) {
    const S = mirrored(S0);
    const g = S.root, D = 44;
    const liv = ellip(M(0x7a2a22, { bump: 0.6, coat: 0.5 }), V(0.4, 1.5, -0.2), [1.3, 0.5, 0.6]); g.add(liv);
    const gb = ellip(M(0x5a7a3a, { coat: 1 }), V(0.2, 1.0, 0.3), [0.14, 0.24, 0.14]); g.add(gb);
    const bM = M(0x6a8a3a, { bump: 0.3 }), bd = tube([V(-0.1, 1.1, 0), V(0, 0.4, 0.05), V(0.1, -0.4, 0.05)], 0.07, bM, 16); g.add(bd);
    const du = tube([V(0.6, 0.4, 0), V(0.8, -0.3, 0), V(0.6, -0.9, 0), V(-0.4, -1.1, 0)], 0.25, M(0xd8a088, { bump: 0.4, op: 0.75, fade: true }), 30); g.add(du);
    const pan = ellip(M(0xe8c8a0, { bump: 1.0 }), V(-0.7, -0.6, -0.2), [0.7, 0.2, 0.2]); g.add(pan);
    const pdM = M(0xf4f0e0, {}), pd = tube([V(-1.2, -0.6, 0.05), V(-0.4, -0.5, 0.05), V(0.1, -0.45, 0.05)], 0.035, pdM, 16); g.add(pd);
    const ccM = M(0xf0c040, { em: 0xa08020, emI: 0.4, fade: true }), cc = tube([V(0.1, -0.4, 0.05), V(0.35, -0.6, 0.05), V(0.55, -0.7, 0.05)], 0.04, ccM, 10); g.add(cc);
    const cyM = M(0x6a8a3a, { bump: 0.3, coat: 0.5, fade: true }), cy = ellip(cyM, V(0, 0.2, 0.05), [0.12, 0.3, 0.12]); g.add(cy);
    S.lab('Common bile duct', V(0, 0.6, 0.15), 0.02, 0.5, [44, -10]);
    S.lab('Pancreatic duct', V(-0.4, -0.5, 0.15), 0.02, 0.26, [-44, 10]);
    S.lab('Long common channel outside the duodenum', V(0.35, -0.6, 0.15), 0.26, 0.74, [44, 10]);
    S.lab('Cystic dilatation of the bile duct', V(0, 0.2, 0.4), 0.52, 1, [44, -10]);
    return (t) => {
      setOp(du.material, 0.75); setOp(ccM, ss(t, 0.26, 0.32)); const c = ss(t, 0.5, 0.64); setOp(cyM, ss(t, 0.5, 0.54)); cy.scale.set(0.12 + 0.28 * c, 0.3 + 0.12 * c, 0.12 + 0.25 * c);
    };
  },
};
