/* 3D embryos: real human embryos of Carnegie stages 9-23, from five open collections (see stages.js and ATTRIBUTION.md):
   Hikspoors et al. 2022 (CC BY 4.0; heart, vessels and organs, no body surface), Faber et al. 2021 (CC BY 4.0; hearts only),
   HDBR Atlas (CC BY-NC-SA 4.0), Multi-dimensional Human Embryo MRI (CC BY-NC-SA 4.0), NIH 3D / Virtual Human Embryo (CC BY 4.0).
   Surface, organs, real MRI sections, names, and two embryos side by side.
   All models lie in one frame: x = left of the embryo, y = cranial, z = ventral. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { t, lang } from './i18n.js?v=e65';
import { STAGES as CS, NAMES, SRC, HEART, BLOOD, LUMEN, BARE, nameOf, noteOf } from './stages.js?v=e65';
import { EARLY, PHOTOS, KIND, OUT } from './early.js?v=e65';

const $ = (s) => document.querySelector(s);
const DIR = 'data-embryo/3d/', VER = 'e1', NV = 'e65';
const cache = {};
/* the six NIH 3D surfaces, also used by the growth animation */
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

/* ---------------------------------------------------------------- compact models: surface and organs in one file */
const packs = {};
async function gun(r) {
  let buf = await r.arrayBuffer(); const u = new Uint8Array(buf);
  return u[0] === 0x1f && u[1] === 0x8b ? new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : buf;
}
export const loadPack = (src, cs) => pack(src, cs);
async function pack(src, cs) {
  const id = src + cs; if (packs[id]) return packs[id];
  if (src === 'n3') {
    const g = (await load(cs)).clone(), s = STAGES.find(x => x.cs === cs), m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(s.rot[0], s.rot[1], 0));
    const r = new THREE.Matrix4().makeRotationY(-Math.PI / 2).multiply(m); if (cs > 16) r.premultiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)); g.applyMatrix4(r); g.computeVertexNormals();
    return (packs[id] = finish({ cs, src, G: { body: g } }));
  }
  const r = await fetch(`${DIR}${id}.bin.gz?v=${NV}`); if (!r.ok) throw new Error(`${id}: ${r.status}`);
  const buf = await gun(r), hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), u = new Uint8Array(buf), G = {};
  let o = 4 + hl;
  for (const p of h.parts) {
    const n = p.v, pos = new Float32Array(n * 3), m = p.f * 3, ix = new Uint32Array(m);
    for (let a = 0; a < 3; a++) for (let i = 0, s = 0, k = o + a * n * 2; i < n; i++, k += 2) { s = (s + (u[k] | (u[k + 1] << 8))) & 65535; pos[i * 3 + a] = (s / 65535 * 2 - 1) * 1.05; }
    o += n * 6;
    for (let i = 0, s = 0; i < m; i++) { s += u[o + i] | (u[o + m + i] << 8) | (u[o + 2 * m + i] << 16) | (u[o + 3 * m + i] << 24); ix[i] = s; }
    if (src === 'mr') for (let i = 0; i < m; i += 3) { const x = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = x; }   // the MRI surfaces face inwards in the file
    o += m * 4;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeVertexNormals(); G[p.n] = g;
  }
  return (packs[id] = finish({ cs, src, G, h }));
}
const PAIR = new Set(['eyes', 'otic', 'kidneys', 'suprarenals', 'meso', 'lungs', 'drg', 'crest', 'nerves', 'somites', 'somitomeres', 'coelom', 'venplex', 'dao', 'vao', 'vitv', 'umbv', 'hcc', 'cardv', 'paa', 'inflow', 'atria']);
const bare = (x) => !!x && !x.p.G.body;   // no body surface: the parts are always shown
function finish(p) {   // size of the body, and the point of every organ where its name is fixed
  p.box = new THREE.Box3(); for (const g of p.G.body ? [p.G.body] : Object.values(p.G)) p.box.union(new THREE.Box3().setFromBufferAttribute(g.attributes.position)); p.at = {};
  for (const n in p.G) {
    if (n === 'body') continue; const a = p.G[n].attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3(); let k = 0;
    const mid = (p.box.min.x + p.box.max.x) / 2, side = PAIR.has(n);
    for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); if (side && v.x > mid) continue; c.add(v); k++; } if (!k) { for (let i = 0; i < a.count; i++) c.add(v.fromBufferAttribute(a, i)); k = a.count; } c.divideScalar(k);
    let b = 1e9; const q = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const d = v.distanceToSquared(c) + (v.x > c.x ? 0.02 : 0); if (d < b) { b = d; q.copy(v); } } p.at[n] = q;
  }
  return p;
}
const vols = {};
async function volume(p) {   // the MRI of the same embryo: every transverse slice, packed in one picture
  if (vols[p.cs]) return vols[p.cs];
  const im = new Image(); im.src = `${DIR}mv${p.cs}.webp?v=${NV}`; await im.decode();
  const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const V = p.h.vol, [D, H, W] = V.d, px = x.getImageData(0, 0, c.width, c.height).data, out = new Uint8Array(D * H * W);
  for (let k = 0, o = 0; k < D; k++) { const x0 = (k % V.nx) * W, y0 = Math.floor(k / V.nx) * H; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) out[o++] = px[((y0 + j) * c.width + x0 + i) * 4]; }
  const T = new THREE.Data3DTexture(out, W, H, D); T.format = THREE.RedFormat; T.type = THREE.UnsignedByteType; T.minFilter = T.magFilter = THREE.LinearFilter; T.unpackAlignment = 1; T.needsUpdate = true;
  return (vols[p.cs] = T);
}

