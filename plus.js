/* Virtual Embryology Atlas: direct links, search, learning goals and paths, progress on this device, written narration. */
import { t, lang } from './i18n.js?v=e58';
import { STAGES } from './stages.js?v=e58';

const $ = (s) => document.querySelector(s), V = 'e58';
const ar = () => lang() === 'ar', L = (e, a) => (ar() ? a : e);
export const esc = (x) => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const once = (f) => { let p = null; return () => p || (p = f().catch((e) => { p = null; throw e; })); };
const json = (f) => once(() => fetch(`${f}?v=${V}`).then(r => { if (!r.ok) throw new Error(f); return r.json(); }));
const getText = json('data-embryo/text.json'), getWords = json('data-embryo/words.json'), getGoals = json('data-embryo/goals.json'), getAr = json('data-embryo/ar.json'), getCases = json('data-qbank/cases.json'), getQ = json('data-qbank/index.json');

export const preload = () => Promise.all([getGoals(), getQ()].map(x => x.catch(() => null)));   // small files, wanted by the first page

/* ---------------------------------------------------------------- progress: kept only in this browser, never sent */
const KEY = 'embryo.done';
let P = { i: [], a: [], q: {}, c: [] };
try { P = { ...P, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage blocked */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch { /* storage blocked */ } };
const add = (k, id) => { if (!P[k].includes(id)) { P[k].push(id); save(); } };
export const seen = (k, id) => P[k].includes(id);
addEventListener('atlas:answer', (e) => { const { id, ok } = e.detail; P.q[id] = ok ? 1 : 0; save(); });
addEventListener('atlas:case', (e) => add('c', e.detail));

/* ---------------------------------------------------------------- direct links: every image, animation, stage and case has its own address */
let api = null, routing = false, last = '';
addEventListener('atlas:where', (e) => {
  const d = e.detail; last = d; let m;
  if ((m = /^image=(\w+)/.exec(d))) add('i', m[1]); else if ((m = /^anim=(\w+)/.exec(d))) add('a', m[1]);
  if (routing) return; const h = d ? '#' + d : location.pathname + location.search;
  if ((location.hash || '') !== (d ? h : '')) history.pushState(null, '', h);
});
export async function route() {
  const q = new URLSearchParams(location.hash.slice(1)); if (q.has('lecture')) return true; routing = true;
  try {
    if (q.has('image')) { const id = q.get('image'); for (const c of api.IDX().chapters) { const k = c.ids.indexOf(id); if (k >= 0) { await api.openImage(c.id, k); return true; } } }
    if (q.has('chapter') && api.IDX().chapters.some(c => c.id === q.get('chapter'))) { api.gallery(q.get('chapter')); return true; }
    if (q.has('anim')) { if (q.get('anim') === 'all') api.animList(); else await api.showAnim(q.get('anim'), Math.max(0, (+q.get('step') || 1) - 1), false); return true; }
    if (q.has('structure')) { await api.structs(q.get('structure')); return true; }
    if (q.has('embryo')) { const n = (x) => +String(x || '').replace(/\D/g, ''); await api.open3d(n(q.get('embryo')), { with: n(q.get('with')) || 0, view: q.get('view') || '' }); return true; }
    if (q.has('case')) { const m = await import(`./qbank.js?v=${V}`); await m.csStart(q.get('case')); return true; }
    if (q.has('questions')) { openSets(q.get('questions').split(',')); return true; }
  } catch (e) { console.warn('link', e); } finally { routing = false; }
  return false;
}
export function start(a) {
  api = a; addEventListener('popstate', () => { route().then(ok => { if (!ok) { routing = true; api.home(); routing = false; } }); });
  addEventListener('atlas:anim', (e) => api.showAnim(e.detail)); return location.hash.length > 1 ? route() : Promise.resolve(false);
}
export async function copyLink(btn) {
  const u = location.hash.startsWith('#anim=') && cur ? `${location.href.split('#')[0]}#anim=${cur.a.id}${k0 ? `&step=${k0 + 1}` : ''}` : location.href; try { await navigator.clipboard.writeText(u); } catch { prompt(L('Copy this link', 'انسخ هذا الرابط'), u); return; }
  const s = btn.innerHTML; btn.textContent = L('Copied', 'تم النسخ'); setTimeout(() => { btn.innerHTML = s; }, 1400);
}

/* ---------------------------------------------------------------- search: images, animations with their narration, stages, cases, question sets */
const AR = { 'قلب': 'heart cardiac', 'القلب': 'heart cardiac', 'كبد': 'liver hepatic', 'الكبد': 'liver hepatic', 'كلية': 'kidney', 'كلى': 'kidney', 'الكلية': 'kidney', 'الكلى': 'kidney', 'رئة': 'lung', 'الرئة': 'lung', 'رئتين': 'lung', 'مشيمة': 'placenta', 'المشيمة': 'placenta', 'توأم': 'twin', 'توائم': 'twin', 'التوائم': 'twin', 'عين': 'eye', 'العين': 'eye', 'أذن': 'ear', 'الأذن': 'ear', 'وجه': 'face', 'الوجه': 'face', 'حنك': 'palate', 'الحنك': 'palate', 'لسان': 'tongue', 'اللسان': 'tongue', 'معدة': 'stomach', 'المعدة': 'stomach', 'أمعاء': 'midgut intestin', 'الأمعاء': 'midgut intestin', 'بنكرياس': 'pancreas', 'البنكرياس': 'pancreas', 'طحال': 'spleen', 'الطحال': 'spleen', 'مخ': 'brain', 'المخ': 'brain', 'دماغ': 'brain', 'نخاع': 'spinal cord', 'حبل شوكي': 'spinal cord', 'الحبل الشوكي': 'spinal cord', 'حبل سري': 'umbilical cord', 'الحبل السري': 'umbilical cord', 'أنبوب عصبي': 'neural tube', 'الأنبوب العصبي': 'neural tube', 'عرف عصبي': 'neural crest', 'العرف العصبي': 'neural crest', 'إخصاب': 'fertili', 'الإخصاب': 'fertili', 'انغراس': 'implantation', 'الانغراس': 'implantation', 'مبيض': 'ovary ovarian', 'المبيض': 'ovary ovarian', 'خصية': 'testis', 'الخصية': 'testis', 'رحم': 'uterus uterine', 'الرحم': 'uterus uterine', 'مثانة': 'bladder', 'المثانة': 'bladder', 'حالب': 'ureter', 'الحالب': 'ureter', 'أطراف': 'limb', 'الأطراف': 'limb', 'طرف': 'limb', 'عظام': 'ossification bone', 'العظام': 'ossification bone', 'جمجمة': 'skull', 'الجمجمة': 'skull', 'فقرات': 'vertebra', 'الفقرات': 'vertebra', 'عضلات': 'muscle', 'العضلات': 'muscle', 'جلد': 'skin', 'الجلد': 'skin', 'أسنان': 'teeth tooth', 'الأسنان': 'teeth tooth', 'درقية': 'thyroid', 'الدرقية': 'thyroid', 'غدة درقية': 'thyroid', 'الغدة الدرقية': 'thyroid', 'نخامية': 'pituitary', 'الغدة النخامية': 'pituitary', 'كظرية': 'suprarenal adrenal', 'الغدة الكظرية': 'suprarenal adrenal', 'حجاب حاجز': 'diaphragm', 'الحجاب الحاجز': 'diaphragm', 'مريء': 'esophag oesophag', 'المريء': 'esophag oesophag', 'أوردة': 'vein vena', 'الأوردة': 'vein vena', 'شرايين': 'arter aort', 'الشرايين': 'arter aort', 'أقواس بلعومية': 'pharyngeal arch', 'الأقواس البلعومية': 'pharyngeal arch', 'سوميت': 'somite', 'فلقات': 'somite', 'متلازمة داون': 'trisomy 21 down', 'داون': 'trisomy 21 down', 'شفة أرنبية': 'cleft lip', 'الشفة الأرنبية': 'cleft lip', 'استسقاء': 'hydroceph hydrops', 'السلسلة المشقوقة': 'spina bifida', 'صلب مشقوق': 'spina bifida', 'سائل أمنيوسي': 'amniotic fluid', 'السائل الأمنيوسي': 'amniotic fluid', 'انثناء': 'folding', 'المعيدة': 'gastrulation', 'حيوان منوي': 'sperm', 'بويضة': 'oocyte', 'البويضة': 'oocyte', 'سكري': 'diabet', 'السكري': 'diabet', 'سونار': 'ultraso', 'السونار': 'ultraso', 'ولادة': 'birth parturition', 'الولادة': 'birth parturition', 'حمل خارج الرحم': 'ectopic', 'إجهاض': 'miscarriage', 'كارنيجي': 'carnegie', 'رضاعة': 'mammary breast', 'ثدي': 'mammary breast', 'شبكية': 'retina', 'عدسة': 'lens', 'قصبة هوائية': 'trachea', 'القصبة الهوائية': 'trachea', 'حنجرة': 'larynx', 'الحنجرة': 'larynx', 'شرج': 'anal anorectal', 'فتق': 'hernia', 'رتق': 'atresia' };
const words = (q) => { const k = q.replace(/[\u064B-\u0652]/g, '').trim(); if (AR[k]) return [AR[k].split(' ')]; const out = []; let rest = k; for (const a of Object.keys(AR).sort((x, y) => y.length - x.length)) if (a.includes(' ') && rest.includes(a)) { out.push(AR[a].split(' ')); rest = rest.replace(a, ' '); } for (const w of rest.split(/\s+/)) if (w) out.push(AR[w] ? AR[w].split(' ') : AR['ال' + w] ? AR['ال' + w].split(' ') : [w]); return out; };
const has = (s, W) => W.every(o => o.some(w => s.includes(w)));
let sid = 0;
export async function search(q, IDX, ANIMS, mk) {
  const id = ++sid, W = words(q), g = $('#hGal'), img = [], an = [];
  const WD = await getWords().catch(() => ({})); if (id !== sid) return;
  for (const c of IDX.chapters) (WD[c.id] || []).forEach((w, k) => { if (has(w, W)) img.push([has(c.titles[k].toLowerCase(), W) ? 0 : 1, c, k]); });
  for (const a of ANIMS) { const s = `${a.title} ${a.sys || ''}`.toLowerCase(); if (has(s, W)) an.push([0, a, '']); }
  const st = STAGES.filter(s => W.length === 1 && /^(cs ?)?\d+$/.test(q) ? String(s.cs) === q.replace(/\D/g, '') : has(`carnegie stage cs${s.cs} ${s.t[0]} ${s.f[0].join(' ')} ${s.f[1].join(' ')}`.toLowerCase(), W));
  const [T, C, Q] = await Promise.all([getText(), getCases(), getQ()].map(p => p.catch(() => null))); if (id !== sid) return;
  if (T) for (const a of ANIMS) if (!an.some(x => x[1] === a)) { const k = (T[a.id] || []).findIndex(s => has(`${s[0]} ${s[1]}`.toLowerCase(), W)); if (k >= 0) an.push([1, a, T[a.id][k][0], k]); }
  const cs = C ? C.cases.filter(c => has(`${c.title} ${c.scenario} ${c.key}`.toLowerCase(), W)) : [], qs = Q ? Q.sets.filter(s => has(`${t('qs_' + s.id)} ${s.title || ''}`.toLowerCase(), W)) : [];
  an.sort((a, b) => a[0] - b[0]); img.sort((a, b) => a[0] - b[0]);
  const sx = await api.findStructs(s => has(s, W) || (ar() && s.includes(q.trim()))).catch(() => []); if (id !== sid) return;
  const n = img.length + an.length + cs.length + st.length + qs.length + sx.length;
  g.innerHTML = `<header><h2 aria-live="polite">${esc(t('h_results', n))}</h2></header>`; g.scrollTop = 0;
  const sec = (name, list, cls, f, cap) => { if (!list.length) return; const h = document.createElement('h3'); h.textContent = `${name} · ${list.length}`; g.appendChild(h); const d = document.createElement('div'); d.className = cls; let k = 0; const more = () => { list.slice(k, k + cap).forEach(x => d.insertBefore(f(x), b)); k += cap; b.hidden = k >= list.length; }; const b = document.createElement('button'); b.className = 'more'; b.textContent = L('Show more', 'اعرض المزيد'); b.onclick = more; d.appendChild(b); more(); g.appendChild(d); };
  const chip = (html, f) => { const b = document.createElement('button'); b.className = 'rowBtn'; b.innerHTML = html; b.onclick = f; return b; };
  sec(t('e_structs'), sx, 'rows', s => chip(`<b>${esc(ar() ? s.ar : s.en)}</b>`, () => dispatchEvent(new CustomEvent('atlas:struct', { detail: s.id }))), 12);
  sec(t('e_3d'), st, 'rows', s => chip(`<b>CS${s.cs}</b> ${esc(s.t[ar() ? 1 : 0])}<small><bdi dir="ltr">${s.day}</bdi> ${L('days', 'يوم')}</small>`, () => api.open3d(s.cs)), 13);
  sec(t('e_anims'), an, 'hGrid big aGrid', ([, a, step, k]) => { const x = mk.anim(a, step ? k : 0); if (step) x.querySelector('small').textContent = step; return x; }, 24);
  sec(L('Images', 'الصور'), img, 'hGrid', ([, c, k]) => mk.tile(c.id, k, c.titles[k], c.name), 48);
  sec(t('mode_case'), cs, 'rows', c => chip(`<b>${esc(c.title)}</b>`, async () => (await import(`./qbank.js?v=${V}`)).csStart(c.id)), 20);
  sec(t('mode_mcq'), qs, 'rows', s => chip(`<b>${esc(t('qs_' + s.id))}</b><small>${s.n}</small>`, () => openSets([s.id])), 20);
  if (!n) g.insertAdjacentHTML('beforeend', `<p class="hint">${esc(t('h_none'))} ${L('Try one English anatomical word, for example', 'جرّب كلمة تشريحية واحدة، مثل')} <b>atrium</b>.</p>`);
}
function openSets(ids) {
  $('#goQb').classList.contains('on') || $('#goQb').click();
  const box = $('#qbSets'), f = () => { if (!box.children.length) { setTimeout(f, 120); return; } for (const b of box.children) b.classList.toggle('on', ids.includes(b.dataset.s)); }; f();
}

/* ---------------------------------------------------------------- chapter: goals, path, animations of the chapter */
export const chapterAnims = (G, ANIMS) => ANIMS.filter(a => (G.a || []).includes(a.id) || (G.s || []).includes(a.sys)).sort((a, b) => ((G.a || []).indexOf(a.id) + 1 || 999) - ((G.a || []).indexOf(b.id) + 1 || 999));
const bar = (n, m, l) => `<span class="pb" role="img" aria-label="${esc(l)}: ${n} / ${m}"><i style="width:${m ? Math.round(n / m * 100) : 0}%"></i></span>`;
export async function chapterHead(c, ANIMS, mk) {
  const g = $('#hGal'), head = g.querySelector('header'); let G; try { G = (await getGoals())[c.id]; } catch { return; } if (!G || g.querySelector('header') !== head) return;
  const A = chapterAnims(G, ANIMS), ni = c.ids.filter(x => seen('i', x)).length, na = A.filter(a => seen('a', a.id)).length, Q = await getQ().catch(() => null); if (g.querySelector('header') !== head) return;
  const nq = Q ? Q.sets.filter(s => G.q.includes(s.id)).reduce((a, s) => a + s.n, 0) : 0, dq = Object.keys(P.q).filter(k => G.q.includes(k.split('-')[1])).length;
  const d = document.createElement('div'); d.className = 'goals'; d.dir = ar() ? 'rtl' : 'ltr';
  d.innerHTML = `<details open><summary>${L('After this chapter you can', 'بعد هذا الفصل تستطيع أن')}</summary><ul>${G[ar() ? 'ar' : 'en'].map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
   <ol class="path" aria-label="${L('Learning path', 'مسار التعلم')}"><li><button data-k="i"><b>1</b> ${L('Images', 'الصور')} <small>${ni} / ${c.n}</small>${bar(ni, c.n, 'images')}</button></li><li><button data-k="a"><b>2</b> ${L('Animations', 'الأنيميشن')} <small>${na} / ${A.length}</small>${bar(na, A.length, 'animations')}</button></li><li><button data-k="e"><b>3</b> ${L('Real embryos in 3D', 'أجنة حقيقية ثلاثية الأبعاد')}</button></li>${nq ? `<li><button data-k="q"><b>4</b> ${L('Questions', 'الأسئلة')} <small>${dq} / ${nq}</small>${bar(dq, nq, 'questions')}</button></li>` : ''}</ol>`;
  head.after(d);
  d.querySelector('[data-k=i]').onclick = () => { const k = c.ids.findIndex(x => !seen('i', x)); api.openImage(c.id, Math.max(0, k)); };
  d.querySelector('[data-k=a]').onclick = () => $('#chAnims')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  d.querySelector('[data-k=e]').onclick = () => api.open3d(); if (nq) d.querySelector('[data-k=q]').onclick = () => openSets(G.q);
  if (A.length) { const h = document.createElement('h3'); h.id = 'chAnims'; h.textContent = `${t('e_anims')} · ${A.length}`; const w = document.createElement('div'); w.className = 'hGrid big aGrid'; A.forEach(a => w.appendChild(mk.anim(a))); g.append(h, w); }
}
export async function homeCard(IDX, ANIMS) {
  const g = $('#hGal'), head = g.querySelector('header'); if (!head) return; const T = IDX.chapters.reduce((a, c) => a + c.n, 0), Q = await getQ().catch(() => null), nq = Q ? Q.sets.reduce((a, s) => a + s.n, 0) : 0; if (g.querySelector('header') !== head) return;
  const aq = Object.keys(P.q).length, ok = Object.values(P.q).filter(Boolean).length, any = P.i.length + P.a.length + aq + P.c.length;
  const next = IDX.chapters.find(c => c.ids.some(x => !seen('i', x))) || IDX.chapters[0], d = document.createElement('div'); d.className = 'modes'; d.dir = ar() ? 'rtl' : 'ltr';
  d.innerHTML = `<button class="mode" data-k="study"><b>${L('Study', 'وضع الطالب')}</b><span>${L('Goals, images, animations, questions: chapter by chapter', 'الأهداف ثم الصور ثم الأنيميشن ثم الأسئلة، فصلًا بعد فصل')}</span><small>${any ? L('Continue with', 'أكمل من') : L('Start with', 'ابدأ بـ')}: <bdi>${esc(next.name)}</bdi></small></button>
   <button class="mode" data-k="teach"><b>${L('Teach', 'وضع التدريس')}</b><span>${L('The lectures on a large screen, with animations and all names', 'المحاضرات على شاشة كبيرة مع الأنيميشن وكل الأسماء')}</span></button>
   ${any ? `<div class="mode prog"><b>${L('Your progress', 'تقدّمك')}</b><p>${L('Images', 'الصور')} ${P.i.length} / ${T}${bar(P.i.length, T, 'images')}</p><p>${L('Animations', 'الأنيميشن')} ${P.a.length} / ${ANIMS.length}${bar(P.a.length, ANIMS.length, 'animations')}</p><p>${L('Questions', 'الأسئلة')} ${aq} / ${nq}, ${L('correct', 'صحيحة')} ${ok}${bar(aq, nq, 'questions')}</p><small>${L('Kept only on this device.', 'محفوظ على هذا الجهاز فقط.')} <button class="lnk" data-k="clear">${L('Clear', 'مسح')}</button></small></div>` : ''}`;
  head.after(d);
  d.querySelector('[data-k=study]').onclick = () => { document.body.classList.remove('teach'); api.gallery(next.id); };
  d.querySelector('[data-k=teach]').onclick = () => { try { localStorage.setItem('atlas.names', 'all'); } catch { /* storage blocked */ } $('#lesOpen').click(); };
  const c = d.querySelector('[data-k=clear]'); if (c) c.onclick = () => { if (c.dataset.sure) { P = { i: [], a: [], q: {}, c: [] }; save(); api.home(); } else { c.dataset.sure = 1; c.textContent = L('Press again to clear', 'اضغط مرة أخرى للمسح'); } };
}

/* ---------------------------------------------------------------- the narration in writing, English and Arabic */
let cur = null, k0 = 0, TR = null, open = false; try { open = localStorage.getItem('embryo.text') === '1'; } catch { /* storage blocked */ }
export const arabic = (id, k) => (TR && TR[id] ? TR[id][k] : null);
export async function wantArabic() { if (TR) return TR; try { TR = await getAr(); } catch { TR = {}; } return TR; }
export function script(a, seek) { cur = { a, seek }; paintText(); }
export function scriptAt(k) { k0 = k; for (const [i, e] of [...document.querySelectorAll('#aText li')].entries()) { e.classList.toggle('on', i === k); if (i === k) { const b = $('#aText'); b.scrollTop = e.offsetTop - b.offsetTop - 40; } } }
export function toggleText() { open = !open; try { localStorage.setItem('embryo.text', open ? '1' : '0'); } catch { /* storage blocked */ } paintText(); }
async function paintText() {
  const box = $('#aText'), b = $('#aTx'); if (!box || !cur) return; b.classList.toggle('on', open); b.setAttribute('aria-expanded', open); b.textContent = L('Text', 'النص'); box.hidden = !open; $('#anim').classList.toggle('txt', open); if (!open) return;
  await wantArabic(); const A = TR[cur.a.id];
  box.innerHTML = `<h3>${L('Narration in writing', 'نص الشرح')}</h3><ol>${cur.a.steps.map((s, i) => `<li><button dir="ltr" lang="en"><b>${esc(s[1])}</b><span>${esc(s[2])}</span></button>${A ? `<p dir="rtl" lang="ar"><b>${esc(A[i][0])}</b> ${esc(A[i][1])}</p>` : ''}</li>`).join('')}</ol>${A ? '' : `<p class="hint">${L('The Arabic text of this animation is not ready yet.', 'النص العربي لهذه الأنيميشن لم يُجهَّز بعد.')}</p>`}`;
  box.querySelectorAll('li button').forEach((e, i) => { e.onclick = () => cur.seek(i); }); scriptAt(k0);
}
export const relang = () => paintText();
