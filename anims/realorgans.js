/* ---------- 499. */
import * as THREE from 'three';
import { cast, cam } from './_real.js?v=e59';

export default {
  id: 'realorgans', look: 'real', title: 'Inside real embryos: the organs from day 24 to day 56', ch: 'General embryology', sys: 'Early development', dur: 75, poster: 0.72,
  ...cam,
  steps: [
    [0, 'Days 24 to 25: a tube and a beating heart', 'This is a real human embryo of about three millimeters, Carnegie stage 11. The neural tube runs along the whole back, and its opening at the head end is just closing. The heart is a looped tube that already beats. The somites stand in two rows beside the neural tube.'],
    [0.2, 'Days 28 to 30: heart and liver', 'At stage 13 the heart makes a large bulge below the head. Just below it the liver has begun to grow. Two pairs of vesicles lie beside the brain. The optic vesicles will form the eyes, and the otic vesicles will form the inner ears.'],
    [0.4, 'Days 37 to 40: the brain bends', 'At stage 16 the brain has made its bends, and its vesicles bulge. The liver is now nearly as large as the heart. Dorsal root ganglia form a chain beside the spinal cord, one for each segment.'],
    [0.6, 'Days 49 to 51: the chest and the belly', 'At stage 20 the trachea and the two lungs lie behind the heart. The liver is now the largest organ of the belly, because it makes the blood cells. A loop of the gut has entered the umbilical cord.'],
    [0.8, 'Day 56: every organ is in place', 'This is the last embryonic stage, stage 23. The embryo is about thirty millimeters long. The hemispheres have grown over the brain. The kidneys and the suprarenal glands lie behind the liver. Loops of gut are still in the cord, and this is normal until about week ten.'],
  ],
  build(S) {
    const C = cast(S, [
      { src: 'hd', cs: 11, a: 0, b: 0.2, size: 1.16, show: ['ntube', 'heart', 'somites', 'eyes', 'otic'] },
      { src: 'hd', cs: 13, a: 0.2, b: 0.4, size: 1.22, show: ['ntube', 'heart', 'liver', 'eyes', 'otic'] },
      { src: 'hd', cs: 16, a: 0.4, b: 0.6, size: 1.26, show: ['ntube', 'heart', 'liver', 'drg', 'eyes'] },
      { src: 'hd', cs: 20, a: 0.6, b: 0.8, size: 1.3, show: ['lungs', 'heart', 'liver', 'gut', 'ntube'] },
      { src: 'hd', cs: 23, a: 0.8, b: 1, size: 1.34, show: ['ntube', 'heart', 'lungs', 'liver', 'gut', 'kidneys', 'suprarenals', 'stomach', 'eyes'] },
    ], (q) => Math.PI / 2 - 0.42 + 0.84 * q);
    const L = (i, n, t, a, b, d) => S.lab(t, C.at(i, n), a, b, d);
    L(0, 'ntube', 'Neural tube', 0.02, 0.197, [-60, -46]); L(0, 'heart', 'Heart', 0.03, 0.197, [70, 30]); L(0, 'somites', 'Somites', 0.04, 0.197, [-70, 40]);
    L(1, 'heart', 'Heart', 0.222, 0.397, [76, -10]); L(1, 'liver', 'Liver', 0.23, 0.397, [60, 60]); L(1, 'eyes', 'Optic vesicle', 0.24, 0.397, [80, 24]); L(1, 'otic', 'Otic vesicle', 0.24, 0.397, [-20, -54]);
    L(2, 'ntube', 'Brain and spinal cord', 0.422, 0.597, [-90, -40]); L(2, 'liver', 'Liver', 0.43, 0.597, [80, 40]); L(2, 'heart', 'Heart', 0.43, 0.597, [80, -14]); L(2, 'drg', 'Dorsal root ganglia', 0.44, 0.597, [-84, 20]);
    L(3, 'lungs', 'Trachea and lungs', 0.622, 0.797, [-90, -30]); L(3, 'heart', 'Heart', 0.63, 0.797, [84, -40]); L(3, 'liver', 'Liver', 0.63, 0.797, [90, 10]); L(3, 'gut', 'Gut loop in the cord', 0.64, 0.797, [80, 46]);
    L(4, 'ntube', 'Brain', 0.822, 1, [-80, -30]); L(4, 'lungs', 'Lungs', 0.83, 1, [-84, -20]); L(4, 'liver', 'Liver', 0.83, 1, [90, -14]); L(4, 'gut', 'Gut loops', 0.84, 1, [84, 34]); L(4, 'kidneys', 'Kidney', 0.84, 1, [-84, 34]); L(4, 'suprarenals', 'Suprarenal gland', 0.84, 1, [-96, -4]);
    return (t) => C.set(t);
  },
};