/* ---------------------------------------------------------------- scene */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const allN = () => { try { return localStorage.getItem('atlas.names') === 'all'; } catch { return false; } };
const Q = { cs: 16, src: null, mode: 'body', ax: 'x', cut: 0.5, flip: false, b: null, bsrc: null, scale: false, off: new Set(), part: 'all', hot: null, names: allN(), spin: false };
let ren, scene, cam, ctl, raf = 0, started = false, A = null, B = null, quad = null, plane = new THREE.Plane(), tok = 0;
const ar = () => lang() === 'ar', L = (e, a) => (ar() ? a : e), esc = (x) => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stage = (cs) => CS.find(x => x.cs === cs);
function setup() {
  const cv = $('#e3dCv');
  ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.localClippingEnabled = true;
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(26, 1, 0.05, 60);
  const rig = new THREE.Group(); cam.add(rig); scene.add(cam); rig.add(new THREE.HemisphereLight(0xfff4ea, 0x3a2a24, 1.0));
  const k = new THREE.DirectionalLight(0xffffff, 1.7); k.position.set(2.5, 3, 4); const f = new THREE.DirectionalLight(0xffd8c4, 0.55); f.position.set(-3, -1, 2); const b = new THREE.DirectionalLight(0xc8d8ff, 0.7); b.position.set(0, 2, -8);
  for (const x of [k, f, b]) rig.add(x, x.target);
  ctl = new OrbitControls(cam, cv); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 1.2; ctl.maxDistance = 14; ctl.rotateSpeed = 0.8; ctl.autoRotateSpeed = 1.6;
  ctl.addEventListener('change', kick);
  new ResizeObserver(() => size()).observe(cv);
  const wrap = $('#e3dWrap'); let last = 0;
  wrap.addEventListener('pointermove', (e) => { if (e.buttons || performance.now() - last < 45) return; last = performance.now(); touchAt(e); });
  wrap.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') touchAt(e); });
  wrap.addEventListener('pointerleave', () => hot(null));
}
const half = () => Q.b != null;
/* models without a body surface: everything, the heart, or the way of the blood */
const partBox = () => { const b = new THREE.Box3(); for (const n of Q.part === 'heart' ? HEART : [...LUMEN, 'hcc', 'vao', 'ta', 'lvm']) if (A.p.G[n]) b.union(new THREE.Box3().setFromBufferAttribute(A.p.G[n].attributes.position)); return b; };
function part(k) { Q.part = k; Q.off.clear(); if (k !== 'all') for (const n in A.p.G) if (!(k === 'heart' ? HEART : BLOOD).includes(n)) Q.off.add(n); bars(); dress(); fit(true, k === 'all' ? undefined : [0, 0, 1]); }
function size() { const r = $('#e3dCv').getBoundingClientRect(); if (!r.width) return; ren.setSize(r.width, r.height, false); fit(false); kick(); }
/* the embryo fills the picture: distance from its own box and the shape of the window */
let dist = 4;
function fit(turn = true, dir) {
  const r = $('#e3dCv').getBoundingClientRect(); if (!r.width || !A) return;
  const w = half() ? r.width / 2 : r.width; cam.aspect = w / r.height; cam.updateProjectionMatrix();
  const near = bare(A) && !half() && Q.part !== 'all', b = near ? partBox() : A.p.box, T = Math.tan(cam.fov * Math.PI / 360), hv = (b.max.y - b.min.y) / 2, hz = Math.hypot(b.max.z - b.min.z, (b.max.x - b.min.x)) / 2, names = Q.names || Q.mode === 'organs' ? 0.8 : 1;
  const d = Math.max(hv / T / (half() ? 0.8 : 0.93), hz / T / cam.aspect / (0.93 * (cam.aspect < 1.1 ? 1 : names))) + (b.max.x - b.min.x) * 0.35, k = turn ? 1 : cam.position.distanceTo(ctl.target) / dist; dist = d;
  if (turn) { const v = dir || (Q.src === 'tu' && !half() ? [0, 0, 1] : [-1, 0, 0]); if (near) b.getCenter(ctl.target); else ctl.target.set(0, 0, 0); cam.position.set(v[0], v[1], v[2]).multiplyScalar(d).add(ctl.target); } else cam.position.sub(ctl.target).setLength(d * k).add(ctl.target);
  ctl.update(); kick();
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }
function frame() {
  raf = 0; if ($('#e3d').hidden) return;
  ctl.autoRotate = Q.spin; const moving = ctl.update();
  draw(); if (Q.spin || moving) kick();
}
function draw() {
  const cv = $('#e3dCv'), w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
  if (half()) {
    ren.setScissorTest(true); const m = Math.floor(w / 2);
    [A, B].forEach((x, i) => { if (A) A.g.visible = i === 0; if (B) B.g.visible = i === 1; ren.setViewport(i * m, 0, m, h); ren.setScissor(i * m, 0, m, h); ren.render(scene, cam); if (!x) ren.clear(); });
    ren.setScissorTest(false); ren.setViewport(0, 0, w, h);
  } else { if (A) A.g.visible = true; ren.render(scene, cam); }
  tags(w, h);
}
/* ---------------------------------------------------------------- one embryo on the stage */
function skin(n, ghost) {
  const m = new THREE.MeshPhysicalMaterial({ color: NAMES[n][2], roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.4, side: THREE.DoubleSide });
  if (n === 'body') { m.sheen = 0.7; m.sheenColor.set(0xffe2d2); m.sheenRoughness = 0.5; }
  if (ghost) { m.transparent = true; m.opacity = 0.17; m.depthWrite = false; m.side = THREE.FrontSide; } return m;
}
function put(p) {
  const g = new THREE.Group(), M = {};
  for (const n in p.G) { const m = new THREE.Mesh(p.G[n], skin(n)); m.name = n; M[n] = m; g.add(m); }
  scene.add(g); return { p, g, M };
}
function drop(x) { if (!x) return; scene.remove(x.g); for (const n in x.M) x.M[n].material.dispose(); }
function dress() {
  const cut = Q.mode === 'cut' && A && A.p.h && A.p.h.vol && !half();
  for (const x of [A, B]) if (x) {
    const org = bare(x) || (Q.mode === 'organs' && Object.keys(x.p.G).length > 1);
    for (const n in x.M) {
      const m = x.M[n]; if (n === 'body') { m.material.dispose(); m.material = skin(n, org); m.renderOrder = org ? 3 : 0; m.visible = !Q.off.has('body'); } else m.visible = org && !Q.off.has(n);
      m.material.clippingPlanes = cut ? [plane] : null;
      if (n !== 'body') { const dim = Q.hot && Q.hot !== n; m.material.emissive.set(Q.hot === n ? 0x442200 : 0); m.material.transparent = !!dim; m.material.opacity = dim ? 0.35 : 1; }
      m.material.needsUpdate = true;
    }
    const f = Q.scale && half() ? mean(x.p) / Math.max(mean(A.p), B ? mean(B.p) : 0) : 1; x.g.scale.setScalar(f);
  }
  if (quad) quad.visible = !!cut; if (cut) section(); kick();
}
const mean = (p) => { if (p.h && p.h.mm) return p.h.mm; const l = stage(p.cs).len; return (l[0] + l[1]) / 2; };   // hk: the measured length of the model

