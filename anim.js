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
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { t as tr } from './i18n.js?v=e5';
import { STAGES, loadStage } from './embryo3d.js?v=e5';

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
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 3); t.colorSpace = THREE.NoColorSpace; return t;
})();
function M(color, o = {}) {
  const op = o.op ?? 1;
  const m = new THREE.MeshPhysicalMaterial({
    color, roughness: o.rough ?? 0.5, metalness: 0, clearcoat: o.coat ?? 0.25, clearcoatRoughness: 0.45,
    sheen: o.sheen ?? 0.45, sheenColor: 0xffffff, sheenRoughness: 0.6,
    transparent: op < 1 || !!o.fade, opacity: op, depthWrite: op >= 1 && !o.fade,
    side: o.side ?? THREE.FrontSide, vertexColors: !!o.vc, emissive: o.em ?? 0x000000, emissiveIntensity: o.emI ?? 0,
  });
  if (TISSUE && !o.flat && !o.em) { m.normalMap = TISSUE; const k = o.bump ?? 0.3; m.normalScale.set(k, k); }
  m.userData.op = op;
  if (o.clip) m.clippingPlanes = o.clip;
  return m;
}
const setOp = (mat, k) => { mat.opacity = (mat.userData.op ?? 1) * k; mat.visible = k > 0.003; };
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
let orgI = 0; const orgGeo = () => ORG[orgI++ % ORG.length];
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
  update(cam, t, on, W, H) {
    const p = V();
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
      const lx = x + L.off[0], ly = y + L.off[1];
      L.dot.style.transform = `translate(${x - 4}px,${y - 4}px)`;
      L.d.style.transform = `translate(${L.off[0] < 0 ? `calc(${lx}px - 100%)` : `${lx}px`},${ly - 11}px)`;
      L.ln.setAttribute('x1', x); L.ln.setAttribute('y1', y); L.ln.setAttribute('x2', lx); L.ln.setAttribute('y2', ly);
    }
  }
}

/* ================================================================ the animations */
export const ANIMS = [];
const def = (a) => ANIMS.push(a);

/* ---------- 1. Week 1: fertilization to blastocyst */
def({
  id: 'week1', title: 'Week 1: from fertilization to blastocyst', ch: 'General embryology', dur: 46, poster: 0.78,
  cam: [0, 0.7, 4.8, 0, 0, 0], view: (t) => { const a = -0.5 + t * 1.6; return [Math.sin(a) * 4.8, 0.7 + 0.5 * Math.sin(t * 3), Math.cos(a) * 4.8, 0, t > 0.86 ? 0.4 * ss(t, 0.86, 0.98) : 0, 0]; },
  steps: [
    [0, 'Sperm reach the oocyte', 'In the ampulla of the uterine tube, capacitated sperm pass between the cells of the corona radiata. The acrosome reaction releases enzymes that let a sperm penetrate the zona pellucida. The oocyte is arrested in metaphase of meiosis II, with the first polar body beside it.'],
    [0.12, 'Fertilization', 'One sperm fuses with the oocyte membrane. The cortical (zona) reaction changes the zona pellucida so no other sperm can enter (block to polyspermy). The oocyte completes meiosis II and releases the second polar body.'],
    [0.18, 'Pronuclei and zygote', 'The male and female pronuclei, each haploid (23 chromosomes), move together. Their chromosomes replicate and combine on the first mitotic spindle: the zygote is diploid (46 chromosomes) and its sex is now determined.'],
    [0.3, 'Cleavage: 2-cell stage (≈30 hours)', 'The zygote divides by mitosis into two blastomeres. The cells do not grow between divisions, so they get smaller each time while the conceptus stays the same size inside the zona pellucida.'],
    [0.4, '4-cell and 8-cell stages (days 2–3)', 'Divisions continue as the conceptus is moved along the uterine tube. After the 8-cell stage the blastomeres flatten against each other and form tight junctions: compaction.'],
    [0.55, 'Morula (16–32 cells, day 3–4)', 'A solid ball of cells, like a mulberry, enters the uterine cavity. Inner cells will become the inner cell mass; outer cells will become the outer cell mass (trophoblast).'],
    [0.68, 'Blastocyst (day 4–5)', 'Fluid passes into the morula and forms the blastocyst cavity (blastocoel). The cells separate into the inner cell mass (embryoblast), which forms the embryo, and the flattened trophoblast, which forms the embryonic part of the placenta.'],
    [0.86, 'Hatching (day 5–6)', 'The zona pellucida thins and breaks down, and the blastocyst hatches out of it. It is now free to attach to the endometrium: implantation begins around day 6, at the embryonic pole.'],
  ],
  build(S) {
    const g = S.root;
    const zMat = M(C.zona, { op: 0.26, side: THREE.DoubleSide, sheen: 0.8, rough: 0.2 });
    const zTop = new THREE.Mesh(new THREE.SphereGeometry(1.28, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), zMat);
    const zBot = new THREE.Mesh(new THREE.SphereGeometry(1.28, 64, 32, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), zMat);
    g.add(zTop, zBot);
    // corona radiata
    const R = rnd(7), coMat = M(0xf3d6a8, { fade: true, op: 0.9 }), corona = [];
    for (let i = 0; i < 64; i++) { const d = fib(64, i), m = ball(0.075 + R() * 0.04, coMat, d.clone().multiplyScalar(1.42 + R() * 0.2)); m.scale.multiply(V(1, 0.75, 1)); m.userData.d = d; g.add(m); corona.push(m); }
    // oocyte and polar bodies
    const ooMat = M(C.cell, { op: 0.62, sheen: 0.8 }), oo = ball(1.0, ooMat); g.add(oo);
    const pbMat = M(0xe9c0b2, { fade: true }), pb1 = ball(0.17, pbMat, V(0.2, 1.08, 0.2)), pb2 = ball(0.15, pbMat, V(-0.25, 1.07, 0.15)); g.add(pb1, pb2);
    // sperm
    const spMat = M(0xf8f4ee, { fade: true }), sperm = [];
    for (let i = 0; i < 7; i++) {
      const d = V(-1, 0.25 * Math.sin(i * 1.7), 0.9 * Math.cos(i * 1.3) - 0.3).normalize();
      if (i === 0) d.set(-0.82, 0.35, 0.45).normalize();
      const head = ball(1, spMat); head.scale.set(0.085, 0.06, 0.06);
      const tail = new THREE.Mesh(new THREE.BufferGeometry(), spMat); g.add(head, tail);
      sperm.push({ d, head, tail, ph: i * 1.3 });
    }
    // pronuclei
    const pnMat = M(0x8a5fd0, { fade: true, em: 0x2a1450, emI: 0.4 }), pnF = ball(0.17, pnMat), pnM = ball(0.15, M(0x4f8de8, { fade: true, em: 0x10264d, emI: 0.4 })); g.add(pnF, pnM);
    // cleavage stages: positions by successive splitting
    const stages = [[V()]], radii = [1.0, 0.74, 0.6, 0.48, 0.39, 0.31], axes = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
    const off = [0.42, 0.3, 0.27];
    for (let k = 1; k <= 5; k++) {
      const prev = stages[k - 1], next = [];
      prev.forEach((p, j) => {
        let ax;
        if (k <= 3) ax = axes[k - 1];
        else { ax = p.clone().normalize().cross(V(Math.sin(j * 2.1 + k), Math.cos(j * 1.3), Math.sin(j * 0.7 + 1))).normalize(); }
        for (const sgn of [-1, 1]) {
          const c = p.clone().addScaledVector(ax, sgn * (k <= 3 ? off[k - 1] : 0.24));
          if (k >= 4) c.normalize().multiplyScalar(k === 4 ? 0.6 : 0.7);
          next.push(c);
        }
      });
      stages.push(next);
    }
    const blMat = M(C.cell, { fade: true, sheen: 0.9 }), cells = [];
    for (let i = 0; i < 32; i++) { const m = ball(1, blMat); g.add(m); cells.push(m); }
    const SPLIT = [[0.3, 0.36], [0.38, 0.44], [0.46, 0.52], [0.53, 0.57], [0.58, 0.62]];
    // blastocyst
    const bl = new THREE.Group(); g.add(bl);
    const trMat = M(C.troph, { fade: true }), troph = [];
    for (let i = 0; i < 110; i++) { const d = fib(110, i); const m = ball(1, trMat, d.clone().multiplyScalar(1.02)); m.lookAt(d.clone().multiplyScalar(3)); m.userData.d = d; bl.add(m); troph.push(m); }
    const icmMat = M(0xd77a8e, { fade: true }), icm = [];
    const R2 = rnd(3);
    for (let i = 0; i < 16; i++) { const p = V(R2() - 0.5, 0, R2() - 0.5).multiplyScalar(0.95); p.y = 0.72 - p.lengthSq() * 0.6 - R2() * 0.12; const m = ball(0.2, icmMat, p); bl.add(m); icm.push(m); }
    const cav = ball(0.98, M(0xbfe3f2, { op: 0.16, rough: 0.1 })); bl.add(cav);
    S.lab('Zona pellucida', () => V(0.9, -0.9, 0.2).normalize().multiplyScalar(1.28), 0, 0.93, [30, 26]);
    S.lab('Corona radiata', () => corona[12].position, 0.0, 0.11, [24, -26]);
    S.lab('Sperm', () => sperm[2].head.position, 0, 0.13, [-26, -22]);
    S.lab('Oocyte (meiosis II)', V(0.35, -0.3, 0.88), 0.0, 0.14, [28, 20]);
    S.lab('Polar bodies', () => pb1.position, 0.0, 0.3, [26, -24]);
    S.lab('Female pronucleus', () => pnF.position, 0.17, 0.27, [30, -26]);
    S.lab('Male pronucleus', () => pnM.position, 0.17, 0.27, [-28, 26]);
    S.lab('Zygote', V(0.5, 0.5, 0.72), 0.22, 0.3, [26, -26]);
    S.lab('Blastomere', () => cells[1].position, 0.33, 0.55, [30, -26]);
    S.lab('Morula', () => cells[5].position, 0.59, 0.68, [30, -26]);
    S.lab('Inner cell mass (embryoblast)', () => icm[3].getWorldPosition(V()), 0.72, 1, [30, -30]);
    S.lab('Trophoblast', () => troph[70].getWorldPosition(V()), 0.72, 1, [-28, 26]);
    S.lab('Blastocyst cavity', () => bl.localToWorld(V(0, -0.25, 0.3)), 0.72, 1, [30, 28]);
    return (t) => {
      // corona disperses
      setOp(coMat, 1 - ss(t, 0.06, 0.15));
      for (const m of corona) m.position.copy(m.userData.d).multiplyScalar(1.45 + 0.9 * ss(t, 0.06, 0.16));
      // sperm swim in
      sperm.forEach((s, i) => {
        const arrive = i === 0 ? 0.1 : 0.08 + i * 0.006;
        let r = lerp(3.4, 1.33, ss(t, 0, arrive));
        if (i === 0) r = lerp(r, 0.95, ss(t, 0.1, 0.135));
        const fade = i === 0 ? 1 - ss(t, 0.135, 0.16) : 1 - ss(t, 0.14, 0.2);
        s.head.position.copy(s.d).multiplyScalar(r); s.head.lookAt(V());
        s.head.visible = s.tail.visible = fade > 0.01;
        const pts = [], perp = s.d.clone().cross(UP).normalize();
        const beat = t * S.dur * 9 + s.ph, still = i !== 0 && t > arrive ? 0.3 : 1;
        for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push(s.d.clone().multiplyScalar(r + 0.06 + u * 0.75).addScaledVector(perp, Math.sin(beat - u * 7) * 0.06 * u * still)); }
        s.tail.geometry.dispose(); s.tail.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.011, 5);
        if (i === 0) setOp(spMat, Math.max(fade, 1 - ss(t, 0.18, 0.2)));
      });
      setOp(spMat, 1 - ss(t, 0.16, 0.2));
      // pronuclei
      const pk = ss(t, 0.17, 0.27), pv = win(t, 0.15, 0.31);
      pnF.position.lerpVectors(V(0.1, 0.62, 0.1), V(0.13, 0, 0), pk); pnM.position.lerpVectors(sperm[0].d.clone().multiplyScalar(0.8), V(-0.13, 0, 0), pk);
      setOp(pnF.material, pv); setOp(pnM.material, pv);
      setOp(ooMat, 1 - ss(t, 0.29, 0.31));
      pb2.scale.setScalar(0.15 * ss(t, 0.13, 0.17));
      setOp(pbMat, 1 - ss(t, 0.62, 0.68));
      // cleavage
      let stage = 0, u = 0;
      for (let k = 0; k < SPLIT.length; k++) if (t >= SPLIT[k][0]) { stage = k + 1; u = ss(t, SPLIT[k][0], SPLIT[k][1]); }
      const show = t >= 0.29 ? 1 - ss(t, 0.66, 0.72) : 0; setOp(blMat, show);
      cells.forEach((m, i) => {
        if (stage === 0) { m.visible = false; return; }
        const N = 2 ** stage; if (i >= N) { m.visible = false; return; }
        m.visible = show > 0.01;
        const P = stages[stage][i], Q = stages[stage - 1][i >> 1];
        m.position.lerpVectors(Q, P, u);
        const r = lerp(radii[stage - 1], radii[stage], u) * (stage === 5 ? 1 + 0.12 * ss(t, 0.62, 0.66) : 1);
        m.scale.setScalar(r * (1 + 0.15 * Math.sin(Math.PI * u)));
        if (stage === 5 && t > 0.66) m.position.multiplyScalar(lerp(1, 0.85, ss(t, 0.66, 0.72)));
      });
      // blastocyst forms then hatches
      const bk = ss(t, 0.66, 0.76);
      setOp(trMat, bk); setOp(icmMat, bk); setOp(cav.material, bk);
      troph.forEach(m => { m.scale.set(0.2 * bk, 0.2 * bk, 0.075); });
      const grow = lerp(1, 1.22, ss(t, 0.84, 0.97));
      bl.scale.setScalar(grow); bl.position.y = lerp(0, 0.55, ss(t, 0.88, 0.99));
      // zona splits at hatching
      const h = ss(t, 0.87, 0.97);
      zTop.position.y = 0.5 * h; zTop.rotation.z = 0.5 * h; zBot.position.y = -0.4 * h; zBot.rotation.z = -0.3 * h;
      setOp(zMat, 1 - 0.85 * ss(t, 0.9, 1));
    };
  },
});

/* ---------- 2. Week 2: implantation and the bilaminar disc */
def({
  id: 'week2', title: 'Week 2: implantation and the bilaminar disc', ch: 'General embryology', dur: 46, poster: 0.9,
  cam: [0.6, 0.9, 5.6, 0, -0.9, 0], view: (t) => [lerp(1.6, -0.6, t), lerp(1.4, 0.4, ss(t, 0.3, 0.6)), lerp(6, 4.3, ss(t, 0.3, 0.6)), 0, lerp(0.2, -1.05, ss(t, 0, 0.55)), 0],
  steps: [
    [0, 'Blastocyst in the uterine cavity (day 5–6)', 'After hatching, the blastocyst lies free in the uterine cavity. The endometrium is in the secretory phase: thick, with coiled glands and many blood vessels.'],
    [0.1, 'Attachment (day 6–7)', 'The blastocyst attaches to the endometrial epithelium at its embryonic pole, the side with the inner cell mass. The trophoblast next to it begins to proliferate.'],
    [0.2, 'Two layers of trophoblast (day 7–8)', 'The trophoblast forms an inner cytotrophoblast of single cells and an outer syncytiotrophoblast, a multinucleated mass without cell borders that invades the endometrial stroma and sinks the blastocyst into it.'],
    [0.38, 'Bilaminar embryonic disc (day 8)', 'The inner cell mass forms two layers: the columnar epiblast, and the cuboidal hypoblast facing the blastocyst cavity. A small cavity appears within the epiblast: the amniotic cavity, lined by amnioblasts.'],
    [0.55, 'Primary yolk sac (day 9)', 'Cells from the hypoblast line the inside of the cytotrophoblast (exocoelomic or Heuser membrane): the blastocyst cavity becomes the primary yolk sac. The blastocyst is now completely embedded and the epithelial defect is closed by a coagulation plug.'],
    [0.66, 'Lacunae and uteroplacental circulation (days 9–12)', 'Spaces (lacunae) open in the syncytiotrophoblast. It erodes maternal capillaries (sinusoids) and the lacunae fill with maternal blood: the uteroplacental circulation begins. The endometrial cells around swell: the decidual reaction.'],
    [0.8, 'Extraembryonic mesoderm and chorionic cavity (days 12–13)', 'Extraembryonic mesoderm fills the space between the yolk sac and the cytotrophoblast. Large cavities in it join to form the chorionic cavity (extraembryonic coelom). The yolk sac becomes smaller: the secondary (definitive) yolk sac.'],
    [0.9, 'Connecting stalk: "the week of twos"', 'The embryo, with its amniotic cavity and yolk sac, now hangs into the chorionic cavity by the connecting stalk, the future umbilical cord. Week 2: two layers of trophoblast, two layers of the disc, two cavities, two layers of extraembryonic mesoderm.'],
  ],
  build(S) {
    const g = S.root, clip = [new THREE.Plane(V(0, 0, -1), 0)];
    // endometrium block (back half), glands and capillaries
    const endo = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 2.6).translate(0, -1.6, -1.3), M(C.endom, { op: 0.6, side: THREE.BackSide, rough: 0.7 }));
    const epi = new THREE.Mesh(new THREE.BoxGeometry(7, 0.08, 2.6).translate(0, -0.04, -1.3), M(0xf6c7cc, { op: 0.85 }));
    g.add(endo, epi);
    const glMat = M(C.gland, { op: 0.9 }), capMat = M(C.blood, { op: 0.95 });
    for (const [x, z] of [[-3, -0.6], [-2.35, -1.9], [2.35, -1.9], [3.05, -0.6], [-0.9, -2.3], [1.0, -2.3]]) {
      const pts = []; for (let k = 0; k <= 12; k++) pts.push(V(x + 0.18 * Math.sin(k * 1.4), -k * 0.24, z - 0.15 * Math.cos(k)));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.09, 8), glMat));
    }
    const caps = [];
    for (let k = 0; k < 6; k++) {
      const pts = [], y = -0.6 - k * 0.42, R = rnd(11 + k);
      for (let i = 0; i <= 10; i++) pts.push(V(-3.3 + i * 0.66, y + (R() - 0.5) * 0.3, -2.0 + (R() - 0.5) * 0.5));
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.045, 6), capMat); g.add(m); caps.push(m);
    }
    // conceptus (clipped to show its inside)
    const B = new THREE.Group(); g.add(B);
    const cytoMat = M(C.troph, { side: THREE.DoubleSide, clip });
    const cyto = new THREE.Mesh(new THREE.SphereGeometry(1, 72, 48), cytoMat); B.add(cyto);
    // syncytiotrophoblast: irregular invading mass, thicker on the embryonic pole
    const synG = new THREE.IcosahedronGeometry(1, 5), base = synG.attributes.position.array.slice();
    const synMat = M(C.syn, { side: THREE.DoubleSide, clip, rough: 0.75 });
    const syn = new THREE.Mesh(synG, synMat); B.add(syn);
    const lacMat = M(0x6d1a20, { clip }), lac = [];
    const R3 = rnd(5);
    for (let i = 0; i < 46; i++) { const d = fib(46, i); if (d.y > 0.55) continue; const m = ball(0.07 + R3() * 0.08, lacMat, d.clone().multiplyScalar(1.16 + R3() * 0.12)); B.add(m); lac.push(m); }
    // inner cell mass becomes the bilaminar disc
    const icmMat = M(0xd77a8e, { fade: true, clip }), icm = [];
    const R4 = rnd(9);
    for (let i = 0; i < 14; i++) { const p = V(R4() - 0.5, 0, R4() - 0.5).multiplyScalar(0.8); p.y = -0.72 + p.lengthSq() * 0.5 + R4() * 0.12; const m = ball(0.17, icmMat, p); B.add(m); icm.push(m); }
    const epiMat = M(C.ecto, { fade: true, clip }), hypMat = M(C.endo, { fade: true, clip });
    const epiD = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.16, 48), epiMat); epiD.position.y = -0.62;
    const hypD = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 48), hypMat); hypD.position.y = -0.5;
    const amMat = M(C.amnion, { op: 0.55, side: THREE.DoubleSide, clip });
    const amn = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), amMat); amn.position.y = -0.7; amn.scale.set(0.49, 0.25, 0.49);
    B.add(epiD, hypD, amn);
    const ysMat = M(C.yolk, { op: 0.45, side: THREE.DoubleSide, clip }), ys = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), ysMat); B.add(ys);
    const exMat = M(0xe58d86, { op: 0.4, side: THREE.DoubleSide, clip }), exm = new THREE.Mesh(new THREE.SphereGeometry(0.955, 64, 40), exMat); B.add(exm);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.3, 24), M(0xe58d86, { clip, fade: true })); stalk.position.y = -0.86; B.add(stalk);
    S.lab('Endometrium (secretory phase)', V(-2.7, -2.4, -0.15), 0, 0.5, [-20, 30]);
    S.lab('Uterine gland', V(-2.95, -1.0, -0.6), 0.0, 0.62, [26, -26]);
    S.lab('Maternal capillary', () => V(2.6, -1.4, -1.9), 0.0, 0.62, [26, 26]);
    S.lab('Inner cell mass', () => icm[2].getWorldPosition(V()), 0.02, 0.38, [32, -24]);
    S.lab('Trophoblast', () => B.localToWorld(V(0.9, 0.35, 0)), 0.02, 0.2, [30, -22]);
    S.lab('Cytotrophoblast', () => B.localToWorld(V(-0.72, 0.6, 0)), 0.2, 1, [-26, -26]);
    S.lab('Syncytiotrophoblast', () => B.localToWorld(V(1.25, -0.35, 0)), 0.2, 1, [30, 10]);
    S.lab('Epiblast', () => B.localToWorld(V(0.42, -0.6, 0)), 0.38, 1, [40, 18]);
    S.lab('Hypoblast', () => B.localToWorld(V(0.4, -0.5, 0)), 0.38, 1, [44, -12]);
    S.lab('Amniotic cavity', () => B.localToWorld(V(-0.18, -0.72, 0)), 0.44, 1, [-40, 30]);
    S.lab('Primary yolk sac', () => B.localToWorld(V(-0.3, 0.2, 0)), 0.55, 0.8, [-30, -24]);
    S.lab('Lacunae with maternal blood', () => lac[6].getWorldPosition(V()), 0.66, 1, [30, 28]);
    S.lab('Secondary yolk sac', () => B.localToWorld(V(-0.25, -0.15, 0)), 0.84, 1, [-32, -20]);
    S.lab('Chorionic cavity', () => B.localToWorld(V(0.35, 0.45, 0)), 0.84, 1, [30, -26]);
    S.lab('Extraembryonic mesoderm', () => B.localToWorld(V(-0.85, 0.2, 0)), 0.8, 1, [-30, 10]);
    S.lab('Connecting stalk', () => B.localToWorld(V(0.1, -0.9, 0)), 0.9, 1, [44, 30]);
    const vp = V();
    return (t) => {
      B.position.y = lerp(2.4, 1.0, ss(t, 0, 0.12)) - 2.25 * ss(t, 0.16, 0.56);
      // syncytiotrophoblast grows, mostly where the blastocyst touches the endometrium
      const sk = ss(t, 0.16, 0.6), pa = synG.attributes.position.array;
      for (let i = 0; i < pa.length; i += 3) {
        vp.set(base[i], base[i + 1], base[i + 2]);
        const down = cl(0.6 - vp.y * 0.9), n = Math.sin(vp.x * 9) * Math.sin(vp.y * 8 + 1) * Math.sin(vp.z * 10) * 0.5 + 0.5;
        const r = 1.0 + sk * (0.1 + 0.28 * down * (0.6 + 0.6 * n) + 0.12 * ss(t, 0.45, 0.6));
        pa[i] = vp.x * r; pa[i + 1] = vp.y * r; pa[i + 2] = vp.z * r;
      }
      synG.attributes.position.needsUpdate = true; synG.computeVertexNormals();
      syn.visible = t > 0.14; syn.scale.setScalar(lerp(0.96, 1, ss(t, 0.14, 0.2)));
      lac.forEach((m, i) => { const k = ss(t, 0.6 + (i % 7) * 0.008, 0.68 + (i % 7) * 0.008); m.visible = k > 0.01; m.scale.setScalar((0.07 + (i % 5) * 0.02) * k); });
      lacMat.color.setHex(t > 0.72 ? C.blood : 0x8a4a4a);
      capMat.color.lerpColors(new THREE.Color(C.blood), new THREE.Color(0xe04050), 0.4 * win(t, 0.66, 0.8));
      // ICM to bilaminar disc
      const dk = ss(t, 0.32, 0.42); setOp(icmMat, 1 - dk); setOp(epiMat, dk); setOp(hypMat, dk);
      amn.visible = t > 0.42; amn.scale.set(0.49, 0.22 * ss(t, 0.42, 0.52) + 0.001, 0.49);
      ys.visible = t > 0.52; ys.scale.setScalar(lerp(0.94, 0.94, 0) * (t < 0.8 ? 1 : lerp(1, 0.4, ss(t, 0.8, 0.9))));
      ys.position.y = t < 0.8 ? 0 : lerp(0, -0.18, ss(t, 0.8, 0.9));
      setOp(ysMat, ss(t, 0.52, 0.6));
      exm.visible = t > 0.78; setOp(exMat, ss(t, 0.78, 0.86));
      stalk.visible = t > 0.88; setOp(stalk.material, ss(t, 0.88, 0.95));
      cyto.scale.setScalar(1);
    };
  },
});

