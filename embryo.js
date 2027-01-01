/* Embryology atlas: openly licensed images by chapter (Wikimedia Commons; each image keeps its own author and licence),
   plus real 3D embryos (embryo3d.js). Website-only material (data-embryo/): not part of the offline app. */
import { t } from './i18n.js?v=e65';
import { STAGES as CS } from './stages.js?v=e65';
import { start, search as find, chapterHead, homeCard, seen, copyLink, relang, preload } from './plus.js?v=e65';
const where = (d) => dispatchEvent(new CustomEvent('atlas:where', { detail: d })), MK = { tile: (...a) => tile(...a), anim: (...a) => animTile(...a) };
import { structPage, findStructs } from './structs.js?v=e65';
import { ANIMS, openAnim, stopAnim, animLang, show3d, lang3d } from './engine.js?v=e65';

const $ = (s) => document.querySelector(s);
const DIR = 'data-embryo/', VER = 'e22', JV = 'e65b';     // pictures keep their version; texts and names have their own
const esc = (x) => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SECS = ['general', 'systemic', 'models'];
const N3D = CS.reduce((a, s) => a + s.src.length, 0);   // real embryos in 3D
let IDX = null;
const CH = {};                                 // loaded chapter files
/* names stay hidden until the pointer touches a structure; the choice of the reader is kept and is shared by the four atlases */
const allNames = () => { try { return localStorage.getItem('atlas.names') === 'all'; } catch { return false; } }, keepNames = (on) => { try { localStorage.setItem('atlas.names', on ? 'all' : 'hover'); } catch { /* storage blocked */ } };
let mean = null;
const S = { ch: null, i: -1, list: null, on: new Set(), all: false, hover: -1, zoom: 1, px: 0, py: 0, quiz: null, score: [0, 0], q: '', nm: allNames(), test: false, rev: new Set(), nh: -1 };
let cv, g, img = null, spr = null, sprData = null, raf = 0, started = false;

const get = async (f) => { const r = await fetch(`${DIR}${f}?v=${JV}`); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; };
const chap = async (id) => CH[id] || (CH[id] = await (await get(`${id}.json`)).json());
const loadImg = (src) => new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => no(new Error(src)); im.src = src; });

/* ---------------------------------------------------------------- panel */
function buildNav() {
  const box = $('#hNav'); box.innerHTML = '';
  const hb = document.createElement('button'); hb.dataset.c = ''; hb.className = 'home';
  hb.innerHTML = `<span>${esc(t('h_home'))}</span><small>${IDX.chapters.reduce((a, c) => a + c.n, 0)}</small>`;
  hb.onclick = () => { S.q = ''; $('#hSearch').value = ''; home(); };
  box.appendChild(hb);
  const b3 = document.createElement('button'); b3.dataset.c = '3d'; b3.className = 'home';
  b3.innerHTML = `<span>${esc(t('e_3d'))}</span><small>${N3D}</small>`; b3.onclick = () => { S.q = ''; $('#hSearch').value = ''; open3d(); };
  box.appendChild(b3);
  const ba = document.createElement('button'); ba.dataset.c = 'anims'; ba.className = 'home';
  ba.innerHTML = `<span>${esc(t('e_anims'))}</span><small>${ANIMS.length}</small>`; ba.onclick = () => { S.q = ''; $('#hSearch').value = ''; animList(); };
  box.appendChild(ba);
  const bs = document.createElement('button'); bs.dataset.c = 'structs'; bs.className = 'home'; bs.innerHTML = `<span>${esc(t('e_structs'))}</span><small>65</small>`; bs.onclick = () => { S.q = ''; $('#hSearch').value = ''; structs('all'); }; box.appendChild(bs);
  for (const sec of SECS) {
    const cs = IDX.chapters.filter(c => c.sec === sec); if (!cs.length) continue;
    const h = document.createElement('div'); h.className = 'hSec'; h.textContent = t('es_' + sec); box.appendChild(h);
    for (const c of cs) {
      const b = document.createElement('button'); b.dataset.c = c.id;
      b.innerHTML = `<span>${esc(c.name)}</span><small>${c.n}</small>`;
      b.onclick = () => { S.q = ''; $('#hSearch').value = ''; gallery(c.id); };
      box.appendChild(b);
    }
  }
}
const TOP = [['#goHome', 'home'], ['#go3d', '3d'], ['#goAn', 'anims']];
function wireTop() {
  const N = [IDX.chapters.reduce((a, c) => a + c.n, 0), N3D, ANIMS.length], f = [home, () => open3d(), animList];
  TOP.forEach(([id], j) => { $(id).querySelector('i').textContent = N[j]; $(id).onclick = () => { S.q = ''; $('#hSearch').value = ''; f[j](); }; });
}
function markNav() {
  const cur = S.q ? '' : S.ch || 'home';
  for (const [id, v] of TOP) $(id).classList.toggle('on', cur === v);
  for (const b of $('#hNav').querySelectorAll('button')) b.classList.toggle('on', b.dataset.c === (S.ch || ''));
}