/* ---------------------------------------------------------------- the MRI section: the embryo is opened at the plane and the scan is laid on it */
const AXES = { x: ['Sagittal', 'سهمي'], z: ['Coronal', 'إكليلي'], y: ['Transverse', 'مستعرض'] };
async function section() {
  const p = A.p, V = p.h.vol, T = vols[p.cs]; if (!T) { busy(1); try { await volume(p); } finally { busy(-1); } if (A && A.p === p) dress(); return; }
  if (!quad) {
    quad = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { tex: { value: null }, c: { value: new THREE.Vector3() }, s: { value: 1 }, o: { value: new THREE.Vector3() }, d: { value: new THREE.Vector3() } },
      vertexShader: 'varying vec3 p; void main(){ p = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }',
      fragmentShader: 'precision highp sampler3D; uniform sampler3D tex; uniform vec3 c, o, d; uniform float s; varying vec3 p; void main(){ vec3 q = (p / s + c - o + 0.5).xzy / d; if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) discard; float v = texture(tex, q).r; if (v < 0.055) discard; v = clamp((v - 0.09) / 0.86, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.05, 0.035, 0.04), vec3(1.0, 0.97, 0.93), pow(v, 0.85)), 1.0); }' }));
    scene.add(quad);
  }
  const u = quad.material.uniforms; u.tex.value = T; u.c.value.fromArray(p.h.c); u.s.value = p.h.s; u.o.value.set(V.o[2], V.o[0], V.o[1]); u.d.value.set(V.d[2], V.d[1], V.d[0]);
  const a = Q.ax, x = THREE.MathUtils.lerp(p.box.min[a], p.box.max[a], 0.03 + 0.94 * Q.cut), s = (a === 'x' ? 1 : -1) * (Q.flip ? -1 : 1), n = new THREE.Vector3(); n[a] = s;   // the half with n.p > n.x is kept
  plane.set(n, -s * x); quad.position.set(0, 0, 0); quad.position[a] = x - s * 0.002; quad.rotation.set(a === 'y' ? Math.PI / 2 : 0, a === 'x' ? Math.PI / 2 : 0, 0);
  quad.visible = true; $('#e3dMm').textContent = `${((x - p.box.min[a]) / p.h.s * p.h.um / 1000).toFixed(1)} mm`; kick();
}
const viewOf = { x: () => [Q.flip ? 1 : -1, 0, 0], y: () => [-0.0001, Q.flip ? -1 : 1, 0], z: () => [0, 0, Q.flip ? -1 : 1] };