/* ---------- 3. Week 3: gastrulation */
def({
  id: 'gastrulation', title: 'Week 3: gastrulation and the three germ layers', ch: 'General embryology', dur: 44, poster: 0.62,
  cam: [0, 3.8, 3.6, 0, 0, 0.1], view: (t) => { const e = ss(t, 0.85, 0.97); return [lerp(0.4, 3.4, e), lerp(3.7, 1.2, e), lerp(3.7, 2.6, e), 0, lerp(0, 0.05, e), lerp(0.2, 0, e)]; },
  steps: [
    [0, 'Bilaminar disc, seen from the amniotic side', 'At the start of week 3 the embryo is a flat oval disc: epiblast (blue) facing the amniotic cavity, hypoblast (yellow) underneath. The amnion has been removed in this view; cranial is at the back, caudal at the front.'],
    [0.06, 'Primitive streak (day 15)', 'A thickened groove of epiblast appears in the caudal midline and lengthens toward the centre. It fixes the body axes: cranial and caudal, dorsal and ventral, right and left.'],
    [0.2, 'Primitive node and pit', 'At the cranial end of the streak the epiblast forms the primitive node, with the primitive pit in its centre. Cilia on the node set up left-right asymmetry.'],
    [0.28, 'Invagination: definitive endoderm', 'Epiblast cells move toward the streak, detach and dive through it (epithelial-to-mesenchymal transition). The first cells to pass displace the hypoblast and form the definitive endoderm.'],
    [0.45, 'Intraembryonic mesoderm', 'Later cells spread between the epiblast and the endoderm, laterally and cranially, as the intraembryonic mesoderm. The epiblast that remains on the surface is now called ectoderm.'],
    [0.62, 'Notochordal process (days 16–18)', 'Cells from the primitive node grow cranially in the midline as the notochordal process, which becomes the notochord: the axis that induces the neural plate and around which the vertebral bodies form.'],
    [0.76, 'Oropharyngeal and cloacal membranes', 'At two places ectoderm and endoderm stay in direct contact with no mesoderm between them: the oropharyngeal membrane cranially (future mouth) and the cloacal membrane caudally (future anus).'],
    [0.86, 'Trilaminar disc: three germ layers', 'Ectoderm: epidermis and nervous system. Mesoderm: muscle, bone, connective tissue, heart, blood vessels, kidneys and gonads. Endoderm: lining of the gut and respiratory tract, liver and pancreas. The streak then regresses; remnants can form a sacrococcygeal teratoma.'],
  ],
  build(S) {
    const g = S.root, A = 1.15, Bz = 1.6;
    const ell = (sx = 1, sz = 1, holes = false) => {
      const s = new THREE.Shape(); s.absellipse(0, 0, A * sx, Bz * sz, 0, Math.PI * 2, false, 0);
      if (holes) for (const [z, r] of [[-1.32, 0.17], [1.38, 0.14]]) { const h = new THREE.Path(); h.absellipse(0, z, r * 1.3, r, 0, Math.PI * 2, true, 0); s.holes.push(h); }
      return s;
    };
    const layer = (shape, depth, mat) => { const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.02, bevelSegments: 3, curveSegments: 64 }); geo.rotateX(Math.PI / 2); const m = new THREE.Mesh(geo, mat); g.add(m); return m; };
    const ectoMat = M(C.ecto, {}), hypMat = M(0xf1e2a0, { fade: true }), endMat = M(C.endo, {}), mesMat = M(C.meso, { fade: true });
    const ecto = layer(ell(), 0.09, ectoMat); ecto.position.y = 0.14;
    const hyp = layer(ell(), 0.06, hypMat); hyp.position.y = -0.07;
    const endo = layer(ell(1, 1), 0.06, endMat); endo.position.y = -0.071;
    const mes = layer(ell(1, 1, true), 0.07, mesMat); mes.position.y = 0.04;
    // primitive streak, node, notochordal process
    const stMat = M(0x2a4da8, { em: 0x0a1840, emI: 0.4 });
    const streak = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 1, 6, 16).rotateX(Math.PI / 2).translate(0, 0, 0.5), stMat); streak.position.set(0, 0.145, 1.48); g.add(streak);
    const node = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.04, 12, 32).rotateX(Math.PI / 2), stMat); node.position.set(0, 0.15, 0); g.add(node);
    const noto = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 1, 6, 16).rotateX(Math.PI / 2).translate(0, 0, -0.5), M(C.noto)); noto.position.set(0, 0.04, -0.02); g.add(noto);
    const memMat = M(0xffffff, { op: 0.0001, fade: true });
    // migrating cells
    const N = 300, cells = new THREE.InstancedMesh(SPHs, M(0xffffff), N), R = rnd(21), path = [], col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const isEndo = i < 110, a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.92;
      const start = V(Math.cos(a) * r * A, 0.24, Math.sin(a) * r * Bz);
      const zs = cl(start.z * 0.6 + 0.6, 0.15, 1.4);
      let b = R() * Math.PI * 2, rr = Math.sqrt(R()) * 0.93;
      let end = V(Math.cos(b) * rr * A, isEndo ? -0.04 : 0.075, Math.sin(b) * rr * Bz);
      const t0 = isEndo ? 0.28 + R() * 0.12 : 0.44 + R() * 0.18;
      path.push({ start, mid: V(0, 0.24, zs), dive: V(0, isEndo ? -0.04 : 0.075, zs), end, t0 });
      cells.setColorAt(i, col.set(isEndo ? C.endo : C.meso));
    }
    g.add(cells);
    const m4 = new THREE.Matrix4(), s3 = V(), q = new THREE.Quaternion(), p = V(), hide = new THREE.Matrix4().makeScale(0, 0, 0);
    S.lab('Epiblast', V(-0.75, 0.24, 0.6), 0, 0.45, [-26, -26]);
    S.lab('Hypoblast', V(0.85, -0.07, 0.95), 0, 0.3, [30, 24]);
    S.lab('Primitive streak', () => V(0, 0.2, 1.25), 0.06, 0.86, [30, 24]);
    S.lab('Primitive node and pit', () => V(0, 0.2, lerp(1.4, 0.02, ss(S.t, 0.06, 0.22))), 0.2, 0.86, [-30, -26]);
    S.lab('Definitive endoderm', V(0.95, -0.05, -0.6), 0.36, 0.86, [30, 20]);
    S.lab('Intraembryonic mesoderm', V(-0.95, 0.07, -0.2), 0.5, 0.86, [-30, 22]);
    S.lab('Notochordal process', () => V(0, 0.12, -0.6), 0.64, 0.86, [-30, -26]);
    S.lab('Oropharyngeal membrane', V(0, 0.2, -1.32), 0.76, 0.86, [30, -26]);
    S.lab('Cloacal membrane', V(0, 0.2, 1.38), 0.76, 0.86, [30, 24]);
    S.lab('Ectoderm', () => V(0.95, ecto.position.y + 0.02, 0.8), 0.88, 1, [40, -20]);
    S.lab('Mesoderm', () => V(0.98, mes.position.y, 0.8), 0.88, 1, [44, 0]);
    S.lab('Endoderm', () => V(0.95, endo.position.y - 0.03, 0.8), 0.88, 1, [40, 20]);
    S.lab('Notochord', () => noto.position.clone().add(V(0, 0.04, -0.7)), 0.9, 1, [-30, -26]);
    S.lab('Cranial', V(0, 0.2, -1.75), 0, 0.84, [0, -30]);
    S.lab('Caudal', V(0, 0.2, 1.75), 0, 0.84, [0, 30]);
    return (t) => {
      const L = ss(t, 0.06, 0.24) * 1.38; streak.scale.set(1, 1, Math.max(0.001, L)); streak.position.z = 1.48 - L;
      streak.visible = t > 0.05 && t < 0.97; streak.scale.x = streak.scale.y = 1 - 0.5 * ss(t, 0.86, 0.96);
      node.visible = t > 0.2; node.position.z = 1.48 - L - 0.04; node.scale.setScalar(ss(t, 0.2, 0.26) + 0.001);
      setOp(hypMat, 1 - ss(t, 0.33, 0.5)); endo.visible = t > 0.3; endo.scale.set(ss(t, 0.3, 0.5) + 0.001, 1, Math.max(0.05, ss(t, 0.3, 0.46)));
      mes.visible = t > 0.45; setOp(mesMat, ss(t, 0.45, 0.6)); mes.scale.set(ss(t, 0.45, 0.72) + 0.001, 1, 0.3 + 0.7 * ss(t, 0.48, 0.75));
      noto.visible = t > 0.62; noto.scale.set(1, 1, Math.max(0.001, ss(t, 0.62, 0.78) * 1.2));
      noto.position.z = node.position.z;
      for (let i = 0; i < N; i++) {
        const P = path[i], u = (t - P.t0) / 0.24;
        if (u <= 0 || t > 0.86) { cells.setMatrixAt(i, hide); continue; }
        if (u < 0.35) p.lerpVectors(P.start, P.mid, ss(u, 0, 0.35));
        else if (u < 0.5) p.lerpVectors(P.mid, P.dive, ss(u, 0.35, 0.5));
        else p.lerpVectors(P.dive, P.end, ss(u, 0.5, 1));
        const sc = 0.03 * (u > 1 ? 1 - cl((u - 1) * 3) : 1);
        cells.setMatrixAt(i, m4.compose(p, q, s3.set(sc, sc, sc)));
      }
      cells.instanceMatrix.needsUpdate = true;
      // exploded view of the three layers
      const e = ss(t, 0.86, 0.96);
      ecto.position.y = 0.14 + 0.42 * e; endo.position.y = -0.071 - 0.42 * e; mes.position.y = 0.04; noto.position.y = 0.04 + 0.075 * e;
      setOp(memMat, 0);
    };
  },
});

/* ---------- 4. Neurulation */
def({
  id: 'neurulation', title: 'Neurulation: neural plate to neural tube', ch: 'General embryology', dur: 40, poster: 0.5,
  cam: [2.6, 1.7, 4.4, 0, -0.15, 0], view: (t) => [lerp(2.9, 1.6, t), lerp(1.9, 1.2, t), lerp(4.3, 4.6, t), 0, -0.15, 0],
  steps: [
    [0, 'Neural plate (day 18)', 'The notochord induces the overlying ectoderm to thicken into the neural plate (neuroectoderm, purple). Beside the notochord lies paraxial mesoderm; further out, intermediate and lateral plate mesoderm.'],
    [0.14, 'Neural groove and neural folds (days 19–20)', 'The edges of the plate rise as neural folds and the centre sinks as the neural groove. The paraxial mesoderm divides into paired blocks: the somites (sclerotome, myotome and dermatome).'],
    [0.38, 'Folds approach each other (day 21)', 'The neural folds bend toward the midline at dorsolateral hinge points. Cells at their crests, the neural crest, lose their contacts and prepare to leave.'],
    [0.56, 'Neural tube (days 22–23)', 'The folds meet and fuse, first in the future neck region, then zipping cranially and caudally. The neural tube separates from the surface ectoderm, which closes over it to form the epidermis.'],
    [0.72, 'Neural crest cells migrate', 'Neural crest cells migrate widely and form, among others: dorsal root and autonomic ganglia, Schwann cells, melanocytes, the adrenal medulla, odontoblasts and much of the face and skull.'],
    [0.88, 'Neuropores close (days 25 and 28)', 'The cranial neuropore closes around day 25 and the caudal neuropore around day 28. Failure of closure causes neural tube defects: anencephaly cranially, spina bifida caudally. Folic acid before conception lowers this risk.'],
  ],
  build(S) {
    const g = S.root, Z0 = -1.5, Z1 = 1.5;
    const plate = new Slab(M(C.neuro, { side: THREE.DoubleSide })), sL = new Slab(M(C.ecto, { side: THREE.DoubleSide })), sR = new Slab(M(C.ecto, { side: THREE.DoubleSide }));
    g.add(plate.mesh, sL.mesh, sR.mesh);
    const ring = (r0, r1) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); return s; };
    const Lp = 2.0, th = 0.15, Rf = Lp / (2 * Math.PI);
    const tube = new THREE.Mesh(new THREE.ExtrudeGeometry(ring(Rf, Rf + th), { depth: Z1 - Z0, bevelEnabled: false, curveSegments: 48 }).translate(0, 0, Z0), M(C.neuro, {}));
    g.add(tube);
    const noto = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, Z1 - Z0, 32).rotateX(Math.PI / 2), M(C.noto)); noto.position.set(0, -0.48, 0); g.add(noto);
    const endo = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.08, Z1 - Z0), M(C.endo)); endo.position.y = -1.05; g.add(endo);
    // paraxial mesoderm, then somites
    const mesMat = M(C.meso, { fade: true }), somMat = M(0xe66a5e, { fade: true });
    const parL = new THREE.Mesh(new RoundedBox(0.95, 0.55, Z1 - Z0), mesMat), parR = parL.clone(); parL.position.set(-1.05, -0.5, 0); parR.position.set(1.05, -0.5, 0); g.add(parL, parR);
    const som = [];
    for (const x of [-1.05, 1.05]) for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new RoundedBox(0.9, 0.55, 0.52), somMat); m.position.set(x, -0.5, Z0 + 0.3 + k * 0.6); g.add(m); som.push(m); }
    const latMat = M(0xd9675d, {});
    for (const x of [-2.55, 2.55]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, Z1 - Z0), latMat); m.position.set(x, -0.62, 0); g.add(m); const m2 = m.clone(); m2.position.y = -0.88; g.add(m2); }
    const imMat = M(0xf08f6a, {}); for (const x of [-1.72, 1.72]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, Z1 - Z0, 20).rotateX(Math.PI / 2), imMat); m.position.set(x, -0.62, 0); g.add(m); }
    // neural crest
    const NC = 44, crest = new THREE.InstancedMesh(SPHs, M(C.crest), NC), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(0.075, 0.075, 0.075);
    const R = rnd(4), cz = [], cpos = []; for (let i = 0; i < NC; i++) { cz.push([Z0 + 0.15 + R() * (Z1 - Z0 - 0.3), i % 2 ? 1 : -1, R()]); cpos.push(V()); }
    g.add(crest);
    const st = { edgeL: V(), edgeR: V(), top: 0, drop: 0 };
    const map = (u, v, w) => [u, v, w];
    S.lab('Neural plate', V(0, 0.1, 1.5), 0, 0.2, [-20, -40]);
    S.lab('Neural groove', () => V(0, 0.02, 1.5), 0.18, 0.5, [-30, -36]);
    S.lab('Neural fold', () => st.edgeR.clone().setZ(1.5), 0.14, 0.55, [34, -26]);
    S.lab('Neural crest cells', () => { let b = cpos[0]; for (let i = 0; i < NC; i += 2) if (cpos[i].z > b.z) b = cpos[i]; return b; }, 0.38, 1, [-34, -30]);
    S.lab('Neural tube', () => V(Rf + th, st.top - Rf, 1.5), 0.58, 1, [40, -30]);
    S.lab('Surface ectoderm', () => V(2.3, 0.0, 1.5), 0, 1, [24, -30]);
    S.lab('Notochord', V(0.1, -0.5, 1.5), 0, 1, [40, 26]);
    S.lab('Paraxial mesoderm', V(1.1, -0.35, 1.45), 0, 0.18, [44, 40]);
    S.lab('Somite', () => som[9].position.clone().add(V(0.2, 0.2, 0.2)), 0.18, 1, [44, 36]);
    S.lab('Intermediate mesoderm', V(-1.72, -0.62, 1.5), 0, 1, [-30, 44]);
    S.lab('Lateral plate mesoderm', V(-2.6, -0.75, 1.5), 0, 1, [-24, 62]);
    S.lab('Endoderm', V(1.6, -1.06, 1.5), 0, 1, [30, 34]);
    return (t) => {
      const phi = 2 * Math.PI * 0.985 * ss(t, 0.1, 0.56), closed = t >= 0.56;
      // neural plate centre line: an arc of constant length that rolls up
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const s = i / 24 - 1;
        if (phi < 1e-3) pts.push([s * Lp / 2, 0]);
        else { const Rr = Lp / phi, a = s * phi / 2; pts.push([Rr * Math.sin(a), Rr * (1 - Math.cos(a))]); }
      }
      const drop = 0.32 * ss(t, 0.58, 0.72); st.drop = drop;
      const sh = pts.map(p => [p[0], p[1] - drop]);
      plate.mesh.visible = !closed; tube.visible = closed;
      if (!closed) plate.set(stripLoop(sh, 0, -th), Z0, Z1, map);
      tube.position.set(0, Rf - drop, 0);
      const eL = sh[0], eR = sh[sh.length - 1]; st.edgeL.set(eL[0], eL[1], 0); st.edgeR.set(eR[0], eR[1], 0); st.top = 2 * Rf - drop + th;
      // surface ectoderm: attached to the folds, then detached and closed over the tube
      const det = ss(t, 0.56, 0.68);
      for (const [slab, sgn, e] of [[sL, -1, eL], [sR, 1, eR]]) {
        const inner = [lerp(e[0], 0, det), lerp(e[1], st.top + 0.1, det)];
        const outer = [sgn * 3.2, 0.0], c = [sgn * lerp(1.6, 1.0, det), lerp(0.0, st.top + 0.06, det)];
        const line = []; for (let k = 0; k <= 30; k++) { const u = k / 30, a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u; line.push([a * outer[0] + b * c[0] + d * inner[0], a * outer[1] + b * c[1] + d * inner[1]]); }
        slab.set(stripLoop(sgn < 0 ? line : line.slice().reverse(), 0, -0.07), Z0, Z1, map);
      }
      // somites segment
      const sk = ss(t, 0.14, 0.3); setOp(mesMat, 1 - sk); setOp(somMat, sk);
      // neural crest cells
      for (let i = 0; i < NC; i++) {
        const [z, sgn, r] = cz[i], p = V();
        if (t < 0.38) { m4.makeScale(0, 0, 0); crest.setMatrixAt(i, m4); continue; }
        const e = sgn < 0 ? st.edgeL : st.edgeR;
        const atTop = V(sgn * 0.12, st.top + 0.02, z), atEdge = V(e.x + sgn * 0.05, e.y + 0.05, z);
        if (t < 0.6) p.copy(atEdge); else p.lerpVectors(atEdge, atTop, ss(t, 0.56, 0.62));
        const mig = ss(t, 0.66 + r * 0.06, 0.95);
        const dest = V(sgn * (0.62 + r * 0.6), -0.1 - r * 0.6, z);
        const mid = V(sgn * (0.55 + 0.2 * r), st.top - 0.15, z);
        const a = (1 - mig) ** 2, b = 2 * mig * (1 - mig), d = mig * mig;
        p.set(a * p.x + b * mid.x + d * dest.x, a * p.y + b * mid.y + d * dest.y, z);
        const s = ss(t, 0.38, 0.46); cpos[i].copy(p); crest.setMatrixAt(i, m4.compose(p, q, sc.clone().multiplyScalar(s)));
      }
      crest.instanceMatrix.needsUpdate = true;
    };
  },
});

// rounded box geometry (small helper so blocks look like soft tissue)
function RoundedBox(w, h, d, r = 0.12) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r * 0.6, bevelEnabled: true, bevelThickness: r * 0.6, bevelSize: r * 0.5, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, -(d - 2 * r * 0.6) / 2); return g;
}

/* ---------- 5. Embryonic folding */
def({
  id: 'folding', title: 'Week 4: folding of the embryo', ch: 'General embryology', dur: 46, poster: 0.42,
  cam: [5.4, 0.2, 0.9, 0, -0.45, 0], view: (t) => t < 0.56 ? [5.6, 0.25, lerp(1.1, 0.5, t), 0, -0.45, 0] : [lerp(1.6, 0.9, ss(t, 0.56, 0.7)), lerp(0.6, 0.4, t), 4.8, 0, -0.6, 0],
  steps: [
    [0, 'Before folding: a flat trilaminar disc (day 21)', 'Midline (sagittal) section. The disc lies between the amniotic cavity above and the yolk sac below. The heart tube and septum transversum lie cranial to the oropharyngeal membrane; the connecting stalk is attached at the caudal end.'],
    [0.08, 'Head fold', 'The neural tube and brain grow fast and the head end bulges and bends ventrally. The heart and septum transversum swing round to lie ventral to the foregut, in the future thorax; the oropharyngeal membrane comes to face ventrally.'],
    [0.22, 'Tail fold', 'The caudal end folds ventrally too. The connecting stalk and the allantois move to the ventral surface, and the cloacal membrane faces ventrally.'],
    [0.34, 'Gut tube: foregut, midgut and hindgut', 'Folding takes part of the yolk sac into the embryo as the gut tube. The foregut and hindgut end blindly at the oropharyngeal and cloacal membranes; the midgut stays open to the yolk sac through the narrowing vitelline (omphaloenteric) duct.'],
    [0.46, 'The amnion surrounds the embryo', 'The amniotic cavity expands and the amnion meets around the connecting stalk and the vitelline duct, forming the umbilical cord. The embryo now floats in amniotic fluid.'],
    [0.56, 'Lateral folding (transverse section)', 'Seen in cross-section: the lateral plate mesoderm has split into a somatic layer (with ectoderm, the body wall) and a splanchnic layer (with endoderm, the gut wall). Between them lies the intraembryonic coelom.'],
    [0.7, 'Lateral body folds meet', 'The two lateral body walls fold ventrally and meet in the midline. The endoderm is pinched into a gut tube suspended by the dorsal mesentery, and the coelom becomes the peritoneal cavity.'],
    [0.88, 'Result: a C-shaped tubular embryo', 'By the end of week 4 the embryo is a C-shaped cylinder: ectoderm outside, endoderm gut tube inside, mesoderm between. Failure of the ventral body wall to close causes gastroschisis or ectopia cordis.'],
  ],
  build(S) {
    const g = S.root;
    // --- sagittal (phase A): layers along a folding centre line in the y-z plane, extruded along x (cut at x = 0)
    const A = new THREE.Group(); g.add(A);
    const mp = (u, v, w) => [w, v, u];       // u = z (cranio-caudal), v = y (dorsal), w = x (lateral)
    const mats = { ecto: M(C.ecto, { fade: true }), neuro: M(C.neuro, { fade: true }), noto: M(C.noto, { fade: true }), endo: M(C.endo, { fade: true }), meso: M(C.meso, { fade: true }) };
    const lay = { ecto: new Slab(mats.ecto), neuro: new Slab(mats.neuro), noto: new Slab(mats.noto), endo: new Slab(mats.endo), meso: new Slab(mats.meso) };
    for (const k in lay) A.add(lay[k].mesh);
    const amMat = M(C.amnion, { op: 0.5, side: THREE.DoubleSide, fade: true }), amn = new Slab(amMat); A.add(amn.mesh);
    const ysMat = M(C.yolk, { op: 0.8, side: THREE.DoubleSide, fade: true }), ysS = new Slab(ysMat); A.add(ysS.mesh);
    const heart = ball(1, M(C.heart, { fade: true })); heart.scale.set(0.3, 0.22, 0.28); A.add(heart);
    const sept = ball(1, M(0xc77b52, { fade: true })); sept.scale.set(0.2, 0.12, 0.3); A.add(sept);
    const stalk = new Slab(M(0xe58d86, { fade: true })); A.add(stalk.mesh);
    const allMat = M(C.endo, { fade: true }), allan = new Slab(allMat); A.add(allan.mesh);
    // centre line of the folding disc: curvature concentrated at the two ends
    const NS = 90;
    const centre = (t) => {
      const hf = ss(t, 0.06, 0.36), tf = ss(t, 0.18, 0.42), pts = new Array(NS + 1);
      const ds = 3.6 / NS, mid = NS / 2;
      pts[mid] = [0, 0, 0];
      for (const dir of [1, -1]) {
        let x = 0, y = 0, ang = 0;
        for (let i = 1; i <= mid; i++) {
          const s = i / mid;                       // 0 centre .. 1 end
          const fold = dir < 0 ? hf * 4.6 * ss(s, 0.42, 1.0) : tf * 3.2 * ss(s, 0.55, 1.0);
          const k = (fold * 2.6 + 0.12 * (hf + tf)) * (s > 0.3 ? 1 : 0);
          ang += k * ds * 0.42;
          x += dir * Math.cos(ang) * ds; y -= Math.sin(ang) * ds;
          pts[mid + dir * i] = [x, y, ang];
        }
      }
      return pts;
    };
    const off = (pts, d) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * d, p[1] + dx / L * d]; });
    const seg = (pts, a, b) => pts.slice(Math.round(a * NS), Math.round(b * NS) + 1);
    const at = (pts, f, d = 0) => { const i = cl(Math.round(f * NS), 0, NS); const o = off(pts, d)[i]; return o; };
    const W0 = -0.9, W1 = 0;
    // --- transverse (phase B)
    const Bg = new THREE.Group(); g.add(Bg);
    const bwE = new Slab(M(C.ecto, { side: THREE.DoubleSide })), bwM = new Slab(M(C.meso, { side: THREE.DoubleSide })), gutE = new Slab(M(C.endo, { side: THREE.DoubleSide })), gutM = new Slab(M(0xd9675d, { side: THREE.DoubleSide }));
    const amB = new Slab(M(C.amnion, { op: 0.5, side: THREE.DoubleSide }));
    for (const s of [bwE, bwM, gutE, gutM, amB]) Bg.add(s.mesh);
    const nt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.1, 16, 40), M(C.neuro)); nt.position.set(0, 0.55, 0); nt.scale.z = 6; Bg.add(nt);
    const nc = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 20).rotateX(Math.PI / 2), M(C.noto)); nc.position.set(0, 0.13, 0); Bg.add(nc);
    const somB = []; for (const x of [-0.6, 0.6]) { const m = new THREE.Mesh(new RoundedBox(0.55, 0.5, 1.2, 0.14), M(0xe66a5e)); m.position.set(x, 0.42, 0); Bg.add(m); somB.push(m); }
    const ao = []; for (const x of [-0.2, 0.2]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 16).rotateX(Math.PI / 2), M(C.blood)); m.position.set(x, -0.04, 0); Bg.add(m); ao.push(m); }
    const ysB = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), M(C.yolk, { op: 0.75, side: THREE.DoubleSide, fade: true })); Bg.add(ysB);
    const st = { pts: null };
    S.lab('Amniotic cavity', () => V(0, 0.75, 0), 0, 0.5, [26, -26]);
    S.lab('Ectoderm', () => { const p = at(st.pts, 0.62, 0.2); return V(0, p[1], p[0]); }, 0, 0.12, [26, -26]);
    S.lab('Neural tube', () => { const p = at(st.pts, 0.42, 0.11); return V(0, p[1], p[0]); }, 0.02, 0.52, [-10, -40]);
    S.lab('Notochord', () => { const p = at(st.pts, 0.55, -0.01); return V(0, p[1], p[0]); }, 0.02, 0.2, [30, 30]);
    S.lab('Endoderm', () => { const p = at(st.pts, 0.65, -0.12); return V(0, p[1], p[0]); }, 0.0, 0.3, [30, 30]);
    S.lab('Yolk sac', () => V(0, -1.05 - 0.6 * lerp(0.72, 0.42, ss(S.t, 0.2, 0.52)), 0.0), 0, 0.52, [30, 20]);
    S.lab('Heart', () => heart.getWorldPosition(V()), 0, 0.52, [-34, 20]);
    S.lab('Septum transversum', () => sept.getWorldPosition(V()), 0.04, 0.5, [-40, 34]);
    S.lab('Oropharyngeal membrane', () => { const p = at(st.pts, 0.04, -0.02); return V(0, p[1], p[0]); }, 0.12, 0.5, [-30, 36]);
    S.lab('Cloacal membrane', () => { const p = at(st.pts, 0.97, -0.02); return V(0, p[1], p[0]); }, 0.24, 0.5, [30, 34]);
    S.lab('Foregut', () => { const p = at(st.pts, 0.2, -0.12); return V(0, p[1], p[0]); }, 0.3, 0.52, [-30, -30]);
    S.lab('Midgut', () => { const p = at(st.pts, 0.5, -0.12); return V(0, p[1] - 0.1, p[0]); }, 0.34, 0.52, [30, 40]);
    S.lab('Hindgut', () => { const p = at(st.pts, 0.88, -0.12); return V(0, p[1], p[0]); }, 0.34, 0.52, [30, -30]);
    S.lab('Connecting stalk', () => { const p = at(st.pts, 1, -0.1); return V(0, p[1] - 0.15, p[0] + 0.1); }, 0.0, 0.52, [30, 20]);
    S.lab('Allantois', () => { const p = at(st.pts, 0.94, -0.3); return V(0, p[1], p[0]); }, 0.26, 0.52, [32, 30]);
    S.lab('Neural tube', () => nt.getWorldPosition(V()).add(V(0.25, 0.1, 0.6)), 0.6, 1, [30, -26]);
    S.lab('Somite', () => somB[1].getWorldPosition(V()).add(V(0.25, 0, 0.6)), 0.6, 1, [34, -6]);
    S.lab('Dorsal aorta', () => ao[1].getWorldPosition(V()).add(V(0, 0, 0.6)), 0.6, 1, [44, 14]);
    S.lab('Somatic mesoderm', () => V(-1.3 + 0.6 * ss(S.t, 0.66, 0.9), -0.4, 0.6), 0.58, 1, [-30, -20]);
    S.lab('Splanchnic mesoderm', () => V(-0.55, -0.45 - 0.1 * ss(S.t, 0.66, 0.9), 0.6), 0.6, 1, [-26, 40]);
    S.lab('Intraembryonic coelom', () => V(0.75 - 0.2 * ss(S.t, 0.66, 0.9), -0.6, 0.6), 0.6, 1, [30, 30]);
    S.lab('Gut tube', () => V(0, -0.45 - 0.33 * ss(S.t, 0.66, 0.88), 0.6), 0.78, 1, [30, 40]);
    S.lab('Dorsal mesentery', () => V(0, -0.15, 0.6), 0.82, 1, [36, 6]);
    S.lab('Amnion', () => V(-1.1, 1.1, 0.6), 0.6, 1, [-26, -24]);
    return (t) => {
      const aK = 1 - ss(t, 0.52, 0.58), bK = ss(t, 0.56, 0.62);
      A.visible = aK > 0.01; Bg.visible = bK > 0.01;
      for (const k in mats) setOp(mats[k], aK); setOp(amMat, aK); setOp(ysMat, aK); setOp(heart.material, aK); setOp(sept.material, aK); setOp(stalk.mesh.material, aK); setOp(allMat, aK);
      if (A.visible) {
        const pts = centre(t); st.pts = pts; const P = pts.map(p => [p[0], p[1]]);
        lay.ecto.set(stripLoop(off(P, 0.2), 0, -0.06), W0, W1, mp);
        lay.neuro.set(stripLoop(seg(off(P, 0.11), 0.12, 0.86), 0.07, -0.07), W0 * 0.3, W1, mp);
        lay.noto.set(stripLoop(seg(off(P, -0.01), 0.16, 0.84), 0.03, -0.03), W0 * 0.15, W1, mp);
        lay.meso.set(stripLoop(seg(off(P, 0.04), 0.0, 1.0), 0.02, -0.02), W0, W0 * 0.45, mp);
        lay.endo.set(stripLoop(off(P, -0.12), 0, -0.06), W0, W1, mp);
        // heart and septum: just beyond the cranial end, ventral to it
        const h0 = P[0], h1 = P[3], dx = h0[0] - h1[0], dy = h0[1] - h1[1], L = Math.hypot(dx, dy);
        const hx = h0[0] + dx / L * 0.32 - dy / L * -0.0, hy = h0[1] + dy / L * 0.32;
        const nx = -dy / L, ny = dx / L;
        heart.position.set(-0.3, hy - ny * 0.3 * (1 - 0.0), hx - nx * 0.3); sept.position.set(-0.3, hy - ny * 0.05 - 0.1 * ss(t, 0.1, 0.35), hx + dx / L * 0.25);
        // yolk sac hangs from the midgut and its neck narrows
        const n = ss(t, 0.28, 0.5), gl = at(pts, 0.38 + 0.09 * n, -0.15), gr = at(pts, 0.62 - 0.09 * n, -0.15), cy = -1.05 - 0.1 * n;
        const R = lerp(0.72, 0.42, ss(t, 0.2, 0.52)), arc = [];
        arc.push(gl); const a0 = Math.atan2(gl[1] - cy, gl[0]), a1 = Math.atan2(gr[1] - cy, gr[0]) - Math.PI * 2;
        const neck = lerp(0.45, 0.08, n);
        arc.push([-neck - 0.05, cy + R * 0.95]);
        for (let i = 0; i <= 40; i++) { const a = lerp(Math.PI / 2 + 0.35, Math.PI / 2 - 0.35 - Math.PI * 2 + 0.7, i / 40) ; arc.push([Math.cos(a) * R, cy + Math.sin(a) * R * 0.9]); }
        arc.push([neck + 0.05, cy + R * 0.95]); arc.push(gr);
        ysS.set(stripLoop(arc, 0, -0.05), W0, W1, mp);
        // amnion: from the ectoderm edges round the dorsal side, wrapping ventrally as the embryo folds
        const eL = at(pts, 0, 0.2), eR = at(pts, 1, 0.2), top = 0.85 + 0.35 * ss(t, 0.3, 0.52), am = [];
        const wrap = ss(t, 0.3, 0.52);
        const p0 = [eL[0] - 0.05, eL[1]], p3 = [eR[0] + 0.05, eR[1]];
        const pts2 = [[p0[0] - 0.25 - 0.45 * wrap, p0[1] - 0.15 * wrap], [-1.3 - 0.3 * wrap, top], [1.3 + 0.3 * wrap, top], [p3[0] + 0.25 + 0.45 * wrap, p3[1] - 0.15 * wrap]];
        const bz = (u) => { const a = (1 - u) ** 3, b = 3 * u * (1 - u) ** 2, c = 3 * u * u * (1 - u), d = u ** 3; return [a * p0[0] + b * pts2[0][0] + c * pts2[1][0] + d * pts2[1][0], a * p0[1] + b * pts2[0][1] + c * pts2[1][1] + d * pts2[1][1]]; };
        const bz2 = (u) => { const a = (1 - u) ** 3, b = 3 * u * (1 - u) ** 2, c = 3 * u * u * (1 - u), d = u ** 3; return [a * pts2[1][0] + b * pts2[2][0] + c * pts2[3][0] + d * p3[0], a * pts2[1][1] + b * pts2[2][1] + c * pts2[3][1] + d * p3[1]]; };
        for (let i = 0; i <= 30; i++) am.push(bz(i / 30)); for (let i = 1; i <= 30; i++) am.push(bz2(i / 30));
        amn.set(stripLoop(am, 0, -0.04), W0, W1, mp);
        // connecting stalk and allantois at the caudal end
        const c0 = at(pts, 1, 0), c1 = at(pts, 0.93, -0.12), sp = [];
        const sEnd = [lerp(2.2, 0.55, ss(t, 0.2, 0.5)), lerp(0.6, -1.4, ss(t, 0.2, 0.5))];
        for (let i = 0; i <= 20; i++) { const u = i / 20; sp.push([lerp(c0[0], sEnd[0], u) + Math.sin(u * Math.PI) * 0.2, lerp(c0[1], sEnd[1], u)]); }
        stalk.set(stripLoop(sp, 0.13, -0.13), W0 * 0.7, W1, mp);
        const ap = []; for (let i = 0; i <= 14; i++) { const u = i / 14; ap.push([lerp(c1[0], sEnd[0] * 0.8 + c1[0] * 0.2, u), lerp(c1[1], sEnd[1] * 0.7 + c1[1] * 0.3, u)]); }
        allan.set(stripLoop(ap, 0.035, -0.035), W0 * 0.3, W1 + 0.01, mp);
      }
      if (Bg.visible) {
        const f = ss(t, 0.64, 0.9);
        const roll = (Lc, y0, phi, n = 60) => { const p = []; for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1; if (phi < 1e-3) p.push([s * Lc / 2, y0]); else { const R = Lc / phi, a = s * phi / 2; p.push([R * Math.sin(a), y0 - R * (1 - Math.cos(a))]); } } return p; };
        const phiB = 2 * Math.PI * 0.97 * f, phiG = 2 * Math.PI * 0.96 * ss(t, 0.66, 0.88);
        const wall = roll(5.2, 0.12, phiB), gut = roll(2.0, -0.12, phiG);
        bwE.set(stripLoop(wall, 0.06, 0), -0.6, 0.6); bwM.set(stripLoop(wall, 0, -0.14), -0.6, 0.6);
        gutE.set(stripLoop(gut, 0.06, 0), -0.6, 0.6); gutM.set(stripLoop(gut, -0.0, -0.13), -0.6, 0.6);
        // amnion from the edges of the body wall, round the dorsal side
        const eL = wall[0], eR = wall[wall.length - 1], am = [];
        const Ra = 1.55 + 0.15 * f, cy = lerp(0.2, -0.55, f);
        const aL = Math.atan2(eL[1] - cy, eL[0]), aR = Math.atan2(eR[1] - cy, eR[0]);
        let a0 = aR, a1 = aL; if (a1 < a0) a1 += Math.PI * 2;
        am.push(eR); for (let i = 0; i <= 50; i++) { const a = lerp(a0, a1, i / 50); am.push([Math.cos(a) * Ra, cy + Math.sin(a) * Ra]); } am.push(eL);
        amB.set(stripLoop(am, 0.03, -0.03), -0.6, 0.6);
        ysB.position.set(0, lerp(-1.9, -2.7, f), 0); ysB.scale.setScalar(lerp(1.0, 0.55, f)); setOp(ysB.material, 1 - ss(t, 0.82, 0.92));
      }
    };
  },
});