/* ---------------------------------------------------------------- gallery */
const thumbStyle = (cid, n) => {
  const T = IDX.thumb, x = (n % T.cols) * T.w, y = Math.floor(n / T.cols) * T.h;
  return `background-image:url(${DIR}thumb/${cid}.webp?v=${JV});background-position:-${x}px -${y}px`;
};
function tile(cid, n, title, sub) {
  const d = document.createElement('button'); d.className = 'hTile';
  if (IDX.chapters.find(c => c.id === cid).ids[n] && seen('i', IDX.chapters.find(c => c.id === cid).ids[n])) d.classList.add('done');
  d.innerHTML = `<i style="${thumbStyle(cid, n)}"></i><span>${esc(title)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}`;
  d.onclick = () => openImage(cid, n);
  return d;
}
function gallery(cid) {
  S.ch = cid; S.i = -1; markNav(); stopQuiz(true);
  const c = IDX.chapters.find(x => x.id === cid);
  $('#hViewer').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hGal').hidden = false; $('#hLabsBox').hidden = true;
  const g = $('#hGal'); g.innerHTML = `<header><small>${esc(t('es_' + c.sec))}</small><h2>${esc(c.name)}</h2><p>${esc(t('h_count', c.n))}</p></header>`;
  for (const tp of c.topics) {
    if (c.topics.length > 1 || tp.name !== c.name) { const h = document.createElement('h3'); h.textContent = tp.name; g.appendChild(h); }
    let grid = null, sub = null;
    for (const n of tp.items) {
      const sb = c.subs[n] || '';
      if (!grid || sb !== sub) {
        sub = sb;
        if (sb) { const h4 = document.createElement('h4'); h4.textContent = sb; g.appendChild(h4); }
        grid = document.createElement('div'); grid.className = 'hGrid'; g.appendChild(grid);
      }
      grid.appendChild(tile(cid, n, c.titles[n]));
    }
  }
  g.scrollTop = 0; where(`chapter=${cid}`); chapterHead(c, ANIMS, MK);
}
function home() {
  S.ch = null; S.i = -1; markNav(); stopQuiz(true);
  $('#hViewer').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hGal').hidden = false; $('#hLabsBox').hidden = true;
  const g = $('#hGal'), total = IDX.chapters.reduce((a, c) => a + c.n, 0);
  g.innerHTML = `<header class="hero"><small>${esc(t('embryo'))}</small><h2>${esc(t('brand_embryo'))}</h2><p>${esc(t('e_intro', total, IDX.chapters.length))}</p></header>`;
  animCards(g);
  const h3d = document.createElement('h3'); h3d.textContent = t('e_3d'); g.appendChild(h3d);
  const g3 = document.createElement('div'); g3.className = 'hGrid big';
  const c3 = document.createElement('button'); c3.className = 'hTile e3dTile';
  c3.innerHTML = `<i style="background-image:url(${DIR}3d/cover2.webp?v=${JV});background-size:cover;background-position:center"></i><span>${esc(t('e_3d'))}</span><small>${esc(t('e_3d_sub'))}</small>`;
  c3.onclick = () => open3d(); g3.appendChild(c3); g.appendChild(g3);
  for (const sec of SECS) {
    const cs = IDX.chapters.filter(c => c.sec === sec); if (!cs.length) continue;
    const h = document.createElement('h3'); h.textContent = t('es_' + sec); g.appendChild(h);
    const grid = document.createElement('div'); grid.className = 'hGrid big';
    for (const c of cs) {
      const d = document.createElement('button'); d.className = 'hTile';
      const T = IDX.thumb, k = IDX.chapters.indexOf(c); d.innerHTML = `<i style="background-image:url(${DIR}thumb/covers.webp?v=${JV});background-position:-${(k % 4) * T.w}px -${(k >> 2) * T.h}px"></i><span>${esc(c.name)}</span><small>${esc(t('h_count', c.n))}</small>`;
      d.onclick = () => gallery(c.id); grid.appendChild(d);
    }
    g.appendChild(grid);
  }
  g.scrollTop = 0; where(''); homeCard(IDX, ANIMS);
}
function open3d(cs, opt) {
  S.ch = '3d'; S.i = -1; markNav(); stopQuiz(true);
  $('#hGal').hidden = true; $('#hViewer').hidden = true; $('#hLabsBox').hidden = true; hideAnim(); $('#e3d').hidden = false;
  return new Promise(r => requestAnimationFrame(() => setTimeout(r))).then(() => show3d(cs, opt)).catch((e) => console.error(e));
}
function hideAnim() { if (!$('#anim').hidden) { stopAnim(); $('#anim').hidden = true; } }
function animTile(a, step) {
  const d = document.createElement('button'); d.className = `hTile aTile${seen('a', a.id) ? ' done' : ''}`;
  d.innerHTML = `<i style="background-image:url(${DIR}anim/${a.id}.webp?v=${VER});background-size:cover;background-position:center"></i><b class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></b><span>${esc(a.title)}</span><small>${esc(a.sys || a.ch)}</small>`;
  d.onclick = () => showAnim(a.id, step); return d;
}
function animCards(g, all) {
  if (all) {
    g.insertAdjacentHTML('beforeend', `<p class="hint">${esc(t('e_anim_note'))}</p>`);
    const groups = new Map(); for (const a of ANIMS) { const k = a.sys || a.ch; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(a); }
    for (const [k, list] of groups) {
      const h = document.createElement('h3'); h.textContent = `${k} · ${list.length}`; g.appendChild(h);
      const grid = document.createElement('div'); grid.className = 'hGrid big aGrid'; list.forEach(a => grid.appendChild(animTile(a))); g.appendChild(grid);
    }
    return;
  }
  const h = document.createElement('h3'); h.textContent = t('e_anims'); g.appendChild(h);
  const grid = document.createElement('div'); grid.className = 'hGrid big aGrid';
  ANIMS.slice(0, 8).forEach(a => grid.appendChild(animTile(a)));
  if (ANIMS.length > 8) { const b = document.createElement('button'); b.className = 'hTile aTile aMore'; b.innerHTML = `<span>${esc(t('e_anims'))} · ${ANIMS.length} →</span>`; b.onclick = () => animList(); grid.appendChild(b); }
  g.appendChild(grid);
}
function animList() {
  S.ch = 'anims'; S.i = -1; markNav();
  $('#hViewer').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hGal').hidden = false; $('#hLabsBox').hidden = true;
  const g = $('#hGal'); g.innerHTML = `<header><small>${esc(t('embryo'))}</small><h2>${esc(t('e_anims'))}</h2><p>${esc(t('e_anims_sub', ANIMS.length))}</p></header>`;
  animCards(g, true); g.scrollTop = 0; where('anim=all');
}
function structs(id) {
  S.ch = 'structs'; S.i = -1; markNav(); stopQuiz(true);
  $('#hViewer').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hGal').hidden = false; $('#hLabsBox').hidden = true;
  const g = $('#hGal'); g.innerHTML = '<header></header>'; g.scrollTop = 0; where(`structure=${id}`); S.st = id;
  return structPage(id, g, { open3d }, IDX, ANIMS, MK).catch(e => console.error(e));
}
addEventListener('atlas:struct', (e) => { S.q = ''; $('#hSearch').value = ''; structs(e.detail); });
function showAnim(id, step, play) {
  S.ch = 'anims'; S.i = -1; markNav();
  $('#hGal').hidden = true; $('#hViewer').hidden = true; $('#e3d').hidden = true; $('#hLabsBox').hidden = true; $('#anim').hidden = false; where(`anim=${id}${step ? `&step=${step + 1}` : ''}`);
  return new Promise(r => requestAnimationFrame(() => setTimeout(r))).then(() => openAnim(id, { step, play }));   // the page answers the touch first, then the scene is built
}
function search(q) {
  S.q = q.trim().toLowerCase();
  if (!S.q) { S.ch === '3d' ? open3d() : S.ch === 'anims' ? animList() : S.ch === 'structs' ? structs(S.st || 'all') : S.ch ? gallery(S.ch) : home(); return; }
  $('#hViewer').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hGal').hidden = false; $('#hLabsBox').hidden = true; S.i = -1; markNav();
  find(S.q, IDX, ANIMS, MK);
}