/* ---------------------------------------------------------------- names */
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
function touchAt(e) {
  if (!A || Q.mode !== 'organs') { hot(null); return; }
  const r = $('#e3dCv').getBoundingClientRect(), two = half(), W = two ? r.width / 2 : r.width, X0 = e.clientX - r.left, i = two && X0 > W ? 1 : 0, X = i ? B : A; if (!X) return;
  mouse.set((X0 - i * W) / W * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mouse, cam);
  const h = ray.intersectObjects(Object.values(X.M).filter(m => m.visible && m.name !== 'body'), false)[0]; hot(h ? h.object.name : null);
}
function hot(n) { if (Q.hot === n) return; Q.hot = n; for (const c of document.querySelectorAll('#e3dChips button')) c.classList.toggle('hot', c.dataset.n === n); dress(); }
const covered = (n) => A.M.pericard ? HEART.includes(n) && !Q.off.has('pericard') : LUMEN.includes(n) || ['jelly', 'avcush', 'oftc', 'vval', 'atsep'].includes(n);   // inside the wall: named when it is touched or opened
const V3 = new THREE.Vector3();
function tags(w, h) {
  const box = $('#e3dNm'), sv = $('#e3dLn'); if (!A || Q.mode !== 'organs' || (half() && !Q.hot)) { box.innerHTML = ''; sv.innerHTML = ''; return; }
  if (half()) {
    sv.innerHTML = ''; const n = Q.hot, c = NAMES[n][2].toString(16).padStart(6, '0');
    box.innerHTML = [A, B].map((x, i) => { if (!x || !x.p.at[n] || !x.M[n].visible) return ''; V3.copy(x.p.at[n]).multiplyScalar(x.g.scale.x).project(cam); return `<span class="two" style="left:${((V3.x + 1) / 4 + i / 2) * w}px;top:${(1 - V3.y) / 2 * h}px;--c:#${c}">${esc(nameOf(n, x.p.cs, x.p.src, ar()))}</span>`; }).join(''); return;
  }
  const P = []; for (const n in A.p.at) { if (!A.M[n].visible || !(Q.names || Q.hot === n) || (Q.hot !== n && bare(A) && Q.part === 'all' && covered(n))) continue; V3.copy(A.p.at[n]).project(cam); P.push({ n, x: (V3.x + 1) / 2 * w, y: (1 - V3.y) / 2 * h }); }
  const S = [P.filter(p => p.x < w / 2), P.filter(p => p.x >= w / 2)]; if (P.length > 5) while (Math.abs(S[0].length - S[1].length) > 2) { const k = S[0].length > S[1].length ? 0 : 1; S[k].sort((a, b) => Math.abs(a.x - w / 2) - Math.abs(b.x - w / 2)); S[1 - k].push(S[k].shift()); }
  let H = '', G = ''; const gap = 31;
  S.forEach((l, k) => { l.sort((a, b) => a.y - b.y); let y = 0; l.forEach((p) => { p.ty = Math.max(p.y, y); y = p.ty + gap; }); let over = y - gap - (h - 26); for (let i = l.length - 1; i >= 0 && over > 0; i--) { const lim = i === l.length - 1 ? h - 26 : l[i + 1].ty - gap; if (l[i].ty > lim) l[i].ty = lim; }
    for (const p of l) { const tx = k ? w - 14 : 14, m = NAMES[p.n][2].toString(16).padStart(6, '0'); H += `<span data-n="${p.n}" class="${k ? 'r' : 'l'}${Q.hot === p.n ? ' hot' : ''}" style="top:${p.ty}px;--c:#${m}">${esc(nameOf(p.n, A.p.cs, A.p.src, ar()))}</span>`; G += `<path d="M${tx} ${p.ty}L${k ? w - 150 : 150} ${p.ty}L${p.x} ${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="3.2"/>`; } });
  box.innerHTML = H; sv.innerHTML = G;
  for (const s of box.children) { const r = s.offsetWidth + 18, ln = [...box.children].indexOf(s); const q = P.find(x => x.n === s.dataset.n), k = s.classList.contains('r'), pt = sv.querySelectorAll('path')[ln]; pt.setAttribute('d', `M${k ? w - r : r} ${q.ty}L${q.x} ${q.y}`); }
}