/* ---------- 6. Heart tube formation and looping */
def({
  id: 'heart', title: 'Heart tube formation and cardiac looping', ch: 'Systemic embryology', dur: 40, poster: 0.8,
  cam: [0.4, 0.3, 5.4, 0, 0, 0], view: (t) => { const a = Math.sin(t * Math.PI * 1.3) * 0.9; return [Math.sin(a) * 5.2, 0.4, Math.cos(a) * 5.2, 0, 0, 0]; },
  steps: [
    [0, 'Paired endocardial tubes (day 18–19)', 'In the cardiogenic area of splanchnic mesoderm, cranial to the neural plate, angioblastic cords canalize into two endocardial heart tubes. Lateral folding brings them toward the midline.'],
    [0.12, 'Primitive heart tube (day 21–22)', 'The two tubes fuse into a single heart tube inside the pericardial cavity, covered by myocardium and cardiac jelly. It begins to beat around day 22: the first organ to function.'],
    [0.22, 'Dilatations of the heart tube', 'From caudal (inflow) to cranial (outflow): sinus venosus, primitive atrium, atrioventricular canal, primitive ventricle, bulbus cordis and truncus arteriosus. Blood enters the sinus venosus and leaves through the truncus.'],
    [0.36, 'Looping begins (day 23)', 'The tube grows faster than the pericardial cavity, so it bends. The bulboventricular part folds ventrally and to the right, forming a U-shaped bulboventricular loop (D-loop).'],
    [0.56, 'S-shaped heart (days 25–28)', 'The atrium and sinus venosus move dorsally and cranially, behind the bulbus and truncus. The primitive ventricle shifts to the left and the bulbus cordis to the right.'],
    [0.78, 'End of looping: chambers in position', 'The common atrium now lies dorsal and cranial to the ventricles, as in the adult heart. The primitive ventricle forms most of the left ventricle; the bulbus cordis forms the right ventricle and the outflow tracts. Septation follows in weeks 5–8.'],
    [0.92, 'Clinical note', 'Abnormal looping (L-loop) gives dextrocardia or ventricular inversion; abnormal septation of the outflow tract causes defects such as transposition of the great arteries or tetralogy of Fallot.'],
  ],
  build(S) {
    const g = S.root;
    const SEG = [[0, 0.12, 0x8a5bd2, 0.2, 'Sinus venosus'], [0.12, 0.32, 0x4f86e0, 0.32, 'Primitive atrium'], [0.32, 0.38, 0x66b6d3, 0.17, 'Atrioventricular canal'], [0.38, 0.62, 0xd8434f, 0.36, 'Primitive ventricle'], [0.62, 0.84, 0xf08a3c, 0.26, 'Bulbus cordis'], [0.84, 1.0, 0xf2be45, 0.15, 'Truncus arteriosus']];
    const segOf = (u) => SEG.find(s => u <= s[1]) || SEG[SEG.length - 1];
    const radius = (u) => { let r = 0; let wsum = 0; for (const s of SEG) { const c = (s[0] + s[1]) / 2, w = Math.exp(-(((u - c) / ((s[1] - s[0]) * 0.75)) ** 2)); r += s[3] * w; wsum += w; } return r / wsum; };
    const tube = new VarTube(160, 28, (u) => segOf(u)[2], M(0xffffff, { vc: true, sheen: 0.7, coat: 0.4 })); g.add(tube.mesh);
    const ec = [new VarTube(60, 16, () => 0xdb6b74, M(0xffffff, { vc: true, fade: true })), new VarTube(60, 16, () => 0xdb6b74, M(0xffffff, { vc: true, fade: true }))]; ec.forEach(e => g.add(e.mesh));
    const peri = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), M(0xf5d0c4, { op: 0.1, side: THREE.BackSide, rough: 0.2 })); peri.scale.set(1.9, 2.1, 1.7); g.add(peri);
    const hornMat = M(0x8a5bd2, {}); const horns = [new THREE.Mesh(new THREE.BufferGeometry(), hornMat), new THREE.Mesh(new THREE.BufferGeometry(), hornMat)]; g.add(...horns);
    const veinMat = M(0x3b5bb5, {}); const veins = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), veinMat); g.add(m); return m; });
    const STR = [V(0, -1.7, 0), V(0, -1.0, 0), V(0, -0.35, 0), V(0, 0.35, 0), V(0, 1.0, 0), V(0, 1.7, 0)];
    // final looped shape (viewer faces the ventral surface: the embryo's left is on the viewer's right)
    const LOOP = [V(-0.05, 1.05, -1.0), V(0.05, 0.75, -0.75), V(0.35, -0.05, -0.15), V(0.75, -0.75, 0.45), V(0.05, -1.15, 0.8), V(-0.7, -0.55, 0.65), V(-0.45, 0.45, 0.7), V(-0.05, 1.45, 0.45)];
    const U = [0, 0.15, 0.36, 0.5, 0.62, 0.74, 0.87, 1];
    const STRu = U.map(u => V(0, lerp(-1.7, 1.7, u), 0));
    const curve = new THREE.CatmullRomCurve3(STRu.map(v => v.clone()), false, 'centripetal');
    const st = { pts: curve.points };
    const atU = (u) => curve.getPointAt(u);
    for (const s of SEG) S.lab(s[4], () => atU((s[0] + s[1]) / 2).add(V(0, 0, 0.05)), s[4] === 'Atrioventricular canal' ? 0.26 : 0.18, 1, s[4] === 'Primitive ventricle' || s[4] === 'Primitive atrium' ? [36, 0] : [-36, 0]);
    S.lab('Endocardial heart tubes', () => V(0.45, 0.6, 0), 0, 0.14, [30, -26]);
    S.lab('Pericardial cavity', V(1.3, 1.3, 0.6), 0.1, 1, [26, -24]);
    S.lab('Future right ventricle', () => atU(0.73).add(V(0, -0.1, 0.2)), 0.82, 1, [-30, 40]);
    S.lab('Future left ventricle', () => atU(0.5).add(V(0, -0.1, 0.2)), 0.82, 1, [30, 40]);
    return (t) => {
      // fusion of the paired tubes
      const f = ss(t, 0.02, 0.14);
      ec.forEach((e, i) => {
        const x = (i ? 1 : -1) * lerp(0.7, 0.05, f), pts = [];
        for (let k = 0; k <= 6; k++) pts.push(V(x * (1 - 0.15 * Math.sin(k / 6 * Math.PI)), lerp(-1.7, 1.7, k / 6), 0));
        e.update(new THREE.CatmullRomCurve3(pts), () => 0.13);
        setOp(e.mesh.material, 1 - ss(t, 0.11, 0.16));
      });
      tube.mesh.visible = t > 0.1;
      const L = ss(t, 0.34, 0.86), C1 = Math.sin(Math.PI * ss(t, 0.34, 0.7));
      U.forEach((u, i) => {
        const p = curve.points[i];
        p.lerpVectors(STRu[i], LOOP[i], L);
        // intermediate C-shaped bulboventricular loop bulging ventrally and to the right
        if (u > 0.3 && u < 0.95) { const w = Math.sin(Math.PI * (u - 0.3) / 0.65); p.x -= 0.55 * C1 * w; p.z += 0.75 * C1 * w; }
      });
      curve.updateArcLengths();
      const beat = t > 0.18 ? t * S.dur * 1.6 : 0;
      const grow = lerp(0.6, 1, ss(t, 0.1, 0.2));
      tube.update(curve, (u) => radius(u) * grow * (1 + 0.07 * Math.max(0, Math.sin((beat - u * 1.2) * Math.PI * 2)) ** 2));
      // sinus horns and veins
      const s0 = atU(0.0), s1 = atU(0.05), d = s0.clone().sub(s1).normalize(), side = V(1, 0, 0);
      horns.forEach((h, i) => {
        const sg = i ? 1 : -1, pts = [s1, s0, s0.clone().addScaledVector(side, sg * 0.35).addScaledVector(d, 0.1), s0.clone().addScaledVector(side, sg * 0.65).addScaledVector(d, -0.05)];
        h.geometry.dispose(); h.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.13 * grow, 12); h.visible = t > 0.12;
      });
      veins.forEach((v, i) => {
        const sg = i % 2 ? 1 : -1, base = s0.clone().addScaledVector(side, sg * 0.65).addScaledVector(d, -0.05);
        const dir = i < 2 ? V(sg * 0.5, -0.6, 0) : V(sg * 0.6, 0.1, -0.3);
        v.geometry.dispose(); v.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([base, base.clone().add(dir.clone().multiplyScalar(0.5)), base.clone().add(dir)]), 12, 0.06 * grow, 8); v.visible = t > 0.16;
      });
    };
  },
});

/* ---------- 7. Growth series: real Carnegie embryos CS12 to CS23 */
def({
  id: 'growth', title: 'Weeks 4–8: the embryo grows (real embryos, Carnegie stages 12–23)', ch: '3D embryo models', dur: 42, poster: 0.55,
  cam: [0, 0, 4.6, 0, 0, 0],
  steps: STAGES.map((s, i) => [i / STAGES.length, `Carnegie stage ${s.cs} · ${s.age} · ${s.len}`, `${s.t}. ${s.d}`]),
  build(S) {
    const g = S.root, meshes = [];
    const mat = () => new THREE.MeshPhysicalMaterial({ color: 0xeab9a3, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.7, sheenColor: 0xffe2d2, sheenRoughness: 0.5, transparent: true });
    const LEN = [4, 6, 9.5, 15, 20, 29];
    STAGES.forEach((s, i) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), mat()); m.rotation.set(s.rot[0], s.rot[1], 0); const p = new THREE.Group(); p.add(m); g.add(p); meshes.push(p);
      loadStage(s.cs).then(geo => { m.geometry = geo; S.kick(); }).catch(() => {});
    });
    const n = STAGES.length;
    return (t) => {
      const x = t * n;
      meshes.forEach((p, i) => {
        const a = win(x / n, i / n - 0.04, (i + 1) / n + 0.04, 0.04);
        const k = i === 0 ? (x < 1 ? 1 : a) : i === n - 1 ? (x > n - 1 ? 1 : a) : a;
        p.visible = k > 0.01; p.children[0].material.opacity = k; p.children[0].material.depthWrite = k > 0.95;
        const sc = 0.55 + 0.45 * (LEN[i] / 29); p.scale.setScalar(sc * lerp(0.94, 1.04, cl(x - i)));
        p.rotation.y = t * Math.PI * 2.2;
      });
    };
  },
});

/* ---------- 8. Lungs: from lung bud to bronchial tree */
def({
  id: 'lungs', title: 'Respiratory system: lung bud to bronchial tree', ch: 'Systemic embryology', dur: 42, poster: 0.9,
  cam: [0.6, 0.0, 5.2, 0, -0.5, 0], view: (t) => { const a = -0.3 + t * 1.1; return [Math.sin(a) * 5.2, lerp(0.4, 0, t), Math.cos(a) * 5.2, 0, lerp(0.1, -0.7, ss(t, 0.2, 0.6)), 0]; },
  steps: [
    [0, 'Respiratory diverticulum (week 4)', 'A groove in the ventral wall of the foregut deepens into the respiratory (laryngotracheal) diverticulum, or lung bud. Its endoderm forms the epithelium of the larynx, trachea, bronchi and alveoli; the surrounding splanchnic mesoderm forms cartilage, muscle and connective tissue.'],
    [0.14, 'Tracheoesophageal septum', 'Tracheoesophageal folds fuse into a septum that separates the dorsal esophagus from the ventral trachea and lung buds. Incomplete separation causes esophageal atresia with tracheoesophageal fistula.'],
    [0.26, 'Bronchial buds (week 5)', 'The end of the trachea divides into two bronchial buds, the future main bronchi. The right one is larger and more vertical, which is why inhaled objects usually enter the right main bronchus.'],
    [0.4, 'Lobar bronchi: three on the right, two on the left', 'The right bud forms three secondary (lobar) bronchi and the left bud two, matching the lobes of each lung. The lungs grow into the pericardioperitoneal canals, the future pleural cavities.'],
    [0.54, 'Segmental bronchi (week 7)', 'Each lobar bronchus branches into tertiary (segmental) bronchi: ten on the right and eight to ten on the left, the basis of the bronchopulmonary segments.'],
    [0.66, 'Pseudoglandular period (weeks 5–17)', 'Branching continues: by week 17 all conducting airways down to the terminal bronchioles have formed. There are no alveoli yet, so a fetus born now cannot breathe.'],
    [0.82, 'Canalicular, saccular and alveolar periods', 'Weeks 16–26: respiratory bronchioles and capillaries form. Week 26 to birth: terminal sacs (primitive alveoli), type I cells and surfactant-producing type II cells. Alveoli keep forming until about 8 years. Lack of surfactant in preterm infants causes respiratory distress syndrome.'],
  ],
  build(S) {
    const g = S.root;
    const eso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 3.2, 32), M(0xe2b04a)); eso.position.set(0, 0.2, -0.35); g.add(eso);
    const ph = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), M(0xe2b04a)); ph.scale.set(0.55, 0.35, 0.45); ph.position.set(0, 1.85, -0.15); g.add(ph);
    const sepMat = M(0xe0d2c0, { fade: true }), sep = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.3), sepMat); g.add(sep);
    const Rr = rnd(17), TOP = V(0, 1.55, 0.05), dirs = [];
    const tree = makeTree((add) => {
      const tr = add(TOP, V(0, -1, 0), 1.25, 0.13, 0.02, 0.2, 0, null); tr.color = 0xf6d36b;
      const tip = TOP.clone().add(V(0, -1.25, 0));
      const R = add(tip, V(-0.45, -1, 0.05), 0.55, 0.095, 0.26, 0.36, 1, tr), L = add(tip, V(0.85, -0.7, 0.0), 0.62, 0.09, 0.26, 0.36, 1, tr);
      R.color = L.color = 0xf3c54e;
      const lob = [[R, V(-1, 0.35, 0.1)], [R, V(-0.7, -0.55, 0.45)], [R, V(-0.3, -1, -0.2)], [L, V(1, 0.3, 0.05)], [L, V(0.45, -1, -0.15)]];
      let gen = [];
      for (const [p, d] of lob) { const b = add(tip.clone().addScaledVector(p.dir, p.len), d, 0.42, 0.07, 0.4, 0.5, 2, p); b.color = 0xf0b24a; gen.push(b); }
      const W = [[0.54, 0.63], [0.63, 0.72], [0.71, 0.8], [0.79, 0.88], [0.86, 0.95]];
      let len = 0.33, r = 0.052;
      for (let lv = 0; lv < W.length; lv++) {
        const next = [];
        for (const b of gen) {
          const e = b.p0.clone().addScaledVector(b.dir, b.len), out = e.clone().sub(TOP.clone().add(V(0, -1.25, 0))).normalize();
          const base = b.dir.clone().lerp(out, 0.3).normalize();
          for (const d of splitDirs(base, 0.48 + Rr() * 0.2, Rr() * Math.PI)) { const c = add(e, d, len * (0.85 + Rr() * 0.3), r, W[lv][0] + Rr() * 0.02, W[lv][1], 3 + lv, b); c.color = [0xeea24a, 0xec9447, 0xe98745, 0xe57b46, 0xe06f48][lv]; next.push(c); }
        }
        gen = next; len *= 0.74; r *= 0.78;
      }
    });
    g.add(tree.group);
    const mesMat = M(0xf0a7a0, { op: 0.16, rough: 0.8, fade: true });
    const lungs = [-1, 1].map(sg => { const m = ball(1, mesMat); m.position.set(sg * 0.95, -0.75, 0); g.add(m); return m; });
    const br = tree.br;
    S.lab('Foregut (pharynx)', () => ph.position.clone().add(V(0.4, 0.1, 0)), 0, 0.3, [30, -24]);
    S.lab('Respiratory diverticulum (lung bud)', () => tree.end(br[0], ss(S.t, 0.02, 0.2)), 0.02, 0.24, [30, 20]);
    S.lab('Esophagus', () => V(0.15, -0.6, -0.35), 0.14, 1, [-34, 30]);
    S.lab('Trachea', () => V(0, 0.9, 0.12), 0.16, 1, [30, -20]);
    S.lab('Tracheoesophageal septum', () => sep.position.clone(), 0.14, 0.4, [-30, -26]);
    S.lab('Bronchial buds', () => tree.end(br[1], 0.8), 0.27, 0.4, [-34, 0]);
    S.lab('Right main bronchus', () => tree.end(br[1], 0.5), 0.4, 0.66, [-36, -10]);
    S.lab('Left main bronchus', () => tree.end(br[2], 0.5), 0.4, 0.66, [36, -10]);
    S.lab('Lobar bronchi (3 right)', () => tree.end(br[4], 0.6), 0.44, 0.66, [-36, 20]);
    S.lab('Lobar bronchi (2 left)', () => tree.end(br[6], 0.6), 0.44, 0.66, [36, 26]);
    S.lab('Segmental bronchi', () => tree.end(br[8], 0.8), 0.56, 0.74, [36, -20]);
    S.lab('Terminal bronchioles', () => tree.end(br[br.length - 3], 1), 0.84, 1, [36, 20]);
    S.lab('Splanchnic mesoderm (lung)', () => lungs[1].position.clone().add(V(0.6, 0.4, 0.3)), 0.5, 1, [30, -30]);
    return (t) => {
      tree.update(t);
      const sk = ss(t, 0.12, 0.26); sep.visible = t > 0.12; setOp(sepMat, 1 - ss(t, 0.36, 0.42)); sep.scale.set(1, Math.max(0.01, sk * 1.1), 1); sep.position.set(0, 1.1 - 0.55 * sk, -0.15);
      const k = ss(t, 0.36, 0.95); lungs.forEach((m, i) => { m.scale.set(lerp(0.35, 1.05, k), lerp(0.45, 1.35, k), lerp(0.35, 0.85, k)); m.position.set((i ? 1 : -1) * lerp(0.5, 1.1, k), lerp(-0.15, -0.8, k), 0); });
      setOp(mesMat, ss(t, 0.3, 0.45));
    };
  },
});