/* ---------------------------------------------------------------- viewer */
async function openImage(cid, n, keepQuiz) {
  if (!keepQuiz) stopQuiz(true);
  const C = await chap(cid), it = C.items[n];
  S.ch = cid; S.i = n; S.on.clear(); S.hover = -1; S.rev.clear(); S.nh = -1; markNav(); nameBar(it);
  $('#hGal').hidden = true; $('#e3d').hidden = true; hideAnim(); $('#hViewer').hidden = false; $('#hBusy').hidden = false;
  const c = IDX.chapters.find(x => x.id === cid);
  $('#hTitle').innerHTML = `<small>${esc(c.name)}${it.topic && it.topic !== c.name ? ' › ' + esc(it.topic) : ''}${it.sub ? ' › ' + esc(it.sub) : ''}</small><b>${esc(it.t)}</b>`;
  $('#hPos').textContent = `${n + 1} / ${C.items.length}`; if (!S.quiz) where(`image=${it.id}`); cv.setAttribute('aria-label', `${it.t}. ${it.desc}`);
  $('#hDesc').innerHTML = `<p>${esc(it.desc)}</p><small>${esc(t('e_by'))} ${esc(it.by || '—')} · ${it.licUrl ? `<a href="${esc(it.licUrl)}" target="_blank" rel="noopener">${esc(it.lic)}</a>` : esc(it.lic)}${it.mod ? ' · ' + esc(t('e_adapted')) : ''} · <a href="${esc(it.link)}" target="_blank" rel="noopener">${esc(t('e_source'))}</a></small>`;
  labelsPanel(it);
  try {
    const [im, sp] = await Promise.all([loadImg(`${DIR}img/${it.id}.webp?v=${VER}`), it.labels.length ? loadImg(`${DIR}lab/${it.id}.webp?v=${VER}`) : null]);
    if (S.ch !== cid || S.i !== n) return;
    img = im; spr = sp; sprData = null;
    if (sp) { const o = document.createElement('canvas'); o.width = sp.width; o.height = sp.height; const og = o.getContext('2d', { willReadFrequently: true }); og.drawImage(sp, 0, 0); sprData = og.getImageData(0, 0, o.width, o.height).data; }
    fit(); draw();
  } finally { $('#hBusy').hidden = true; }
  // warm the cache for the next image
  const nx = C.items[n + 1]; if (nx) { new Image().src = `${DIR}img/${nx.id}.webp?v=${VER}`; }
}
function labelsPanel(it) {
  $('#hLabsBox').hidden = !it.labels.length;
  const ul = $('#hLabs'); ul.innerHTML = '';
  it.labels.forEach((L, k) => {
    const li = document.createElement('li'); li.dataset.k = k; li.style.paddingInlineStart = `${10 + L.l * 14}px`;
    li.textContent = L.t;
    li.onclick = () => { if (S.quiz) return; S.on.has(k) ? S.on.delete(k) : S.on.add(k); paintList(); draw(); };
    li.onmouseenter = () => { if (S.quiz) return; S.hover = k; draw(); };
    li.onmouseleave = () => { S.hover = -1; draw(); };
    ul.appendChild(li);
  });
  paintList();
}
function paintList() { for (const li of $('#hLabs').children) li.classList.toggle('on', S.all || S.on.has(+li.dataset.k)); }
function step(d) {
  if (S.i < 0) return;
  const n = IDX.chapters.find(c => c.id === S.ch).n, k = S.i + d;
  if (k >= 0 && k < n) openImage(S.ch, k);
}