/* ---------------------------------------------------------------- panel */
let nb = 0; const busy = (d) => { nb += d; $('#e3dBusy').hidden = nb <= 0; };
function paint() {
  const s = stage(Q.cs), two = half() ? stage(Q.b) : null, k = ar() ? 1 : 0, box = $('#e3dInfo'), cols = two ? [[s, A], [two, B]] : [[s, A]];
  box.dir = ar() ? 'rtl' : 'ltr';
  const row = (h, f) => `<tr><th scope="row">${h}</th>${cols.map(([x, m]) => `<td>${f(x, m)}</td>`).join('')}</tr>`;
  const list = (a) => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const orgs = (x, m) => m ? Object.keys(m.p.G).filter(n => n !== 'body').map(n => esc(nameOf(n, x.cs, m.p.src, ar()))).join(L(', ', '، ')) || L('surface only', 'السطح فقط') : '';
  box.innerHTML = `<div class="hd"><button data-go="-1" class="icon" aria-label="${L('Previous stage', 'المرحلة السابقة')}">‹</button><div><small>${esc(t('e_cs', s.cs))}</small><h3>${esc(s.t[k])}</h3></div><button data-go="1" class="icon" aria-label="${L('Next stage', 'المرحلة التالية')}"${Q.cs === 23 ? ' disabled' : ''}>›</button></div>
    <div class="sp"><span>${L('Specimen', 'العينة')}</span>${s.src.map(x => `<button data-src="${x}" aria-pressed="${x === Q.src}" class="${x === Q.src ? 'on' : ''}">${SRC[x].n[k]}</button>`).join('')}</div>
    ${two ? `<div class="sp"><span>${L('Compared with', 'مقارنة مع')} CS${two.cs}</span>${two.src.map(x => `<button data-bsrc="${x}" aria-pressed="${x === Q.bsrc}" class="${x === Q.bsrc ? 'on' : ''}">${SRC[x].n[k]}</button>`).join('')}</div>` : ''}
    <table>${two ? `<thead><tr><td></td>${cols.map(([x]) => `<th scope="col">CS${x.cs}</th>`).join('')}</tr></thead>` : ''}
    ${row(L('Age (days after fertilization)', 'العمر (أيام بعد الإخصاب)'), x => `<bdi dir="ltr">${x.day}</bdi><small>${L('revised 2010', 'مراجعة 2010')}: <bdi dir="ltr">≈ ${x.rev}</bdi></small>`)}
    ${row(L('Length', 'الطول'), x => `<bdi dir="ltr">${x.len[0]}–${x.len[1]} mm</bdi>`)}
    ${cols.some(([x]) => x.som) ? row(L('Somite pairs', 'أزواج السوميتات'), x => x.som ? `<bdi dir="ltr">${x.som}</bdi>` : L('not used', 'لا تُستخدم')) : ''}
    ${row(L('External features', 'العلامات الخارجية'), x => list(x.f[k]))}
    ${row(L('Organs in this model', 'الأعضاء في هذا النموذج'), orgs)}</table>
    ${cols.map(([x, m]) => { const h = m ? noteOf(x.cs, m.p.src, k) : ''; return h ? `<p class="note"><b>${L('About this specimen', 'عن هذه العينة')} (CS${x.cs}):</b> ${esc(h)}</p>` : ''; }).join('')}
    ${!two && PHOTOS[s.cs] ? `<div class="phs"><b>${L('Photographs of real embryos of this stage', 'صور لأجنة حقيقية في هذه المرحلة')}</b><div class="fg">${figs(s.cs)}</div></div>` : ''}
    <div class="rel"><b>${L('Animations of this period', 'أنيميشن لهذه الفترة')}</b>${s.rel.map(id => `<button data-an="${id}">${esc(rel(id))}</button>`).join('')}</div>
    ${cols.map(([x, m]) => m ? credit(x.cs, m.p.src, k) : '').join('')}
    <p class="cr">${L('Age, length and features: Moore, Persaud and Torchia, The Developing Human, table 5-1; revised ages: O’Rahilly and Müller 2010. The features describe the stage; one specimen may differ, and preserved embryos can be slightly deformed.', 'العمر والطول والعلامات: Moore, Persaud and Torchia, The Developing Human، جدول 5-1؛ والأعمار المراجَعة: O’Rahilly and Müller 2010. العلامات تصف المرحلة، وقد تختلف عينة بعينها، والعينات المحفوظة قد يتغير شكلها قليلًا.')}</p>`;
  dispatchEvent(new CustomEvent('atlas:organs', { detail: [...new Set(cols.flatMap(([, m]) => m ? Object.keys(m.p.G).filter(n => n !== 'body').map(n => HEART.includes(n) ? 'heart' : ['dao', 'vao', 'paa', 'ta', 'asao', 'putr', 'cardv', 'ivc', 'veins'].includes(n) ? 'vessels' : n === 'endo' ? 'gut' : n) : []))] }));
  for (const b of box.querySelectorAll('[data-go]')) b.onclick = () => show3d(Q.cs + +b.dataset.go);
  wire(box);
  for (const b of box.querySelectorAll('[data-src]')) b.onclick = () => { const was = Q.src; Q.src = b.dataset.src; refresh(was === 'tu' || Q.src === 'tu'); };
  for (const b of box.querySelectorAll('[data-bsrc]')) b.onclick = () => { Q.bsrc = b.dataset.bsrc; refresh(); };
  for (const b of box.querySelectorAll('[data-an]')) b.onclick = () => dispatchEvent(new CustomEvent('atlas:anim', { detail: b.dataset.an }));
}
let ANL = {}; const rel = (id) => (ANL[id] || id).split(/[:(]/)[0].trim(); export function setTitles(list) { ANL = Object.fromEntries(list.map(a => [a.id, a.title])); }
const credit = (cs, src, k) => { const c = SRC[src]; return `<p class="cr"><b>CS${cs} · ${c.n[k]}</b> ${esc(c.how[k])}. ${L('Source', 'المصدر')}: <a href="${c.url(cs)}" target="_blank" rel="noopener">${esc(c.cr)}</a>, <a href="${c.lu}" target="_blank" rel="noopener">${c.lic}</a>, ${c.ad ? c.ad[k] : L('adapted (simplified and smoothed)', 'بتصرف (تبسيط وتنعيم)')}.</p>`; };
function bars() {
  const k = ar() ? 1 : 0, org = A && Object.keys(A.p.G).length > 1, vol = A && A.p.h && A.p.h.vol;
  mark(Q.cs);
  const M = [['body', L('Surface', 'السطح'), !bare(A) || (B && !bare(B))], ['organs', L('Organs', 'الأعضاء'), org || (B && Object.keys(B.p.G).length > 1)], ['cut', L('MRI section', 'مقطع بالرنين'), !half() && stage(Q.cs).src.includes('mr')]];
  const bar = $('#e3dBar'); bar.dir = ar() ? 'rtl' : 'ltr';
  bar.innerHTML = `${bare(A) && !half() ? '' : `<div class="seg" role="group" aria-label="${L('Display', 'طريقة العرض')}">${M.map(([m, n, ok]) => `<button data-m="${m}" aria-pressed="${Q.mode === m}" class="${Q.mode === m ? 'on' : ''}"${ok ? '' : ' disabled'}>${n}</button>`).join('')}</div>`}
    ${Q.mode === 'cut' && vol ? `<div class="seg" role="group" aria-label="${L('Plane', 'المستوى')}">${Object.keys(AXES).map(a => `<button data-ax="${a}" aria-pressed="${Q.ax === a}" class="${Q.ax === a ? 'on' : ''}">${AXES[a][k]}</button>`).join('')}</div><label class="sl"><input id="e3dCut" type="range" min="0" max="1" step="0.005" value="${Q.cut}" aria-label="${L('Position of the section', 'موضع المقطع')}"><span id="e3dMm" dir="ltr"></span></label><button data-x="flip">${L('Other side', 'الجهة الأخرى')}</button>`
    : `<div class="seg" role="group" aria-label="${L('View', 'زاوية الرؤية')}"><button data-v="-1,0,0">${L('Right', 'يمين')}</button><button data-v="1,0,0">${L('Left', 'يسار')}</button><button data-v="0,0,1">${L('Front', 'أمام')}</button><button data-v="0,0,-1">${L('Back', 'خلف')}</button></div>`}
    ${bare(A) && !half() ? `<div class="seg" role="group" aria-label="${L('Parts', 'الأجزاء')}">${[['all', Q.src === 'tu' ? L('Whole heart', 'القلب كله') : L('Whole model', 'النموذج كله')], ...(Q.src === 'tu' ? [] : [['heart', L('Heart', 'القلب')]]), ['blood', Q.src === 'tu' ? L('Cavities and vessels', 'التجاويف والأوعية') : L('Blood vessels', 'الأوعية والدم')]].map(([p, n]) => `<button data-p="${p}" aria-pressed="${Q.part === p}" class="${Q.part === p ? 'on' : ''}">${n}</button>`).join('')}</div>` : ''}
    ${Q.mode === 'organs' && !half() ? `<button data-x="names" aria-pressed="${Q.names}" class="${Q.names ? 'on' : ''}">${L('All names', 'كل الأسماء')}</button>` : ''}
    <label class="cmp">${L('Compare with', 'قارن مع')} <select id="e3dB"><option value="">${L('none', 'بدون')}</option>${CS.map(s => `<option value="${s.cs}"${Q.b === s.cs ? ' selected' : ''}>CS${s.cs}</option>`).join('')}</select></label>
    ${half() ? `<label class="cmp"><input id="e3dSc" type="checkbox"${Q.scale ? ' checked' : ''}> ${L('true relative size', 'الحجم النسبي الحقيقي')}</label>` : ''}`;
  for (const b of bar.querySelectorAll('[data-m]')) b.onclick = () => mode(b.dataset.m);
  for (const b of bar.querySelectorAll('[data-ax]')) b.onclick = () => { Q.ax = b.dataset.ax; Q.cut = 0.5; Q.flip = false; bars(); dress(); fit(true, viewOf[Q.ax]()); };
  for (const b of bar.querySelectorAll('[data-v]')) b.onclick = () => fit(true, b.dataset.v.split(',').map(Number));
  for (const b of bar.querySelectorAll('[data-p]')) b.onclick = () => part(b.dataset.p);
  const q = (s) => bar.querySelector(s);
  if (q('#e3dCut')) q('#e3dCut').oninput = (e) => { Q.cut = +e.target.value; section(); };
  if (q('[data-x=flip]')) q('[data-x=flip]').onclick = () => { Q.flip = !Q.flip; dress(); fit(true, viewOf[Q.ax]()); };
  if (q('[data-x=names]')) q('[data-x=names]').onclick = () => { Q.names = !Q.names; try { localStorage.setItem('atlas.names', Q.names ? 'all' : 'hover'); } catch { /* storage blocked */ } bars(); fit(false); };
  q('#e3dB').onchange = (e) => { Q.b = e.target.value ? +e.target.value : null; Q.bsrc = null; if (Q.b != null && Q.mode === 'cut') Q.mode = 'body'; refresh(true); };
  if (q('#e3dSc')) q('#e3dSc').onchange = (e) => { Q.scale = e.target.checked; dress(); };
  const ch = $('#e3dChips'); ch.dir = ar() ? 'rtl' : 'ltr'; ch.hidden = Q.mode !== 'organs'; ch.innerHTML = '';
  if (Q.mode === 'organs') { const set = new Set([A, B].flatMap(x => x ? Object.keys(x.p.G) : [])); const only = bare(A) && !half() && Q.part !== 'all' ? (Q.part === 'heart' ? HEART : BLOOD) : null; for (const n of Object.keys(NAMES)) if (set.has(n) && (!only || only.includes(n))) { const b = document.createElement('button'); b.dataset.n = n; b.style.setProperty('--c', '#' + NAMES[n][2].toString(16).padStart(6, '0')); b.textContent = nameOf(n, Q.cs, Q.src, ar()); b.className = Q.off.has(n) ? 'off' : ''; b.setAttribute('aria-pressed', !Q.off.has(n)); b.onclick = () => { Q.off.has(n) ? Q.off.delete(n) : Q.off.add(n); b.classList.toggle('off', Q.off.has(n)); b.setAttribute('aria-pressed', !Q.off.has(n)); dress(); }; b.onpointerenter = (e) => { if (e.pointerType === 'mouse' && n !== 'body') hot(n); }; b.onpointerleave = () => hot(null); ch.appendChild(b); } }
  $('#e3dTwo').hidden = !half(); if (half()) $('#e3dTwo').innerHTML = [Q.cs, Q.b].map(c => `<span dir="ltr"><b>CS${c}</b> <bdi>${stage(c).day}</bdi> <bdi>${L('days', 'يوم')}</bdi> · <bdi dir="ltr">${stage(c).len.join('–')} mm</bdi></span>`).join('');
  $('#e3dSpin').classList.toggle('on', Q.spin); $('#e3dSpin').setAttribute('aria-pressed', Q.spin);
}
function mode(m) {
  Q.mode = m; const s = stage(Q.cs);
  if (m === 'cut') { Q.spin = false; if (Q.src !== 'mr') { Q.src = 'mr'; refresh().then(() => fit(true, viewOf[Q.ax]())); return; } bars(); dress(); fit(true, viewOf[Q.ax]()); tell(); return; }
  if (m === 'organs' && Q.src === 'n3' && s.src[0] !== 'n3') { Q.src = s.src[0]; refresh(); return; }
  bars(); dress(); fit(false); tell();
}
const tell = () => dispatchEvent(new CustomEvent('atlas:where', { detail: `embryo=cs${Q.cs}${Q.b != null ? `&with=cs${Q.b}` : ''}${Q.mode !== 'body' ? `&view=${Q.mode}` : ''}` }));
async function refresh(turn) {
  const id = ++tok, s = stage(Q.cs); if (Q.b != null && Q.mode === 'cut') Q.mode = 'body'; if (!s.src.includes(Q.src)) Q.src = s.src[0];
  if (Q.mode === 'cut') { if (s.src.includes('mr')) Q.src = 'mr'; else Q.mode = 'body'; } if (Q.mode === 'organs' && Q.src === 'n3') Q.mode = 'body';
  if (BARE.includes(Q.src) && Q.b == null && Q.mode !== 'organs') { Q.mode = 'organs'; Q.back = true; } else if (!BARE.includes(Q.src) && Q.back) { Q.back = false; Q.mode = 'body'; }
  if (Q.b != null) { const b = stage(Q.b); if (!b.src.includes(Q.bsrc)) Q.bsrc = b.src.includes(Q.src) ? Q.src : b.src[0]; }
  if (BARE.includes(Q.src) && Q.b != null && BARE.includes(Q.bsrc) && Q.mode === 'body') { Q.mode = 'organs'; Q.back = true; }   // two embryos without a body surface
  busy(1);
  try {
    const [pa, pb] = await Promise.all([pack(Q.src, Q.cs), Q.b != null ? pack(Q.bsrc, Q.b) : null]); if (id !== tok) return;
    if (Q.part !== 'all') { Q.part = 'all'; Q.off.clear(); turn = true; }
    drop(A); drop(B); A = put(pa); B = pb ? put(pb) : null; Q.hot = null; bars(); paint(); dress(); fit(!!turn || !dist || dist === 4);
    tell();
  } catch (e) { $('#e3dInfo').innerHTML = `<p role="alert">${L('This model could not be loaded. Check the connection and try again.', 'تعذّر تحميل النموذج. راجع الاتصال بالإنترنت وحاول مرة أخرى.')}</p>`; throw e; } finally { busy(-1); }
}
/* ---------------------------------------------------------------- stages 1-8: photographs and drawings, no 3D model */
const figs = (cs) => { const k = ar() ? 1 : 0; return (PHOTOS[cs] || []).map(([id, kd, e, a, by, lic, url]) => `<figure class="k${kd}"><button data-im="${id}" aria-label="${esc(k ? a : e)}"><img src="data-embryo/img/${id}.webp" alt="" loading="lazy"></button><figcaption><b>${esc(KIND[kd][k])}</b>${esc(k ? a : e)}<small dir="ltr"><a href="${url}" target="_blank" rel="noopener">${esc(by)}</a>, ${esc(lic)}</small></figcaption></figure>`).join(''); };
const wire = (box) => { for (const b of box.querySelectorAll('[data-im]')) b.onclick = () => { location.hash = `image=${b.dataset.im}`; }; };
function early(on) {
  const w = $('#e3dWrap'); let p = $('#e3dPh'); if (!p) { p = document.createElement('div'); p.id = 'e3dPh'; p.tabIndex = 0; w.appendChild(p); }
  w.classList.toggle('early', on); p.hidden = !on; $('#e3dBar').hidden = on; if (on) $('#e3dChips').hidden = true; return p;
}
function showEarly() {
  const s = EARLY.find(x => x.cs === Q.early), k = ar() ? 1 : 0, p = early(true), box = $('#e3dInfo'); ++tok; Q.spin = false;
  p.dir = box.dir = k ? 'rtl' : 'ltr'; p.setAttribute('aria-label', L('Pictures of this stage', 'صور هذه المرحلة'));
  p.innerHTML = `<p class="lead">${s.lab ? L('In the uterus this stage cannot be photographed alive. The first two pictures show real human embryos in the laboratory; the others are schemes. Press a picture to enlarge it.', 'لا يمكن تصوير هذه المرحلة حية داخل الرحم. أول صورتين لأجنة بشرية حقيقية في المعمل، والباقي رسوم توضيحية. اضغط على الصورة لتكبيرها.') : L('Pictures, not a 3D model. Press a picture to enlarge it.', 'صور وليست نموذجًا ثلاثي الأبعاد. اضغط على الصورة لتكبيرها.')}</p><div class="fg n${PHOTOS[s.cs].length}">${figs(s.cs)}</div>`; wire(p); p.scrollTop = 0;
  const row = (h, v) => `<tr><th scope="row">${h}</th><td>${v}</td></tr>`;
  box.innerHTML = `<div class="hd"><button data-go="-1" class="icon" aria-label="${L('Previous stage', 'المرحلة السابقة')}"${s.cs === 1 ? ' disabled' : ''}>‹</button><div><small>${esc(t('e_cs', s.cs))}</small><h3>${esc(s.t[k])}</h3></div><button data-go="1" class="icon" aria-label="${L('Next stage', 'المرحلة التالية')}">›</button></div>
    <table>${row(L('Age (days after fertilization)', 'العمر (أيام بعد الإخصاب)'), `<bdi dir="ltr">${s.day}</bdi><small>${L('revised 2010', 'مراجعة 2010')}: <bdi dir="ltr">≈ ${s.rev}</bdi></small>`)}${row(L('Size', 'الحجم'), `<bdi dir="ltr">${s.len} mm</bdi>`)}${row(L('Features', 'العلامات'), `<ul>${s.f[k].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`)}</table>
    ${OUT[s.cs] ? `<p class="note">${L('A 3D reconstruction of this stage exists in the 3D Atlas of Human Embryology (Amsterdam). Its licence, CC BY-NC-ND 4.0, does not allow adapted copies, so it is only linked here:', 'توجد إعادة بناء ثلاثية الأبعاد لهذه المرحلة في أطلس أمستردام 3D Atlas of Human Embryology. ورخصته CC BY-NC-ND 4.0 لا تسمح بنسخ معدّلة، لذلك نضع الرابط فقط:')} <a href="${OUT[s.cs]}" target="_blank" rel="noopener">3dembryoatlas.com</a></p>` : ''}
    <div class="rel"><b>${L('Animations of this period', 'أنيميشن لهذه الفترة')}</b>${s.rel.map(id => `<button data-an="${id}">${esc(rel(id))}</button>`).join('')}</div>
    <p class="cr">${L('Age and features: Moore, Persaud and Torchia, The Developing Human; O’Rahilly and Müller 1987 and 2010 (revised mean ages as listed by de Bakker, Life 2023;13:1084).', 'العمر والعلامات: Moore, Persaud and Torchia, The Developing Human؛ وO’Rahilly and Müller 1987 و2010 (متوسط الأعمار المراجَعة كما في de Bakker, Life 2023;13:1084).')}</p>`;
  for (const b of box.querySelectorAll('[data-go]')) b.onclick = () => show3d(s.cs + +b.dataset.go);
  for (const b of box.querySelectorAll('[data-an]')) b.onclick = () => dispatchEvent(new CustomEvent('atlas:anim', { detail: b.dataset.an }));
  box.scrollTop = 0; mark(s.cs); dispatchEvent(new CustomEvent('atlas:where', { detail: `embryo=cs${s.cs}` }));
}
function mark(cs) { for (const b of $('#e3dStages').children) { const on = +b.dataset.cs === cs; if (on && !b.classList.contains('on')) { const p = b.parentElement; p.scrollLeft += b.getBoundingClientRect().left - p.getBoundingClientRect().left - p.clientWidth / 2 + b.offsetWidth / 2; } b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); } }
export async function show3d(cs, opt = {}) {
  if (!started) {
    started = true; setup();
    const bar = $('#e3dStages'); bar.innerHTML = '';
    for (const s of EARLY) { const b = document.createElement('button'); b.dataset.cs = s.cs; b.className = 'ph'; b.innerHTML = `CS${s.cs}<small dir="ltr">${s.day}</small>`; b.setAttribute('aria-label', `Carnegie stage ${s.cs}, day ${s.day}, pictures`); b.onclick = () => show3d(s.cs); bar.appendChild(b); }
    for (const s of CS) { const b = document.createElement('button'); b.dataset.cs = s.cs; b.innerHTML = `CS${s.cs}<small dir="ltr">${s.day}</small>`; b.setAttribute('aria-label', `Carnegie stage ${s.cs}, day ${s.day}`); b.onclick = () => show3d(s.cs); bar.appendChild(b); }
    $('#e3dSpin').onclick = () => { Q.spin = !Q.spin; bars(); kick(); };
    $('#e3dReset').onclick = () => fit(true, Q.mode === 'cut' ? viewOf[Q.ax]() : undefined);
    $('#e3dSnap').onclick = snap;
    if (calm) Q.spin = false;
  }
  if (cs && +cs < 9) { Q.early = Math.max(1, Math.round(+cs)); showEarly(); return; } if (!cs && Q.early) { showEarly(); return; }
  const first = !A || !!Q.early; if (Q.early) { Q.early = 0; early(false); size(); }
  if (cs) Q.cs = Math.min(23, Math.max(9, +cs)); if ('with' in opt) { Q.b = +opt.with || null; Q.mode = opt.view || 'body'; } else if (opt.view) Q.mode = opt.view;
  await refresh(first);
}
function snap() {   // the saved picture carries its source and licence
  draw(); const c = ren.domElement, o = document.createElement('canvas'), h = Math.round(c.width / 38) + 16; o.width = c.width; o.height = c.height + h; const x = o.getContext('2d');
  x.fillStyle = '#17181c'; x.fillRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); x.fillStyle = '#d9d2c3'; let f = Math.round(h * 0.5); const T = [[Q.cs, Q.src], ...(half() ? [[Q.b, Q.bsrc]] : [])].map(([s, r]) => `CS${s}: ${SRC[r].cr.split(';')[0]}, ${SRC[r].lic}`).join('  |  ') + '  |  Virtual Embryology Atlas';
  x.font = `${f}px sans-serif`; while (x.measureText(T).width > o.width - 20 && f > 7) { f--; x.font = `${f}px sans-serif`; } x.fillText(T, 10, c.height + h * 0.65);
  const a = document.createElement('a'); a.download = `embryo-CS${Q.cs}${half() ? `-CS${Q.b}` : ''}.png`; a.href = o.toDataURL('image/png'); a.click();
}
export function lang3d() { if (Q.early) { showEarly(); return; } if (A) { bars(); paint(); dress(); } }
export const dbg3d = { Q, mode, refresh, fit, get A() { return A; } };