/* ---------- 9. Midgut: herniation and rotation */
def({
  id: 'midgut', title: 'Digestive system: midgut herniation and rotation', ch: 'Systemic embryology', dur: 44, poster: 0.4,
  cam: [5, 0.6, 3.6, 0, 0, 0.9], view: (t) => { const a = lerp(1.0, 0.12, ss(t, 0.36, 0.8)); const r = lerp(6.6, 6.0, t); return [Math.sin(a) * r, lerp(0.7, 0.25, t), Math.cos(a) * r, 0, 0, lerp(1.0, 0.1, ss(t, 0.5, 0.85))]; },
  steps: [
    [0, 'Midgut loop (week 5)', 'The midgut elongates into a U-shaped loop. Its cranial limb (yellow) becomes most of the small intestine; its caudal limb (green) becomes the lower ileum, cecum, appendix, ascending colon and proximal two thirds of the transverse colon. The superior mesenteric artery runs along the axis of the loop, and the apex joins the yolk sac by the vitelline duct.'],
    [0.14, 'Physiological umbilical herniation (week 6)', 'The loop grows faster than the abdomen, which is crowded by the large liver and the mesonephric kidneys, so it herniates into the extraembryonic coelom of the umbilical cord.'],
    [0.28, 'First rotation: 90° counterclockwise', 'Seen from the front, the loop rotates 90° counterclockwise around the superior mesenteric artery. The cranial limb comes to lie on the right and the caudal limb on the left. The cecal bud appears on the caudal limb. The cranial limb lengthens and coils into jejunal and ileal loops.'],
    [0.5, 'Return to the abdomen (week 10)', 'The loops return as the abdomen enlarges and the liver and kidneys grow relatively smaller. The proximal jejunum returns first and lies on the left; the gut rotates a further 180° counterclockwise, 270° in all.'],
    [0.72, 'Fixation and descent of the cecum', 'The cecum returns last and lies at first below the liver in the right upper quadrant; it then descends to the right iliac fossa, drawing out the ascending colon and hepatic flexure. The transverse colon crosses in front of the duodenum.'],
    [0.9, 'Clinical correlations', 'Failure of return: omphalocele (covered by amnion). Malrotation can twist the gut around the artery (volvulus). A persisting part of the vitelline duct forms a Meckel diverticulum on the ileum.'],
  ],
  build(S) {
    const g = S.root;
    const NP = 120;
    const gut = new VarTube(NP * 2, 18, (u) => (u < 0.5 ? C.gut : C.colon), M(0xffffff, { vc: true, sheen: 0.7 })); g.add(gut.mesh);
    const sma = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12).rotateX(Math.PI / 2).translate(0, 0, 0.5), M(C.blood)); g.add(sma);
    const aorta = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 4.4, 20), M(C.blood)); aorta.position.set(0, 0, -0.7); g.add(aorta);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.62, 3.0, 40, 1, true).rotateX(Math.PI / 2).translate(0, 0, 3.0), M(0xbfd8e0, { op: 0.09, side: THREE.DoubleSide, fade: true })); g.add(cord);
    const wall = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.08, 10, 80), M(0xe9b3a4, { op: 0.5 })); wall.position.z = 1.35; g.add(wall);
    const cecum = ball(1, M(0x3e9a52)); cecum.scale.setScalar(0.17); g.add(cecum);
    const vd = new THREE.Mesh(new THREE.BufferGeometry(), M(C.yolk, { fade: true })); g.add(vd);
    const liver = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), M(0x8c3b33, { op: 0.75 })); liver.scale.set(1.6, 0.6, 0.8); liver.position.set(-0.4, 2.05, 0.2); g.add(liver);
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: NP * 2 + 1 }, () => V()));
    // reference loop in the sagittal plane: u 0 duodenum .. 0.5 apex .. 1 colon
    const loopPt = (u, apexZ, coil) => {
      const a = u * Math.PI;                  // 0..pi around the loop
      const z = Math.sin(a) * apexZ, y = Math.cos(a) * 0.55 * (1 + 0.6 * Math.sin(a) ** 6);
      const p = V(0, y + (u < 0.5 ? 0.25 : -0.2) * (1 - Math.sin(a)), z + 0.1);
      if (u < 0.48) { const w = Math.sin(u / 0.48 * Math.PI); p.x += coil * w * 0.3 * Math.sin(u * 60); p.y += coil * w * 0.25 * Math.cos(u * 60); }
      return p;
    };
    // final position: small intestine coiled in the centre, colon framing it
    const COL = new THREE.CatmullRomCurve3([V(-1.25, -1.2, 0.35), V(-1.35, 0.2, 0.25), V(-1.15, 1.05, 0.35), V(0, 1.15, 0.75), V(1.2, 1.05, 0.3), V(1.4, -0.1, 0.0), V(1.2, -1.2, 0.05), V(0.4, -1.6, 0.1), V(0, -2.0, -0.4)]);
    const finalPt = (u) => {
      if (u >= 0.5) return COL.getPointAt((u - 0.5) / 0.5);
      const k = u / 0.5, a = k * Math.PI * 11, r = 0.25 + 0.55 * Math.sin(k * Math.PI);
      return V(Math.cos(a) * r * 0.9 + 0.05, 0.9 - k * 1.9 + Math.sin(a) * 0.2, 0.35 + Math.sin(a * 0.5) * 0.25);
    };
    const DUO = new THREE.CatmullRomCurve3([V(0, 1.7, -0.2), V(0.35, 1.2, 0.2), V(0.15, 0.8, 0.45)]);
    const st = { apex: V(), cec: V() };
    S.lab('Cranial limb (→ jejunum, ileum)', () => curve.getPointAt(0.22), 0.0, 0.7, [-36, -24]);
    S.lab('Caudal limb (→ cecum, colon)', () => curve.getPointAt(0.8), 0.0, 0.7, [36, 24]);
    S.lab('Superior mesenteric artery', () => V(0, 0, 0.45), 0, 0.85, [40, -34]);
    S.lab('Vitelline duct', () => st.apex, 0.0, 0.48, [30, -30]);
    S.lab('Umbilical cord', V(0.7, 0.55, 3.2), 0.12, 0.6, [30, -24]);
    S.lab('Cecal bud', () => st.cec, 0.3, 0.7, [34, 30]);
    S.lab('Liver', () => liver.position.clone().add(V(-0.8, 0.2, 0.5)), 0.0, 1, [-30, -24]);
    S.lab('Dorsal aorta', V(0, -1.6, -0.7), 0, 0.4, [-30, 20]);
    S.lab('Cecum and appendix', () => st.cec, 0.72, 1, [-36, 26]);
    S.lab('Ascending colon', () => COL.getPointAt(0.12), 0.78, 1, [-36, 0]);
    S.lab('Transverse colon', () => COL.getPointAt(0.42), 0.78, 1, [0, -34]);
    S.lab('Descending colon', () => COL.getPointAt(0.68), 0.78, 1, [36, 0]);
    S.lab('Jejunum and ileum', () => finalPt(0.25), 0.78, 1, [30, 34]);
    const p = V();
    return (t) => {
      const her = ss(t, 0.1, 0.26) * (1 - ss(t, 0.5, 0.66));
      const apexZ = lerp(1.0, 3.2, her) * (t > 0.6 ? lerp(1, 0.4, ss(t, 0.6, 0.72)) : 1);
      const rot = (Math.PI / 2) * ss(t, 0.28, 0.44) + Math.PI * ss(t, 0.52, 0.72);
      const coil = ss(t, 0.3, 0.5) * (1 - 0.5 * ss(t, 0.55, 0.7));
      const fin = ss(t, 0.68, 0.86);
      const pts = curve.points, n = pts.length - 1;
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        p.copy(loopPt(u, apexZ, coil));
        const w = ss(u, 0.0, 0.12) * (1 - ss(u, 0.88, 1.0));
        p.applyAxisAngle(V(0, 0, 1), rot * w);
        if (u < 0.08) p.lerp(DUO.getPointAt(u / 0.08), 1 - u / 0.08);
        pts[i].copy(p).lerp(finalPt(u), fin);
      }
      curve.updateArcLengths();
      gut.update(curve, (u) => (u < 0.5 ? 0.12 : 0.15) * (1 - 0.15 * Math.sin(u * Math.PI)));
      st.apex.copy(curve.getPointAt(0.5));
      const ce = curve.getPointAt(0.56); st.cec.copy(ce);
      if (t > 0.7) st.cec.lerp(V(-1.25, -1.2, 0.35), 1);
      cecum.position.copy(st.cec); cecum.visible = t > 0.3;
      sma.scale.set(1, 1, Math.max(0.1, apexZ * 0.75)); sma.position.set(0, 0, -0.55);
      vd.geometry.dispose(); vd.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([st.apex, st.apex.clone().add(V(0.1, -0.2, 0.8)), st.apex.clone().add(V(0.2, -0.3, 1.8))]), 16, 0.04, 8);
      setOp(vd.material, 1 - ss(t, 0.4, 0.5));
      setOp(cord.material, win(t, 0.08, 0.68));
    };
  },
});

/* ---------- 10. Kidneys: three successive systems and the ascent */
def({
  id: 'kidney', title: 'Urinary system: pronephros, mesonephros and metanephros', ch: 'Systemic embryology', dur: 46, poster: 0.72,
  cam: [1.2, 0.2, 6.2, 0, -0.3, 0], view: (t) => { const a = 0.25 - 0.45 * ss(t, 0.4, 0.95); return [Math.sin(a) * 6.2, lerp(0.6, 0.1, t), Math.cos(a) * 6.2, 0, lerp(0.3, -0.5, ss(t, 0.3, 0.6)), 0]; },
  steps: [
    [0, 'Intermediate mesoderm (week 4)', 'The urinary system develops from the intermediate mesoderm along the dorsal body wall, as the nephrogenic cord. Three kidney systems form one after another, from cranial to caudal.'],
    [0.06, 'Pronephros', 'A few rudimentary tubules in the cervical region. They never function and disappear by the end of week 4.'],
    [0.2, 'Mesonephros and mesonephric duct', 'In the thoracolumbar region, S-shaped tubules form with glomeruli at their medial ends; they open into the mesonephric (Wolffian) duct, which grows down to the cloaca. The mesonephros works as an interim kidney until about week 10.'],
    [0.38, 'Ureteric bud and metanephric blastema (week 5)', 'The ureteric bud sprouts from the mesonephric duct near the cloaca and grows into the metanephric mesoderm (blastema). Each induces the other: reciprocal induction.'],
    [0.48, 'Collecting system', 'The ureteric bud branches repeatedly: the ureter, renal pelvis, major and minor calyces and 1–3 million collecting ducts. Caps of metanephric tissue at each tip form the nephrons, from Bowman capsule to the distal tubule.'],
    [0.66, 'Ascent of the kidneys (weeks 6–9)', 'The kidneys move from the pelvis to the lumbar region, mainly because the body grows caudally, and rotate 90° so that the hilum faces medially. They take new arterial branches from the aorta at higher levels as they rise.'],
    [0.86, 'Mesonephros regresses', 'Most mesonephric tubules degenerate. In males the duct and some tubules form the efferent ductules, epididymis, ductus deferens and seminal vesicle. Clinical: bilateral renal agenesis causes oligohydramnios (Potter sequence); a kidney caught below the inferior mesenteric artery stays low as a horseshoe kidney.'],
  ],
  build(S) {
    const g = S.root;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.0), M(0xf0d3c6, { op: 0.35, side: THREE.DoubleSide })); wall.position.set(0, -0.2, -0.55); g.add(wall);
    const aorta = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.6, 20), M(C.blood)); aorta.position.set(0, -0.2, -0.35); g.add(aorta);
    const cloaca = ball(1, M(0xe2b04a)); cloaca.scale.set(0.5, 0.35, 0.35); cloaca.position.set(0, -2.25, 0.15); g.add(cloaca);
    const cordMat = M(0xf08f6a, { op: 0.45, fade: true });
    const sides = [-1, 1].map((sg) => {
      const G = new THREE.Group(); g.add(G);
      const cord = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 3.6, 8, 16), cordMat); cord.position.set(sg * 0.7, -0.15, -0.25); G.add(cord);
      const pro = [], meso = [];
      const proMat = M(0xd36a9a, { fade: true }), mesMat = M(0xe0524c, { fade: true }), gloMat = M(0xb22035, { fade: true });
      for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 20, Math.PI * 1.4), proMat); m.position.set(sg * 0.68, 1.75 - k * 0.16, -0.1); m.rotation.y = Math.PI / 2; G.add(m); pro.push(m); }
      for (let k = 0; k < 16; k++) {
        const y = 1.1 - k * 0.15, tub = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 24, Math.PI * 1.5), mesMat);
        tub.position.set(sg * 0.66, y, -0.05); tub.rotation.set(0, Math.PI / 2, sg * 0.6); G.add(tub);
        const glo = ball(0.07, gloMat, V(sg * 0.5, y, -0.12)); G.add(glo); meso.push([tub, glo]);
      }
      const duct = new VarTube(80, 10, () => 0xc84a4a, M(0xffffff, { vc: true })); G.add(duct.mesh);
      const dpts = [V(sg * 0.78, 1.15, 0.05), V(sg * 0.8, 0.0, 0.08), V(sg * 0.75, -1.2, 0.1), V(sg * 0.55, -1.9, 0.15), V(sg * 0.25, -2.2, 0.18)];
      const dcurve = new THREE.CatmullRomCurve3(dpts);
      // ureteric bud tree inside a kidney group that ascends
      const K = new THREE.Group(); G.add(K); K.position.set(sg * 0.95, -1.75, -0.2);
      const Rr = rnd(sg > 0 ? 31 : 37);
      const tree = makeTree((add) => {
        const pel = add(V(), V(sg * 0.6, 1, 0), 0.32, 0.075, 0.42, 0.5, 0, null); pel.color = 0xf2be45;
        let gen = [pel], len = 0.26, r = 0.055;
        const W = [[0.48, 0.55], [0.54, 0.61], [0.6, 0.67], [0.65, 0.72]];
        for (let lv = 0; lv < 4; lv++) {
          const next = [];
          for (const b of gen) { const e = b.p0.clone().addScaledVector(b.dir, b.len); for (const d of splitDirs(b.dir, 0.62 + Rr() * 0.25, Rr() * Math.PI)) { const c = add(e, d, len, r, W[lv][0], W[lv][1], lv + 1, b); c.color = [0xf0b24a, 0xeea24a, 0xec9447, 0xe98745][lv]; next.push(c); } }
          gen = next; len *= 0.72; r *= 0.75;
        }
      });
      K.add(tree.group);
      const blMat = M(0x9b6fd0, { op: 0.32, fade: true, rough: 0.8 }), blast = ball(1, blMat, V(sg * 0.2, 0.35, 0)); K.add(blast);
      const ureter = new VarTube(40, 10, () => 0xf2be45, M(0xffffff, { vc: true })); G.add(ureter.mesh);
      const renal = new THREE.Mesh(new THREE.BufferGeometry(), M(C.blood)); G.add(renal);
      const gon = ball(1, M(0xf4e1a8, { fade: true })); gon.scale.set(0.13, 0.38, 0.13); gon.position.set(sg * 0.36, 0.35, 0.0); G.add(gon);
      return { sg, G, pro, meso, proMat, mesMat, gloMat, duct, dcurve, K, tree, blast, blMat, ureter, renal, gon };
    });
    const L = sides[1];
    S.lab('Intermediate mesoderm (nephrogenic cord)', V(0.7, 0.6, -0.1), 0, 0.2, [36, -26]);
    S.lab('Pronephros', () => L.pro[1].getWorldPosition(V()), 0.06, 0.24, [34, -20]);
    S.lab('Mesonephric tubules', () => L.meso[5][0].getWorldPosition(V()), 0.22, 0.86, [40, -10]);
    S.lab('Glomerulus', () => L.meso[9][1].getWorldPosition(V()), 0.26, 0.6, [-40, 0]);
    S.lab('Mesonephric (Wolffian) duct', () => L.dcurve.getPointAt(0.55), 0.24, 1, [40, 10]);
    S.lab('Cloaca', () => V(0.35, -2.3, 0.3), 0.2, 1, [30, 24]);
    S.lab('Ureteric bud', () => L.tree.end(L.tree.br[0], 0.6), 0.4, 0.55, [36, 20]);
    S.lab('Metanephric blastema', () => L.blast.getWorldPosition(V()).add(V(0.25, 0.15, 0)), 0.4, 0.66, [36, -24]);
    S.lab('Collecting ducts and calyces', () => L.tree.end(L.tree.br[5], 1).applyMatrix4(L.K.matrixWorld), 0.56, 1, [40, -20]);
    S.lab('Ureter', () => L.ureter.mesh.geometry.boundingSphere ? L.ureter.mesh.geometry.boundingSphere.center.clone() : V(), 0.6, 1, [36, 10]);
    S.lab('Gonad (genital ridge)', () => L.gon.getWorldPosition(V()), 0.5, 1, [-40, -30]);
    S.lab('Dorsal aorta', V(0, 1.6, -0.35), 0, 1, [-30, -24]);
    S.lab('Renal artery', () => sides[1].K.getWorldPosition(V()).lerp(V(0, sides[1].K.position.y, -0.35), 0.6), 0.84, 1, [30, -40]);
    return (t) => {
      setOp(cordMat, 1 - 0.6 * ss(t, 0.2, 0.4));
      for (const s of sides) {
        s.pro.forEach((m, k) => m.scale.setScalar(ss(t, 0.06 + k * 0.01, 0.12 + k * 0.01) + 0.001)); setOp(s.proMat, 1 - ss(t, 0.18, 0.24));
        s.meso.forEach(([tb, gl], k) => { const a = ss(t, 0.2 + k * 0.006, 0.26 + k * 0.006); const r = 1 - ss(t, 0.8 + (16 - k) * 0.004, 0.86 + (16 - k) * 0.004); tb.scale.setScalar(a * r + 0.001); gl.scale.setScalar(0.07 * a * r + 0.0001); });
        const dk = ss(t, 0.2, 0.36);
        s.duct.update(s.dcurve, (u) => (u < dk ? 0.05 : 0.0001));
        // ureteric bud, blastema, ascent and rotation
        s.tree.update(t);
        s.blast.scale.setScalar(lerp(0.0, 0.48, ss(t, 0.38, 0.46)) + lerp(0, 0.12, ss(t, 0.5, 0.7))); setOp(s.blMat, ss(t, 0.38, 0.44));
        const asc = ss(t, 0.66, 0.86);
        s.K.position.set(s.sg * lerp(0.42, 1.0, ss(t, 0.4, 0.5)), lerp(-1.75, -0.05, asc), lerp(-0.15, -0.25, asc));
        s.K.rotation.y = s.sg * lerp(-Math.PI / 2.4, 0, asc);
        const bud0 = s.dcurve.getPointAt(0.82), hil = s.K.position.clone();
        const ul = ss(t, 0.4, 0.48);
        s.ureter.update(new THREE.CatmullRomCurve3([bud0, bud0.clone().lerp(hil, 0.5).add(V(s.sg * 0.15, 0, 0.05)), hil]), () => (ul > 0.01 ? 0.055 * ul : 0.0001));
        s.ureter.mesh.visible = t > 0.4;
        const rk = ss(t, 0.82, 0.9); s.renal.visible = rk > 0.01;
        if (s.renal.visible) { s.renal.geometry.dispose(); s.renal.geometry = new THREE.TubeGeometry(new THREE.LineCurve3(V(0, hil.y, -0.35), V(0, hil.y, -0.35).lerp(hil, rk)), 4, 0.05, 8); }
        setOp(s.gon.material, ss(t, 0.48, 0.56));
      }
    };
  },
});