/* drawing, zoom and pan */
function fit() {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
  S.zoom = 1; S.px = 0; S.py = 0;
}
function base() {
  const it = CH[S.ch] && CH[S.ch].items[S.i], n = it && namesOn(it) ? 2 * (nameW() + 12 * dprOf()) : 0;
  const s = Math.min((cv.width - n) / img.width, (cv.height - inset()) / img.height) * S.zoom;
  return { s, x: (cv.width - img.width * s) / 2 + S.px, y: (cv.height + inset() - img.height * s) / 2 + S.py };
}
function draw() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    if (!img || !cv) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    const B = base(); g.imageSmoothingQuality = 'high';
    g.drawImage(img, B.x, B.y, img.width * B.s, img.height * B.s);
    const it = CH[S.ch] && CH[S.ch].items[S.i]; if (it) overlay(it, B); if (!spr || !it) return;
    const show = (k) => S.all || S.on.has(k) || S.hover === k || (S.quiz && S.quiz.k === k);
    it.labels.forEach((L, k) => {
      if (!show(k)) return;
      g.globalAlpha = S.hover === k && !S.on.has(k) && !S.all ? 0.85 : 1;
      g.drawImage(spr, L.sx, L.sy, L.sw, L.sh, B.x + L.x * B.s, B.y + L.y * B.s, L.w * B.s, L.h * B.s);
    });
    g.globalAlpha = 1;
  });
}
/* names of the structures: points inside the picture with the names at its sides; in the self-test the names
   (also the printed ones, whose places are known) are covered until they are touched */
