/* Embryology animations: original 3D animations drawn in code with three.js (no outside images or models,
   except the growth series, which reuses the NIH 3D Carnegie embryos of embryo3d.js).
   Each animation runs on a 0-1 timeline with captioned steps and labels that follow the structures. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { t as tr } from './i18n.js?v=e3';
import { STAGES, loadStage } from './embryo3d.js?v=e3';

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
function M(color, o = {}) {
  const op = o.op ?? 1;
  const m = new THREE.MeshPhysicalMaterial({
    color, roughness: o.rough ?? 0.5, metalness: 0, clearcoat: o.coat ?? 0.25, clearcoatRoughness: 0.45,
    sheen: o.sheen ?? 0.45, sheenColor: 0xffffff, sheenRoughness: 0.6,
    transparent: op < 1 || !!o.fade, opacity: op, depthWrite: op >= 1 && !o.fade,
    side: o.side ?? THREE.FrontSide, vertexColors: !!o.vc, emissive: o.em ?? 0x000000, emissiveIntensity: o.emI ?? 0,
  });
  m.userData.op = op;
  if (o.clip) m.clippingPlanes = o.clip;
  return m;
}
const setOp = (mat, k) => { mat.opacity = (mat.userData.op ?? 1) * k; mat.visible = k > 0.003; };
const SPH = new THREE.SphereGeometry(1, 40, 28), SPHs = new THREE.SphereGeometry(1, 16, 12);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14, 1).translate(0, 0.5, 0);
const UP = V(0, 1, 0);

function ball(r, mat, p = V()) { const m = new THREE.Mesh(SPH, mat); m.scale.setScalar(r); m.position.copy(p); return m; }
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

/* ================================================================ player */
let ren, scene, cam, ctl, labels, cur = null, upd = null, T = 0, playing = false, speed = 1, raf = 0, last = 0, autoCam = true, showLabels = true, root = null, inited = false;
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
  cam = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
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
  ren.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); kick();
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
  ren.render(scene, cam);
  const r = $('#aCv').getBoundingClientRect();
  labels.update(cam, T, showLabels, r.width, r.height);
  ui();
}
let lastStep = -1;
/* narration: one recorded clip per step; the timeline waits at the end of a step until its clip has finished */
const VO = { on: true, man: null, a: null, k: -1, done: true };
try { VO.on = localStorage.getItem('embryo.voice') !== '0'; } catch { /* storage blocked */ }
fetch('data-embryo/voice/index.json?v=e3').then(r => r.ok ? r.json() : null).then(m => { VO.man = m; }).catch(() => {});
function voStop() { if (VO.a) { VO.a.pause(); VO.a = null; } VO.k = -1; VO.done = true; }
function voPlay(k) {
  voStop();
  if (!VO.on || !VO.man || !VO.man[cur.id]) return;
  const a = new Audio(`data-embryo/voice/${cur.id}-${k}.mp3?v=e3`); a.playbackRate = speed;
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