/* ================================================================ batch 2: systemic embryology (heart, head and neck, nervous system, gut, genital) */
// Camera keyframes: [[t, x, y, z, tx, ty, tz], ...] eased between.
const keyCam = (K) => (t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = ss(t, a[0], b[0]); return a.slice(1).map((v, j) => lerp(v, b[j + 1], k)); };
const crv = (pts) => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
function tubeG(pts, r, seg = 48, rs = 12) { return new THREE.TubeGeometry(crv(pts), seg, r, rs, false); }
function tube(pts, r, mat, seg) { return new THREE.Mesh(tubeG(pts, r, seg), mat); }
function reTube(mesh, pts, r, seg) { mesh.geometry.dispose(); mesh.geometry = tubeG(pts, Math.max(0.0005, r), seg); }
const ellip = (mat, p, s) => { const m = new THREE.Mesh(orgGeo(), mat); m.position.copy(p); m.scale.set(s[0], s[1], s[2]); return m; };
// Particles streaming along a curve (blood, migrating cells). sec = animation clock in seconds, so seeking stays exact.
class Flow {
  constructor(g, pts, n, color, r = 0.045, speed = 0.6) {
    this.curve = crv(pts); this.len = this.curve.getLength(); this.n = n; this.r = r; this.speed = speed;
    this.mesh = new THREE.InstancedMesh(SPHs, M(color, { em: color, emI: 0.35 }), n); this.mesh.frustumCulled = false; g.add(this.mesh);
    this.m4 = new THREE.Matrix4(); this.p = V();
  }
  update(sec, on = 1) {
    const { n, m4, p } = this; this.mesh.visible = on > 0.01; if (!this.mesh.visible) return;
    for (let i = 0; i < n; i++) {
      const u = (i / n + sec * this.speed / this.len) % 1, s = this.r * on * ss(u, 0, 0.05) * (1 - ss(u, 0.95, 1));
      this.curve.getPointAt(u, p); m4.makeScale(s, s, s).setPosition(p); this.mesh.setMatrixAt(i, m4);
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

/* ---------- 11. Atrial septation */
def({
  id: 'atrial', title: 'Heart: atrial septation and the foramen ovale', ch: 'Systemic embryology', dur: 46, poster: 0.7,
  cam: [-5.2, 0.9, 2.6, 0, -0.05, 0], view: keyCam([[0, -5.2, 0.9, 2.6, 0, -0.05, 0], [0.3, -5.6, 0.6, 1.6, 0, -0.1, 0], [0.62, -5.6, 0.2, 1.0, -0.1, -0.15, 0], [0.84, -5.2, 0.5, 1.8, -0.1, -0.2, 0], [1, -5.0, 1.0, 2.8, 0, -0.1, 0]]),
  steps: [
    [0, 'The common atrium (week 4)', 'By the end of week 4 the looped heart has a single primitive atrium. Endocardial cushions grow in the atrioventricular canal and will divide it into right and left channels.'],
    [0.06, 'Septum primum and ostium primum', 'A thin crescent, the septum primum, grows down from the roof of the atrium toward the endocardial cushions. The shrinking gap below its free edge is the ostium primum.'],
    [0.3, 'Ostium secundum', 'Before the ostium primum closes, programmed cell death perforates the upper part of the septum primum. The holes join into the ostium secundum, so blood keeps crossing from right to left.'],
    [0.46, 'Septum secundum', 'A thicker, muscular crescent, the septum secundum, grows down to the right of the septum primum. It never closes completely: its free edge leaves an oval opening, the foramen ovale.'],
    [0.62, 'The foramen ovale in the fetus', 'Blood from the inferior vena cava enters the foramen ovale, pushes the flexible septum primum aside and passes through the ostium secundum into the left atrium. The septum primum works as a one-way flap valve, and the lungs are bypassed.'],
    [0.84, 'Closure at birth', 'When the lungs open, left atrial pressure rises above right. The septum primum is pressed against the septum secundum and closes the foramen ovale, leaving the fossa ovalis. Incomplete fusion leaves a probe-patent foramen ovale in about a quarter of adults; secundum defects are the commonest atrial septal defects.'],
  ],
  build(S) {
    const g = S.root, D = 46, CU = -0.72, CUT = 0.28, RY = 1.04, RZ = 0.94;
    const clip = [new THREE.Plane(V(1, 0, 0), 0.7)];   // the lateral wall of the right atrium is cut away to look at the septum
    const wallO = new THREE.Mesh(orgGeo(), M(0xc4505c, { clip, rough: 0.55, bump: 0.5 })); wallO.scale.set(1.55, 1.2, 1.08); g.add(wallO);
    const wallI = new THREE.Mesh(orgGeo(), M(0x9a3442, { clip, side: THREE.BackSide, rough: 0.7, bump: 0.6 })); wallI.scale.set(1.47, 1.12, 1.0); g.add(wallI);
    const cush = ellip(M(0xeaa0c6, { bump: 0.5 }), V(0, CU - 0.16, 0), [0.62, 0.2, 0.78]); g.add(cush);
    const ivc = tube([V(-0.5, -1.9, 0.35), V(-0.5, -1.3, 0.3), V(-0.5, -0.85, 0.25)], 0.2, M(0x6a7fd8, { clip }), 16); g.add(ivc);
    const svc = tube([V(-0.5, 2.0, -0.1), V(-0.5, 1.4, -0.05), V(-0.5, 0.95, 0)], 0.17, M(0x6a7fd8, { clip }), 16); g.add(svc);
    const pMat = M(0xf08a72, { side: THREE.DoubleSide, fade: true, bump: 0.3 }), pUp = new THREE.Mesh(new THREE.BufferGeometry(), pMat), pLo = new THREE.Mesh(new THREE.BufferGeometry(), M(0xf08a72, { side: THREE.DoubleSide, bump: 0.3 }));
    const sec = new THREE.Mesh(new THREE.BufferGeometry(), M(0x9a6fe0, { side: THREE.DoubleSide, bump: 0.35 })); g.add(pUp, pLo, sec);
    const ell = (z) => RY * Math.sqrt(Math.max(0, 1 - (z / RZ) ** 2));
    const f1 = new Flow(g, [V(-1.15, -0.45, 0.3), V(-0.5, -0.66, 0.15), V(0, -0.64, 0), V(0.5, -0.6, -0.1), V(1.1, -0.4, -0.2)], 24, 0x9a5fd0, 0.045);
    const f2 = new Flow(g, [V(-1.1, 0.55, 0.3), V(-0.5, 0.72, 0.1), V(0, 0.72, 0), V(0.5, 0.68, -0.1), V(1.05, 0.45, -0.2)], 24, 0x9a5fd0, 0.045);
    const f3 = new Flow(g, [V(-0.5, -1.7, 0.33), V(-0.5, -0.8, 0.25), V(-0.11, -0.45, 0.02), V(-0.11, 0.1, 0), V(-0.05, 0.5, 0), V(0.4, 0.62, -0.05), V(1.05, 0.38, -0.2)], 34, 0xe0524c, 0.05);
    const holes = [[0.3, 0.72, 0.13], [-0.25, 0.6, 0.11], [-0.45, 0.82, 0.09], [0.52, 0.52, 0.08], [0.02, 0.8, 0.12]];
    const st = { yb: RY, y2: RY };
    let key = '';
    S.lab('Primitive atrium', V(0.4, 1.0, 0.55), 0, 0.1, [30, -24]);
    S.lab('Endocardial cushions', V(-0.1, CU - 0.12, 0.6), 0, 0.5, [30, 26]);
    S.lab('Septum primum', V(-0.05, 0.75, -0.5), 0.05, 0.36, [-36, -24]);
    S.lab('Ostium primum', () => V(-0.05, (Math.max(st.yb, CU) + CU) / 2 + 0.05, 0), 0.08, 0.3, [-40, 20]);
    S.lab('Ostium secundum', V(-0.05, 0.72, 0.0), 0.32, 0.6, [-40, -30]);
    S.lab('Septum secundum', () => V(-0.25, lerp(RY, st.y2, 0.3), -0.5), 0.48, 0.84, [-40, -26]);
    S.lab('Foramen ovale', V(-0.25, -0.45, 0.0), 0.6, 0.84, [-44, 26]);
    S.lab('Septum primum (valve of the foramen ovale)', V(-0.05, 0.05, -0.55), 0.64, 0.84, [36, 20]);
    S.lab('Blood from the inferior vena cava', V(-0.5, -1.5, 0.35), 0.64, 0.84, [-30, 30]);
    S.lab('Right atrium (opened)', V(-0.9, 0.5, 0.75), 0.12, 1, [-30, -20]);
    S.lab('Left atrium', V(1.2, 0.35, 0.5), 0.12, 1, [30, -20]);
    S.lab('Fossa ovalis', V(-0.27, -0.42, 0.0), 0.88, 1, [-40, 26]);
    return (t) => {
      const s = t * D, yb = lerp(RY, CU - 0.02, ss(t, 0.05, 0.3)); st.yb = yb;
      const hk = ss(t, 0.3, 0.4), up = ss(t, 0.4, 0.47), y2 = lerp(RY, -0.22, ss(t, 0.46, 0.62)); st.y2 = y2;
      const k = `${yb.toFixed(3)}|${hk.toFixed(3)}|${up.toFixed(3)}|${y2.toFixed(3)}`;
      if (k !== key) {
        key = k;
        // septum primum: one crescent until the ostium secundum opens, then a lower flap attached to the cushions
        const edge = (z) => Math.max(-ell(z), CU, yb + 0.32 * (1 - (z / RZ) ** 2) * (1 - ss(t, 0.24, 0.3)));
        const gUp = sheetGeom((z) => ell(z), (z) => (yb > CUT ? edge(z) : lerp(CUT + 0.2 * (z / RZ) ** 2, ell(z), up)), RZ, 0.05, t < 0.3 || yb > CUT ? [] : holes.map(([z, y, r]) => [z, y, r * hk * (1 - up)]));
        pUp.geometry.dispose(); pUp.geometry = gUp || new THREE.BufferGeometry();
        const gLo = yb < CUT ? sheetGeom((z) => Math.min(ell(z), CUT + 0.2 * (z / RZ) ** 2), (z) => Math.max(edge(z), -ell(z)), RZ, 0.05) : null;
        pLo.geometry.dispose(); pLo.geometry = gLo || new THREE.BufferGeometry();
        const sb = (z) => lerp(RY, y2 - (y2 - CU) * Math.abs(z / RZ) ** 2.4, ss(t, 0.46, 0.62));
        const gS = t > 0.46 ? sheetGeom((z) => ell(z), (z) => Math.max(sb(z), -ell(z), CU), RZ, 0.1) : null;
        sec.geometry.dispose(); sec.geometry = gS || new THREE.BufferGeometry();
      }
      pLo.position.x = lerp(0, -0.15, ss(t, 0.86, 0.94)); sec.position.x = -0.25;
      setOp(pMat, 1 - ss(t, 0.44, 0.47));
      f1.update(s, win(t, 0.08, 0.28)); f2.update(s, win(t, 0.36, 0.5)); f3.update(s, win(t, 0.56, 0.86));
    };
  },
});

/* ---------- 12. Outflow tract and ventricles */
def({
  id: 'outflow', title: 'Heart: the spiral aorticopulmonary septum and the ventricular septum', ch: 'Systemic embryology', dur: 46, poster: 0.62,
  cam: [1.6, 0.8, 8.4, 0, 0.1, 0], view: keyCam([[0, 1.6, 0.8, 8.4, 0, 0.1, 0], [0.16, 2.8, 1.8, 7.0, 0, 0.7, 0], [0.34, -2.2, 1.4, 7.4, 0, 0.6, 0], [0.5, 1.8, 0.4, 8.2, 0, 0.0, 0], [0.7, -0.8, -0.2, 7.4, 0, -0.9, 0], [0.86, 1.0, 0.4, 8.8, 0, -0.1, 0], [1, 2.2, 0.6, 8.6, 0, 0.0, 0]]),
  steps: [
    [0, 'Outflow of the looped heart (week 5)', 'Blood leaves the primitive ventricle through a single outflow tract: the conus cordis below and the truncus arteriosus above. Below it, the ventricle is beginning to divide into right and left chambers.'],
    [0.14, 'Truncal and conal swellings', 'Neural crest cells migrate into the outflow tract and form paired swellings on its walls. The swellings are arranged in a spiral, turning about 180 degrees along the truncus.'],
    [0.34, 'The spiral aorticopulmonary septum', 'The swellings grow toward each other and fuse into the aorticopulmonary septum. Because it spirals, the aorta and the pulmonary trunk twist around each other, as they still do in the adult.'],
    [0.52, 'Muscular interventricular septum', 'The muscular interventricular septum rises from the floor of the ventricle as the two chambers enlarge. Above its free edge the interventricular foramen still connects them.'],
    [0.7, 'Closing the interventricular foramen (week 7)', 'Tissue from the endocardial cushions and the conal ridges closes the foramen and forms the membranous septum. The right ventricle now opens into the pulmonary trunk and the left ventricle into the aorta.'],
    [0.84, 'Clinical correlations', 'Faulty neural crest migration or septation gives the conotruncal defects: persistent truncus arteriosus; transposition of the great arteries when the septum fails to spiral; tetralogy of Fallot when it is displaced forward. A membranous ventricular septal defect is the commonest congenital heart defect.'],
  ],
  build(S) {
    const g = S.root, Y0 = -0.55, Y1 = 2.3;
    const axis = (u) => V(0.08 * Math.sin(u * 3), lerp(Y0, Y1, u), 0.15 * (1 - u));
    const NA = 70, ta = new VarTube(NA, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.6 })), tp = new VarTube(NA, 18, () => 0xffffff, M(0xffffff, { vc: true, sheen: 0.6 }));
    g.add(ta.mesh, tp.mesh);
    const ca = crv(Array.from({ length: NA + 1 }, () => V())), cp = crv(Array.from({ length: NA + 1 }, () => V()));
    const sep = new THREE.Mesh(new THREE.BufferGeometry(), M(0xf4d6a6, { side: THREE.DoubleSide, fade: true })); g.add(sep);
    const vclip = [new THREE.Plane(V(0, 0, -1), 0.3)];   // front wall of the ventricles cut away
    const lvMat = M(0xd06070, { clip: vclip }), rvMat = M(0xd06070, { clip: vclip }), inMat = M(0x8e2f3c, { clip: vclip, side: THREE.BackSide, rough: 0.7 });
    const lv = ellip(lvMat, V(0.62, -1.6, -0.05), [0.85, 1.15, 0.85]), rv = ellip(rvMat, V(-0.62, -1.6, 0.05), [0.85, 1.12, 0.85]); g.add(lv, rv);
    for (const [x, z] of [[0.62, -0.05], [-0.62, 0.05]]) g.add(ellip(inMat, V(x, -1.6, z), [0.78, 1.06, 0.78]));
    const ivs = ellip(M(0xb83a48, { clip: vclip }), V(0, -2.2, 0), [0.1, 0.1, 0.62]); g.add(ivs);
    const mem = ellip(M(0xf4d6a6), V(0, -0.82, 0.05), [0.08, 0.2, 0.3]); g.add(mem);
    const red = 0xd8434f, blue = 0x4f7fd8, tru = 0xc8607a;
    const st = { k: 0, d: 0 };
    S.lab('Truncus arteriosus', () => axis(0.72).add(V(0.38, 0, 0)), 0, 0.34, [30, -20]);
    S.lab('Conus cordis', () => axis(0.12).add(V(0.38, 0, 0)), 0, 0.34, [30, 20]);
    S.lab('Primitive ventricle', V(0.9, -2.2, 0.5), 0, 0.2, [30, 20]);
    S.lab('Truncal and conal swellings', () => axis(0.5).add(V(-Math.sin(Math.PI * 0.5), 0, Math.cos(Math.PI * 0.5)).multiplyScalar(0.36)), 0.15, 0.36, [-40, -20]);
    S.lab('Aorticopulmonary septum', () => axis(0.3).add(V(-Math.sin(Math.PI * 0.3), 0, Math.cos(Math.PI * 0.3)).multiplyScalar(0.2)), 0.32, 0.5, [-40, 20]);
    S.lab('Aorta', () => ca.getPointAt(0.85), 0.42, 1, [30, -24]);
    S.lab('Pulmonary trunk', () => cp.getPointAt(0.85), 0.42, 1, [-30, -24]);
    S.lab('Left ventricle', V(1.1, -1.9, 0.3), 0.5, 1, [30, 20]);
    S.lab('Right ventricle', V(-1.1, -1.9, 0.5), 0.5, 1, [-30, 20]);
    S.lab('Muscular interventricular septum', V(0, -2.0, 0.55), 0.54, 0.86, [30, 34]);
    S.lab('Interventricular foramen', V(0, -0.85, 0.45), 0.56, 0.72, [-40, 30]);
    S.lab('Membranous septum', V(0, -0.82, 0.45), 0.74, 1, [-40, 30]);
    return (t) => {
      const k = ss(t, 0.14, 0.36), d = ss(t, 0.36, 0.52); st.k = k; st.d = d;
      const r = lerp(0.4, 0.24, d), off = lerp(0, 0.25, d);
      for (let i = 0; i <= NA; i++) {
        const u = i / NA, ph = Math.PI * u, o = V(Math.cos(ph), 0, Math.sin(ph)).multiplyScalar(off), a = axis(u);
        ca.points[i].copy(a).add(o); cp.points[i].copy(a).sub(o);
      }
      ca.updateArcLengths(); cp.updateArcLengths();
      const flare = (u) => 1 + 0.18 * ss(u, 0.0, 0.0001) * (1 - ss(u, 0, 0.12));
      ta.update(ca, (u) => r * flare(u)); tp.update(cp, (u) => r * flare(u));
      ta.mesh.material.color.set(mixC(tru, red, d)); tp.mesh.material.color.set(mixC(tru, blue, d));
      // spiral ridges grow inward from the wall and meet in the middle
      sep.visible = k > 0.01 && d < 0.99;
      if (sep.visible) {
        const A = [], B = [], A2 = [], B2 = [], R = 0.39;
        for (let i = 0; i <= 50; i++) { const u = i / 50, ph = Math.PI * u, a = axis(u), p = V(-Math.sin(ph), 0, Math.cos(ph)); A.push(a.clone().addScaledVector(p, R)); B.push(a.clone().addScaledVector(p, R * (1 - k))); A2.push(a.clone().addScaledVector(p, -R)); B2.push(a.clone().addScaledVector(p, -R * (1 - k))); }
        const g1 = ribbonGeom(A, B), g2 = ribbonGeom(A2, B2), pos = new Float32Array(g1.attributes.position.count * 6);
        pos.set(g1.attributes.position.array); pos.set(g2.attributes.position.array, g1.attributes.position.array.length);
        sep.geometry.dispose(); const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.computeVertexNormals(); sep.geometry = G; g1.dispose(); g2.dispose();
        setOp(sep.material, 1 - ss(t, 0.48, 0.54));
      }
      const v = ss(t, 0.5, 0.62); lvMat.color.set(mixC(0xd06070, 0xd8434f, v)); rvMat.color.set(mixC(0xd06070, 0x5b7fd8, v));
      const h = lerp(0.05, 1.55, ss(t, 0.5, 0.66)); ivs.scale.set(0.11, h / 2 + 0.05, 0.66); ivs.position.set(0, -2.6 + h / 2, 0);
      mem.visible = t > 0.7; mem.scale.set(0.08, 0.2 * ss(t, 0.7, 0.82) + 0.001, 0.3 * ss(t, 0.7, 0.82) + 0.001);
    };
  },
});

/* ---------- 13. Aortic (pharyngeal) arch arteries */
def({
  id: 'archarteries', title: 'Pharyngeal arch arteries and their adult derivatives', ch: 'Systemic embryology', dur: 50, poster: 0.72,
  cam: [3.2, 1.6, 5.6, 0, 0.3, 0], view: keyCam([[0, 3.6, 1.6, 6.6, 0, 0.3, 0], [0.18, 2.6, 1.8, 6.8, 0, 0.5, 0], [0.34, 1.8, 1.2, 7.0, 0, 0.5, 0], [0.5, 0.9, 1.2, 7.4, 0, 0.2, 0], [0.62, 1.5, 0.8, 7.2, 0, 0.0, 0], [0.76, 3.0, 0.6, 6.4, 0, 0.1, 0], [0.88, 1.3, 1.4, 7.4, 0, 0.2, 0], [1, 2.8, 1.6, 7.0, 0, 0.3, 0]]),
  steps: [
    [0, 'Pharyngeal arch arteries (weeks 4–6)', 'Each pharyngeal arch carries an artery from the aortic sac around the pharynx to the paired dorsal aortae. Five pairs form, numbered 1, 2, 3, 4 and 6, though they are never all present at once; the fifth fails to form or soon disappears.'],
    [0.16, 'Arches 1 and 2 regress', 'The first and second arch arteries largely disappear. Small parts remain: part of the maxillary artery from the first; the hyoid and stapedial arteries from the second.'],
    [0.32, 'Third arch: the carotid system', 'The third arches form the common carotid arteries and the first part of the internal carotids; the rest of each internal carotid comes from the dorsal aorta above. The segment of dorsal aorta between arches 3 and 4, the ductus caroticus, disappears. The external carotids sprout from the ventral part.'],
    [0.48, 'Fourth arch: aortic arch and right subclavian', 'On the left, the fourth arch becomes part of the arch of the aorta. On the right, it forms the first part of the right subclavian artery; the rest comes from the right dorsal aorta and the seventh intersegmental artery, and the right dorsal aorta below that regresses. The left subclavian comes from the left seventh intersegmental artery.'],
    [0.6, 'Sixth arch: pulmonary arteries and ductus arteriosus', 'The proximal parts of both sixth arches become the pulmonary arteries. On the left, the distal part persists as the ductus arteriosus, which carries blood from the pulmonary trunk to the aorta before birth. On the right, the distal part disappears.'],
    [0.74, 'Recurrent laryngeal nerves', 'The vagus sends a branch below each sixth arch. On the left, the nerve stays hooked under the ductus arteriosus. On the right, the distal sixth and fifth arches vanish, so the nerve moves up and hooks under the right subclavian artery.'],
    [0.88, 'At birth, and clinical correlations', 'The ductus arteriosus closes after birth and becomes the ligamentum arteriosum. A patent ductus gives a continuous machine-like murmur. Abnormal persistence or regression of these vessels causes coarctation of the aorta, a double aortic arch, or an aberrant right subclavian artery behind the oesophagus.'],
  ],
  build(S) {
    const g = S.root, Y = { 1: 1.75, 2: 1.3, 3: 0.85, 4: 0.35, 6: -0.15 }, R0 = 0x2f7f, INIT = 0xd25a5a;
    const RED = 0xd8434f, PINK = 0xe880a8, ORANGE = 0xf0894b, BLUE = 0x4f7fd8, PURPLE = 0x9b6fd0, GREY = 0xb9b4bd;
    const segs = [];
    const seg = (pts, r, fate) => { const mat = M(INIT, { fade: true }), m = tube(pts, r, mat, 40); g.add(m); const s = { m, mat, pts, r, ...fate }; segs.push(s); return s; };
    const VT = (s, y) => V(s * 0.18, y, 0.8), DA = (s, y) => V(s * 0.62, y, -0.55);
    const sac = ellip(M(INIT), V(0, -0.5, 0.85), [0.32, 0.3, 0.26]); g.add(sac);
    const pharynx = ellip(M(C.endo, { op: 0.25, fade: true }), V(0, 0.8, 0.1), [0.36, 1.4, 0.36]); g.add(pharynx);
    const A = {}, AP = {}, AD = {};
    for (const s of [-1, 1]) {
      for (const k of [1, 2, 3, 4]) {
        const y = Y[k];
        A[k + '' + s] = seg([VT(s, y), V(s * 0.7, y, 0.55), V(s * 0.95, y, 0.0), V(s * 0.82, y, -0.38), DA(s, y)], 0.06, k < 3 ? { reg: [k === 1 ? 0.18 : 0.22, k === 1 ? 0.28 : 0.32] } : k === 3 ? { to: PINK, at: 0.36 } : { to: s > 0 ? RED : ORANGE, at: 0.5 });
      }
      const y = Y[6];
      AP[s] = seg([VT(s, y), V(s * 0.7, y, 0.55), V(s * 0.95, y, 0.02)], 0.06, { to: BLUE, at: 0.62 });
      AD[s] = seg([V(s * 0.95, y, 0.02), V(s * 0.82, y, -0.38), DA(s, y)], 0.06, s > 0 ? { to: PURPLE, at: 0.62, lig: true } : { reg: [0.62, 0.7] });
      // ventral aortae (horns of the sac)
      seg([V(s * 0.12, -0.35, 0.85), VT(s, Y[6])], 0.07, { to: RED, at: 0.5 });
      seg([VT(s, Y[6]), VT(s, Y[4])], 0.07, { to: RED, at: 0.5 });
      seg([VT(s, Y[4]), VT(s, Y[3])], 0.065, { to: PINK, at: 0.36 });
      seg([VT(s, Y[3]), VT(s, Y[2])], 0.05, { to: PINK, at: 0.36 });
      seg([VT(s, Y[2]), VT(s, Y[1]), VT(s, 2.05)], 0.045, { to: PINK, at: 0.36 });
      // dorsal aortae
      seg([DA(s, 2.15), DA(s, Y[1]), DA(s, Y[2]), DA(s, Y[3])], 0.065, { to: PINK, at: 0.36 });
      seg([DA(s, Y[3]), DA(s, Y[4])], 0.07, { reg: [0.36, 0.46], dc: true });
      seg([DA(s, Y[4]), DA(s, Y[6]), DA(s, -0.6)], 0.08, { to: s > 0 ? RED : ORANGE, at: 0.5 });
      seg([DA(s, -0.6), V(s * 0.45, -1.0, -0.55), V(s * 0.08, -1.3, -0.55)], 0.08, s > 0 ? { to: RED, at: 0.5 } : { reg: [0.52, 0.62] });
      seg([DA(s, -0.6), V(s * 1.05, -0.65, -0.5), V(s * 1.6, -0.85, -0.35)], 0.055, { to: ORANGE, at: 0.5 });
      seg([V(s * 0.8, y, 0.33), V(s * 0.95, -0.6, 0.15), V(s * 1.05, -1.0, -0.05)], 0.04, { to: BLUE, at: 0.62 });
    }
    seg([V(0.05, -1.3, -0.55), V(0, -2.4, -0.5)], 0.1, { to: RED, at: 0.5 });
    const pt = tube([V(0, -0.85, 1.0), V(-0.05, -0.5, 1.05), V(0, -0.25, 0.95)], 0.1, M(BLUE, { fade: true }), 20); g.add(pt);
    // vagus and recurrent laryngeal nerves
    const nMat = M(0xf2d64a, { fade: true });
    const vag = [-1, 1].map(s => { const m = tube([V(s * 1.15, 2.2, -0.2), V(s * 1.15, 0.5, -0.15), V(s * 1.15, -1.8, -0.15)], 0.025, nMat, 20); g.add(m); return m; });
    const rln = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), nMat); g.add(m); return m; });
    const rlnPts = (s, h) => [V(s * 1.15, h - 0.25, -0.15), V(s * 1.0, h - 0.32, 0.05), V(s * 0.78, h - 0.22, 0.12), V(s * 0.6, h + 0.25, -0.05), V(s * 0.35, 1.75, -0.2)];
    const st = { hr: Y[6] };
    S.lab('Aortic sac', () => sac.position.clone().add(V(0.25, -0.1, 0.1)), 0, 0.5, [30, 26]);
    S.lab('Arch artery 1', A['1-1'].pts[2], 0, 0.22, [-40, -16]);
    S.lab('Arch artery 2', A['2-1'].pts[2], 0, 0.28, [-40, -8]);
    S.lab('Arch artery 3', A['3-1'].pts[2], 0, 0.34, [-40, 0]);
    S.lab('Arch artery 4', A['4-1'].pts[2], 0, 0.48, [-40, 6]);
    S.lab('Arch artery 6', AD[-1].pts[0], 0, 0.6, [-40, 16]);
    S.lab('Paired dorsal aortae', DA(1, 1.0), 0, 0.3, [36, -20]);
    S.lab('Pharynx', V(0.2, 1.1, 0.4), 0, 0.16, [30, -30]);
    S.lab('Ductus caroticus', DA(1, 0.6), 0.34, 0.46, [36, -10]);
    S.lab('Common carotid artery', A['31'].pts[2], 0.4, 1, [36, -14]);
    S.lab('Internal carotid artery', DA(1, 1.9), 0.42, 1, [36, -20]);
    S.lab('External carotid artery', VT(1, 1.85), 0.42, 1, [30, -30]);
    S.lab('Arch of aorta (left 4th)', A['41'].pts[2], 0.5, 1, [36, 4]);
    S.lab('Right subclavian artery (right 4th)', A['4-1'].pts[2], 0.5, 1, [-40, 0]);
    S.lab('Left subclavian (7th intersegmental)', V(1.55, -0.83, -0.37), 0.52, 1, [30, 20]);
    S.lab('Right dorsal aorta regresses', V(-0.4, -1.0, -0.55), 0.52, 0.66, [-40, 24]);
    S.lab('Pulmonary arteries (6th)', AP[-1].pts[1], 0.62, 1, [-40, 20]);
    S.lab('Ductus arteriosus (left 6th)', AD[1].pts[1], 0.62, 0.9, [36, 20]);
    S.lab('Ligamentum arteriosum', AD[1].pts[1], 0.9, 1, [36, 20]);
    S.lab('Left recurrent laryngeal nerve', V(0.9, Y[6] - 0.3, 0.08), 0.74, 1, [36, 34]);
    S.lab('Right recurrent laryngeal nerve', () => V(-0.9, st.hr - 0.3, 0.08), 0.76, 1, [-40, 34]);
    S.lab('Vagus nerve', V(-1.15, 1.5, -0.2), 0.72, 0.88, [-30, -24]);
    S.lab('Descending aorta', V(0, -2.1, -0.5), 0.5, 1, [30, 10]);
    S.lab('Pulmonary trunk', V(0, -0.8, 1.05), 0.62, 1, [30, 26]);
    let built = -1;
    return (t) => {
      for (const s of segs) {
        if (s.reg) { const k = 1 - ss(t, s.reg[0], s.reg[1]); setOp(s.mat, k); s.m.scale.setScalar(1); }
        else if (s.to !== undefined) { let c = mixC(INIT, s.to, ss(t, s.at, s.at + 0.08)); if (s.lig) c = mixC(c, GREY, ss(t, 0.88, 0.96)); s.mat.color.set(c); }
      }
      sac.material.color.set(mixC(INIT, RED, ss(t, 0.5, 0.58)));
      const lig = ss(t, 0.88, 0.96), key = Math.round(lig * 10);
      if (key !== built) { built = key; reTube(AD[1].m, AD[1].pts, lerp(0.06, 0.028, lig), 40); }
      setOp(pt.material, ss(t, 0.6, 0.68)); setOp(pharynx.material, 1 - ss(t, 0.2, 0.32));
      setOp(nMat, ss(t, 0.7, 0.78));
      const hr = lerp(Y[6], Y[4], ss(t, 0.78, 0.86)); st.hr = hr;
      if (t > 0.69) { reTube(rln[0], rlnPts(-1, hr), 0.022, 30); reTube(rln[1], rlnPts(1, Y[6]), 0.022, 30); }
      rln.forEach(m => { m.visible = t > 0.69; });
    };
  },
});

/* ---------- 14. Fetal circulation */
def({
  id: 'fetalcirc', title: 'Fetal circulation and the changes at birth', ch: 'Systemic embryology', dur: 52, poster: 0.36,
  cam: [1.0, 0.2, 10.8, 0.6, -0.4, 0], view: keyCam([[0, 1.0, 0.2, 10.8, 0.6, -0.4, 0], [0.12, 1.8, -0.8, 7.2, 0.5, -1.2, 0.4], [0.28, -0.4, 1.3, 4.8, -0.1, 1.0, 0], [0.44, 1.2, 1.6, 5.0, 0.15, 1.3, -0.2], [0.58, 1.8, -1.4, 6.0, 0.6, -1.7, 0.3], [0.7, 1.0, 0.4, 10.4, 0.6, -0.4, 0], [0.86, -0.8, 0.6, 9.4, 0.3, -0.3, 0], [1, 1.0, 0.4, 10.4, 0.5, -0.4, 0]]),
  steps: [
    [0, 'Overview of the fetal circulation', 'Before birth the placenta, not the lungs, oxygenates the blood. Three shunts let blood bypass the liver and the lungs: the ductus venosus, the foramen ovale and the ductus arteriosus.'],
    [0.12, 'Umbilical vein and ductus venosus', 'Oxygen-rich blood returns from the placenta in the single umbilical vein. Much of it passes through the ductus venosus, bypassing the liver sinusoids, straight into the inferior vena cava.'],
    [0.28, 'Foramen ovale', 'In the right atrium, the stream from the inferior vena cava is guided by the edge of the septum secundum through the foramen ovale into the left atrium, then into the left ventricle and the aorta. So the best-oxygenated blood reaches the heart and brain first.'],
    [0.44, 'Ductus arteriosus', 'Poorly oxygenated blood from the superior vena cava goes to the right ventricle and the pulmonary trunk. The fluid-filled lungs have a high resistance, so most of it passes through the ductus arteriosus into the descending aorta.'],
    [0.58, 'Umbilical arteries', 'Two umbilical arteries, branches of the internal iliac arteries, carry deoxygenated blood from the fetus back to the placenta.'],
    [0.7, 'Changes at birth', 'With the first breaths the lungs expand and pulmonary resistance falls; clamping the cord stops placental flow. Left atrial pressure rises and closes the foramen ovale. Higher oxygen and falling prostaglandins constrict the ductus arteriosus within days, and the ductus venosus closes too.'],
    [0.86, 'Adult remnants', 'Umbilical vein → ligamentum teres. Ductus venosus → ligamentum venosum. Foramen ovale → fossa ovalis. Ductus arteriosus → ligamentum arteriosum. Umbilical arteries → medial umbilical ligaments distally, superior vesical arteries proximally.'],
  ],
  build(S) {
    const g = S.root, D = 52;
    const P = {
      plac: V(2.35, -2.75, 0.9), umb: V(0.25, -1.5, 1.0), lp: V(-0.45, -0.3, 0.55), ivj: V(-0.4, 0.3, 0.0), ra: V(-0.5, 1.0, 0.1), la: V(0.3, 1.2, -0.2),
      rv: V(-0.15, 0.68, 0.45), lv: V(0.35, 0.62, 0.15), ptb: V(0.2, 1.75, 0.0), dad: V(0.45, 1.5, -0.55), bif: V(0.2, -1.6, -0.45),
    };
    const RED = 0xd8434f, BLUE = 0x4f7fd8, MIX = 0x9a5fb0, GREY = 0xb9b4bd;
    const ves = [];
    const vessel = (pts, r, col, o = {}) => { const mat = M(col, { fade: true }), m = tube(pts, r, mat, 48); g.add(m); const v = { m, mat, pts, r, col, ...o, lastR: r }; ves.push(v); return v; };
    const uv = vessel([P.plac, V(1.4, -2.45, 1.3), P.umb, V(-0.15, -0.9, 0.85), P.lp], 0.075, RED, { cut: 'teres' });
    const dv = vessel([P.lp, V(-0.42, 0.05, 0.25), P.ivj], 0.06, RED, { shut: true });
    vessel([V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj], 0.08, MIX);
    vessel([P.ivj, V(-0.45, 0.75, 0.05), P.ra], 0.085, 0xc0506a);
    vessel([V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra], 0.08, BLUE);
    vessel([P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb], 0.08, BLUE);
    const da = vessel([P.ptb, V(0.38, 1.72, -0.3), P.dad], 0.07, BLUE, { shut: true });
    vessel([P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.15, 2.2, 0.0), V(0.4, 2.02, -0.45), P.dad], 0.085, RED);
    vessel([V(0.08, 2.15, 0.15), V(0.02, 2.5, 0.12), V(0.0, 2.95, 0.1)], 0.05, RED);
    vessel([P.dad, V(0.35, 0, -0.5), P.bif], 0.08, MIX);
    const uaPts = (s) => [P.bif, V(0.2 + s * 0.42, -2.1, -0.2), V(0.2 + s * 0.38, -2.0, 0.6), V(0.25 + s * 0.12, -1.6, 1.0), V(1.3, -2.6 + s * 0.08, 1.2 + s * 0.1), P.plac];
    const ua = [-1, 1].map(s => vessel(uaPts(s), 0.05, BLUE, { cut: 'mul' }));
    const pa = [[V(-0.4, 1.62, -0.1), V(-1.05, 1.3, -0.1)], [V(0.7, 1.62, -0.1), V(1.15, 1.3, -0.1)]].map(q => vessel([P.ptb, ...q], 0.03, BLUE, { grow: true }));
    const pv = [[V(-1.0, 1.05, -0.3), V(-0.3, 1.1, -0.35)], [V(1.05, 1.05, -0.3), V(0.6, 1.15, -0.3)]].map(q => vessel([...q, P.la], 0.03, RED, { grow: true }));
    const cham = [[P.ra, 0.32, 0x6a7fd8], [P.la, 0.28, 0xd8434f], [P.rv, 0.34, 0x6a7fd8], [P.lv, 0.34, 0xd8434f]].map(([p, r, c]) => { const m = ball(r, M(c, { op: 0.4, fade: true }), p); g.add(m); return m; });
    const fo = tube([P.ra, V(-0.1, 1.15, -0.05), P.la], 0.06, M(0xc0506a, { fade: true }), 20); g.add(fo);
    const liver = ellip(M(0x8c3b33, { op: 0.45, fade: true }), V(-0.65, -0.15, 0.25), [0.95, 0.55, 0.6]); g.add(liver);
    const lungMat = M(0xf0a7a0, { op: 0.45, fade: true }), lungs = [-1, 1].map(s => { const m = ellip(lungMat, V(s * 1.25, 1.15, -0.15), [0.35, 0.6, 0.35]); g.add(m); return m; });
    const plac = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 48), M(0x9b3a44, { fade: true })); plac.position.copy(P.plac).add(V(0.25, -0.1, 0)); plac.rotation.x = Math.PI / 2; plac.rotation.z = 0.5; g.add(plac);
    const body = ellip(M(0xf1c2ae, { op: 0.08, side: THREE.BackSide, fade: true }), V(0, 0.2, 0), [1.75, 3.2, 1.25]); g.add(body);
    const pre = [new Flow(g, [P.plac, V(1.4, -2.45, 1.3), P.umb, V(-0.15, -0.9, 0.85), P.lp, V(-0.42, 0.05, 0.25), P.ivj, V(-0.45, 0.75, 0.05), P.ra, V(-0.1, 1.15, -0.05), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.08, 2.15, 0.15), V(0.0, 2.95, 0.1)], 70, 0xe8404a, 0.05),
      new Flow(g, [V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(0.38, 1.72, -0.3), P.dad, V(0.35, 0, -0.5), P.bif, ...uaPts(1).slice(1)], 80, 0x5a6fe0, 0.05),
      new Flow(g, [V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj, V(-0.45, 0.75, 0.05), P.ra], 14, 0x8a5fd0, 0.045)];
    const post = [new Flow(g, [V(-0.55, 2.8, 0.0), V(-0.55, 1.8, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(-0.4, 1.62, -0.1), V(-1.05, 1.3, -0.1)], 40, 0x5a6fe0, 0.05),
      new Flow(g, [V(-0.4, -2.5, -0.1), V(-0.42, -0.8, -0.05), P.ivj, V(-0.45, 0.75, 0.05), P.ra, V(-0.4, 0.8, 0.35), P.rv, V(-0.05, 1.2, 0.6), V(0.05, 1.62, 0.45), P.ptb, V(0.7, 1.62, -0.1), V(1.15, 1.3, -0.1)], 50, 0x5a6fe0, 0.05),
      new Flow(g, [V(-1.0, 1.05, -0.3), V(-0.3, 1.1, -0.35), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.15, 2.2, 0.0), V(0.4, 2.02, -0.45), P.dad, V(0.35, 0, -0.5), P.bif], 60, 0xe8404a, 0.05),
      new Flow(g, [V(1.05, 1.05, -0.3), V(0.6, 1.15, -0.3), P.la, V(0.42, 0.92, 0.0), P.lv, V(0.2, 1.2, 0.35), V(0.05, 1.85, 0.3), V(0.08, 2.15, 0.15), V(0.0, 2.95, 0.1)], 40, 0xe8404a, 0.05)];
    S.lab('Placenta', () => plac.position.clone().add(V(0.4, 0.3, 0.1)), 0, 0.76, [30, -20]);
    S.lab('Umbilical vein', V(0.9, -2.15, 1.2), 0.08, 0.72, [-30, 30]);
    S.lab('Ductus venosus', V(-0.42, 0.05, 0.25), 0.1, 0.72, [-44, 10]);
    S.lab('Liver', V(-1.2, -0.3, 0.5), 0.1, 0.4, [-34, 20]);
    S.lab('Inferior vena cava', V(-0.42, -1.2, -0.05), 0.12, 0.44, [-40, 20]);
    S.lab('Right atrium', P.ra, 0.26, 0.44, [-40, -10]);
    S.lab('Foramen ovale', V(-0.1, 1.15, -0.05), 0.28, 0.72, [-10, -46]);
    S.lab('Left atrium', P.la, 0.28, 0.44, [36, -24]);
    S.lab('Left ventricle', P.lv, 0.3, 0.44, [36, 16]);
    S.lab('Aorta → head and brain', V(0.02, 2.6, 0.12), 0.32, 0.72, [30, -20]);
    S.lab('Superior vena cava', V(-0.55, 2.3, 0.02), 0.42, 0.6, [-36, -10]);
    S.lab('Right ventricle', P.rv, 0.44, 0.58, [-40, 20]);
    S.lab('Pulmonary trunk', V(0.05, 1.62, 0.45), 0.44, 0.7, [-30, -30]);
    S.lab('Ductus arteriosus', V(0.38, 1.72, -0.3), 0.44, 0.84, [40, -24]);
    S.lab('Lungs (fluid-filled)', V(1.3, 1.4, 0.0), 0.44, 0.7, [30, -10]);
    S.lab('Descending aorta', V(0.35, 0.0, -0.5), 0.46, 0.7, [36, 0]);
    S.lab('Umbilical arteries', V(0.62, -2.05, 0.4), 0.56, 0.72, [36, 20]);
    S.lab('Lungs expand', V(1.4, 1.5, 0.1), 0.72, 0.86, [30, -10]);
    S.lab('Ligamentum teres', V(-0.15, -0.9, 0.85), 0.88, 1, [-40, 20]);
    S.lab('Ligamentum venosum', V(-0.42, 0.05, 0.25), 0.88, 1, [-44, 0]);
    S.lab('Fossa ovalis', V(-0.1, 1.15, -0.05), 0.88, 1, [-10, -46]);
    S.lab('Ligamentum arteriosum', V(0.38, 1.72, -0.3), 0.88, 1, [40, -24]);
    S.lab('Medial umbilical ligaments', V(0.6, -1.95, 0.6), 0.88, 1, [36, 20]);
    return (t) => {
      const s = t * D, birth = ss(t, 0.72, 0.84), clamp = ss(t, 0.7, 0.78);
      for (const v of ves) {
        let r = v.r, c = v.col, op = 1;
        if (v.shut) { r = lerp(v.r, 0.022, birth); c = mixC(v.col, GREY, birth); }
        if (v.cut) { r = lerp(v.r, 0.022, clamp); c = mixC(v.col, GREY, clamp); }
        if (v.grow) r = lerp(v.r, 0.06, birth);
        if (Math.abs(r - v.lastR) > 0.002) { reTube(v.m, v.pts, r, 48); v.lastR = r; }
        v.mat.color.set(c); setOp(v.mat, op);
      }
      // the cord and placenta segment of the vessels fade away after clamping
      setOp(plac.material, 1 - clamp);
      setOp(fo.material, 1 - birth * 0.85); fo.scale.setScalar(1);
      lungs.forEach((m, i) => m.scale.set(lerp(0.35, 0.62, birth), lerp(0.6, 0.95, birth), lerp(0.35, 0.55, birth)));
      setOp(lungMat, lerp(0.45, 0.6, birth));
      pre.forEach(f => f.update(s, 1 - ss(t, 0.7, 0.75)));
      post.forEach(f => f.update(s, ss(t, 0.74, 0.8)));
    };
  },
});