const small = () => innerWidth < 761 || innerHeight < 481, inset = () => { const it = CH[S.ch] && CH[S.ch].items[S.i]; return small() && it && (it.pts || it.hid) ? 38 * dprOf() : 0; };
const dprOf = () => cv.width / (cv.getBoundingClientRect().width || 1);
const nameW = () => { const d = dprOf(), W = cv.width / d; return d * (W < 480 ? 82 : W < 760 ? 112 : 158); };
const namesOn = (it) => !!it.pts && S.nm && !S.test;
function nameBar(it) {
  $('#hNames').hidden = !it.pts && !it.hid; $('#hTest').hidden = !it.pts && !it.hid;
  $('#hDesc').classList.toggle('veil', S.test);
  $('#hNames').classList.toggle('on', S.nm && !S.test); $('#hTest').classList.toggle('on', S.test);
}
function wrapName(s, w) {
  const out = []; let l = '';
  for (const q of s.split(' ')) { const m = l ? `${l} ${q}` : q; if (l && g.measureText(m).width > w) { out.push(l); l = q; } else l = m; }
  out.push(l); return out;
}
function plate(x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
const pt = (p, B) => [B.x + p[1] / 1000 * img.width * B.s, B.y + p[2] / 1000 * img.height * B.s];
function dot(x, y, d, on) { g.beginPath(); g.arc(x, y, (on ? 5 : 3.6) * d, 0, 7); g.fillStyle = on ? '#ffe9a8' : '#e4b45c'; g.fill(); g.lineWidth = 1.4 * d; g.strokeStyle = '#17181b'; g.stroke(); }
function tag(t, x, y, d, W) {                       // a name beside its own point
  g.font = `650 ${12.5 * d}px system-ui,sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left';
  const w = g.measureText(t).width + 12 * d, l = x + 9 * d + w > W ? x - 9 * d - w : x + 9 * d;
  plate(Math.max(0, l), y - 11 * d, w, 22 * d, 6 * d); g.fillStyle = 'rgba(20,21,25,.92)'; g.fill(); g.fillStyle = '#ffe2a6'; g.fillText(t, Math.max(0, l) + 6 * d, y + 0.5 * d);
}
function overlay(it, B) {
  const d = dprOf(), W = cv.width, H = cv.height;
  if (S.test && it.hid) {
    g.font = `800 ${12 * d}px system-ui,sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'center';
    it.hid.forEach((b, k) => {
      if (S.rev.has(k)) return;
      const x = B.x + b[0] / 1000 * img.width * B.s, y = B.y + b[1] / 1000 * img.height * B.s, w = (b[2] - b[0]) / 1000 * img.width * B.s, h = (b[3] - b[1]) / 1000 * img.height * B.s;
      plate(x, y, w, h, Math.min(5 * d, h / 3)); g.fillStyle = S.nh === k ? '#e4c07e' : '#c9974a'; g.fill(); g.lineWidth = d; g.strokeStyle = '#5b3d0d'; g.stroke();
      if (h > 9 * d) { g.fillStyle = '#2a1d07'; g.fillText('?', x + w / 2, y + h / 2 + 0.5 * d); }
    });
  }
  const cover = !S.test && !S.nm && !!it.hid;
  if (cover) { g.font = `800 ${11 * d}px system-ui,sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'center'; mean ||= document.createElement('canvas'); mean.width = mean.height = 1; const m = mean.getContext('2d', { willReadFrequently: true });
    it.hid.forEach((b, k) => { if (S.nh === k || S.rev.has(k)) return; const sx = b[0] / 1000 * img.width, sy = b[1] / 1000 * img.height, sw = (b[2] - b[0]) / 1000 * img.width, sh = (b[3] - b[1]) / 1000 * img.height, x = B.x + sx * B.s, y = B.y + sy * B.s, w = sw * B.s, h = sh * B.s; if (sw < 1 || sh < 1) return; const q = Math.max(4, sh * 0.5); m.drawImage(img, Math.max(0, sx - q), Math.max(0, sy - q), sw + 2 * q, sh + 2 * q, 0, 0, 1, 1); const c = m.getImageData(0, 0, 1, 1).data;
      g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, Math.min(5 * d, h / 3)); else g.rect(x, y, w, h); g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; g.fill(); g.lineWidth = d; g.strokeStyle = 'rgba(201,151,74,.95)'; g.stroke(); if (h > 8 * d) { g.fillStyle = (c[0] + c[1] + c[2]) > 380 ? 'rgba(40,30,10,.75)' : 'rgba(255,240,205,.85)'; g.fillText('?', x + w / 2, y + h / 2 + 0.5 * d); } }); }
  if (!it.pts) return;
  if (S.test) {
    it.pts.forEach((p, k) => { const [x, y] = pt(p, B); if (S.rev.has(k)) return; g.beginPath(); g.arc(x, y, 9 * d, 0, 7); g.fillStyle = S.nh === k ? '#ffe2a6' : '#e4b45c'; g.fill(); g.lineWidth = 1.5 * d; g.strokeStyle = '#17181b'; g.stroke(); g.font = `800 ${11.5 * d}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a1d07'; g.fillText('?', x, y + 0.5 * d); });
    it.pts.forEach((p, k) => { if (!S.rev.has(k)) return; const [x, y] = pt(p, B); dot(x, y, d, true); tag(p[0], x, y, d, W); });
    return;
  }
  if (!S.nm) { it.pts.forEach((p, k) => { if (k !== S.nh) { const [x, y] = pt(p, B); dot(x, y, d, false); } }); if (S.nh >= 0 && it.pts[S.nh]) { const [x, y] = pt(it.pts[S.nh], B); dot(x, y, d, true); tag(it.pts[S.nh][0], x, y, d, W); } return; }
  const free0 = B.x + img.width * B.s + 8 * d + nameW() < W - 60 * d, tiny = W / d < 760, land = innerHeight < 481, nw = nameW(), lh = (tiny ? 11.5 : 13.5) * d, iw = img.width * B.s; g.font = `650 ${(tiny ? 10 : 12) * d}px system-ui,sans-serif`;
  const top = [(small() ? 42 : 6) * d, (land || free0 ? 6 : 96) * d], bots = [H - 6 * d, H - (land ? 92 : 6) * d], mid = Math.max(nw, Math.min(W - nw, B.x + iw / 2)), side = [[], []], use = [0, 0];
  const I = it.pts.map((p, k) => { const [x, y] = pt(p, B), L = wrapName(p[0], nw); return { k, x, y, L, h: L.length * lh + 4 * d }; }).filter(i => i.x > 2 && i.y > 2 && i.x < W - 2 && i.y < H - 2);
  for (const i of I.sort((a, b) => Math.abs(b.x - mid) - Math.abs(a.x - mid))) {
    let q = i.x < mid ? 0 : 1; const o = 1 - q, near = Math.abs(i.x - mid) < iw * 0.12;
    if (use[q] + i.h > bots[q] - top[q] || (near && use[q] > use[o] + 2 * i.h)) q = o;
    if (use[q] + i.h > bots[q] - top[q]) continue; use[q] += i.h; side[q].push(i);
  }
  cv.dataset.names = `${side[0].length + side[1].length}/${it.pts.length}`;
  const col = [Math.max(nw + 4 * d, Math.min(B.x - 8 * d, mid)), Math.min(W - nw - 4 * d, Math.max(B.x + iw + 8 * d, mid))], light = document.documentElement.dataset.theme === 'light';
  g.textBaseline = 'middle';
  for (let q = 0; q < 2; q++) {
    const Z = side[q].sort((a, b) => a.y - b.y), s = q ? 1 : -1;
    let y = top[q]; for (const i of Z) { i.t = Math.max(y, i.y - i.h / 2); y = i.t + i.h; }
    y = bots[q]; for (let j = Z.length - 1; j >= 0; j--) { Z[j].t = Math.min(Z[j].t, y - Z[j].h); y = Z[j].t; }
    for (const i of Z) {
      const c = i.t + i.h / 2, on = S.nh === i.k, line = () => { g.beginPath(); g.moveTo(col[q] - s * 2 * d, c); g.lineTo(col[q] - s * 9 * d, c); g.lineTo(i.x, i.y); g.stroke(); };
      g.lineWidth = (on ? 4 : 3) * d; g.strokeStyle = 'rgba(15,16,19,.6)'; line(); g.lineWidth = (on ? 2 : 1.1) * d; g.strokeStyle = on ? '#ffe2a6' : '#f0d8a4'; line();
    }
    for (const i of Z) {
      const on = S.nh === i.k, tw = Math.max(...i.L.map(l => g.measureText(l).width)); dot(i.x, i.y, d, on);
      plate(q ? col[q] : col[q] - tw - 8 * d, i.t + d, tw + 8 * d, i.h - 2 * d, 4 * d); g.fillStyle = on ? '#5a4214' : light ? 'rgba(255,253,247,.94)' : 'rgba(20,21,25,.86)'; g.fill();
      g.textAlign = q ? 'left' : 'right'; g.fillStyle = on ? '#ffe9a8' : light ? '#26231c' : '#eef0f3';
      i.L.forEach((l, j) => g.fillText(l, col[q] + s * 4 * d, i.t + 2 * d + lh * (j + 0.5)));
    }
  }
}
function nearName(ev, r) {                           // point or cover under the pointer
  const it = CH[S.ch] && CH[S.ch].items[S.i]; if (!it || !img) return -1;
  const b = cv.getBoundingClientRect(), d = cv.width / b.width, x = (ev.clientX - b.left) * d, y = (ev.clientY - b.top) * d, B = base();
  if (it.pts) { let best = -1, m = (r * d) ** 2; it.pts.forEach((p, k) => { const [u, v] = pt(p, B), q = (u - x) ** 2 + (v - y) ** 2; if (q < m) { m = q; best = k; } }); return best; }
  if (it.hid && (S.test || !S.nm)) { const u = (x - B.x) / (img.width * B.s) * 1000, v = (y - B.y) / (img.height * B.s) * 1000, e = 5; return it.hid.findIndex((q, k) => !S.rev.has(k) && u > q[0] - e && u < q[2] + e && v > q[1] - e && v < q[3] + e); }
  return -1;
}
function hit(ev, wide) {   // which label's arrow or outline is under the pointer; hidden ones answer too, from a little further away
  if (!sprData || S.quiz) return -1;
  const it = CH[S.ch].items[S.i], r = cv.getBoundingClientRect(), dpr = cv.width / r.width, B = base();
  const ix = ((ev.clientX - r.left) * dpr - B.x) / B.s, iy = ((ev.clientY - r.top) * dpr - B.y) / B.s;
  for (let k = it.labels.length - 1; k >= 0; k--) {
    const L = it.labels[k], sw0 = S.all || S.on.has(k); if (wide ? sw0 || L.m : !sw0) continue; const R = wide ? 8 * dpr / B.s : 3, st = wide ? R / 2 : 3; if (ix < L.x - R || iy < L.y - R || ix > L.x + L.w + R || iy > L.y + L.h + R) continue;
    for (let dy = -R; dy <= R; dy += st) for (let dx = -R; dx <= R; dx += st) {
      const x = Math.round((ix + dx - L.x) * L.sw / L.w), y = Math.round((iy + dy - L.y) * L.sh / L.h);
      if (x < 0 || y < 0 || x >= L.sw || y >= L.sh) continue;
      if (sprData[((L.sy + y) * spr.width + L.sx + x) * 4 + 3] > 60) return k;
    }
  }
  return -1;
}
function wire() {
  cv = $('#hCv'); g = cv.getContext('2d');
  const pts = new Map(); let drag = null, pinch = null, far = 0;
  $('#hNames').onclick = () => { if (S.test) { S.test = false; S.nm = true; } else S.nm = !S.nm; keepNames(S.nm); S.nh = -1; S.rev.clear(); nameBar(CH[S.ch].items[S.i]); draw(); };
  $('#hTest').onclick = () => { S.test = !S.test; S.nh = -1; S.rev.clear(); nameBar(CH[S.ch].items[S.i]); draw(); };
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); far = pts.size > 1 ? 99 : 0; if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, px: S.px, py: S.py }; else { drag = null; const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: S.zoom }; } });
  cv.addEventListener('pointermove', (e) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, e);
    const dpr = cv.width / cv.getBoundingClientRect().width;
    if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; S.zoom = Math.max(1, Math.min(12, pinch.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.d)); draw(); return; }
    if (drag) { far = Math.max(far, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); if (far < 4) return; S.px = drag.px + (e.clientX - drag.x) * dpr; S.py = drag.py + (e.clientY - drag.y) * dpr; cv.style.cursor = 'grabbing'; draw(); return; }
    const nk = nearName(e, 13); if (nk !== S.nh) { S.nh = nk; draw(); }
    if (nk >= 0) { $('#hTip').hidden = true; cv.style.cursor = 'pointer'; return; }
    let k = hit(e); const tip = $('#hTip'); { const h = k < 0 && !S.quiz ? hit(e, true) : -1; if (h !== S.hover) { S.hover = h; draw(); } if (k < 0) k = h; }
    if (k >= 0) { const L = CH[S.ch].items[S.i].labels[k]; tip.textContent = L.t; tip.hidden = false; const r = $('#histoView').getBoundingClientRect(); tip.style.left = `${e.clientX - r.left + 14}px`; tip.style.top = `${e.clientY - r.top + 14}px`; cv.style.cursor = 'help'; }
    else { tip.hidden = true; cv.style.cursor = 'grab'; }
  });
  const up = (e) => {
    if (e.type === 'pointerup' && drag && far < 5) { const k = nearName(e, e.pointerType === 'mouse' ? 14 : 22); if (S.test) { if (k >= 0) S.rev.add(k); } else if (e.pointerType !== 'mouse') S.nh = k; draw(); } pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) { drag = null; cv.style.cursor = 'grab'; } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', (e) => {
    e.preventDefault(); if (!img) return;
    const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, mx = (e.clientX - r.left) * dpr, my = (e.clientY - r.top) * dpr;
    const B0 = base(), ix = (mx - B0.x) / B0.s, iy = (my - B0.y) / B0.s;
    S.zoom = Math.max(1, Math.min(12, S.zoom * Math.exp(-e.deltaY * 0.0015)));
    const B1 = base(); S.px += mx - (B1.x + ix * B1.s); S.py += my - (B1.y + iy * B1.s);
    if (S.zoom === 1) { S.px = 0; S.py = 0; }
    draw();
  }, { passive: false });
  cv.addEventListener('dblclick', () => { S.zoom = 1; S.px = 0; S.py = 0; draw(); });
  new ResizeObserver(() => { if (img && !$('#hViewer').hidden) { const z = S.zoom, x = S.px, y = S.py; fit(); S.zoom = z; S.px = x; S.py = y; draw(); } }).observe(cv);
  $('#hBack').onclick = () => S.q ? search(S.q) : (S.ch && S.ch !== '3d' && S.ch !== 'anims') ? gallery(S.ch) : home();
  $('#hPrev').onclick = () => step(-1); $('#hNext').onclick = () => step(1);
  $('#hZin').onclick = () => { S.zoom = Math.min(12, S.zoom * 1.4); draw(); };
  $('#hZout').onclick = () => { S.zoom = Math.max(1, S.zoom / 1.4); if (S.zoom === 1) { S.px = S.py = 0; } draw(); };
  $('#hAll').onchange = (e) => { S.all = e.target.checked; paintList(); draw(); };
  $('#hClear').onclick = () => { S.on.clear(); S.all = false; $('#hAll').checked = false; paintList(); draw(); };
  let wait = 0; $('#hSearch').oninput = (e) => { clearTimeout(wait); const v = e.target.value; wait = setTimeout(() => search(v), 140); };
  $('#hLink').onclick = (e) => copyLink(e.currentTarget); $('#aLink').onclick = (e) => copyLink(e.currentTarget);
  $('#aBack').onclick = () => animList();
  $('#e3dBack').onclick = () => home();
  document.addEventListener('keydown', (e) => {
    if ($('#histoView').hidden || e.target.matches('input,textarea,select')) return;
    if (e.key === 'ArrowRight') step(document.dir === 'rtl' ? -1 : 1);
    else if (e.key === 'ArrowLeft') step(document.dir === 'rtl' ? 1 : -1);
    else if (e.key === 'Escape' && !$('#hViewer').hidden) $('#hBack').click();
  });
}

