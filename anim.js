/* Embryology animations: original 3D animations drawn in code with three.js (no outside images or models,
   except the growth series, which reuses the NIH 3D Carnegie embryos of embryo3d.js).
   Each animation runs on a 0-1 timeline with captioned steps and labels that follow the structures. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { t as tr, lang } from './i18n.js?v=e65';
import { STAGES, loadStage } from './embryo3d.js?v=e65';
import { script, scriptAt, toggleText, arabic, wantArabic } from './plus.js?v=e65';

const $ = (s) => document.querySelector(s);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (t, a, b) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerp = (a, b, x) => a + (b - a) * x;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const win = (t, a, b, r = 0.025) => ss(t, a, a + r) * (1 - ss(t, b - r, b));   // 0..1 inside [a,b] with soft edges
const rnd = (s) => { let x = s >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; };

// Conventional germ-layer colours used in embryology teaching.
const C = {
  ecto: 0x4f8de8, neuro: 0x7b57d6, meso: 0xe0524c, endo: 0xf2be45, noto: 0xd2479a, crest: 0x37b877,
  cell: 0xf1b7a1, zona: 0xdde8f3, troph: 0xd99b5f, syn: 0xb55d3a, blood: 0xb81f2a, amnion: 0x8fd0e8,
  yolk: 0xf6d26a, endom: 0xe9a3a8, gland: 0xf3c6c9, heart: 0xd8434f, gut: 0xf2be45, colon: 0x58b86b,
};

/* ---------------------------------------------------------------- materials and geometry helpers */
// Soft tissue surface: a tileable value-noise height field turned into a normal map (drawn once, no image files).
const TISSUE = (() => {
  if (typeof document === 'undefined') return null;
  const N = 256, h = new Float32Array(N * N), R = rnd(7);
  for (const [f, a] of [[8, 1], [16, 0.55], [32, 0.3], [64, 0.16]]) {
    const g = Array.from({ length: f * f }, () => R());
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * f, fy = y / N * f, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), G = (i, j) => g[((j % f) * f) + (i % f)];
      const v = (G(x0, y0) * (1 - sx) + G(x0 + 1, y0) * sx) * (1 - sy) + (G(x0, y0 + 1) * (1 - sx) + G(x0 + 1, y0 + 1) * sx) * sy;
      h[y * N + x] += v * a;
    }
  }
  const c = document.createElement('canvas'); c.width = c.height = N; const ctx = c.getContext('2d'), img = ctx.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const H = (i, j) => h[((j + N) % N) * N + ((i + N) % N)], dx = (H(x + 1, y) - H(x - 1, y)) * 2.2, dy = (H(x, y + 1) - H(x, y - 1)) * 2.2, l = Math.hypot(dx, dy, 1), k = (y * N + x) * 4;
    img.data[k] = (-dx / l * 0.5 + 0.5) * 255; img.data[k + 1] = (-dy / l * 0.5 + 0.5) * 255; img.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 3); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4;
  // matching roughness field: moist hollows shine, raised ridges stay matte (green channel is read)
  let lo = Infinity, hi = -Infinity; for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const c2 = document.createElement('canvas'); c2.width = c2.height = N; const x2 = c2.getContext('2d'), im2 = x2.createImageData(N, N);
  for (let i = 0; i < N * N; i++) { const v = (h[i] - lo) / (hi - lo), r = Math.round((0.62 + 0.38 * v) * 255); im2.data[i * 4] = im2.data[i * 4 + 1] = im2.data[i * 4 + 2] = r; im2.data[i * 4 + 3] = 255; }
  x2.putImageData(im2, 0, 0);
  const rt = new THREE.CanvasTexture(c2); rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(4, 3); rt.colorSpace = THREE.NoColorSpace; t.userData.rough = rt;
  return t;
})();
function M(color, o = {}) {
  const op = o.op ?? 1;
  const m = new THREE.MeshPhysicalMaterial({
    color, roughness: o.rough ?? 0.5, metalness: 0, clearcoat: o.coat ?? 0.25, clearcoatRoughness: o.coatR ?? 0.45,
    sheen: o.sheen ?? 0.45, sheenColor: o.sheenC ?? 0xffffff, sheenRoughness: o.sheenR ?? 0.6,
    transparent: op < 1 || !!o.fade, opacity: op, depthWrite: op >= 1,
    side: o.side ?? THREE.FrontSide, vertexColors: !!o.vc, emissive: o.em ?? 0x000000, emissiveIntensity: o.emI ?? 0,
  });
  if (TISSUE && !o.flat && !o.em) { m.normalMap = TISSUE; const k = o.bump ?? 0.3; m.normalScale.set(k, k); if (!o.op || o.op >= 1) m.roughnessMap = TISSUE.userData.rough; }
  m.userData.op = op;
  if (o.clip) m.clippingPlanes = o.clip;
  return m;
}
const setOp = (mat, k) => { mat.opacity = (mat.userData.op ?? 1) * k; mat.visible = k > 0.003; mat.depthWrite = mat.opacity > 0.985; };   // a solid part must hide what lies behind it
const SPH = new THREE.SphereGeometry(1, 40, 28), SPHs = new THREE.SphereGeometry(1, 16, 12);
// Slightly irregular spheres so cells and organ buds look like living tissue, not billiard balls.
const ORG = [11, 23, 37, 51, 67].map((seed) => {
  const g = new THREE.SphereGeometry(1, 64, 44), p = g.attributes.position, R = rnd(seed), v = new THREE.Vector3();
  const w = Array.from({ length: 5 }, () => [R() * 6.3, R() * 6.3, R() * 6.3, 1.5 + R() * 2.5]);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); let d = 0;
    for (const [a, b, c, f] of w) d += Math.sin(v.x * f + a) * Math.sin(v.y * f + b) * Math.sin(v.z * f + c);
    v.multiplyScalar(1 + 0.022 * d); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
});
// Shapes shared by all animations are never freed: freeing one while another animation used it made translucent parts disappear on phones.
const keep = (g) => { g.dispose = () => {}; return g; };
ORG.forEach(keep); keep(SPH); keep(SPHs);
let orgI = 0; const orgGeo = () => ORG[orgI++ % ORG.length];
// Red blood cell: a biconcave disc, for the realistic look.
const RBC = (() => { const p = []; for (let i = 0; i <= 16; i++) { const r = i / 16, h = 0.18 + 0.42 * r * r - 0.42 * r ** 4; p.push(new THREE.Vector2(r, h)); } for (let i = 16; i >= 0; i--) { const r = i / 16, h = 0.18 + 0.42 * r * r - 0.42 * r ** 4; p.push(new THREE.Vector2(r, -h)); } const g = new THREE.LatheGeometry(p, 28); g.computeVertexNormals(); return g; })();
// Realistic wet soft tissue: glossy coat, warm sheen at grazing angles standing in for light scattered under the surface.
const tissue = (color, o = {}) => M(color, { rough: 0.42, coat: 1, coatR: 0.12, sheen: 1, sheenC: o.glow ?? 0xff7a6a, sheenR: 0.45, bump: 0.6, ...o });
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14, 1).translate(0, 0.5, 0);
const UP = V(0, 1, 0);

