/* Virtual Embryology Atlas: one identifier for a structure in the four atlases. Address: #structure=liver, the list: #structure=all.
   Data: data-embryo/structures.json (S structures with their places in the sister atlases, I images, A animations). */
import { lang } from './i18n.js?v=e60';
import { STAGES } from './stages.js?v=e60';

const V = 'e60', $ = (s) => document.querySelector(s), ar = () => lang() === 'ar', L = (e, a) => (ar() ? a : e);
const esc = (x) => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let D = null, wait = null; const load = () => (wait ??= fetch(`data-embryo/structures.json?v=${V}`).then(r => { if (!r.ok) throw new Error('structures'); return r.json(); }).then(d => (D = d)).catch(e => { wait = null; throw e; }));
const HOST = 'https://hesham977.github.io/';
const SIS = [['a', () => L('Anatomy', 'التشريح'), x => `${HOST}Anatomy-Atlas/#lecture=${x}`], ['h', () => L('Histology', 'الأنسجة'), x => `${HOST}Virtual-Histology-Atlas/#lecture=${x}`], ['r', () => L('Radiology', 'الأشعة'), x => `${HOST}Virtual-Radiology-Atlas/#scene=${x}`]];
const name = (s) => (ar() ? s.ar : s.en), get = (id) => D.S.find(s => s.id === id);
const out = (s) => SIS.filter(([k]) => s[k]).map(([k, n, u]) => `<a href="${u(s[k][0])}" target="_blank" rel="noopener" title="${esc(s[k][1])}">${n()}</a>`).join('');
const go = (id) => dispatchEvent(new CustomEvent('atlas:struct', { detail: id }));
function row(ids) {
  const d = document.createElement('div'); d.className = 'stx'; d.dir = ar() ? 'rtl' : 'ltr'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', L('This structure in the four atlases', 'هذا التركيب في الأطالس الأربعة'));
  d.innerHTML = ids.map(get).filter(Boolean).map(s => `<span><button data-st="${s.id}">${esc(name(s))}</button>${out(s)}</span>`).join('');
  for (const b of d.querySelectorAll('button')) b.onclick = () => go(b.dataset.st); return d;
}
/* the rows under a picture, under the caption of an animation and beside a 3D embryo */
let last = ''; const put = async (box, ids, key) => { last = key; $(box).querySelector('.stx')?.remove(); await load(); const x = ids(); if (last !== key) return; $(box).querySelector('.stx')?.remove(); if (x && x.length) $(box).appendChild(row(x)); };
addEventListener('atlas:where', (e) => { const m = /^(image|anim)=(\w+)/.exec(e.detail || ''); if (!m || m[2] === 'all') return; put(m[1] === 'image' ? '#hDesc' : '#aCap', () => D[m[1] === 'image' ? 'I' : 'A'][m[2]], e.detail).catch(() => { /* the page works without the links */ }); });
addEventListener('atlas:organs', (e) => { put('#e3dInfo', () => [...new Set(e.detail.map(n => D.S.find(s => s.p === n && s.id !== 'trachea' && s.id !== 'esophagus')?.id).filter(Boolean))], 'e3d' + e.detail).catch(() => { /* the same */ }); });

/* the page of one structure, or the list of all */
export async function structPage(id, g, api, IDX, ANIMS, mk) {
  await load(); const s = id !== 'all' && get(id);
  if (!s) {
    g.innerHTML = `<header><small>${L('Four atlases, one list', 'أربعة أطالس وقائمة واحدة')}</small><h2>${L('Structures', 'التراكيب')}</h2><p>${L('Choose a structure: its images, animations and real embryos here, and its place in the anatomy, histology and radiology atlases.', 'اختر تركيبًا: صوره وحركاته وأجنته الحقيقية هنا، ومكانه في أطالس التشريح والأنسجة والأشعة.')}</p></header>`;
    const n = (k, id) => Object.values(D[k]).filter(x => x.includes(id)).length, w = document.createElement('div'); w.className = 'rows';
    for (const x of [...D.S].sort((a, b) => name(a).localeCompare(name(b), ar() ? 'ar' : 'en'))) { const b = document.createElement('button'); b.className = 'rowBtn'; b.innerHTML = `<b>${esc(name(x))}</b><small>${n('I', x.id) + n('A', x.id)}</small>`; b.onclick = () => go(x.id); w.appendChild(b); }
    g.appendChild(w); return;
  }
  g.innerHTML = `<header dir="${ar() ? 'rtl' : 'ltr'}"><small>${L('Structure', 'تركيب')}</small><h2>${esc(name(s))}</h2>${ar() ? `<p dir="ltr">${esc(s.en)}</p>` : ''}</header>`;
  const box = document.createElement('div'); box.className = 'modes'; box.dir = ar() ? 'rtl' : 'ltr';
  box.innerHTML = SIS.filter(([k]) => s[k]).map(([k, n, u]) => `<a class="mode" href="${u(s[k][0])}" target="_blank" rel="noopener"><b>${n()}</b><span dir="ltr">${esc(s[k][1])}</span><small>${L('opens the other atlas', 'يفتح الأطلس الآخر')}</small></a>`).join(''); g.appendChild(box);
  const sec = (t, cls) => { const h = document.createElement('h3'); h.textContent = t; const d = document.createElement('div'); d.className = cls; g.append(h, d); return d; };
  if (s.p && D.P[s.p]) { const S = STAGES.filter(x => D.P[s.p].includes(x.cs)), d = sec(L('In real embryos', 'في الأجنة الحقيقية'), 'rows'); for (const x of S) { const b = document.createElement('button'); b.className = 'rowBtn'; b.innerHTML = `<b>CS${x.cs}</b><small><bdi dir="ltr">${x.day}</bdi> ${L('days', 'يوم')}</small>`; b.onclick = () => api.open3d(x.cs, { with: 0, view: 'organs' }); d.appendChild(b); } }
  const A = ANIMS.filter(a => (D.A[a.id] || []).includes(id)).sort((a, b) => D.A[a.id].indexOf(id) - D.A[b.id].indexOf(id)); if (A.length) { const d = sec(`${L('Animations', 'الأنيميشن')} · ${A.length}`, 'hGrid big aGrid'); A.forEach(a => d.appendChild(mk.anim(a))); }
  const I = []; for (const c of IDX.chapters) c.ids.forEach((x, k) => { if ((D.I[x] || []).includes(id)) I.push([c, k]); }); if (I.length) { const d = sec(`${L('Images', 'الصور')} · ${I.length}`, 'hGrid'); I.forEach(([c, k]) => d.appendChild(mk.tile(c.id, k, c.titles[k], c.name))); }
}
export async function findStructs(has) { await load(); return D.S.filter(s => has(`${s.en} ${s.id}`.toLowerCase()) || has(s.ar)); }
export const structName = (s) => name(s), openStruct = go;