/* ---------------------------------------------------------------- quiz: name the highlighted structure */
async function startQuiz() {
  S.quiz = { k: -1 }; S.score = [0, 0]; $('#hQuiz').textContent = t('h_quiz_stop'); await nextQ();
}
function stopQuiz(silent) {
  if (!S.quiz) return; S.quiz = null; $('#hQ').innerHTML = ''; $('#hQuiz').textContent = t('h_quiz');
  $('#hLabs').classList.remove('hide');
  if (!silent) draw();
}
async function nextQ() {
  const pool = IDX.chapters.filter(c => !S.ch || c.id === S.ch);
  const c = pool[Math.floor(Math.random() * pool.length)], C = await chap(c.id);
  const cand = C.items.map((it, n) => [it, n]).filter(([it]) => it.labels.length >= 2);
  if (!cand.length) return;
  const [it, n] = cand[Math.floor(Math.random() * cand.length)];
  const k = Math.floor(Math.random() * it.labels.length), ans = it.labels[k].t;
  const names = [...new Set(C.items.flatMap(x => x.labels.map(l => l.t)))].filter(x => x.toLowerCase() !== ans.toLowerCase());
  const opts = [ans]; while (opts.length < 4 && names.length) opts.push(names.splice(Math.floor(Math.random() * names.length), 1)[0]);
  opts.sort(() => Math.random() - 0.5);
  S.quiz = { k: -1, ans, done: false };
  await openImage(c.id, n, true);
  S.quiz.k = k; S.on.clear(); S.all = false; $('#hAll').checked = false; $('#hLabs').classList.add('hide'); draw();
  const box = $('#hQ'); box.innerHTML = `<p class="qh">${esc(t('h_which'))}</p><div class="qopts"></div><p class="qfb"></p>`;
  for (const o of opts) {
    const b = document.createElement('button'); b.textContent = o;
    b.onclick = () => {
      if (S.quiz.done) return; S.quiz.done = true; S.score[1]++;
      const ok = o === ans; if (ok) S.score[0]++;
      for (const x of box.querySelectorAll('.qopts button')) { x.disabled = true; if (x.textContent === ans) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); }
      box.querySelector('.qfb').textContent = `${ok ? t('correct') : t('qb_wrong', ans)} · ${t('score', `${S.score[0]}/${S.score[1]}`)}`;
      $('#hLabs').classList.remove('hide');
      const nb = document.createElement('button'); nb.className = 'gold'; nb.textContent = t('next'); nb.onclick = nextQ; box.appendChild(nb);
    };
    box.querySelector('.qopts').appendChild(b);
  }
}