/* ---------- 15. Pharyngeal apparatus */
def({
  id: 'pharyngeal', title: 'Pharyngeal arches, pouches and clefts', ch: 'Systemic embryology', dur: 52, poster: 0.2,
  cam: [0.6, 0.3, 8.6, 0, 0, 0], view: keyCam([[0, 0.6, 0.3, 8.6, 0, 0.1, 0], [0.12, 1.8, 0.8, 7.8, 0.3, 0.4, 0], [0.26, -1.6, 0.4, 8.2, -0.4, 0.1, 0], [0.4, -2.6, 0.2, 7.8, -0.6, -0.3, 0], [0.52, 2.0, 0.6, 7.8, 0.5, 0.2, 0], [0.64, 1.8, -0.6, 8.2, 0.4, -0.7, 0], [0.78, 0.6, -0.2, 8.8, 0.1, -0.5, 0], [1, 0.4, 0.0, 9.2, 0, -0.5, 0]]),
  steps: [
    [0, 'The pharyngeal apparatus (weeks 4–5)', 'In a frontal section, the pharynx is flanked by the pharyngeal arches. Each arch is a bar of mesoderm and neural crest, covered by ectoderm outside and lined by endoderm inside. Between the arches, pouches bulge out from the endoderm and clefts dip in from the ectoderm.'],
    [0.12, 'What each arch contains', 'Every arch has the same kit: a cartilage rod, an arch artery, a cranial nerve and muscle-forming mesoderm. Their fates explain the nerve supply of the adult head and neck.'],
    [0.26, 'Arch derivatives', 'First arch, trigeminal nerve: Meckel cartilage, malleus, incus, muscles of mastication. Second arch, facial nerve: stapes, styloid process, lesser horn of the hyoid, muscles of facial expression. Third arch, glossopharyngeal nerve: greater horn of the hyoid, stylopharyngeus. Fourth and sixth arches, vagus: laryngeal cartilages, muscles of the pharynx and larynx.'],
    [0.4, 'Clefts and the cervical sinus', 'The first cleft becomes the external acoustic meatus. The second arch overgrows the others and buries clefts two to four in a temporary cervical sinus, which normally disappears. A remnant gives a lateral cervical cyst or fistula along the front of sternocleidomastoid.'],
    [0.52, 'First and second pouches', 'The first pouch forms the tubotympanic recess: the middle ear cavity and the auditory tube. Where it meets the first cleft, the tympanic membrane forms. The second pouch forms the epithelium and crypts of the palatine tonsil.'],
    [0.64, 'Third and fourth pouches', 'The third pouch gives the thymus and the inferior parathyroid glands, which migrate down together, so the inferior parathyroids end up below the superior ones. The fourth pouch gives the superior parathyroids and the ultimobranchial body, which brings calcitonin-secreting C cells into the thyroid.'],
    [0.78, 'Descent of the thyroid', 'The thyroid starts as a diverticulum at the foramen cecum of the tongue and descends in front of the pharynx, attached by the thyroglossal duct, to lie below the larynx. The duct normally disappears; a remnant forms a midline thyroglossal duct cyst.'],
    [0.9, 'Clinical correlations', 'DiGeorge syndrome, a 22q11 deletion, affects the third and fourth pouches: absent thymus and parathyroids, with T-cell deficiency and low calcium, plus heart defects. First-arch syndromes such as Treacher Collins and Pierre Robin affect the jaw, ear and palate.'],
  ],
  build(S) {
    const g = S.root, AY = [1.25, 0.5, -0.25, -0.95], PY = [0.88, 0.12, -0.6, -1.27], AC = [0xe8705f, 0x5aa6e0, 0x6cc07a, 0xb68ad8], WALL = 0xf3d79a;
    const bMat = M(0xffffff, { vc: true, sheen: 0.25, rough: 0.45, bump: 0.22 }), B = new Blobs(76, bMat, 2.45); g.add(B.mc);
    const parts = [];
    for (const s of [-1, 1]) AY.forEach((y, i) => {
      const cart = ellip(M(0xeef0f4, { coat: 0.6 }), V(s * 1.02, y - 0.05, 0.36), [0.12, 0.11, 0.07]);
      const art = ball(0.075, M(C.blood), V(s * 0.72, y + 0.07, 0.36)), nv = ball(0.06, M(0xffe066), V(s * 1.26, y + 0.1, 0.33));
      g.add(cart, art, nv); parts.push({ s, i, cart, art, nv });
    });
    const mk = (col, sc) => { const m = ellip(M(col, { fade: true }), V(), sc); g.add(m); return m; };
    const D = [-1, 1].map(s => ({ s, ton: mk(0xd9707a, [0.17, 0.12, 0.17]), thy: mk(0xf6c3d0, [0.2, 0.42, 0.18]), ipt: mk(0xd9a441, [0.1, 0.08, 0.1]), spt: mk(0xd9a441, [0.1, 0.08, 0.1]), ub: mk(0x8fcfae, [0.09, 0.09, 0.09]), lobe: mk(0x9b7fe0, [0.22, 0.36, 0.16]) }));
    const tdMat = M(0x9b7fe0, { fade: true }), td = new THREE.Mesh(new THREE.BufferGeometry(), tdMat); g.add(td);
    const thyStem = mk(0x9b7fe0, [0.12, 0.12, 0.12]);
    S.lab('Pharynx (endoderm)', V(0, 1.75, 0.3), 0, 0.12, [30, -30]);
    ['1st arch (mandibular)', '2nd arch (hyoid)', '3rd arch', '4th–6th arches'].forEach((n, i) => S.lab(n, V(-1.0, AY[i] + 0.15, 0.36), 0.01 + i * 0.015, 0.26, [-46, -14]));
    ['Pouch 1', 'Pouch 2', 'Pouch 3', 'Pouch 4'].forEach((n, i) => S.lab(n, V(0.5, PY[i], 0.2), 0.04 + i * 0.012, 0.4, [40, 0]));
    S.lab('Pharyngeal cleft (ectoderm)', V(-1.5, PY[1], 0.25), 0.06, 0.4, [-40, 24]);
    S.lab('Arch cartilage', V(1.02, AY[0] - 0.05, 0.42), 0.13, 0.26, [36, -30]);
    S.lab('Arch artery', V(0.72, AY[1] + 0.07, 0.42), 0.15, 0.26, [36, -26]);
    S.lab('Cranial nerve', V(1.26, AY[2] + 0.1, 0.4), 0.17, 0.26, [36, -20]);
    ['1st · CN V: malleus, incus, jaw muscles', '2nd · CN VII: stapes, styloid, facial muscles', '3rd · CN IX: greater horn of hyoid, stylopharyngeus', '4th–6th · CN X: laryngeal cartilages and muscles'].forEach((n, i) => S.lab(n, V(-1.0, AY[i] + 0.15, 0.36), 0.27 + i * 0.02, 0.42, [-46, -14]));
    S.lab('External acoustic meatus (cleft 1)', V(-1.55, PY[0], 0.22), 0.42, 1, [-40, -24]);
    S.lab('2nd arch overgrows (cervical sinus)', V(-1.45, -0.45, 0.3), 0.42, 0.54, [-40, 10]);
    S.lab('Middle ear and auditory tube', V(0.85, PY[0], 0.2), 0.54, 1, [40, -20]);
    S.lab('Tympanic membrane', V(1.27, PY[0], 0.2), 0.56, 0.78, [40, -40]);
    S.lab('Palatine tonsil', () => D[1].ton.position, 0.56, 1, [40, 0]);
    S.lab('Thymus', () => D[1].thy.position, 0.66, 1, [40, 10]);
    S.lab('Inferior parathyroid (pouch 3)', () => D[1].ipt.position, 0.68, 1, [44, 20]);
    S.lab('Superior parathyroid (pouch 4)', () => D[1].spt.position, 0.68, 1, [44, -10]);
    S.lab('Ultimobranchial body (C cells)', () => D[0].ub.position, 0.68, 0.86, [-44, 10]);
    S.lab('Foramen cecum', V(0, 1.6, 0.42), 0.78, 1, [-30, -26]);
    S.lab('Thyroglossal duct', V(0, 0.2, 0.5), 0.8, 0.92, [-36, 0]);
    S.lab('Thyroid gland', () => D[0].lobe.position, 0.86, 1, [-40, 20]);
    let last = -1;
    return (t) => {
      const ov = ss(t, 0.42, 0.52), p1 = ss(t, 0.53, 0.6), p3 = ss(t, 0.64, 0.76), p4 = ss(t, 0.66, 0.76);
      const key = Math.round(t * 500);
      if (key !== last) {
        last = key; B.begin();
        for (let y = -1.55; y <= 1.66; y += 0.23) B.add(V(0, y, 0), [0.46, 0.28, 0.4], WALL);
        AY.forEach((y, i) => {
          const k = ss(t, i * 0.02, 0.06 + i * 0.02), hi = t > 0.26 && t < 0.42 ? 1 + 0.08 * win(t, 0.27 + i * 0.035, 0.31 + i * 0.035) : 1;
          for (const s of [-1, 1]) if (k > 0.05) { B.add(V(s * 0.98, y, 0), [0.5 * k * hi, 0.3 * k * hi, 0.4 * k * hi], AC[i]); B.add(V(s * 0.6, y, 0), [0.34 * k, 0.27 * k, 0.38 * k], AC[i]); }
        });
        if (ov > 0.01) for (const s of [-1, 1]) for (let y = AY[1]; y >= AY[1] - 1.75 * ov; y -= 0.2) B.add(V(s * 1.4, y, 0), [0.2, 0.26, 0.38], AC[1]);
        // cavities: lumen, pouches and clefts
        for (let y = -1.7; y <= 1.8; y += 0.2) B.add(V(0, y, 0.24), [0.15, 0.22, 0.34], 0, -2.2);
        for (const s of [-1, 1]) PY.forEach((y, i) => {
          const x = i === 0 ? lerp(0.42, 0.72, p1) : 0.42, rx = i === 0 ? lerp(0.34, 0.5, p1) : 0.34;
          B.add(V(s * x, y, 0.24), [rx, 0.085, 0.3], 0, -2.2);
          if (i === 0 || ov < 0.6) B.add(V(s * 1.58, y, 0.0), [0.3, 0.085, 0.5], 0, -2.2 * (i === 0 ? 1 : 1 - ov));
          B.add(V(s * (x + 0.05), y, 0), [rx + 0.12, 0.17, 0.42], C.endo, 1, false, 5);
          if (i === 0 || ov < 0.6) B.add(V(s * 1.48, y, 0), [0.3, 0.16, 0.5], C.ecto, 1, false, 5);
        });
        for (let y = -1.7; y <= 1.8; y += 0.2) B.add(V(0, y, 0.2), [0.3, 0.3, 0.45], C.endo, 1, false, 5);
        B.end();
      }
      parts.forEach(({ i, cart, art, nv }) => { const k = ss(t, 0.06 + i * 0.02, 0.1 + i * 0.02); cart.scale.set(0.12 * k + 0.001, 0.11 * k + 0.001, 0.07); art.scale.setScalar(0.075 * k + 0.0001); nv.scale.setScalar(0.06 * k + 0.0001); const hide = ov > 0.5 && i > 0; cart.visible = art.visible = nv.visible = !hide || cart.position.x > 0 === false ? !hide : !hide; });
      for (const d of D) {
        const s = d.s;
        d.ton.position.set(s * 0.5, PY[1], 0.12); setOp(d.ton.material, ss(t, 0.57, 0.61));
        d.thy.position.copy(V(s * 0.5, PY[2], 0.2).lerp(V(s * 0.25, -2.35, 0.3), p3)); setOp(d.thy.material, ss(t, 0.64, 0.67));
        d.ipt.position.copy(V(s * 0.55, PY[2] + 0.05, 0.2).lerp(V(s * 0.42, -1.95, -0.1), p3)); setOp(d.ipt.material, ss(t, 0.64, 0.67));
        d.spt.position.copy(V(s * 0.55, PY[3] + 0.05, 0.2).lerp(V(s * 0.42, -1.5, -0.1), p4)); setOp(d.spt.material, ss(t, 0.66, 0.69));
        d.ub.position.copy(V(s * 0.5, PY[3] - 0.05, 0.25).lerp(V(s * 0.3, -1.65, 0.5), ss(t, 0.7, 0.88))); setOp(d.ub.material, ss(t, 0.66, 0.69) * (1 - ss(t, 0.88, 0.92)));
        const dn = ss(t, 0.8, 0.88); d.lobe.position.set(s * lerp(0.05, 0.3, dn), lerp(-0.2, -1.65, dn), 0.5); d.lobe.scale.set(lerp(0.08, 0.22, dn), lerp(0.08, 0.36, dn), 0.16); setOp(d.lobe.material, ss(t, 0.82, 0.86));
      }
      const tdk = ss(t, 0.78, 0.88), tipY = lerp(1.55, -1.55, tdk);
      thyStem.position.set(0, tipY, 0.5); setOp(thyStem.material, win(t, 0.78, 0.9));
      td.visible = t > 0.79 && t < 0.93; if (td.visible) reTube(td, [V(0, 1.6, 0.45), V(0, (1.6 + tipY) / 2, 0.52), V(0, tipY, 0.5)], 0.03, 20);
      setOp(tdMat, win(t, 0.79, 0.93));
    };
  },
});

/* ---------- 16. Face and palate */
def({
  id: 'face', title: 'Face and palate formation', ch: 'Systemic embryology', dur: 50, poster: 0.38,
  cam: [0.6, 0.4, 5.4, 0, 0.15, 0], view: keyCam([[0, 0.6, 0.4, 5.4, 0, 0.15, 0], [0.14, -0.4, 0.8, 4.4, 0, 0.5, 0], [0.28, 0.9, 0.3, 5.0, 0, 0.1, 0], [0.5, 0, 0.2, 4.6, 0, 0.1, 0], [0.56, 0, -0.6, 4.6, 0, -0.35, 0], [0.7, 0.8, -0.8, 4.4, 0, -0.35, 0], [0.86, 0.3, -4.0, 1.9, 0, -0.1, 0.1], [1, 0.6, -3.8, 2.2, 0, -0.1, 0.1]]),
  steps: [
    [0, 'Facial prominences (week 4)', 'The face forms around the stomodeum, the primitive mouth. Five prominences surround it: the single frontonasal prominence above, the paired maxillary prominences at the sides and the paired mandibular prominences below. All are filled with neural crest mesenchyme.'],
    [0.12, 'Nasal placodes and pits (week 5)', 'Thickenings of the surface ectoderm on the frontonasal prominence, the nasal placodes, sink to form the nasal pits. A horseshoe of tissue around each pit forms a medial and a lateral nasal prominence.'],
    [0.26, 'Prominences move and fuse (weeks 6–7)', 'The maxillary prominences grow toward the midline and push the medial nasal prominences together. The mandibular prominences have already merged to form the lower lip and jaw. The eyes move from the sides of the head toward the front.'],
    [0.4, 'Upper lip and intermaxillary segment', 'The two medial nasal prominences merge into the intermaxillary segment: the philtrum of the lip, the part of the upper jaw that carries the four incisors, and the primary palate. The maxillary prominences form the rest of the upper lip and the cheeks. The groove between the lateral nasal and maxillary prominences becomes the nasolacrimal duct.'],
    [0.54, 'Secondary palate (week 6)', 'Two palatine shelves grow from the maxillary prominences. At first they hang down vertically on either side of the tongue, seen here in a frontal section.'],
    [0.68, 'Shelves elevate and fuse (weeks 7–10)', 'As the jaw grows the tongue moves down, and the shelves swing up to a horizontal position. They fuse with each other, with the primary palate in front and with the nasal septum above. The incisive foramen marks the junction of the primary and secondary palates.'],
    [0.86, 'Cleft lip and palate', 'Cleft lip results from failed fusion of the medial nasal and maxillary prominences, so it lies to one side of the philtrum. Cleft palate results from failed elevation or fusion of the shelves. Clefts in front of the incisive foramen involve the lip and primary palate; clefts behind it involve the secondary palate.'],
  ],
  build(S) {
    const g = S.root, F = new THREE.Group(), P = new THREE.Group(); g.add(F, P);
    const SKIN = 0xf0c0ab, FNP = 0xa58ae0, MNP = 0xf08fb5, LNP = 0x6cc07a, MXP = 0x5a9ee8, MDP = 0xf2be45, ECT = 0x3f7fe0, SEP = 0xa58ae0, GUM = 0xf0b7a0;
    const fMat = M(0xffffff, { vc: true, sheen: 0.2, rough: 0.45, bump: 0.18, fade: true }), B = new Blobs(68, fMat, 2.3); F.add(B.mc);
    const eyeMat = M(0x1e1a24, { coat: 1, rough: 0.15, fade: true, flat: true }), eyes = [-1, 1].map(s => { const m = ball(1, eyeMat); m.scale.set(0.13, 0.13, 0.07); F.add(m); return { m, s }; });
    const pMat = M(0xffffff, { vc: true, sheen: 0.2, rough: 0.45, bump: 0.18, fade: true }), Bp = new Blobs(64, pMat, 1.8); P.add(Bp.mc);
    const tMat = M(0xd86070, { fade: true }), tongue = ellip(tMat, V(0, -0.6, -0.15), [0.48, 0.34, 0.85]); P.add(tongue);
    const incMat = M(0x3a1a20, { fade: true }), inc = ball(0.05, incMat, V(0, -0.15, 0.45)); P.add(inc);
    const L = (a, b, k) => V().lerpVectors(a, b, k);
    const st = { fnp: V(), mnp: V(), lnp: V(), lnpL: V(), mxp: V(), mxpL: V(), mdp: V(), pit: V(), plac: V(), eye: V(), shelf: V(), sep: V() };
    S.lab('Frontonasal prominence', () => st.fnp.clone().add(V(0.35, 0.3, 0.3)), 0, 0.3, [30, -26]);
    S.lab('Maxillary prominence', () => st.mxp, 0.02, 0.5, [36, 0]);
    S.lab('Mandibular prominence', () => st.mdp, 0.02, 0.5, [36, 20]);
    S.lab('Stomodeum', V(-0.25, -0.36, 0.5), 0, 0.34, [-36, 20]);
    S.lab('Nasal placode', () => st.plac, 0.12, 0.2, [-36, -20]);
    S.lab('Nasal pit', () => st.pit, 0.2, 0.42, [-40, -26]);
    S.lab('Medial nasal prominence', () => st.mnp, 0.2, 0.4, [30, -36]);
    S.lab('Lateral nasal prominence', () => st.lnp, 0.2, 0.5, [36, -26]);
    S.lab('Eye', () => st.eye, 0.26, 0.5, [-30, -20]);
    S.lab('Intermaxillary segment (philtrum)', () => V(0, st.mnp.y, 0.78), 0.42, 0.52, [-40, 26]);
    S.lab('Nasolacrimal groove', () => st.lnpL.clone().lerp(st.mxpL, 0.5).add(V(-0.05, 0, 0.15)), 0.44, 0.52, [-40, 0]);
    S.lab('Palatine shelf', () => st.shelf, 0.56, 0.86, [40, 20]);
    S.lab('Tongue', () => tongue.position.clone().add(V(-0.2, -0.1, 0.4)), 0.56, 0.82, [-40, 20]);
    S.lab('Nasal septum', () => st.sep, 0.6, 0.86, [-36, -26]);
    S.lab('Primary palate', V(0, -0.1, 0.7), 0.86, 1, [36, 20]);
    S.lab('Secondary palate (fused shelves)', V(0.3, -0.12, -0.4), 0.88, 1, [36, -20]);
    S.lab('Incisive foramen', V(0, -0.15, 0.45), 0.88, 1, [-40, 20]);
    let lastF = -1, lastP = -1;
    return (t) => {
      const mv = ss(t, 0.26, 0.46), pz = ss(t, 0.15, 0.24), fade = 1 - ss(t, 0.5, 0.55);
      setOp(fMat, fade); setOp(eyeMat, fade); [pMat, tMat, incMat].forEach(m => setOp(m, ss(t, 0.53, 0.58)));
      F.visible = fade > 0.01; P.visible = t > 0.52;
      const fk = Math.round(t * 600);
      if (F.visible && fk !== lastF) {
        lastF = fk; B.begin();
        B.add(V(0, 0.3, -1.05), [1.5, 1.55, 1.15], SKIN);
        st.fnp.set(0, lerp(1.12, 1.02, mv), 0.22); B.add(st.fnp, [1.0, lerp(0.56, 0.48, mv), 0.45], FNP);
        for (const s of [-1, 1]) {
          const mnp = L(V(s * 0.28, 0.42, 0.5), V(s * 0.1, 0.06, 0.62), mv), lnp = L(V(s * 0.74, 0.55, 0.42), V(s * 0.45, 0.38, 0.5), mv);
          const mxp = L(V(s * 1.12, -0.05, 0.25), V(s * 0.46, -0.04, 0.5), mv), mdp = L(V(s * 0.5, -0.8, 0.35), V(s * 0.28, -0.74, 0.45), mv);
          const pit = L(V(s * 0.5, 0.52, 0.6), V(s * 0.27, 0.3, 0.62), mv), plac = V(s * 0.5, 0.62, 0.58);
          if (pz > 0.05) { B.add(mnp, [0.21 * pz, lerp(0.38, 0.3, mv) * pz, 0.28 * pz], MNP); B.add(lnp, [0.22 * pz, 0.34 * pz, 0.27 * pz], LNP); }
          B.add(mxp, [lerp(0.42, 0.36, mv), 0.3, 0.32], MXP); B.add(mdp, [0.56, 0.28, 0.34], MDP);
          if (t < 0.22) B.add(plac, [0.22, 0.22, 0.1], ECT, 1, false, 6 * (1 - ss(t, 0.16, 0.22)));
          if (pz > 0.05) B.add(pit, [0.1 * pz, 0.13 * pz, 0.3], 0, -1.6);
          if (s > 0) { st.mnp.copy(mnp).add(V(0, 0, 0.2)); st.lnp.copy(lnp).add(V(0, 0, 0.2)); st.mxp.copy(mxp).add(V(0, 0, 0.25)); st.mdp.copy(mdp).add(V(0, 0, 0.25)); }
          else { st.lnpL.copy(lnp).add(V(0, 0, 0.2)); st.mxpL.copy(mxp).add(V(0, 0, 0.2)); st.pit.copy(pit); st.plac.copy(plac).add(V(0, 0, 0.08)); }
        }
        B.add(V(0, lerp(-0.36, -0.4, mv), 0.55), [lerp(0.62, 0.46, mv), lerp(0.14, 0.08, mv), 0.4], 0, -1.6);
        B.end();
      }
      for (const { m, s } of eyes) { m.position.copy(L(V(s * 1.36, 0.62, -0.32), V(s * 0.86, 0.66, 0.24), mv)); m.lookAt(m.position.clone().multiply(V(1.2, 1, 1)).add(V(0, 0, 1.2))); if (s < 0) st.eye.copy(m.position); }
      // palate: frontal section, then seen from below
      const el = ss(t, 0.7, 0.8), fu = ss(t, 0.79, 0.85), pk = Math.round(t * 600);
      if (P.visible && pk !== lastP) {
        lastP = pk; Bp.begin();
        for (let i = 0; i <= 14; i++) { const a = -0.15 + (Math.PI + 0.3) * i / 14; Bp.add(V(Math.cos(a) * 0.95, -0.02, -0.25 + Math.sin(a) * 0.95), [0.2, 0.17, 0.2], GUM); }
        Bp.add(V(0, -0.04, 0.6), [0.42, 0.1, 0.3], MNP);
        const th = (Math.PI / 2) * el;
        for (const s of [-1, 1]) {
          const root = V(s * lerp(0.8, 0.78, fu), -0.04, 0), dir = V(-s * Math.sin(th), -Math.cos(th), 0);
          for (let k = 0; k <= 4; k++) { const l = 0.1 + (0.74 + 0.04 * fu) * k / 4; for (const z of [-1.0, -0.72, -0.44, -0.16, 0.12, 0.38]) Bp.add(V(root.x + dir.x * l, root.y + dir.y * l, z), [0.17, 0.17, 0.3], MXP); }
          if (s > 0) st.shelf.set(root.x + dir.x * 0.5, root.y + dir.y * 0.5, 0.3);
        }
        const sy = lerp(0.42, 0.22, fu);
        for (const z of [-0.95, -0.55, -0.15, 0.25]) Bp.add(V(0, sy, z), [0.07, 0.24, 0.26], SEP);
        st.sep.set(0, sy + 0.1, 0.3);
        Bp.end();
      }
      tongue.position.y = lerp(-0.62, -1.18, ss(t, 0.66, 0.76)); setOp(tMat, ss(t, 0.53, 0.58) * (1 - 0.9 * ss(t, 0.84, 0.88)));
      inc.visible = t > 0.84;
    };
  },
});

