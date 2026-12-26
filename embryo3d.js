/* 3D embryos: real Carnegie Collection embryos (stages 12-23) as surfaces, rotatable.
   Models: kbrowne, NIH 3D (3DPX-016950...016955), CC BY 4.0, segmented from the Virtual Human Embryo Project
   (Carnegie Collection of Embryology, National Museum of Health and Medicine). Adapted: simplified, smoothed,
   and stages 12-16 stretched 2.4x along the section axis to restore their proportions. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { t } from './i18n.js?v=e41';

const $ = (s) => document.querySelector(s);
const DIR = 'data-embryo/3d/', VER = 'e1';
let ren, scene, cam, ctl, pivot, mesh = null, raf = 0, started = false, cur = null, wire = false;
const cache = {};
// Ages are approximate post-fertilization days and greatest lengths for each Carnegie stage.
export const STAGES = [
  { cs: 12, entry: '3DPX-016955', rot: [Math.PI / 2, 0], age: '≈ 26 days', len: '3–5 mm',
    t: 'Upper limb buds appear', d: 'The embryo is C-shaped with about 21–29 pairs of somites along the back. Three pharyngeal arches are visible, the heart forms a large bulge, the rostral neuropore has closed and the caudal neuropore is closing. The upper limb buds appear.' },
  { cs: 14, entry: '3DPX-016954', rot: [Math.PI / 2, 0], age: '≈ 32 days', len: '5–7 mm',
    t: 'Lens pits and growing limb buds', d: 'The lower limb buds, which begin at stage 13, are now distinct, and the upper limb buds lengthen. The lens pit and optic cup form in the eye, the head grows quickly over the large heart prominence, and the somites are still clearly visible along the back.' },
  { cs: 16, entry: '3DPX-016953', rot: [Math.PI / 2, 0], age: '≈ 37–39 days', len: '8–11 mm',
    t: 'Hand plates and foot plates', d: 'The hand plate is distinct and the foot plate forms. Retinal pigment becomes visible in the eye, and the auricular hillocks that will form the external ear appear around the first pharyngeal groove.' },
  { cs: 18, entry: '3DPX-016952', rot: [0, Math.PI / 2], age: '≈ 44 days', len: '13–17 mm',
    t: 'Finger rays', d: 'Digital (finger) rays appear in the hand plate and toe rays begin in the foot plate. The elbow region becomes visible, the trunk straightens and the head becomes more rounded.' },
  { cs: 20, entry: '3DPX-016951', rot: [0, Math.PI / 2], age: '≈ 51 days', len: '18–22 mm',
    t: 'Limbs bend at the elbows', d: 'The upper limbs are longer and bend at the elbows, and the hands approach each other in front of the trunk. The fingers are distinct but still short, and the toes begin to separate.' },
  { cs: 23, entry: '3DPX-016950', rot: [0, Math.PI / 2], age: '≈ 56–60 days', len: '27–31 mm',
    t: 'End of the embryonic period', d: 'The last embryonic stage. The head is rounded, the eyelids are closing, the external ears are well formed, and the limbs have separate fingers and toes. From now on the conceptus is called a fetus.' },
];

export async function loadStage(cs) { return load(cs); }
async function load(cs) {
  if (cache[cs]) return cache[cs];
  const r = await fetch(`${DIR}cs${cs}.bin.gz?v=${VER}`); if (!r.ok) throw new Error(`cs${cs}: ${r.status}`);
  let buf = await r.arrayBuffer(); const u8 = new Uint8Array(buf);
  if (u8[0] === 0x1f && u8[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  let o = 4 + hl; const q = new Uint16Array(buf, o, h.v * 3); o += h.v * 6; if (o % 4) o += 2;
  const idx = new Uint32Array(buf, o, h.f * 3), pos = new Float32Array(h.v * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = q[i] / 65535 * 2 - 1;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  return (cache[cs] = g);
}
function setup() {
  const cv = $('#e3dCv');
  ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1, 0.05, 50); cam.position.set(0, 0, 4.4);
  scene.add(new THREE.HemisphereLight(0xfff4ea, 0x3a2a24, 1.0));
  const k = new THREE.DirectionalLight(0xffffff, 1.7); k.position.set(2.5, 3, 4); scene.add(k);
  const f = new THREE.DirectionalLight(0xffd8c4, 0.55); f.position.set(-3, -1, 2); scene.add(f);
  const b = new THREE.DirectionalLight(0xc8d8ff, 0.7); b.position.set(0, 2, -4); scene.add(b);
  pivot = new THREE.Group(); scene.add(pivot);
  ctl = new OrbitControls(cam, cv); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 1.2; ctl.maxDistance = 9; ctl.rotateSpeed = 0.8;
  ctl.addEventListener('change', kick);
  new ResizeObserver(size).observe(cv); size();
}
function size() { const cv = $('#e3dCv'), r = cv.getBoundingClientRect(); if (!r.width) return; ren.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.zoom = Math.min(1, cam.aspect); cam.updateProjectionMatrix(); kick(); }
let spin = true, idle = 0;
function kick() { if (!raf) raf = requestAnimationFrame(frame); }
function frame() {
  raf = 0;
  if (spin && mesh) { pivot.rotation.y += 0.004; }
  const moving = ctl.update();
  ren.render(scene, cam);
  if (spin || moving) kick();
}
function paintInfo(s) {
  const box = $('#e3dInfo');
  box.innerHTML = `<small>${t('e_cs', s.cs)} · ${s.age} · ${s.len}</small><h3>${s.t}</h3><p>${s.d}</p>
    <p class="cr">${t('e_3d_credit')} · <a href="https://3d.nih.gov/entries/${s.entry}" target="_blank" rel="noopener">NIH 3D ${s.entry}</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p>`;
  for (const b of $('#e3dStages').children) b.classList.toggle('on', +b.dataset.cs === s.cs);
}
export async function show3d(cs) {
  if (!started) {
    started = true; setup();
    const bar = $('#e3dStages'); bar.innerHTML = '';
    for (const s of STAGES) { const b = document.createElement('button'); b.dataset.cs = s.cs; b.textContent = `CS${s.cs}`; b.onclick = () => show3d(s.cs); bar.appendChild(b); }
    $('#e3dSpin').onclick = () => { spin = !spin; $('#e3dSpin').classList.toggle('on', spin); kick(); };
    $('#e3dReset').onclick = () => { if (cur) place(cur); };
    $('#e3dWire').onclick = () => { wire = !wire; $('#e3dWire').classList.toggle('on', wire); if (mesh) mesh.material.wireframe = wire; kick(); };
    $('#e3dSnap').onclick = () => { ren.render(scene, cam); const a = document.createElement('a'); a.download = `embryo-CS${cur.cs}.png`; a.href = ren.domElement.toDataURL('image/png'); a.click(); };
  }
  const s = STAGES.find(x => x.cs === (cs || (cur && cur.cs) || 16)); cur = s; paintInfo(s);
  $('#e3dBusy').hidden = false;
  try {
    const g = await load(s.cs); if (cur !== s) return;
    if (mesh) pivot.remove(mesh);
    mesh = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0xeab9a3, roughness: 0.5, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.7, sheenColor: 0xffe2d2, sheenRoughness: 0.5, wireframe: wire }));
    pivot.add(mesh); place(s); size();
  } finally { $('#e3dBusy').hidden = true; }
}
function place(s) {
  mesh.rotation.set(s.rot[0], s.rot[1], 0); pivot.rotation.set(0, 0, 0); cam.position.set(0, 0, 4.4); ctl.target.set(0, 0, 0); ctl.update(); kick();
}
export function lang3d() { if (cur) paintInfo(cur); }