function ball(r, mat, p = V()) { const m = new THREE.Mesh(orgGeo(), mat); m.scale.setScalar(r); m.position.copy(p); return m; }
function fib(n, i) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return V(Math.cos(a) * r, y, Math.sin(a) * r); }

// A tube whose radius and colour vary along its length; points can change every frame.
class VarTube {
  constructor(n, m, colorFn, mat) {
    this.n = n; this.m = m;
    const g = new THREE.BufferGeometry(), N = (n + 1) * (m + 1);
    this.pos = new Float32Array(N * 3); const col = new Float32Array(N * 3), idx = [];
    const c = new THREE.Color();
    for (let i = 0; i <= n; i++) { c.set(colorFn(i / n)); for (let j = 0; j <= m; j++) c.toArray(col, (i * (m + 1) + j) * 3); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a = i * (m + 1) + j, b = a + m + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
    this.g = g; this.mesh = new THREE.Mesh(g, mat);
  }
  update(curve, rFn) {
    const { n, m } = this, fr = curve.computeFrenetFrames(n, false), p = V();
    for (let i = 0; i <= n; i++) {
      const u = i / n; curve.getPointAt(u, p); const r = rFn(u), N = fr.normals[i], B = fr.binormals[i];
      for (let j = 0; j <= m; j++) {
        const a = (j / m) * Math.PI * 2, cs = Math.cos(a) * r, sn = Math.sin(a) * r, k = (i * (m + 1) + j) * 3;
        this.pos[k] = p.x + N.x * cs + B.x * sn; this.pos[k + 1] = p.y + N.y * cs + B.y * sn; this.pos[k + 2] = p.z + N.z * cs + B.z * sn;
      }
    }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); this.g.computeBoundingSphere();
  }
}
// Solid strip: a 2D centre line with thickness, extruded along the third axis; map(u,v,w) places it in 3D.
function stripLoop(pts, a, b) {
  const n = pts.length, nr = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1;
    nr.push([-dy / L, dx / L]);
  }
  const loop = [];
  for (let i = 0; i < n; i++) loop.push([pts[i][0] + nr[i][0] * a, pts[i][1] + nr[i][1] * a]);
  for (let i = n - 1; i >= 0; i--) loop.push([pts[i][0] + nr[i][0] * b, pts[i][1] + nr[i][1] * b]);
  return loop;
}
function slabGeom(loop, w0, w1, map = (u, v, w) => [u, v, w]) {
  const pos = [], n = loop.length;
  const put = (u, v, w) => pos.push(...map(u, v, w));
  for (let i = 0; i < n; i++) {
    const [u0, v0] = loop[i], [u1, v1] = loop[(i + 1) % n];
    put(u0, v0, w0); put(u1, v1, w0); put(u1, v1, w1); put(u0, v0, w0); put(u1, v1, w1); put(u0, v0, w1);
  }
  let tris = [];
  try { tris = THREE.ShapeUtils.triangulateShape(loop.map(p => new THREE.Vector2(p[0], p[1])), []); } catch { tris = []; }
  for (const [a, b, c] of tris) {
    put(loop[a][0], loop[a][1], w1); put(loop[b][0], loop[b][1], w1); put(loop[c][0], loop[c][1], w1);
    put(loop[a][0], loop[a][1], w0); put(loop[c][0], loop[c][1], w0); put(loop[b][0], loop[b][1], w0);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
class Slab {   // a mesh whose geometry is rebuilt from a loop each frame
  constructor(mat) { this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat); }
  set(loop, w0, w1, map) { this.mesh.geometry.dispose(); this.mesh.geometry = slabGeom(loop, w0, w1, map); }
}
// Branching tree (airways, ureteric bud): branches with birth windows, drawn with instanced cylinders and tip buds.
function makeTree(spec) {
  const br = [];
  const add = (p0, dir, len, r, t0, t1, lvl, parent) => { const b = { p0: p0.clone(), dir: dir.clone().normalize(), len, r, t0, t1, lvl, kids: [] }; br.push(b); if (parent) parent.kids.push(b); return b; };
  spec(add, br);
  const mat = M(0xffffff, { vc: false });
  const cyl = new THREE.InstancedMesh(CYL, mat, br.length), tips = new THREE.InstancedMesh(SPHs, mat, br.length);
  const q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), s = V(), hide = new THREE.Matrix4().makeScale(0, 0, 0);
  const col = new THREE.Color();
  br.forEach((b, i) => { col.set(b.color ?? 0xf2be45); cyl.setColorAt(i, col); tips.setColorAt(i, col); });
  const g = new THREE.Group(); g.add(cyl, tips);
  return {
    group: g, br, mat,
    update(t) {
      br.forEach((b, i) => {
        const k = ss(t, b.t0, b.t1);
        if (k <= 0) { cyl.setMatrixAt(i, hide); tips.setMatrixAt(i, hide); return; }
        q.setFromUnitVectors(UP, b.dir); s.set(b.r, b.len * k, b.r);
        cyl.setMatrixAt(i, m4.compose(b.p0, q, s));
        const kidsOn = b.kids.some(c => t > c.t0);
        const end = b.p0.clone().addScaledVector(b.dir, b.len * k);
        tips.setMatrixAt(i, kidsOn ? hide : m4.compose(end, q, s.set(b.r * 1.55, b.r * 1.55, b.r * 1.55)));
      });
      cyl.instanceMatrix.needsUpdate = true; tips.instanceMatrix.needsUpdate = true;
    },
    end(b, k = 1) { return b.p0.clone().addScaledVector(b.dir, b.len * k); },
  };
}
// Child directions for a binary split: two directions at angle a around the parent axis.
function splitDirs(dir, a, spin) {
  const d = dir.clone().normalize(), p = Math.abs(d.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
  const ax = p.cross(d).normalize().applyAxisAngle(d, spin);
  return [d.clone().applyAxisAngle(ax, a), d.clone().applyAxisAngle(ax, -a)];
}

/* ---------------------------------------------------------------- labels */
const LCOL = ['#ffd23f', '#4cc9f0', '#ff6b6b', '#7ae582', '#f78bd0', '#ff9f43', '#a78bfa', '#2ee6c5', '#f4f1de', '#c5e063', '#ff5da2', '#6ea8ff', '#e0a96d', '#b8f2e6'];
class Labels {
  constructor(box) { this.box = box; this.L = []; this.svg = null; }
  clear() { this.box.innerHTML = '<svg class="aLines"></svg>'; this.svg = this.box.firstChild; this.L = []; }
  add(text, at, a = 0, b = 1, off = [26, -24]) {
    const d = document.createElement('div'); d.className = 'aLab'; d.textContent = text;
    const dot = document.createElement('i'); dot.className = 'aDot';
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    this.svg.appendChild(ln); this.box.append(dot, d);
    this.L.push({ d, dot, ln, at, a, b, off });
  }
  // lecture mode: the names stand in two columns beside the model, each joined to its part by a line of its own colour
  // hidden names: only the points are drawn; the one near the pointer shows its name
  one(on, W) {
    if (on) return; const m = this.at; let b = null, d = m ? m[2] * m[2] : 0; if (m) for (const L of this.L) if (L.P) { const q = (L.P[0] - m[0]) ** 2 + (L.P[1] - m[1]) ** 2; if (q < d) { d = q; b = L; } }
    for (const L of this.L) { L.ln.style.opacity = 0; L.d.style.opacity = L === b ? 1 : 0; if (L === b) { const w = L.d.offsetWidth, h = L.d.offsetHeight; L.d.style.transform = `translate(${Math.max(4, Math.min(W - w - 4, L.P[0] + 12))}px,${L.P[1] > h + 16 ? L.P[1] - h - 10 : L.P[1] + 14}px)`; } L.dot.classList.toggle('hot', L === b); }
    this.box.parentElement.style.cursor = b ? 'pointer' : '';
  }
  sides(cam, t, on, W, H) {
    const full = on; on = true; for (const L of this.L) L.P = null;
    const p = V(), cw = Math.min(176, W * 0.27), A = [];
    this.L.forEach((L, n) => {
      const f = playing ? undefined : les.f?.[n]; let ok = on && (f !== undefined || win(t, L.a, L.b, 0.02) > 0.3); if (f && L.d.textContent !== f) { L.t0 ??= L.d.textContent; L.d.textContent = f; } else if (!f && L.t0) { L.d.textContent = L.t0; L.t0 = undefined; }
      if (ok) { const at = typeof L.at === 'function' ? L.at() : L.at; if (!at) ok = false; else { p.copy(at.isObject3D ? at.getWorldPosition(V()) : at).project(cam); if (p.z > 1 || Math.abs(p.x) > 0.99 || Math.abs(p.y) > 0.99) ok = false; } }
      L.d.style.opacity = L.dot.style.opacity = L.ln.style.opacity = ok ? 1 : 0;
      if (!ok) { L.sd = undefined; return; }
      const c = LCOL[n % LCOL.length]; L.d.style.setProperty('--c', c); L.dot.style.background = c; L.ln.style.stroke = c; L.d.style.maxWidth = `${cw - 10}px`;
      L.x = (p.x * 0.5 + 0.5) * W; L.y = (-p.y * 0.5 + 0.5) * H; A.push(L);
    });
    const G = [A.filter(L => L.sd === 0), A.filter(L => L.sd === 1)], N = A.filter(L => L.sd === undefined).sort((a, b) => Math.abs(b.x - W / 2) - Math.abs(a.x - W / 2));
    for (const L of N) { let k = L.x < W / 2 ? 0 : 1; if (G[k].length > G[1 - k].length + 1 && Math.abs(L.x - W / 2) < W * 0.2) k = 1 - k; L.sd = k; G[k].push(L); }
    G.forEach((K, e) => {
      K.sort((a, b) => a.y - b.y); const hh = K.map(L => L.d.offsetHeight + 5), tot = hh.reduce((a, b) => a + b, 0); let y = 6;
      K.forEach((L, j) => { L.t = Math.max(y, L.y - hh[j] / 2); y = L.t + hh[j]; });
      let m = H - 6; if (y > m) for (let j = K.length - 1; j >= 0; j--) { K[j].t = Math.min(K[j].t, m - hh[j]); m = K[j].t; }
      if (tot > H - 12) K.forEach((L, j) => { L.t = 4 + j * (H - 8) / K.length; });
      K.forEach((L, j) => {
        L.yy = playing && L.yy !== undefined && L.sd === L.s0 ? L.yy + (L.t - L.yy) * 0.25 : L.t; L.s0 = L.sd;
        const ex = e ? W - cw : cw; L.d.style.transform = e ? `translate(${ex}px,${L.yy}px)` : `translate(calc(${ex}px - 100%),${L.yy}px)`; L.dot.style.transform = `translate(${L.x - 4}px,${L.y - 4}px)`;
        L.ln.setAttribute('x1', L.x); L.ln.setAttribute('y1', L.y); L.ln.setAttribute('x2', ex); L.ln.setAttribute('y2', L.yy + (hh[j] - 5) / 2); L.P = [L.x, L.y];
      });
    });
    this.one(full, W);
  }
  update(cam, t, on, W, H) {
    this.box.classList.toggle('sd', !!les); if (les) return this.sides(cam, t, on, W, H);
    const p = V(), Q = [], full = on; on = true; for (const L of this.L) L.P = null;
    for (const L of this.L) {
      const k = on ? win(t, L.a, L.b, 0.02) : 0;
      let ok = k > 0.02;
      if (ok) {
        const at = typeof L.at === 'function' ? L.at() : L.at;
        if (!at) ok = false; else { p.copy(at.isObject3D ? at.getWorldPosition(V()) : at).project(cam); if (p.z > 1) ok = false; }
      }
      L.d.style.opacity = L.dot.style.opacity = L.ln.style.opacity = ok ? k : 0;
      if (!ok) continue;
      const x = (p.x * 0.5 + 0.5) * W, y = (-p.y * 0.5 + 0.5) * H;
      const w = L.d.offsetWidth + 5, neg = L.off[0] < 0, fx = x + L.off[0], fy = y + L.off[1], lx = neg ? Math.max(fx, w) : Math.min(fx, W - w), ly = Math.min(Math.max(fy, 15), H - 15);
      L.P = [x, y]; Q.push({ L, x, y, lx, ly, l: neg ? lx - w : lx, w, moved: Math.abs(lx - fx) + Math.abs(ly - fy) > 1 });
    }
    // a name never leaves the picture; a name that had to be moved in looks for a free place
    Q.sort((a, b) => a.moved - b.moved); const done = [];
    for (const q of Q) {
      const { L, x, y, lx } = q, hit = (h) => done.some(o => q.l < o.l + o.w && o.l < q.l + q.w && Math.abs(h - o.ly) < 24);
      if (q.moved && hit(q.ly)) for (let d = 6; d < 150; d += 6) { const h = [q.ly - d, q.ly + d].find(h => h > 14 && h < H - 14 && !hit(h)); if (h !== undefined) { q.ly = h; break; } }
      done.push(q); const ly = q.ly;
      L.dot.style.transform = `translate(${x - 4}px,${y - 4}px)`;
      L.d.style.transform = `translate(${L.off[0] < 0 ? `calc(${lx}px - 100%)` : `${lx}px`},${ly - 11}px)`;
      L.ln.setAttribute('x1', x); L.ln.setAttribute('y1', y); L.ln.setAttribute('x2', lx); L.ln.setAttribute('y2', ly);
    }
    this.one(full, W);
  }
}

/* ================================================================ batch 2: systemic embryology (heart, head and neck, nervous system, gut, genital) */
// Camera keyframes: [[t, x, y, z, tx, ty, tz], ...] eased between.
const keyCam = (K) => (t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = ss(t, a[0], b[0]); return a.slice(1).map((v, j) => lerp(v, b[j + 1], k)); };
const crv = (pts) => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
function tubeG(pts, r, seg = 48, rs = 12) { return new THREE.TubeGeometry(crv(pts), seg, r, rs, false); }
function tube(pts, r, mat, seg) { return new THREE.Mesh(tubeG(pts, r, seg), mat); }
function reTube(mesh, pts, r, seg) { mesh.geometry.dispose(); mesh.geometry = tubeG(pts, Math.max(0.0005, r), seg); if (r < 0.003) mesh.geometry.setDrawRange(0, 0); }
const ellip = (mat, p, s) => { const m = new THREE.Mesh(orgGeo(), mat); m.position.copy(p); m.scale.set(s[0], s[1], s[2]); return m; };
// Particles streaming along a curve (blood, migrating cells). sec = animation clock in seconds, so seeking stays exact.
class Flow {
  constructor(g, pts, n, color, r = 0.045, speed = 0.6, o = {}) {
    this.curve = crv(pts); this.len = this.curve.getLength(); this.n = n; this.r = r; this.speed = speed; this.o = o; this.q = new THREE.Quaternion(); this.tg = V(); this.sc = V(); this.spin = Array.from({ length: n }, (_, i) => new THREE.Quaternion().setFromAxisAngle(V(Math.sin(i * 7.1), Math.cos(i * 3.3), Math.sin(i * 1.7)).normalize(), i * 2.39));
    this.mesh = new THREE.InstancedMesh(o.geo || SPHs, o.mat || M(color, { em: color, emI: 0.35 }), n); this.mesh.frustumCulled = false; g.add(this.mesh); this.mesh.visible = false;
    this.m4 = new THREE.Matrix4(); this.p = V();
  }
  update(sec, on = 1) {
    const { n, m4, p } = this; this.mesh.visible = on > 0.01; if (!this.mesh.visible) return;
    for (let i = 0; i < n; i++) {
      const u = (i / n + sec * this.speed / this.len) % 1, s = this.r * on * ss(u, 0, 0.05) * (1 - ss(u, 0.95, 1));
      this.curve.getPointAt(u, p);
      if (this.o.geo) { this.curve.getTangentAt(u, this.tg); this.q.setFromUnitVectors(V(0, 1, 0), this.tg).multiply(this.spin[i]); this.sc.set(s, s, s); m4.compose(p, this.q, this.sc); } else m4.makeScale(s, s, s).setPosition(p);
      this.mesh.setMatrixAt(i, m4);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
// A sheet between two point rows (mesenteries, septa).
function ribbonGeom(A, B) {
  const pos = [], n = A.length;
  for (let i = 0; i < n - 1; i++) { const a = A[i], b = A[i + 1], c = B[i], d = B[i + 1]; pos.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
function recolor(tb, fn) { const c = new THREE.Color(), col = tb.g.attributes.color, { n, m } = tb; for (let i = 0; i <= n; i++) { c.set(fn(i / n)); for (let j = 0; j <= m; j++) c.toArray(col.array, (i * (m + 1) + j) * 3); } col.needsUpdate = true; }
const mixC = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), cl(k)).getHex();

// Smooth organic surfaces from ellipsoidal "blobs" (marching cubes): touching blobs merge like real tissue,
// negative blobs carve cavities, and paint-only blobs colour a region (endoderm, ectoderm) without adding volume.
class Blobs {
  constructor(res, mat, scale) {
    this.mc = new MarchingCubes(res, mat, true, true, 160000); this.mc.isolation = 80; this.mc.scale.setScalar(scale); this.mc.frustumCulled = false;
    this.sc = scale; this.n = res; this.h = this.mc.halfsize; this.w = new Float32Array(this.mc.size3); this.c = new THREE.Color();
  }
  begin() { this.mc.reset(); this.w.fill(0); }
  add(p, r, color = 0xffffff, sign = 1, field = true, wk = 1) {
    const { n, h, sc } = this, F = this.mc.field, P = this.mc.palette, W = this.w, c = this.c.set(color), RR = 2.56, K = 80 / ((1 - 1 / RR) ** 2);
    if (r[0] < 0.01 || r[1] < 0.01 || r[2] < 0.01) return;
    const I = (v) => v / sc * h + h, n2 = n * n;
    const x0 = Math.max(1, Math.floor(I(p.x - r[0] * 1.6))), x1 = Math.min(n - 2, Math.ceil(I(p.x + r[0] * 1.6)));
    const y0 = Math.max(1, Math.floor(I(p.y - r[1] * 1.6))), y1 = Math.min(n - 2, Math.ceil(I(p.y + r[1] * 1.6)));
    const z0 = Math.max(1, Math.floor(I(p.z - r[2] * 1.6))), z1 = Math.min(n - 2, Math.ceil(I(p.z + r[2] * 1.6)));
    for (let z = z0; z <= z1; z++) {
      const dz = (((z - h) / h) * sc - p.z) / r[2], dz2 = dz * dz; if (dz2 >= RR) continue;
      for (let y = y0; y <= y1; y++) {
        const dy = (((y - h) / h) * sc - p.y) / r[1], dyz = dy * dy + dz2; if (dyz >= RR) continue;
        for (let x = x0; x <= x1; x++) {
          const dx = (((x - h) / h) * sc - p.x) / r[0], q = dx * dx + dyz; if (q >= RR) continue;
          const f = K * (1 - q / RR) ** 2, i = z * n2 + y * n + x;
          if (field) F[i] += sign * f;
          if (sign > 0) { const wf = f * wk; W[i] += wf; P[i * 3] += c.r * wf; P[i * 3 + 1] += c.g * wf; P[i * 3 + 2] += c.b * wf; }
        }
      }
    }
  }
  end() {
    const P = this.mc.palette, W = this.w;
    for (let i = 0; i < W.length; i++) if (W[i] > 0) { const k = 1 / W[i]; P[i * 3] *= k; P[i * 3 + 1] *= k; P[i * 3 + 2] *= k; }
    this.mc.update();
  }
}
// A curved-edged sheet (septum, membrane) drawn in the y-z plane, with real thickness and rounded rims.
function sheetGeom(top, bot, rz, th = 0.05, holes = []) {
  const N = 48, T = [], B = [];
  for (let i = 0; i <= N; i++) { const z = -rz + (2 * rz * i) / N, a = top(z), b = bot(z); if (a - b > 0.004) { T.push([z, a]); B.push([z, b]); } }
  if (T.length < 2) return null;
  const sh = new THREE.Shape(); sh.moveTo(T[0][0], T[0][1]);
  for (const p of T.slice(1)) sh.lineTo(p[0], p[1]);
  for (const p of B.reverse()) sh.lineTo(p[0], p[1]);
  for (const [z, y, r] of holes) { if (r < 0.005) continue; const hp = new THREE.Path(); hp.absarc(z, y, r, 0, Math.PI * 2, true); sh.holes.push(hp); }
  const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: th * 0.45, bevelSize: th * 0.4, bevelSegments: 3, curveSegments: 16, steps: 1 });
  g.translate(0, 0, -th / 2); g.rotateY(Math.PI / 2); return g;
}

function RoundedBox(w, h, d, r = 0.12) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r * 0.6, bevelEnabled: true, bevelThickness: r * 0.6, bevelSize: r * 0.5, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, -(d - 2 * r * 0.6) / 2); return g;
}