/* ---------- 17. Brain vesicles */
def({
  id: 'brain', title: 'Brain vesicles, flexures and ventricles', ch: 'Systemic embryology', dur: 46, poster: 0.56,
  cam: [0.8, 0.2, 7.0, 0, 0, 0], view: keyCam([[0, 0.8, 0.2, 7.0, 0, 0, 0], [0.2, 2.2, 0.6, 6.6, 0, 0, 0], [0.42, 0.4, 0.4, 7.0, 0, 0, 0], [0.62, -2.4, 0.8, 6.4, 0, 0, 0], [0.8, 1.6, 1.4, 6.6, 0, 0, 0], [1, 3.0, 1.0, 6.2, 0, 0, 0]]),
  steps: [
    [0, 'Three primary vesicles (week 4)', 'Once the neural tube closes, its cranial end swells into three primary brain vesicles: the prosencephalon or forebrain, the mesencephalon or midbrain and the rhombencephalon or hindbrain. Caudally the tube continues as the spinal cord.'],
    [0.2, 'Five secondary vesicles (week 5)', 'The forebrain divides into the telencephalon, with its paired cerebral vesicles, and the diencephalon, which sends out the optic vesicles. The midbrain stays undivided. The hindbrain divides into the metencephalon, the future pons and cerebellum, and the myelencephalon, the future medulla oblongata.'],
    [0.42, 'Flexures', 'The brain grows faster than the head, so it bends. The cephalic flexure at the midbrain and the cervical flexure at the junction with the spinal cord bend it forward. The pontine flexure, in the opposite direction, spreads the walls of the hindbrain and thins its roof over the fourth ventricle.'],
    [0.62, 'The ventricular system', 'The lumen of the neural tube becomes the ventricles: the lateral ventricles in the hemispheres, the third ventricle in the diencephalon, the cerebral aqueduct in the midbrain and the fourth ventricle in the hindbrain, continuous with the central canal of the cord. Choroid plexuses make the cerebrospinal fluid.'],
    [0.8, 'Growth of the cerebral hemispheres', 'The hemispheres expand enormously, first forward, then up and back, covering the diencephalon, the midbrain and finally the cerebellum. Clinical: narrowing of the cerebral aqueduct blocks the fluid and causes congenital hydrocephalus; failure of the forebrain to divide gives holoprosencephaly.'],
  ],
  build(S) {
    const g = S.root, N = 160, L = 5.6;
    const outMat = M(0xffffff, { vc: true, fade: true, sheen: 0.6 }), tb = new VarTube(N, 22, () => 0xffffff, outMat); g.add(tb.mesh);
    const inMat = M(0x58c8e8, { em: 0x2a8fb0, emI: 0.3, fade: true }), vt = new VarTube(N, 12, () => 0x58c8e8, inMat); g.add(vt.mesh);
    const curve = crv(Array.from({ length: N + 1 }, () => V()));
    const G = (s, c, w) => Math.exp(-(((s - c) / w) ** 2));
    const prim = (s) => (s < 0.32 ? 0x7b57d6 : s < 0.45 ? 0x4f8de8 : s < 0.8 ? 0x37b877 : 0xe0b54a);
    const secd = (s) => (s < 0.17 ? 0xa86ee0 : s < 0.32 ? 0x6a4fc8 : s < 0.45 ? 0x4f8de8 : s < 0.6 ? 0x6cc07a : s < 0.8 ? 0x2f9e78 : 0xe0b54a);
    const hemMat = M(0xa86ee0, { fade: true, sheen: 0.7 }), hem = [-1, 1].map(() => { const m = ball(1, hemMat); g.add(m); return m; });
    const lvMat = M(0x58c8e8, { em: 0x2a8fb0, emI: 0.3, fade: true }), lvs = [-1, 1].map(() => { const m = ball(1, lvMat); g.add(m); return m; });
    const optMat = M(0x9b7fe0, { fade: true }), opt = [-1, 1].map(() => { const m = ball(0.13, optMat); g.add(m); return m; });
    const P = (s) => curve.getPointAt(1 - s), tmp = [];
    const st = { cen: V() };
    const nrm = (s) => { const a = P(Math.max(0, s - 0.01)), b = P(Math.min(1, s + 0.01)), d = b.sub(a).normalize(); return V(-d.y, d.x, 0); };
    S.lab('Prosencephalon (forebrain)', () => P(0.14), 0.02, 0.22, [-40, -24]);
    S.lab('Mesencephalon (midbrain)', () => P(0.38), 0.03, 0.22, [36, -24]);
    S.lab('Rhombencephalon (hindbrain)', () => P(0.62), 0.04, 0.22, [36, 10]);
    S.lab('Spinal cord', () => P(0.92), 0.05, 0.62, [36, 10]);
    S.lab('Telencephalon', () => hem[1].position, 0.24, 0.62, [-40, -24]);
    S.lab('Optic vesicle', () => opt[1].position, 0.28, 0.5, [-40, 20]);
    S.lab('Diencephalon', () => P(0.25), 0.24, 0.62, [-36, 26]);
    S.lab('Mesencephalon', () => P(0.38), 0.26, 0.62, [36, -24]);
    S.lab('Metencephalon (pons, cerebellum)', () => P(0.53), 0.27, 0.62, [36, -6]);
    S.lab('Myelencephalon (medulla)', () => P(0.7), 0.28, 0.62, [36, 14]);
    S.lab('Cephalic flexure', () => P(0.36).add(nrm(0.36).multiplyScalar(-0.4)), 0.44, 0.62, [-30, -30]);
    S.lab('Pontine flexure', () => P(0.53).add(nrm(0.53).multiplyScalar(0.35)), 0.46, 0.62, [30, 30]);
    S.lab('Cervical flexure', () => P(0.8).add(nrm(0.8).multiplyScalar(-0.25)), 0.48, 0.62, [-36, 20]);
    S.lab('Lateral ventricle', () => lvs[1].position, 0.64, 0.82, [-40, -20]);
    S.lab('Third ventricle', () => P(0.25), 0.65, 0.82, [-40, 26]);
    S.lab('Cerebral aqueduct', () => P(0.39), 0.66, 0.82, [36, -24]);
    S.lab('Fourth ventricle', () => P(0.57), 0.67, 0.82, [36, 0]);
    S.lab('Central canal', () => P(0.9), 0.68, 0.82, [36, 10]);
    S.lab('Cerebral hemisphere', () => hem[1].position.clone().add(V(0, 0.3, 0.3)), 0.84, 1, [-36, -26]);
    S.lab('Cerebellum (metencephalon)', () => P(0.53), 0.86, 1, [36, -10]);
    return (t) => {
      const k2 = ss(t, 0.2, 0.34), fC = ss(t, 0.0, 0.2) * 0.5 + 0.5 * ss(t, 0.42, 0.56), fH = 0.35 + 0.65 * ss(t, 0.42, 0.58), fP = ss(t, 0.44, 0.6);
      const kap = (s) => -1.1 * fC * G(s, 0.8, 0.05) / 0.0886 + 1.0 * fP * G(s, 0.53, 0.045) / 0.0798 - 2.9 * fH * G(s, 0.36, 0.05) / 0.0886;
      // integrate the centre line from the caudal end
      let th = Math.PI / 2, x = 0, y = 0; const pts = curve.points; tmp.length = 0;
      for (let i = N; i >= 0; i--) { const s = i / N; pts[N - i].set(x, y, 0); const ds = 1 / N; th += kap(s) * ds; x += Math.cos(th) * L * ds; y += Math.sin(th) * L * ds; }
      // points stored caudal→rostral; centre them
      const c = V(); pts.forEach(p => c.add(p)); c.multiplyScalar(1 / pts.length); pts.forEach(p => p.sub(c)); st.cen.copy(c);
      curve.updateArcLengths();
      const rad = (s) => {
        const r1 = 0.15 + 0.3 * G(s, 0.15, 0.1) + 0.22 * G(s, 0.38, 0.06) + 0.24 * G(s, 0.62, 0.11);
        const r2 = 0.15 + 0.22 * G(s, 0.08, 0.06) + 0.27 * G(s, 0.25, 0.07) + 0.22 * G(s, 0.38, 0.055) + 0.28 * G(s, 0.53, 0.06) + 0.22 * G(s, 0.69, 0.08);
        const r = lerp(r1, r2, k2) * (s > 0.8 ? lerp(1, 0.85, ss(s, 0.8, 0.9)) : 1);
        return r * Math.sqrt(ss(s, 0.0, 0.04));
      };
      tb.update(curve, (u) => rad(1 - u) + 0.0005); vt.update(curve, (u) => rad(1 - u) * 0.38 + 0.0003);
      recolor(tb, (u) => mixC(prim(1 - u), secd(1 - u), k2));
      setOp(outMat, lerp(1, 0.3, win(t, 0.62, 0.82, 0.04))); setOp(inMat, win(t, 0.62, 0.84, 0.04));
      const hg = ss(t, 0.22, 0.36), hb = ss(t, 0.8, 0.98), n0 = nrm(0.08);
      hem.forEach((m, i) => { const s = i ? 1 : -1, base = P(lerp(0.08, 0.2, hb)).add(n0.clone().multiplyScalar(lerp(0, -0.35, hb))); m.position.copy(base).add(V(0, 0, s * lerp(0.22, 0.6, hb))); m.scale.set(lerp(0.3, 0.88, hb) * hg + 0.001, lerp(0.28, 0.72, hb) * hg + 0.001, lerp(0.26, 0.48, hb) * hg + 0.001); });
      setOp(hemMat, lerp(1, 0.3, win(t, 0.62, 0.82, 0.04)) * ss(t, 0.22, 0.26));
      lvs.forEach((m, i) => { m.position.copy(hem[i].position); m.scale.copy(hem[i].scale).multiplyScalar(0.55); }); setOp(lvMat, win(t, 0.62, 0.84, 0.04));
      const ok = ss(t, 0.28, 0.36) * (1 - ss(t, 0.62, 0.66)); opt.forEach((m, i) => { m.position.copy(P(0.25)).add(nrm(0.25).multiplyScalar(0.25)).add(V(0, 0, (i ? 1 : -1) * 0.32)); m.scale.setScalar(0.13 * ok + 0.001); }); setOp(optMat, ok);
    };
  },
});

/* ---------- 18. Eye */
def({
  id: 'eye', title: 'Eye development: optic cup and lens', ch: 'Systemic embryology', dur: 48, poster: 0.62,
  cam: [2.6, 1.4, 4.8, 0.3, 0, 0], view: keyCam([[0, 0.8, 1.2, 5.6, -0.3, 0, 0], [0.16, 2.6, 1.2, 4.6, 0.6, 0, 0], [0.28, 1.6, 2.2, 4.6, 0.4, 0, 0], [0.44, 0.4, 0.8, 4.8, 0.3, 0, 0], [0.56, 1.6, -3.4, 2.8, 0.2, -0.1, 0], [0.7, 4.0, 0.6, 3.4, 0.3, 0, 0], [0.84, 4.6, 1.2, 2.6, 0.6, 0, 0], [1, 3.6, 1.6, 4.2, 0.3, 0, 0]]),
  steps: [
    [0, 'Optic vesicle (weeks 4)', 'The eye begins as a groove in the forebrain. It bulges out as the optic vesicle, joined to the diencephalon by the optic stalk, and grows until it touches the surface ectoderm.'],
    [0.16, 'Lens placode', 'Contact with the optic vesicle induces the surface ectoderm to thicken into the lens placode.'],
    [0.28, 'Optic cup and lens vesicle (week 5)', 'The lens placode sinks in, forming the lens pit and then the lens vesicle, which separates from the surface. At the same time the optic vesicle folds in on itself and becomes a two-layered optic cup.'],
    [0.44, 'Two layers of the retina', 'The thin outer layer of the cup becomes the pigment layer of the retina. The thick inner layer becomes the neural retina, with rods, cones and ganglion cells. The space between them disappears, but it stays a weak plane: retinal detachment happens here.'],
    [0.56, 'Choroid fissure and hyaloid artery', 'A groove on the underside of the cup and stalk, the choroid fissure, carries the hyaloid artery into the eye. Its lips fuse in week 7. If they fail to close, a coloboma results, usually a notch in the lower part of the iris.'],
    [0.7, 'Lens fibres, iris and ciliary body', 'Cells of the back wall of the lens vesicle elongate into primary lens fibres and fill the vesicle. The rim of the optic cup forms the epithelium of the iris and ciliary body. The hyaloid artery leaves the central artery of the retina, and ganglion cell axons turn the stalk into the optic nerve.'],
    [0.84, 'Cornea and eyelids', 'Surface ectoderm and neural crest mesenchyme form the cornea. The eyelids grow over the eye, fuse at about week 10 and reopen around week 26. Clinical: rubella in early pregnancy causes congenital cataract.'],
  ],
  build(S) {
    const g = S.root, R = 0.62, BASE = -0.85, STALK_R = 0.2, ALPHA = 2.25, TH = 0.07, TH2 = 0.15, ECX = 1.24;
    const di = ball(1.35, M(C.neuro, { op: 0.28, fade: true }), V(-2.1, 0, 0)); g.add(di);
    const ecMat = M(C.ecto, { op: 0.55, side: THREE.DoubleSide, fade: true }), ecto = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.2, 2.6), ecMat); ecto.position.x = ECX; g.add(ecto);
    const E = new THREE.Group(); E.position.set(BASE, 0, 0); E.rotation.z = -Math.PI / 2; g.add(E);
    const outMat = M(0x6b4a3a, { side: THREE.DoubleSide, rough: 0.6 }), inMat = M(C.neuro, { side: THREE.DoubleSide });
    const outer = new THREE.Mesh(new THREE.BufferGeometry(), outMat), inner = new THREE.Mesh(new THREE.BufferGeometry(), inMat); E.add(outer, inner);
    const lensMat = M(0x7fc4ea, { sheen: 0.8 }), lens = ball(1, lensMat); g.add(lens);
    const cav = ball(1, M(0x2b4a66, { op: 0.6, fade: true })); g.add(cav);
    const hyaMat = M(C.blood, { fade: true }), hya = new THREE.Mesh(new THREE.BufferGeometry(), hyaMat); g.add(hya);
    const rimMat = M(0x4a2e22, { fade: true }), rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 48), rimMat); rim.rotation.y = Math.PI / 2; g.add(rim);
    const corMat = M(0xbfe8ff, { op: 0.6, fade: true }), cornea = ellip(corMat, V(ECX + 0.06, 0, 0), [0.07, 0.62, 0.62]); g.add(cornea);
    const lidMat = M(0xf1c2ae, { fade: true }), lids = [-1, 1].map(s => { const m = ellip(lidMat, V(), [0.12, 0.42, 0.72]); g.add(m); return { m, s }; });
    const st = { c: 1, rimY: 0, rimR: 0.5 };
    const prof = (k, stalk) => {
      const c = stalk + R * Math.cos(Math.asin(STALK_R / R)), out = [], inn = [];
      st.c = c;
      const f0 = Math.asin(STALK_R / R), yr = c - R * Math.cos(ALPHA), rr = R * Math.sin(ALPHA); st.rimY = yr; st.rimR = rr;
      // outer (pigment) layer: stalk wall then sphere to the rim; then back along the inner face
      const A = [], B = [];
      for (let i = 0; i <= 6; i++) { const y = (i / 6) * (c - R * Math.cos(f0)); A.push([STALK_R, y]); B.push([STALK_R - 0.06, y]); }
      for (let i = 1; i <= 24; i++) { const f = lerp(f0, ALPHA, i / 24); A.push([R * Math.sin(f), c - R * Math.cos(f)]); B.push([(R - TH) * Math.sin(f), c - (R - TH) * Math.cos(f)]); }
      for (const p of A) out.push(new THREE.Vector2(p[0], p[1]));
      for (const p of B.reverse()) out.push(new THREE.Vector2(Math.max(0.001, p[0]), p[1]));
      out.push(out[0].clone());
      // inner (neural) layer: a cap across the rim that turns from convex to concave
      const hV = c + R - yr, hC = (c - R + TH + 0.03) - yr, h = lerp(hV, hC, k), dir = -cl(h / 0.3, -1, 1), th2 = lerp(TH, TH2, k);
      const U = [], W = [];
      for (let i = 0; i <= 24; i++) { const q = i / 24, r = rr * (1 - q), y = yr + h * (1 - (1 - q) ** 2); U.push(new THREE.Vector2(Math.max(0.001, r), y)); W.push(new THREE.Vector2(Math.max(0.001, r), y + dir * th2)); }
      for (const p of W.reverse()) U.push(p); U.push(U[0].clone());
      return { out, inn: U };
    };
    S.lab('Diencephalon (forebrain)', V(-2.0, 0.9, 0.9), 0, 0.3, [-30, -26]);
    S.lab('Optic vesicle', () => V(BASE + st.c, 0.4, 0.4), 0.02, 0.28, [30, -30]);
    S.lab('Optic stalk', () => V(BASE + 0.25, 0.2, 0.1), 0.04, 0.7, [-36, -30]);
    S.lab('Surface ectoderm', V(ECX, 1.3, 0.9), 0.04, 0.3, [30, -20]);
    S.lab('Lens placode', () => lens.position.clone().add(V(0, 0.35, 0.2)), 0.16, 0.3, [30, -30]);
    S.lab('Lens vesicle', () => lens.position.clone().add(V(0, 0.25, 0.25)), 0.32, 0.7, [30, -34]);
    S.lab('Optic cup', () => V(BASE + st.c - 0.2, -0.45, 0.4), 0.3, 0.44, [-36, 30]);
    S.lab('Pigment layer (outer)', () => V(BASE + st.c - R * 0.6, R * 0.8, 0), 0.44, 0.7, [-36, -30]);
    S.lab('Neural retina (inner)', () => V(BASE + st.c + 0.05, R * 0.4, 0.3), 0.44, 0.7, [24, -40]);
    S.lab('Intraretinal space', () => V(BASE + st.c - R * 0.45, 0.2, 0.42), 0.46, 0.56, [-40, 20]);
    S.lab('Choroid fissure', () => V(BASE + st.c - 0.1, -R, 0), 0.56, 0.7, [-36, 30]);
    S.lab('Hyaloid artery', () => V(BASE + 0.6, -0.08, 0), 0.56, 0.72, [30, 34]);
    S.lab('Lens fibres', () => lens.position, 0.72, 0.86, [30, -30]);
    S.lab('Iris and ciliary body (rim of cup)', () => V(BASE + st.rimY, st.rimR, 0), 0.72, 0.9, [30, -26]);
    S.lab('Optic nerve', () => V(BASE + 0.25, 0.2, 0.1), 0.74, 0.9, [-36, -30]);
    S.lab('Cornea', V(ECX + 0.1, 0.3, 0.45), 0.86, 1, [30, -20]);
    S.lab('Eyelids (fused)', V(ECX + 0.3, 0.05, 0.6), 0.9, 1, [30, 20]);
    let lastKey = '';
    return (t) => {
      const ev = ss(t, 0.0, 0.16), stalk = lerp(0.05, 0.85, ev), k = ss(t, 0.3, 0.46), gap = 0.75 * ss(t, 0.3, 0.4) * (1 - ss(t, 0.6, 0.7));
      const key = `${stalk.toFixed(3)}|${k.toFixed(3)}|${gap.toFixed(3)}`;
      if (key !== lastKey) {
        lastKey = key;
        const { out, inn } = prof(k, stalk), ps = Math.PI / 2 + gap / 2, pl = Math.PI * 2 - gap;
        outer.geometry.dispose(); outer.geometry = new THREE.LatheGeometry(out, 72, ps, pl);
        inner.geometry.dispose(); inner.geometry = new THREE.LatheGeometry(inn, 72, ps, pl);
      }
      // lens: placode → pit → vesicle → fibres
      const pl0 = ss(t, 0.16, 0.24), ves = ss(t, 0.3, 0.44), lx = lerp(ECX - 0.03, BASE + st.rimY - 0.1, ves);
      lens.visible = t > 0.15;
      lens.position.set(lx, 0, 0); lens.scale.set(lerp(0.05, 0.36, ves) * pl0 + 0.001, lerp(0.42, 0.36, ves) * pl0 + 0.001, lerp(0.42, 0.36, ves) * pl0 + 0.001);
      lensMat.color.set(mixC(0x7fc4ea, 0xe4f4ff, ss(t, 0.72, 0.84)));
      const cv = ves * (1 - ss(t, 0.72, 0.84)); cav.position.set(lx + 0.06, 0, 0); cav.scale.setScalar(0.26 * cv + 0.001); setOp(cav.material, cv);
      hya.visible = t > 0.5 && t < 0.86;
      if (hya.visible) reTube(hya, [V(BASE - 0.1, -0.1, 0), V(BASE + 0.5, -0.12, 0), V(BASE + st.c - 0.1, -0.12, 0), V(lx - 0.4, -0.05, 0)], 0.035, 24);
      setOp(hyaMat, win(t, 0.5, 0.86));
      rim.position.set(BASE + st.rimY, 0, 0); rim.scale.set(st.rimR, st.rimR, st.rimR); setOp(rimMat, ss(t, 0.72, 0.8));
      setOp(ecMat, lerp(0.55, 0.25, ss(t, 0.7, 0.8))); setOp(corMat, ss(t, 0.84, 0.9));
      const lf = ss(t, 0.86, 0.96); lids.forEach(({ m, s }) => { m.position.set(ECX + 0.16, s * lerp(1.0, 0.36, lf), 0); setOp(m.material, ss(t, 0.84, 0.88)); });
      outMat.color.set(mixC(C.neuro, 0x6b4a3a, ss(t, 0.36, 0.5)));
    };
  },
});

/* ---------- 19. Foregut: stomach, liver and pancreas */
def({
  id: 'foregut', title: 'Foregut: stomach rotation, liver and pancreas', ch: 'Systemic embryology', dur: 52, poster: 0.74,
  cam: [4.4, 0.6, 7.2, 0, 0.4, 0], view: keyCam([[0, 4.4, 0.6, 7.2, 0, 0.4, 0], [0.14, 0.8, 7.2, 3.6, 0, 0.5, 0], [0.3, 0.4, 0.6, 8.2, 0, 0.3, 0], [0.46, -2.0, 0.4, 7.6, -0.3, 0.1, 0], [0.6, -3.0, -0.8, 5.8, -0.3, -0.3, -0.2], [0.78, 1.6, 0.4, 8.2, 0, -0.1, 0], [1, 3.0, 1.0, 7.8, 0, 0.1, 0]]),
  steps: [
    [0, 'Foregut and stomach (week 4)', 'Below the esophagus the foregut dilates into a spindle-shaped stomach. Its dorsal border grows faster than its ventral border and becomes the greater curvature. A dorsal mesogastrium ties it to the back wall and a ventral mesogastrium to the septum transversum.'],
    [0.14, 'Rotation around the long axis', 'The stomach turns 90 degrees clockwise, seen from above. The greater curvature, originally dorsal, moves to the left, and the original left side comes to face forward. This is why the left vagus supplies the front of the stomach and the right vagus the back.'],
    [0.3, 'Rotation around the anteroposterior axis', 'The pyloric end moves to the right and up, and the cardiac end to the left and slightly down, giving the adult position. The rotation swings the dorsal mesogastrium to the left and creates the lesser sac, the omental bursa, behind the stomach.'],
    [0.44, 'Duodenum, liver and gallbladder', 'The duodenum swings into a C-shaped loop to the right and becomes retroperitoneal. The liver bud grows from the endoderm at the end of the foregut into the septum transversum; its stalk becomes the bile duct, and a smaller outgrowth gives the gallbladder and cystic duct.'],
    [0.6, 'Pancreas: dorsal and ventral buds', 'Two endodermal buds form the pancreas. The ventral bud, beside the bile duct, swings around behind the duodenum and fuses with the larger dorsal bud. It forms the uncinate process and part of the head, and its duct joins the distal dorsal duct as the main pancreatic duct.'],
    [0.78, 'Greater omentum and spleen', 'The dorsal mesogastrium hangs down from the greater curvature as a double fold, the greater omentum. The spleen develops from mesoderm inside the dorsal mesogastrium. The ventral mesogastrium becomes the lesser omentum and the falciform ligament.'],
    [0.9, 'Clinical correlations', 'Hypertrophic pyloric stenosis causes projectile vomiting in young infants. A ventral pancreatic bud that passes around both sides of the duodenum forms an annular pancreas, which can obstruct it. Failure of the bile ducts to recanalize, or their later destruction, causes biliary atresia.'],
  ],
  build(S) {
    const g = S.root, N = 160, CARD = V(0, 1.45, 0);
    const bump = (u, a, b) => (u <= a || u >= b ? 0 : Math.sin(((u - a) / (b - a)) * Math.PI) ** 1.2);
    const raw = (u, t) => {
      const y = 2.6 - 4.2 * u, p = V(0, y, -0.45 * bump(u, 0.28, 0.6) * ss(t, 0, 0.12));
      const w1 = ss(u, 0.2, 0.3), th1 = -(Math.PI / 2) * ss(t, 0.14, 0.3) * w1;
      p.applyAxisAngle(V(0, 1, 0), th1);
      const w2 = ss(u, 0.26, 0.4), th2 = -1.05 * ss(t, 0.3, 0.44) * w2;
      p.sub(CARD).applyAxisAngle(V(0, 0, 1), th2).add(CARD);
      return p;
    };
    const PE = raw(0.6, 1);
    const DC = crv([PE, PE.clone().add(V(-0.42, -0.08, -0.15)), PE.clone().add(V(-0.62, -0.55, -0.3)), PE.clone().add(V(-0.4, -1.05, -0.32)), PE.clone().add(V(0.2, -1.2, -0.32)), PE.clone().add(V(0.62, -1.02, -0.3))]);
    const pt = (u, t) => { const p = raw(u, t); if (u > 0.6) p.lerp(DC.getPointAt(cl((u - 0.6) / 0.4)), ss(t, 0.4, 0.58) * ss(u, 0.6, 0.66)); return p; };
    const gutMat = M(0xffffff, { vc: true, sheen: 0.7 }), gut = new VarTube(N, 22, (u) => (u < 0.24 ? 0xf2d27a : u < 0.6 ? C.gut : 0xf0b04a), gutMat); g.add(gut.mesh);
    const curve = crv(Array.from({ length: N + 1 }, () => V()));
    const radius = (u, t) => 0.13 + 0.38 * bump(u, 0.26, 0.6) * ss(t, 0, 0.12) - 0.04 * bump(u, 0.58, 0.63);
    const dmMat = M(0xf3e3c0, { op: 0.35, side: THREE.DoubleSide, fade: true }), dm = new THREE.Mesh(new THREE.BufferGeometry(), dmMat); g.add(dm);
    const vmMat = M(0xf0d0c8, { op: 0.35, side: THREE.DoubleSide, fade: true }), vm = new THREE.Mesh(new THREE.BufferGeometry(), vmMat); g.add(vm);
    const omMat = M(0xf3d58a, { op: 0.5, side: THREE.DoubleSide, fade: true }), om = new THREE.Mesh(new THREE.BufferGeometry(), omMat); g.add(om);
    const st_ = ellip(M(0xe9b3a4, { op: 0.25, fade: true }), V(0, 2.05, 0.6), [1.2, 0.22, 0.6]); g.add(st_);
    const liver = ellip(M(0x8c3b33, { fade: true }), V(), [1, 1, 1]); g.add(liver);
    const gb = ellip(M(0x5aa05a, { fade: true }), V(-0.35, 0.55, 0.85), [0.12, 0.2, 0.12]); g.add(gb);
    const bd = new THREE.Mesh(new THREE.BufferGeometry(), M(0x6bb06b, { fade: true })); g.add(bd);
    const dPan = ellip(M(0xf3c98b, { fade: true }), V(), [1, 1, 1]); g.add(dPan);
    const vPan = ellip(M(0xe8a85a, { fade: true }), V(), [0.2, 0.17, 0.17]); g.add(vPan);
    const spleen = ellip(M(0x8e3b5a, { fade: true }), V(1.25, 0.75, -0.55), [0.22, 0.4, 0.16]); g.add(spleen);
    const Dm = DC.getPointAt(0.45), Dh = DC.getPointAt(0.35);
    const st = { gc: V(), lc: V(), pyl: V() };
    const nrmAt = (u, t) => { const v = V(0, 0, -1).applyAxisAngle(V(0, 1, 0), -(Math.PI / 2) * ss(t, 0.14, 0.3) * ss(u, 0.2, 0.3)); return v; };
    S.lab('Esophagus', () => pt(0.12, S.t), 0, 1, [-36, -16]);
    S.lab('Stomach', () => pt(0.44, S.t), 0, 0.14, [36, -20]);
    S.lab('Greater curvature', () => st.gc, 0.06, 0.6, [36, 10]);
    S.lab('Lesser curvature', () => st.lc, 0.18, 0.5, [-36, 0]);
    S.lab('Dorsal mesogastrium', () => pt(0.5, S.t).lerp(V(0, pt(0.5, S.t).y, -1.25), 0.6), 0.04, 0.5, [36, 26]);
    S.lab('Ventral mesogastrium', () => pt(0.38, S.t).add(V(0, 0.25, 0.55)), 0.04, 0.3, [-36, -24]);
    S.lab('Septum transversum', V(0.6, 2.15, 0.7), 0.02, 0.42, [30, -24]);
    S.lab('Lesser sac (omental bursa)', () => pt(0.45, S.t).add(V(-0.1, 0, -0.6)), 0.34, 0.52, [-40, 24]);
    S.lab('Pylorus', () => pt(0.6, S.t), 0.32, 0.6, [-30, -26]);
    S.lab('Duodenum (C-loop)', () => DC.getPointAt(0.45), 0.46, 1, [-40, 10]);
    S.lab('Liver', () => liver.position.clone().add(V(-0.5, 0.25, 0.3)), 0.44, 1, [-36, -24]);
    S.lab('Gallbladder', () => gb.position, 0.5, 1, [-36, 20]);
    S.lab('Bile duct', () => gb.position.clone().lerp(Dh, 0.6), 0.52, 0.8, [-40, 20]);
    S.lab('Dorsal pancreatic bud', () => dPan.position, 0.6, 0.78, [36, 20]);
    S.lab('Ventral pancreatic bud', () => vPan.position, 0.6, 0.78, [-40, 26]);
    S.lab('Pancreas (fused)', () => dPan.position, 0.78, 1, [36, 26]);
    S.lab('Greater omentum', () => st.gc.clone().add(V(0.1, -0.9, 0.2)), 0.8, 1, [36, 10]);
    S.lab('Spleen', () => spleen.position, 0.8, 1, [30, -24]);
    return (t) => {
      const pts = curve.points;
      for (let i = 0; i <= N; i++) pts[i].copy(pt(i / N, t));
      curve.updateArcLengths();
      gut.update(curve, (u) => radius(u, t));
      const gcU = 0.44, n = nrmAt(gcU, t);
      // greater curvature = outer side of the original dorsal border
      const cDir = (u) => { const v = nrmAt(u, t); const w2 = ss(u, 0.26, 0.4), th2 = -1.05 * ss(t, 0.3, 0.44) * w2; return v.applyAxisAngle(V(0, 0, 1), th2); };
      st.gc.copy(pt(gcU, t)).addScaledVector(cDir(gcU), radius(gcU, t)); st.lc.copy(pt(0.42, t)).addScaledVector(cDir(0.42), -radius(0.42, t));
      // mesenteries
      const A = [], B = [], C2 = [], D2 = [], O1 = [], O2 = [];
      for (let i = 0; i <= 24; i++) {
        const u = lerp(0.24, 0.62, i / 24), p = pt(u, t), r = radius(u, t), d = cDir(u);
        const e = p.clone().addScaledVector(d, r * 0.95); A.push(e); B.push(V(0, lerp(p.y, 2.6 - 4.2 * u, 0.5), -1.3));
        const l = p.clone().addScaledVector(d, -r * 0.95); C2.push(l); D2.push(l.clone().lerp(V(-0.6, 1.25, 0.6), 0.7));
        O1.push(e); O2.push(e.clone().add(V(0.05, -1.4 * ss(t, 0.78, 0.9), 0.35 * ss(t, 0.78, 0.9))));
      }
      dm.geometry.dispose(); dm.geometry = ribbonGeom(A, B); setOp(dmMat, 1 - 0.6 * ss(t, 0.78, 0.86));
      vm.geometry.dispose(); vm.geometry = ribbonGeom(C2, D2); setOp(vmMat, ss(t, 0.0, 0.06));
      om.visible = t > 0.78; if (om.visible) { om.geometry.dispose(); om.geometry = ribbonGeom(O1, O2); } setOp(omMat, ss(t, 0.78, 0.82));
      // liver and gallbladder
      const lg = ss(t, 0.02, 0.56), lp = V(0, 0.75, 0.55).lerp(V(-0.95, 1.5, 0.45), ss(t, 0.3, 0.56));
      liver.position.copy(lp); liver.scale.set(lerp(0.15, 0.85, lg), lerp(0.12, 0.42, lg), lerp(0.15, 0.5, lg)); setOp(liver.material, ss(t, 0.0, 0.04) * lerp(1, 0.75, ss(t, 0.6, 0.7)));
      setOp(st_.material, 1 - ss(t, 0.3, 0.46));
      const gbk = ss(t, 0.48, 0.56); gb.scale.set(0.12 * gbk + 0.001, 0.2 * gbk + 0.001, 0.12 * gbk + 0.001); setOp(gb.material, gbk);
      bd.visible = t > 0.48; if (bd.visible) reTube(bd, [gb.position.clone().add(V(0, -0.15, 0)), gb.position.clone().lerp(Dh, 0.5).add(V(0, 0, 0.2)), Dh.clone().add(V(0, 0, 0.18))], 0.035 * gbk + 0.001, 16);
      // pancreas
      const pk = ss(t, 0.58, 0.64), rot = ss(t, 0.64, 0.78), fz = ss(t, 0.74, 0.82);
      dPan.position.copy(Dm.clone().add(V(0.45, 0.12, -0.35)).lerp(Dm.clone().add(V(0.85, 0.2, -0.45)), fz)); dPan.scale.set(lerp(0.28, 0.85, fz) * pk + 0.001, 0.2 * pk + 0.001, 0.2 * pk + 0.001); dPan.rotation.z = 0.2 * fz; setOp(dPan.material, pk);
      const a0 = Math.PI / 2, ang = lerp(a0, -Math.PI / 2 + 0.3, rot), vr = 0.34;
      vPan.position.copy(Dh).add(V(Math.cos(ang) * vr * 0.6 + 0.1, -0.08 - 0.12 * rot, Math.sin(ang) * vr)); setOp(vPan.material, pk);
      vPan.material.color.set(mixC(0xe8a85a, 0xf3c98b, fz));
      const sp = ss(t, 0.8, 0.88); spleen.scale.set(0.22 * sp + 0.001, 0.4 * sp + 0.001, 0.16 * sp + 0.001); setOp(spleen.material, sp);
    };
  },
});