/* ---------------------------------------------------------------- entry points */
export async function openEmbryo() {
  if (location.protocol === 'app:') return;   // website only
  if (!started) { started = true; wire(); }
  if (!IDX) { $('#hBusy').hidden = false; [IDX] = await Promise.all([get('index.json').then(r => r.json()), preload()]); $('#hBusy').hidden = true; buildNav(); wireTop();
    const go = { IDX: () => IDX, home, gallery, openImage, open3d, animList, showAnim, structs, findStructs }; if (location.hash.length < 2 || location.hash.startsWith('#lecture')) { const h = location.hash; home(); if (h && location.hash !== h) history.replaceState(null, '', h); } if (!await start(go) && location.hash.length > 1) home(); }
  else if (S.i >= 0 && img) { fit(); draw(); }
}
export function embryoLang() {
  if (!IDX) return;
  buildNav(); markNav();
  if (!$('#anim').hidden) { animLang(); relang(); return; }
  if (S.ch === '3d') { lang3d(); return; }
  if (S.ch === 'anims') { animList(); return; }
  if (S.ch === '3d') open3d(); else if (S.i >= 0) openImage(S.ch, S.i, !!S.quiz); else if (S.q) search(S.q); else if (S.ch === 'structs') structs(S.st || 'all'); else if (S.ch) gallery(S.ch); else home();
}