/* ================================================================ the animations
   Each animation lives in anims/<id>.js and is loaded only when opened; anims/index.json lists them for the gallery. */
import { ANIMS } from './engine.js?v=e65';
export { ANIMS };
const FULL = {};

/* ================================================================ player */
/* names stay hidden until the pointer touches a structure; the choice of the reader is kept and is shared by the four atlases */
const allNames = () => { try { return localStorage.getItem('atlas.names') === 'all'; } catch { return false; } }, keepNames = (on) => { try { localStorage.setItem('atlas.names', on ? 'all' : 'hover'); } catch { /* storage blocked */ } };
let les = null, vign = null, composer = null, gtao = null, bloom = null, bokeh = null, LIGHTS = null, bgStd = null, bgReal = null, look = '', ren, scene, cam, ctl, labels, cur = null, upd = null, T = 0, playing = false, speed = 1, raf = 0, last = 0, autoCam = true, showLabels = allNames(), root = null, inited = false;
const S = { t: 0, dur: 40, kick: () => kick() };

function init() {
  if (inited) return; inited = true;
  const cv = $('#aCv');
  ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.0;
  ren.localClippingEnabled = true;
  scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(ren); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const k = new THREE.DirectionalLight(0xffffff, 1.5); k.position.set(3, 4, 5); scene.add(k, k.target); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -0.0004; k.shadow.normalBias = 0.025; k.shadow.radius = 6; k.shadow.blurSamples = 16;
  const f = new THREE.DirectionalLight(0xffe2d0, 0.5); f.position.set(-4, -1, 2); scene.add(f);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x404050, 0.5); scene.add(hemi);
  const rim = new THREE.DirectionalLight(0xcfe0ff, 0.9); rim.position.set(-3, 2.5, -5); scene.add(rim);
  LIGHTS = { k, f, hemi, rim };

  cam = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
  // ambient occlusion gives contact shadows in folds and between structures (skipped on phones and weak GPUs)
  const q = location.search, weak = /hq=0/.test(q) || (!/hq=1/.test(q) && (matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 4) < 4));
  if (!weak) {
    try {
      composer = new EffectComposer(ren, new THREE.WebGLRenderTarget(800, 600, { type: THREE.HalfFloatType, samples: 4 })); composer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      composer.addPass(new RenderPass(scene, cam));
      gtao = new GTAOPass(scene, cam, 800, 600);
      gtao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.4, thickness: 1.2, scale: 1.2, samples: 16 });
      gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
      gtao.blendIntensity = 0.9;
      const base = gtao.render.bind(gtao), hid = [];
      gtao.render = (...a) => {   // translucent shells must not cast occlusion onto what is seen through them
        hid.length = 0; scene.traverse((o) => { if (o.visible && o.isMesh && o.material && o.material.transparent) { hid.push(o); o.visible = false; } });
        const bgT = scene.background; scene.background = null; base(...a); scene.background = bgT; for (const o of hid) o.visible = true;
      };
      composer.addPass(gtao);
      // one invalid (NaN) pixel would be spread over the whole picture by the glow pass and turn it black, so clean them first
      composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; bool ok(vec4 c){ return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 && c.r < 6e4 && c.g < 6e4 && c.b < 6e4; } void main(){ vec4 c = texture2D(tDiffuse, vUv); if (!ok(c)) { vec2 d = 1.5 / vec2(textureSize(tDiffuse, 0)); vec4 s = vec4(0.0); float n = 0.0; for (int i = 0; i < 4; i++) { vec4 q = texture2D(tDiffuse, vUv + d * vec2(i < 2 ? -1.0 : 1.0, (i == 0 || i == 2) ? -1.0 : 1.0)); if (ok(q)) { s += q; n += 1.0; } } c = n > 0.0 ? s / n : vec4(0.0, 0.0, 0.0, 1.0); } gl_FragColor = c; }' }));
      bloom = new UnrealBloomPass(new THREE.Vector2(800, 600), 0.22, 0.45, 0.9); bloom.enabled = false; composer.addPass(bloom);
      bokeh = new BokehPass(scene, cam, { focus: 6, aperture: 0.0012, maxblur: 0.006 }); bokeh.enabled = false; composer.addPass(bokeh);
      composer.addPass(new OutputPass());
      vign = new ShaderPass({ uniforms: { tDiffuse: { value: null }, amt: { value: 0.0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform sampler2D tDiffuse; uniform float amt; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; float v = smoothstep(0.85, 0.25, length(d * vec2(1.15, 1.0))); c.rgb *= mix(1.0, 0.55 + 0.45 * v, amt); float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(vec3(l), c.rgb, 1.0 + 0.06 * amt); c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.18 * amt); gl_FragColor = c; }' });
      composer.addPass(vign);
      // post-processing needs an opaque backdrop: paint the stage's own gradient behind the scene, and follow the theme
      const bg = () => {
        const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
        const light = document.documentElement.dataset.theme === 'light'; x.fillStyle = light ? '#e9ecf1' : '#0e0f12'; x.fillRect(0, 0, 256, 256);
        x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim() || '#1c1d22'; x.fillRect(0, 0, 256, 256);
        const gr = x.createRadialGradient(128, 102, 0, 128, 102, 200); gr.addColorStop(0, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (bgStd) bgStd.dispose(); bgStd = t; if (look !== 'real') scene.background = t; kick();
      };
      bg(); new MutationObserver(bg).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch { composer = null; }
  }
  { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const gr = x.createRadialGradient(128, 110, 10, 128, 128, 190); gr.addColorStop(0, '#3a1416'); gr.addColorStop(0.55, '#170809'); gr.addColorStop(1, '#050203'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); bgReal = new THREE.CanvasTexture(c); bgReal.colorSpace = THREE.SRGBColorSpace; }
  ctl = new OrbitControls(cam, cv); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 1; ctl.maxDistance = 16;
  ctl.addEventListener('start', () => { autoCam = false; $('#aCam').classList.remove('on'); });
  ctl.addEventListener('change', kick);
  labels = new Labels($('#aLab'));
  new ResizeObserver(size).observe(cv);
  $('#aPlay').onclick = () => toggle();
  $('#aRestart').onclick = () => { seek(0); autoCam = true; $('#aCam').classList.add('on'); play(true); };
  $('#aSeek').oninput = (e) => { seek(+e.target.value / 1000); };
  $('#aSeek').onpointerdown = () => { if (playing) { play(false); $('#aSeek').dataset.resume = '1'; } };
  $('#aSeek').onpointerup = () => { if ($('#aSeek').dataset.resume) { delete $('#aSeek').dataset.resume; play(true); } };
  $('#aSpeed').onclick = () => { speed = speed === 1 ? 0.5 : speed === 0.5 ? 2 : 1; $('#aSpeed').textContent = `${speed}×`; if (VO.a) VO.a.playbackRate = speed; };
  { const st = $('#aStage'), at = (e, r) => { const b = $('#aCv').getBoundingClientRect(); labels.at = [e.clientX - b.left, e.clientY - b.top, r]; if (!showLabels) kick(); }; st.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') at(e, 22); }); st.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') at(e, 34); }); st.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { labels.at = null; if (!showLabels) kick(); } }); }
  $('#aLabels').classList.toggle('on', showLabels);
  $('#aLabels').onclick = () => { showLabels = !showLabels; keepNames(showLabels); $('#aLabels').classList.toggle('on', showLabels); kick(); };
  $('#aCam').onclick = () => { autoCam = !autoCam; $('#aCam').classList.toggle('on', autoCam); kick(); };
  $('#aPrevStep').onclick = () => stepJump(-1); $('#aNextStep').onclick = () => stepJump(1);
  $('#aVoice').onclick = () => { VO.on = !VO.on; try { localStorage.setItem('embryo.voice', VO.on ? '1' : '0'); } catch { /* storage blocked */ } voButton(); if (!VO.on) voStop(); else if (playing) { lastStep = -1; kick(); } };
  voButton();
  { const b = $('#aStop'), f = () => { b.classList.toggle('on', stepwise); b.setAttribute('aria-pressed', stepwise); }; f(); b.onclick = () => { stepwise = !stepwise; try { localStorage.setItem('embryo.stepwise', stepwise ? '1' : '0'); } catch { /* storage blocked */ } f(); }; }
  $('#aTx').onclick = () => { toggleText(); };
  addEventListener('keydown', (e) => {
    if ($('#anim').hidden || e.target.closest('input,textarea')) return;
    if (e.code === 'Space' && e.target.closest('button,a,summary')) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') stepJump(1); else if (e.key === 'ArrowLeft') stepJump(-1);
  });
}
function size() {
  const cv = $('#aCv'), r = cv.getBoundingClientRect(); if (!r.width) return;
  ren.setSize(r.width, r.height, false); if (composer) composer.setSize(r.width, r.height); cam.aspect = r.width / r.height; cam.zoom = les ? 0.9 * Math.min(1, Math.max(0.5, cam.aspect / 1.5)) : Math.min(1, Math.max(0.45, cam.aspect / 1.35)); cam.updateProjectionMatrix(); kick();
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }
function frame(now) {
  raf = 0;
  if (!cur) return;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
  if (playing) {
    const vk = stepIndex(), vd = VO.on && VO.man && VO.man[cur.id] ? VO.man[cur.id][vk] : 0;
    const s0 = cur.steps[vk][0], s1 = cur.steps[vk + 1] ? cur.steps[vk + 1][0] : 1;
    let nt;
    if (vd && VO.a && VO.k === vk && !VO.done) nt = Math.max(T, s0 + (s1 - s0) * Math.min(0.995, VO.a.currentTime / vd));   // follow the narration
    else if (VO.on && vd === 0 && VO.man && VO.man[cur.id]) nt = T + dt * speed * (s1 - s0) / Math.max((s1 - s0) * cur.dur, cur.steps[vk][2].length / 15);   // no clip: allow reading time
    else nt = T + dt * speed / cur.dur;
    T = nt; if (stepwise && !les && cur.steps[vk + 1] && T >= s1 - 0.002) { T = s1 - 0.002; if (!VO.a || VO.done) play(false); } else if (les && T >= les.b) { T = les.b; if (!VO.a || VO.done) play(false); } else if (T >= 1) { T = 1; play(false); }
  }
  render();
  if (playing || ctl.update()) kick(); else last = 0;
}
function render() {
  S.t = T; upd(T);
  if (autoCam && cur.view) { const v = cur.view(T); cam.position.set(v[0], v[1], v[2]); ctl.target.set(v[3], v[4], v[5]); cam.lookAt(ctl.target); }
  ctl.update();
  if (bokeh && bokeh.enabled) bokeh.uniforms.focus.value = cam.position.distanceTo(ctl.target);
  if (composer) composer.render(); else ren.render(scene, cam);
  const r = $('#aCv').getBoundingClientRect();
  labels.update(cam, T, showLabels, r.width, r.height);
  ui();
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stepwise = calm; try { stepwise = (localStorage.getItem('embryo.stepwise') ?? (calm ? '1' : '0')) === '1'; } catch { /* storage blocked */ }
let lastStep = -1;
/* narration: one recorded clip per step; the timeline waits at the end of a step until its clip has finished */
const VO = { on: true, man: null, a: null, k: -1, done: true };
try { VO.on = localStorage.getItem('embryo.voice') !== '0'; } catch { /* storage blocked */ }
fetch('data-embryo/voice/index.json?v=e65').then(r => r.ok ? r.json() : null).then(m => { VO.man = m; }).catch(() => {});
function voStop() { if (VO.a) { VO.a.pause(); VO.a = null; } VO.k = -1; VO.done = true; }
function voPlay(k) {
  voStop();
  if (!VO.on || !VO.man || !VO.man[cur.id] || !VO.man[cur.id][k]) return;   // 0 = step without a recorded clip
  const a = new Audio(`data-embryo/voice/${cur.id}-${k}.mp3?v=e65`); a.playbackRate = speed;
  VO.a = a; VO.k = k; VO.done = false;
  a.onended = () => { if (VO.a === a) { VO.done = true; kick(); } };
  a.play().catch(() => { VO.done = true; });
}
function voButton() { const b = $('#aVoice'), v = $('#lesVoice'); if (!b) return; b.classList.toggle('on', VO.on); v.classList.toggle('on', VO.on); v.innerHTML = b.innerHTML = VO.on ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>'; }
function ui() {
  $('#aSeek').value = Math.round(T * 1000);
  const k = stepIndex(); if (k !== lastStep) {
    lastStep = k; const s = cur.steps[k];
    cap(s, k); scriptAt(k); $('#aCapN').textContent = tr('a_step', k + 1, cur.steps.length);
    for (const [i, b] of [...$('#aSteps').children].entries()) b.classList.toggle('on', i === k);
    if (playing) voPlay(k); else voStop();
  }
  const s = Math.round(T * cur.dur), d = Math.round(cur.dur);
  $('#aTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / ${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;
}
function cap(s, k) {   // the caption follows the language of the page where an Arabic text exists
  const A = lang() === 'ar' ? arabic(cur.id, k) : null, box = $('#aCap'); box.dir = A ? 'rtl' : 'ltr'; $('#aCapH').textContent = A ? A[0] : s[1]; $('#aCapP').textContent = A ? A[1] : s[2];
  if (lang() === 'ar' && !A) wantArabic().then(T => { if (T[cur.id] && lastStep === k) cap(s, k); });
}
const stepIndex = () => { let k = 0; cur.steps.forEach((s, i) => { if (T >= s[0] - 1e-6) k = i; }); return k; };
function stepJump(d) { const k = cl(stepIndex() + d, 0, cur.steps.length - 1); seek(cur.steps[k][0] + 0.0005); }
function seek(x) { T = cl(x); voStop(); lastStep = -1; kick(); }
function play(on) { playing = on; if (VO.a) { if (on && !VO.done) VO.a.play().catch(() => {}); else if (!on) VO.a.pause(); } if (on && !VO.a && cur) { lastStep = -1; } $('#lesPlay').classList.toggle('on', on); $('#aPlay').classList.toggle('on', on); $('#aPlay').innerHTML = $('#lesPlay').innerHTML = on ? '<svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>'; last = 0; if (on) kick(); }
function toggle() { if (!playing && T >= 1) T = 0; if (!playing && stepwise && !les) { const k = stepIndex(), n = cur.steps[k + 1]; if (n && T >= n[0] - 0.0021) seek(n[0] + 0.0005); } play(!playing); }

/* lecture mode: one step of an animation, standing at its clearest moment; the play key runs only this step */
export function lesOff() { if (les) { les = null; for (const L of labels.L) { L.d.style.maxWidth = ''; L.dot.style.background = ''; L.ln.style.stroke = ''; } } if (inited) play(false); }
export const lesLabels = (on) => { showLabels = on; $('#aLabels').classList.toggle('on', on); kick(); };
export function lesZoom(f) { autoCam = false; cam.position.sub(ctl.target).multiplyScalar(1 / f); const d = cam.position.length(); cam.position.multiplyScalar(cl(d, 1, 16) / d).add(ctl.target); kick(); }
export function lesPlay() { if (!les) return; if (playing) { play(false); return; } if (T >= les.b - 0.001 || T <= les.a || Math.abs(T - les.u) < 1e-6) { autoCam = true; seek(les.a); } play(true); }
export const lesVoice = () => $('#aVoice').click();
export async function openAnim(id, opts = {}) {
  init();
  const meta = ANIMS.find(x => x.id === id) || ANIMS[0]; id = meta.id;
  if (!FULL[id]) FULL[id] = (await import(`./anims/${id}.js?v=e65`)).default;
  const a = FULL[id];
  les = null;
  if (opts.les) {                                                          // [id, step, moment in the step 0-1]
    if (!opts.on()) return null;
    const k = opts.les[1], s0 = a.steps[k][0], d = (a.steps[k + 1] ? a.steps[k + 1][0] : 1) - s0; les = { a: s0 + 0.0005, b: s0 + d * 0.95, u: s0 + d * (opts.les[2] ?? 0.7), f: opts.les[3] }; opts.t = les.u; opts.play = false;
    if (cur === a && root) { voStop(); play(false); lastStep = -1; autoCam = true; T = les.u; size(); render(); return a.steps[k]; }
  }
  if (root) { scene.remove(root); root.traverse(o => { if (o.geometry && o.geometry !== SPH && o.geometry !== SPHs && o.geometry !== CYL) o.geometry.dispose(); }); }
  root = new THREE.Group(); scene.add(root);
  labels.clear(); cur = a; S.dur = a.dur; S.root = root; S.lab = (...x) => labels.add(...x);
  applyLook(a.look || '');
  upd = a.build(S);
  if (a.look === 'real') wetify(root);
  paintKey();
  fitShadows();
  cam.position.set(a.cam[0], a.cam[1], a.cam[2]); ctl.target.set(a.cam[3], a.cam[4], a.cam[5]); cam.lookAt(ctl.target);
  autoCam = true; $('#aCam').classList.add('on');
  $('#aTitle').textContent = a.title; $('#aCh').textContent = a.ch;
  const bar = $('#aSteps'); bar.innerHTML = '';
  a.steps.forEach((s, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.title = s[1]; b.onclick = () => seek(s[0] + 0.0005); bar.appendChild(b); });
  lastStep = -1; T = opts.t ?? (opts.step && a.steps[opts.step] ? a.steps[opts.step][0] + 0.0005 : 0); size(); render(); if (!opts.les) script(a, (i) => seek(a.steps[i][0] + 0.0005));
  play(opts.play ?? !calm);
  return opts.les ? a.steps[opts.les[1]] : null;
}
// 'real': cinematic medical look (warm backlight for subsurface glow, bloom on wet highlights, shallow depth of field)
function wetify(r) {
  const seen = new Set(), hsl = {};
  r.traverse(o => { const ms = o.material ? [].concat(o.material) : []; for (const m of ms) {
    if (seen.has(m) || !m.isMeshPhysicalMaterial || m.clearcoat >= 0.99 || m.emissiveIntensity > 0.05) continue; seen.add(m);
    if (m.userData.skin) { m.clearcoat = 0.25; m.clearcoatRoughness = 0.5; m.sheen = 0.35; m.sheenRoughness = 0.5; m.sheenColor.copy(m.color).lerp(new THREE.Color(0xffc8b0), 0.5); const hs = {}; m.color.getHSL(hs); m.color.setHSL(hs.h, Math.min(1, hs.s * 1.15), hs.l * 0.9); if (m.normalMap) m.normalScale.set(0.12, 0.12); m.needsUpdate = true; continue; }
    m.clearcoat = 0.9; m.clearcoatRoughness = 0.16; m.roughness = Math.min(m.roughness, 0.42);
    m.color.getHSL(hsl); { let sat = hsl.s * 1.08; if (sat > 0.5) sat = 0.5 + (sat - 0.5) * 0.45; m.color.setHSL(hsl.h, Math.min(1, sat), hsl.l * 0.86); }
    m.sheen = 0.8; m.sheenColor.copy(m.color).lerp(new THREE.Color(0xffd6c8), 0.6); m.sheenRoughness = 0.35;
    if (TISSUE && !m.normalMap && !m.flatShading) m.normalMap = TISSUE; if (m.normalMap) m.normalScale.set(0.55, 0.55);
    m.needsUpdate = true; } });
}
/* colour key: only for the scenes that show the germ layers in their fixed colours; elsewhere the text names the colours */
const KEY = { gastrulation: ['ecto', 'meso', 'endo', 'noto'], neurulation: ['ecto', 'neuro', 'crest', 'meso', 'endo', 'noto'], folding: ['ecto', 'neuro', 'meso', 'endo', 'noto'], eyesources: ['ecto', 'neuro', 'crest', 'meso'] };
const TK = [['ecto', 'Surface ectoderm', 'الإكتوديرم السطحي (surface ectoderm)'], ['neuro', 'Neuroectoderm', 'الإكتوديرم العصبي (neuroectoderm)'], ['crest', 'Neural crest', 'العرف العصبي (neural crest)'], ['meso', 'Mesoderm', 'الميزوديرم (mesoderm)'], ['endo', 'Endoderm', 'الإندوديرم (endoderm)'], ['noto', 'Notochord', 'الحبل الظهري (notochord)']];
function paintKey() { const b = $('#aKey'); if (!b) return; const ar = lang() === 'ar', K = KEY[cur.id] || []; b.innerHTML = TK.filter(k => K.includes(k[0])).map(k => `<span><i style="--c:#${C[k[0]].toString(16)}"></i>${ar ? k[2] : k[1]}</span>`).join(''); }
function fitShadows() {
  const L = LIGHTS.k; if (!L) return;
  root.traverse(o => { if (o.isMesh || o.isInstancedMesh) { const ms = [].concat(o.material || []); const op = ms.every(m => !m.transparent || (m.userData.op ?? 1) >= 0.85); o.castShadow = op && !o.userData.noShadow; o.receiveShadow = true; } });
  const b = new THREE.Box3().setFromObject(root), sp = b.getBoundingSphere(new THREE.Sphere()), r = Math.min(Math.max(sp.radius, 1), 12) * 1.15, c = sp.center;
  if (!isFinite(r) || !isFinite(c.x)) return;
  const dir = new THREE.Vector3(3, 4, 5).normalize(); L.target.position.copy(c); L.position.copy(c).addScaledVector(dir, r * 2.2);
  const sc = L.shadow.camera; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 0.1; sc.far = r * 4.5; sc.updateProjectionMatrix(); L.shadow.needsUpdate = true;
}
function applyLook(l) {
  look = l; const r = l === 'real', L = LIGHTS;
  L.k.color.set(r ? 0xfff1e8 : 0xffffff); L.k.intensity = r ? 1.8 : 1.5;
  L.f.intensity = r ? 0.35 : 0.5; L.hemi.intensity = r ? 0.3 : 0.5;
  L.rim.color.set(r ? 0xffb8a0 : 0xcfe0ff); L.rim.intensity = r ? 2.6 : 0.9;
  scene.environmentIntensity = r ? 0.75 : 0.55; ren.toneMappingExposure = r ? 1.0 : 1.0;
  if (bloom) bloom.enabled = r; if (bokeh) bokeh.enabled = r; if (vign) vign.uniforms.amt.value = r ? 1 : 0.35;
  scene.background = r && composer ? bgReal : (composer ? bgStd : null);
  $('#aCv').classList.toggle('real', r);
}
export function stopAnim() { play(false); voStop(); }
export function animLang() { lastStep = -1; if (cur) { paintKey(); $('#aSpeed').textContent = `${speed}×`; kick(); } }
if (typeof window !== 'undefined') window.__anim = { open: openAnim, seek: (x) => { T = x; render(); }, list: () => ANIMS.map(a => a.id), poster: (id) => (ANIMS.find(a => a.id === id) || {}).poster, labels: (on) => { showLabels = on; }, root: () => root };

export { $, Blobs, C, CYL, keep, Flow, Labels, M, MarchingCubes, ORG, RoundedBox, SPH, SPHs, STAGES, Slab, TISSUE, UP, V, VarTube, ball, cl, crv, ellip, fib, keyCam, lerp, loadStage, makeTree, mixC, orgGeo, reTube, recolor, ribbonGeom, rnd, setOp, sheetGeom, slabGeom, splitDirs, ss, stripLoop, tube, tubeG, win, RBC, tissue };