/* ---------- 20. Genital system */
def({
  id: 'genital', title: 'Genital system: indifferent gonad to testis or ovary', ch: 'Systemic embryology', dur: 54, poster: 0.7,
  cam: [0.6, 0.4, 6.4, 0, -0.3, 0], view: keyCam([[0, 0.6, 0.4, 6.4, 0, -0.5, 0.3], [0.14, 1.4, 0.6, 6.0, 0, -0.2, 0], [0.34, 0.2, 0.6, 6.6, 0, -0.3, 0], [0.42, 0.2, 0.8, 10.2, 0, -0.5, 0], [0.56, -1.4, 0.4, 7.4, -2.2, -0.5, 0], [0.7, 1.4, 0.4, 7.4, 2.2, -0.5, 0], [0.78, -1.6, -0.4, 7.0, -2.3, -1.2, 0], [0.9, 0.4, 0.6, 10.6, 0, -0.8, 0], [1, 0.6, 0.8, 10.6, 0, -0.7, 0]]),
  steps: [
    [0, 'Primordial germ cells (weeks 4–6)', 'Germ cells first appear in the wall of the yolk sac. They migrate along the dorsal mesentery of the hindgut into the genital ridges, which form medial to the mesonephros.'],
    [0.14, 'The indifferent stage', 'Until about week 7 male and female embryos look the same. Each has a pair of indifferent gonads and two pairs of ducts: the mesonephric, or Wolffian, ducts, and the paramesonephric, or Müllerian, ducts, which cross in front of them and fuse in the midline before reaching the urogenital sinus.'],
    [0.34, 'Sex determination', 'In an XY embryo the SRY gene on the Y chromosome turns the gonad into a testis. Without SRY, in an XX embryo, the gonad becomes an ovary. From here on, hormones from the testis decide the fate of the ducts.'],
    [0.44, 'Male: testis and ducts', 'Sertoli cells secrete anti-Müllerian hormone, so the paramesonephric ducts regress. Leydig cells secrete testosterone, which keeps the mesonephric duct: it forms the epididymis, ductus deferens, seminal vesicle and ejaculatory duct. Dihydrotestosterone shapes the prostate and external genitalia.'],
    [0.6, 'Female: ovary and Müllerian ducts', 'Without testosterone the mesonephric ducts regress, leaving small remnants such as Gartner cysts. The unfused cranial parts of the paramesonephric ducts become the uterine tubes; the fused caudal parts become the uterus and upper vagina. The lower vagina comes from the urogenital sinus.'],
    [0.76, 'Descent of the testis', 'Guided by the gubernaculum, the testis descends from the posterior abdominal wall through the inguinal canal and reaches the scrotum by about birth, bringing its duct and vessels with it. The ovary descends only into the pelvis.'],
    [0.9, 'Clinical correlations', 'An undescended testis, cryptorchidism, raises the risk of infertility and cancer. Incomplete fusion of the paramesonephric ducts gives a bicornuate or double uterus. In androgen insensitivity syndrome an XY individual has testes and female external genitalia, but no uterus, because AMH still acts.'],
  ],
  build(S) {
    const g = S.root, D = 54, SINUS = V(0, -1.85, 0.3);
    const WOLF = 0xd25a5a, MUL = 0x9b6fd0;
    const mkSys = (male) => {
      const G = new THREE.Group(); g.add(G); const mats = [];
      const MM = (c, o = {}) => { const m = M(c, { fade: true, ...o }); mats.push(m); return m; };
      const sinus = ellip(MM(0xf2be45), SINUS, [0.6, 0.3, 0.35]); G.add(sinus);
      const sides = [-1, 1].map(s => {
        const gon = ellip(MM(0xf4e1a8), V(s * 0.8, 0.7, 0), [0.2, 0.4, 0.2]); G.add(gon);
        const meso = ellip(MM(0xe0524c, { op: 0.3 }), V(s * 1.2, 0.5, -0.05), [0.24, 1.0, 0.22]); G.add(meso);
        const wol = new THREE.Mesh(new THREE.BufferGeometry(), MM(WOLF)); G.add(wol);
        const mul = new THREE.Mesh(new THREE.BufferGeometry(), MM(MUL)); G.add(mul);
        const fun = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 20, 1, true).rotateZ(s * Math.PI / 2), MM(MUL, { side: THREE.DoubleSide })); G.add(fun);
        const epi = new THREE.Mesh(new THREE.TorusKnotGeometry(0.11, 0.035, 64, 8, 2, 5), MM(0x4f7fd8)); G.add(epi);
        const sv = ellip(MM(0xe8b0d0), V(s * 0.38, -1.45, 0.05), [0.09, 0.22, 0.09]); G.add(sv);
        const gub = new THREE.Mesh(new THREE.BufferGeometry(), MM(0xc8b0a0)); G.add(gub);
        return { s, gon, meso, wol, mul, fun, epi, sv, gub };
      });
      const uterus = ellip(MM(0xd8607a), V(0, -0.95, 0.35), [0.4, 0.55, 0.32]); G.add(uterus);
      const vag = new THREE.Mesh(tubeG([V(0, -1.2, 0.35), V(0, -1.55, 0.35), V(0, -1.75, 0.33)], 0.1, 10), MM(0xe58aa0)); G.add(vag);
      const pro = ellip(MM(0xe0a060), V(0, -1.62, 0.28), [0.32, 0.18, 0.3]); G.add(pro);
      return { G, mats, sides, uterus, vag, pro, sinus, male };
    };
    const Ms = mkSys(true), Fs = mkSys(false);
    const ys = ball(0.5, M(C.yolk, { fade: true }), V(0, -2.9, 1.7)); g.add(ys);
    const pgc = [-1, 1].map(s => new Flow(g, [V(0, -2.55, 1.45), V(0, -2.1, 0.6), V(0, -1.3, -0.35), V(s * 0.35, -0.2, -0.3), V(s * 0.8, 0.6, 0)], 14, 0x37b877, 0.05, 0.35));
    const wolPts = (s, d) => {
      const a = [V(s * 1.15, 1.25, 0.05), V(s * 1.22, 0.3, 0.08), V(s * 1.18, -0.6, 0.12), V(s * 0.6, -1.5, 0.15), V(s * 0.18, -1.75, 0.25)];
      const b = [V(s * 0.95, -2.55, 0.62), V(s * 1.05, -1.6, 0.6), V(s * 1.05, -0.8, 0.15), V(s * 0.6, -1.4, 0.15), V(s * 0.18, -1.75, 0.25)];
      return a.map((p, i) => p.lerp(b[i], d));
    };
    const mulPts = (s, f) => {
      const a = [V(s * 1.45, 1.35, 0.18), V(s * 1.45, 0.2, 0.22), V(s * 1.3, -0.55, 0.3), V(s * 0.5, -1.05, 0.38), V(s * 0.06, -1.25, 0.38), V(0, -1.65, 0.36)];
      const b = [V(s * 1.42, -0.05, 0.3), V(s * 1.1, -0.3, 0.32), V(s * 0.7, -0.5, 0.35), V(s * 0.35, -0.68, 0.36), V(s * 0.1, -0.78, 0.36), V(0, -0.9, 0.36)];
      return a.map((p, i) => p.lerp(b[i], f));
    };
    const L = (sys, side, k) => () => sys.sides[side === -1 ? 0 : 1][k].getWorldPosition(V());
    S.lab('Yolk sac', () => ys.position.clone().add(V(0.4, 0, 0)), 0, 0.16, [30, 20]);
    S.lab('Primordial germ cells', V(0.05, -1.6, 0.0), 0.02, 0.16, [36, 26]);
    S.lab('Genital ridge (indifferent gonad)', L(Ms, 1, 'gon'), 0.04, 0.36, [-30, -34]);
    S.lab('Mesonephros', L(Ms, -1, 'meso'), 0.1, 0.36, [-36, -24]);
    S.lab('Mesonephric (Wolffian) duct', () => Ms.G.localToWorld(V(-1.22, 0.0, 0.08)), 0.14, 0.36, [-40, 20]);
    S.lab('Paramesonephric (Müllerian) duct', () => Ms.G.localToWorld(V(1.45, 0.2, 0.22)), 0.16, 0.36, [36, -10]);
    S.lab('Urogenital sinus', () => Ms.G.localToWorld(SINUS.clone().add(V(0.4, -0.1, 0.2))), 0.16, 0.4, [30, 26]);
    S.lab('Male (XY): SRY → testis', () => Ms.G.localToWorld(V(0, 1.25, 0)), 0.38, 1, [0, -30]);
    S.lab('Female (XX): no SRY → ovary', () => Fs.G.localToWorld(V(0, 1.25, 0)), 0.38, 1, [0, -30]);
    S.lab('Testis', L(Ms, 1, 'gon'), 0.42, 1, [36, -10]);
    S.lab('Müllerian ducts regress (AMH)', () => Ms.G.localToWorld(V(1.4, 0.2, 0.22)), 0.44, 0.56, [36, 10]);
    S.lab('Epididymis', L(Ms, -1, 'epi'), 0.5, 1, [-40, -10]);
    S.lab('Ductus deferens', () => Ms.G.localToWorld(wolPts(-1, ss(S.t, 0.76, 0.9))[2]), 0.52, 1, [-40, 10]);
    S.lab('Seminal vesicle', L(Ms, -1, 'sv'), 0.54, 1, [-40, 24]);
    S.lab('Prostate', () => Ms.pro.getWorldPosition(V()), 0.56, 1, [30, 30]);
    S.lab('Ovary', L(Fs, 1, 'gon'), 0.56, 1, [36, -10]);
    S.lab('Wolffian ducts regress', () => Fs.G.localToWorld(V(-1.22, 0.3, 0.08)), 0.6, 0.72, [-40, -10]);
    S.lab('Uterine tube', () => Fs.G.localToWorld(mulPts(1, 1)[1]), 0.64, 1, [36, -20]);
    S.lab('Uterus', () => Fs.uterus.getWorldPosition(V()), 0.66, 1, [36, 10]);
    S.lab('Vagina', () => Fs.G.localToWorld(V(0, -1.55, 0.45)), 0.68, 1, [36, 20]);
    S.lab('Gubernaculum', () => Ms.G.localToWorld(V(0.95, -1.9, 0.5)), 0.74, 0.9, [36, 20]);
    S.lab('Testis in the scrotum', L(Ms, -1, 'gon'), 0.86, 1, [-40, 20]);
    let lastKey = '';
    return (t) => {
      const sec = t * D, split = ss(t, 0.36, 0.46), mk = ss(t, 0.42, 0.56), fk = ss(t, 0.58, 0.74), dsc = ss(t, 0.76, 0.9);
      Ms.G.position.x = -2.3 * split; Fs.G.position.x = 2.3 * split;
      Fs.mats.forEach(m => setOp(m, ss(t, 0.34, 0.4)));
      Fs.G.visible = t > 0.34;
      setOp(ys.material, 1 - ss(t, 0.14, 0.2)); pgc.forEach(f => f.update(sec, win(t, 0.02, 0.16)));
      const key = `${mk.toFixed(2)}|${fk.toFixed(2)}|${dsc.toFixed(3)}|${t > 0.34}`;
      for (const sys of [Ms, Fs]) {
        const male = sys.male, kk = male ? mk : fk;
        for (const sd of sys.sides) {
          const { s } = sd;
          const gp = male ? V(s * 0.8, 0.7, 0).lerp(V(s * 0.95, -2.55, 0.62), dsc) : V(s * 0.8, 0.7, 0).lerp(V(s * 1.15, -0.2, 0.15), fk);
          sd.gon.position.copy(gp);
          sd.gon.scale.set(lerp(0.2, male ? 0.26 : 0.22, kk), lerp(0.4, male ? 0.4 : 0.3, kk), lerp(0.2, 0.24, kk));
          sd.gon.material.color.set(mixC(0xf4e1a8, male ? 0xeadfc8 : 0xf3b8c4, kk));
          setOp(sd.meso.material, (1 - ss(t, 0.34, 0.5)) * (male || t > 0.34 ? 1 : 1));
          if (key !== lastKey) {
            const wr = male ? lerp(0.05, 0.065, kk) : 0.05 * (1 - kk);
            const wp = wolPts(s, male ? dsc : 0); wp[0] = male ? gp.clone().add(V(s * 0.12, 0.25, 0.05)) : wp[0];
            reTube(sd.wol, wp, wr, 40);
            const mr = male ? 0.045 * (1 - kk) : lerp(0.045, 0.07, kk);
            reTube(sd.mul, mulPts(s, male ? 0 : fk), mr, 40);
          }
          sd.wol.material.color.set(male ? mixC(WOLF, 0x4f7fd8, kk) : WOLF);
          setOp(sd.wol.material, male ? 1 : 1 - ss(t, 0.62, 0.7)); setOp(sd.mul.material, male ? 1 - ss(t, 0.46, 0.54) : 1);
          const fp = mulPts(s, male ? 0 : fk)[0]; sd.fun.position.copy(fp).add(V(s * 0.06, 0.05, 0)); sd.fun.scale.setScalar(male ? (1 - mk) * 0.6 + 0.001 : lerp(0.6, 1.1, fk)); setOp(sd.fun.material, male ? 1 - ss(t, 0.46, 0.54) : 1);
          sd.epi.visible = male && t > 0.46; sd.epi.position.copy(gp).add(V(s * 0.24, 0.12, 0.05)); sd.epi.scale.setScalar(ss(t, 0.46, 0.54) + 0.001);
          sd.sv.visible = male && t > 0.5; sd.sv.scale.set(0.09, 0.22 * ss(t, 0.5, 0.58) + 0.001, 0.09);
          sd.gub.visible = male && t > 0.72 && t < 0.92;
          if (sd.gub.visible) reTube(sd.gub, [gp.clone().add(V(0, -0.35, 0)), V(s * 0.98, -2.9, 0.65)], 0.03 * (1 - ss(t, 0.86, 0.92)) + 0.002, 8);
        }
        sys.uterus.visible = !male && t > 0.6; sys.uterus.scale.set(0.4 * ss(t, 0.62, 0.74) + 0.001, 0.55 * ss(t, 0.62, 0.74) + 0.001, 0.32 * ss(t, 0.62, 0.74) + 0.001);
        sys.vag.visible = !male && t > 0.64; setOp(sys.vag.material, ss(t, 0.64, 0.72));
        sys.pro.visible = male && t > 0.54; setOp(sys.pro.material, ss(t, 0.54, 0.6));
      }
      lastKey = key;
    };
  },
});

/* ================================================================ player */
let composer = null, gtao = null, ren, scene, cam, ctl, labels, cur = null, upd = null, T = 0, playing = false, speed = 1, raf = 0, last = 0, autoCam = true, showLabels = true, root = null, inited = false;
const S = { t: 0, dur: 40, kick: () => kick() };

function init() {
  if (inited) return; inited = true;
  const cv = $('#aCv');
  ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.0;
  ren.localClippingEnabled = true;
  scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(ren); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const k = new THREE.DirectionalLight(0xffffff, 1.5); k.position.set(3, 4, 5); scene.add(k);
  const f = new THREE.DirectionalLight(0xffe2d0, 0.5); f.position.set(-4, -1, 2); scene.add(f);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x404050, 0.5));
  const rim = new THREE.DirectionalLight(0xcfe0ff, 0.9); rim.position.set(-3, 2.5, -5); scene.add(rim);

  cam = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
  // ambient occlusion gives contact shadows in folds and between structures (skipped on phones and weak GPUs)
  const q = location.search, weak = /hq=0/.test(q) || (!/hq=1/.test(q) && (matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 4) < 4));
  if (!weak) {
    try {
      composer = new EffectComposer(ren); composer.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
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
      composer.addPass(gtao); composer.addPass(new OutputPass());
      // post-processing needs an opaque backdrop: paint the stage's own gradient behind the scene, and follow the theme
      const bg = () => {
        const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
        const light = document.documentElement.dataset.theme === 'light'; x.fillStyle = light ? '#e9ecf1' : '#0e0f12'; x.fillRect(0, 0, 256, 256);
        x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim() || '#1c1d22'; x.fillRect(0, 0, 256, 256);
        const gr = x.createRadialGradient(128, 102, 0, 128, 102, 200); gr.addColorStop(0, 'rgba(255,255,255,.07)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (scene.background) scene.background.dispose(); scene.background = t; kick();
      };
      bg(); new MutationObserver(bg).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch { composer = null; }
  }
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
  $('#aLabels').onclick = () => { showLabels = !showLabels; $('#aLabels').classList.toggle('on', showLabels); kick(); };
  $('#aCam').onclick = () => { autoCam = !autoCam; $('#aCam').classList.toggle('on', autoCam); kick(); };
  $('#aPrevStep').onclick = () => stepJump(-1); $('#aNextStep').onclick = () => stepJump(1);
  $('#aVoice').onclick = () => { VO.on = !VO.on; try { localStorage.setItem('embryo.voice', VO.on ? '1' : '0'); } catch { /* storage blocked */ } voButton(); if (!VO.on) voStop(); else if (playing) { lastStep = -1; kick(); } };
  voButton();
  addEventListener('keydown', (e) => {
    if ($('#anim').hidden || e.target.closest('input,textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') stepJump(1); else if (e.key === 'ArrowLeft') stepJump(-1);
  });
}
function size() {
  const cv = $('#aCv'), r = cv.getBoundingClientRect(); if (!r.width) return;
  ren.setSize(r.width, r.height, false); if (composer) composer.setSize(r.width, r.height); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); kick();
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
    else nt = T + dt * speed / cur.dur;
    T = nt; if (T >= 1) { T = 1; play(false); }
  }
  render();
  if (playing || ctl.update()) kick(); else last = 0;
}
function render() {
  S.t = T; upd(T);
  if (autoCam && cur.view) { const v = cur.view(T); cam.position.set(v[0], v[1], v[2]); ctl.target.set(v[3], v[4], v[5]); cam.lookAt(ctl.target); }
  ctl.update();
  if (composer) composer.render(); else ren.render(scene, cam);
  const r = $('#aCv').getBoundingClientRect();
  labels.update(cam, T, showLabels, r.width, r.height);
  ui();
}
let lastStep = -1;
/* narration: one recorded clip per step; the timeline waits at the end of a step until its clip has finished */
const VO = { on: true, man: null, a: null, k: -1, done: true };
try { VO.on = localStorage.getItem('embryo.voice') !== '0'; } catch { /* storage blocked */ }
fetch('data-embryo/voice/index.json?v=e5').then(r => r.ok ? r.json() : null).then(m => { VO.man = m; }).catch(() => {});
function voStop() { if (VO.a) { VO.a.pause(); VO.a = null; } VO.k = -1; VO.done = true; }
function voPlay(k) {
  voStop();
  if (!VO.on || !VO.man || !VO.man[cur.id]) return;
  const a = new Audio(`data-embryo/voice/${cur.id}-${k}.mp3?v=e5`); a.playbackRate = speed;
  VO.a = a; VO.k = k; VO.done = false;
  a.onended = () => { if (VO.a === a) { VO.done = true; kick(); } };
  a.play().catch(() => { VO.done = true; });
}
function voButton() { const b = $('#aVoice'); if (!b) return; b.classList.toggle('on', VO.on); b.innerHTML = VO.on ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>'; }
function ui() {
  $('#aSeek').value = Math.round(T * 1000);
  const k = stepIndex(); if (k !== lastStep) {
    lastStep = k; const s = cur.steps[k];
    $('#aCapH').textContent = s[1]; $('#aCapP').textContent = s[2]; $('#aCapN').textContent = tr('a_step', k + 1, cur.steps.length);
    for (const [i, b] of [...$('#aSteps').children].entries()) b.classList.toggle('on', i === k);
    if (playing) voPlay(k); else voStop();
  }
  const s = Math.round(T * cur.dur), d = Math.round(cur.dur);
  $('#aTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / ${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;
}
const stepIndex = () => { let k = 0; cur.steps.forEach((s, i) => { if (T >= s[0] - 1e-6) k = i; }); return k; };
function stepJump(d) { const k = cl(stepIndex() + d, 0, cur.steps.length - 1); seek(cur.steps[k][0] + 0.0005); }
function seek(x) { T = cl(x); voStop(); lastStep = -1; kick(); }
function play(on) { playing = on; if (VO.a) { if (on && !VO.done) VO.a.play().catch(() => {}); else if (!on) VO.a.pause(); } if (on && !VO.a && cur) { lastStep = -1; } $('#aPlay').classList.toggle('on', on); $('#aPlay').innerHTML = on ? '<svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>'; last = 0; if (on) kick(); }
function toggle() { if (!playing && T >= 1) T = 0; play(!playing); }

export function openAnim(id, opts = {}) {
  init();
  const a = ANIMS.find(x => x.id === id) || ANIMS[0];
  if (root) { scene.remove(root); root.traverse(o => { if (o.geometry && o.geometry !== SPH && o.geometry !== SPHs && o.geometry !== CYL) o.geometry.dispose(); }); }
  root = new THREE.Group(); scene.add(root);
  labels.clear(); cur = a; S.dur = a.dur; S.root = root; S.lab = (...x) => labels.add(...x);
  upd = a.build(S);
  cam.position.set(a.cam[0], a.cam[1], a.cam[2]); ctl.target.set(a.cam[3], a.cam[4], a.cam[5]); cam.lookAt(ctl.target);
  autoCam = true; $('#aCam').classList.add('on');
  $('#aTitle').textContent = a.title; $('#aCh').textContent = a.ch;
  const bar = $('#aSteps'); bar.innerHTML = '';
  a.steps.forEach((s, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.title = s[1]; b.onclick = () => seek(s[0] + 0.0005); bar.appendChild(b); });
  lastStep = -1; T = opts.t ?? 0; size(); render();
  play(opts.play ?? true);
}
export function stopAnim() { play(false); voStop(); }
export function animLang() { lastStep = -1; if (cur) { $('#aSpeed').textContent = `${speed}×`; kick(); } }
if (typeof window !== 'undefined') window.__anim = { open: openAnim, seek: (x) => { T = x; render(); }, list: () => ANIMS.map(a => a.id), poster: (id) => (ANIMS.find(a => a.id === id) || {}).poster, labels: (on) => { showLabels = on; } };
