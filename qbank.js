/* Question bank: single-best-answer MCQs and clinical cases with explanations, by topic.
   Questions are original, written for this atlas (data-qbank/, English). Self-contained: wires its own panel. */
import { t, lang } from './i18n.js?v=e65';
import { graded, due, reviewButton } from './shared/review.js';

const $ = (s) => document.querySelector(s);
const DIR = 'data-qbank/', VER = 'q5';
let INDEX = null, CASES = null, api = null;
const L = (e, a) => (lang() === 'ar' ? a : e);
const S = { list: [], i: 0, score: 0, missed: [], answered: false, order: [], case: null };
const esc = (x) => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// question files are small: always revalidate, so new sets show up at once
const get = async (f) => { const r = await fetch(`${DIR}${f}?v=${VER}`, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };

/* panel: the sets to draw from */
export async function qbInit(appApi) {
  api = appApi;
  if (!INDEX) INDEX = await get('index.json');
  const box = $('#qbSets');
  if (!box.children.length) {
    INDEX.sets.forEach((s, k) => {
      const b = document.createElement('button'); b.dataset.s = s.id; if (k === 0) b.classList.add('on');
      b.onclick = () => { b.classList.toggle('on'); if (!box.querySelector('.on')) b.classList.add('on'); };
      box.appendChild(b);
    });
  }
  qbLang();
}
export function qbLang() {
  if (CASES) csList();
  if ($('#quizMode .on')?.dataset.m === 'case') $('#quizStart').textContent = t('cs_random');
  if (!INDEX) return;
  { const N = { '': ['Mixed', 'مختلط متدرج'], k: ['Knowledge', 'معرفة'], i: ['Pictures', 'صور ونماذج'], c: ['Clinical', 'إكلينيكي'], a: ['Advanced', 'متقدم'], x: ['My mistakes', 'أخطائي'] }; for (const b of $('#qbKind').children) b.textContent = L(...N[b.dataset.k]); }
  $('#goQb i').textContent = INDEX.sets.reduce((a, s) => a + s.n, 0);
  for (const b of $('#qbSets').children) { const s = INDEX.sets.find(x => x.id === b.dataset.s); b.textContent = `${t('qs_' + s.id)} (${s.n})`; }
  if ($('#qbCard') && !$('#qbCard').hidden) render();
}

/* session */
export async function qbStart(len) {
  const ids = [...document.querySelectorAll('#qbSets .on')].map(b => b.dataset.s);
  const sets = await Promise.all(ids.map(id => get(INDEX.sets.find(s => s.id === id).file)));
  const all = sets.flatMap(s => s.questions.map(q => ({ ...q, set: s.id }))), kind = document.querySelector('#qbKind .on')?.dataset.k || '';
  let past = {}; try { past = JSON.parse(localStorage.getItem('embryo.done') || '{}').q || {}; } catch { /* storage blocked */ }
  let pool = kind === 'x' ? all.filter(q => past[q.id] === 0) : kind ? all.filter(q => (q.kind || 'k') === kind) : all;
  if (!pool.length) { $('#qbNote').textContent = kind === 'x' ? L('No mistakes are stored for these sets.', 'لا توجد أخطاء محفوظة في هذه المجموعات.') : L('These sets have no questions of this type.', 'لا توجد أسئلة من هذا النوع في هذه المجموعات.'); return; } $('#qbNote').textContent = '';
  S.case = null;
  const fresh = shuffle(pool.slice()).sort((a, b) => (a.id in past) - (b.id in past)).slice(0, len), rank = { k: 0, i: 1, c: 2, a: 3 };   // new questions first, then from recall to reasoning
  S.list = fresh.sort((a, b) => rank[a.kind || 'k'] - rank[b.kind || 'k']); S.i = 0; S.score = 0; S.missed = [];
  $('#qbEnd').hidden = true; $('#qbCard').hidden = false;
  next();
}

/* spaced review: the questions whose day has come, from all sets, at most 30 at a time */
async function dueStart() {
  const ids = due(), sets = await Promise.all(INDEX.sets.map(s => get(s.file))), all = new Map(sets.flatMap(s => s.questions.map(q => [q.id, { ...q, set: s.id }])));
  const list = ids.filter(id => all.has(id)).slice(0, 30).map(id => all.get(id)); if (!list.length) return;
  S.case = null; S.list = shuffle(list); S.i = 0; S.score = 0; S.missed = []; $('#qbEnd').hidden = true; $('#qbCard').hidden = false; next();
}

/* clinical cases: a scenario followed by questions in a fixed order, then the key points */
export async function csInit() {
  if (!CASES) CASES = (await get('cases.json')).cases;
  csList();
}
function csList() {
  const box = $('#csList'); box.innerHTML = '';
  let reg = null, n = 0;
  for (const c of CASES) {
    n++;
    if (c.region !== reg) { reg = c.region; const h = document.createElement('div'); h.className = 'csReg'; h.textContent = t('qs_' + reg); box.appendChild(h); }
    const b = document.createElement('button'); b.dataset.c = c.id;
    b.innerHTML = `<i>${n}</i><span>${esc(c.title)}</span>`;
    b.onclick = () => csStart(c.id);
    box.appendChild(b);
  }
}
export async function csStart(id) {
  await csInit();
  const c = id ? CASES.find(x => x.id === id) : CASES[Math.floor(Math.random() * CASES.length)];
  dispatchEvent(new CustomEvent('atlas:where', { detail: `case=${c.id}` })); S.case = c; S.list = c.questions.slice(); S.i = 0; S.score = 0; S.missed = [];
  $('#qbEnd').hidden = true; $('#qbCard').hidden = false; $('#qbCard').scrollTop = 0;
  next();
}
function next() {
  S.answered = false;
  if (S.i >= S.list.length) return end();
  const q = S.list[S.i];
  S.order = shuffle(q.options.map((_, k) => k));
  render();
}
function render() {
  const q = S.list[S.i]; if (!q) return;
  $('#qbProg').textContent = t('question_n', S.i + 1, S.list.length);
  $('#qbScore').textContent = t('score', S.score);
  $('#qbCase').hidden = !S.case;
  if (S.case) { $('#qbCaseT').textContent = `${t('cs_case', CASES.indexOf(S.case) + 1)} · ${S.case.title}`; $('#qbCaseS').textContent = S.case.scenario; }
  $('#qbStem').textContent = q.stem;
  const pic = $('#qbPic'); if (pic.dataset.q !== q.id) {
    pic.dataset.q = q.id; pic.hidden = !q.pic;
    pic.innerHTML = q.pic ? `<div><img src="${esc(q.pic.src)}?v=q5" alt="${esc(q.pic.at ? L('Picture of the question; the structure is marked with X', 'صورة السؤال، والتركيب محدد بعلامة X') : L('Picture of the question', 'صورة السؤال'))}">${q.pic.at ? `<i style="left:${q.pic.at[0]}%;top:${q.pic.at[1]}%"><b>X</b></i>` : ''}</div><small dir="ltr">${q.pic.link ? `<a href="${esc(q.pic.link)}" target="_blank" rel="noopener">${esc(q.pic.cr)}</a>` : esc(q.pic.cr)}</small>` : '';
  }
  const box = $('#qbOpts'); box.innerHTML = '';
  S.order.forEach((k) => {
    const b = document.createElement('button'); b.textContent = q.options[k]; b.dataset.k = k;
    b.onclick = () => answer(k);
    if (S.answered && q.why) { const w = document.createElement('small'); w.textContent = q.why[k]; b.appendChild(w); }
    if (S.answered) { b.disabled = true; if (k === q.answer) b.classList.add('ok'); else if (k === S.picked) b.classList.add('bad'); }
    box.appendChild(b);
  });
  const fb = $('#qbFb');
  if (S.answered) {
    const ok = S.picked === q.answer;
    fb.innerHTML = `<b class="${ok ? 'ok' : 'bad'}">${esc(ok ? t('correct') : t('qb_wrong', q.options[q.answer]))}</b>${q.why ? '' : `<p>${esc(q.explanation)}</p>`}`;
    if (q.links && q.links.length) {
      const s3 = document.createElement('button'); s3.className = 'link'; s3.textContent = t('qb_showimg');
      s3.onclick = () => { const i = $('#hSearch'); i.value = q.links[0]; i.dispatchEvent(new Event('input')); qbClose(); };
      fb.appendChild(s3);
    }
    fb.hidden = false;
    const n = $('#qbNext'); n.hidden = false; n.textContent = S.i + 1 >= S.list.length ? t('finish') : t('next');
  } else { fb.hidden = true; $('#qbNext').hidden = true; }
}
function answer(k) {
  if (S.answered) return;
  const q = S.list[S.i];
  S.answered = true; S.picked = k; graded(q.id, S.case?.region || q.set, k === q.answer);
  if (k === q.answer) S.score++; else S.missed.push(q); if (q.id) dispatchEvent(new CustomEvent('atlas:answer', { detail: { id: q.id, ok: k === q.answer } }));
  render();
  $('#qbFb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function end() {
  $('#qbCard').hidden = true;
  const box = $('#qbEnd'); box.hidden = false;
  $('#qbEndTitle').textContent = t('qb_done', S.score, S.list.length);
  const ul = $('#qbMissed'); ul.innerHTML = '';
  for (const q of S.missed) {
    const li = document.createElement('li');
    li.innerHTML = `<p>${esc(q.stem)}</p><b>${esc(q.options[q.answer])}</b><p class="hint">${esc(q.explanation)}</p>`;
    ul.appendChild(li);
  }
  $('#qbRetry').hidden = !S.missed.length || !!S.case;
  $('#qbKey').hidden = !S.case; $('#qbNextCase').hidden = !S.case;
  if (S.case) { $('#qbKeyT').textContent = S.case.key; see(S.case); dispatchEvent(new CustomEvent('atlas:case', { detail: S.case.id })); }
}
/* a case leads to the animation of its defect and to the real embryo of the days concerned */
function see(c) {
  const box = $('#qbSee'); box.innerHTML = '';
  for (const s of c.see || []) { const [k, v] = s.split(':'), b = document.createElement('button'); b.textContent = k === 'a' ? `${L('Animation', 'أنيميشن')}: ${(TT[v] || v).split(/[:(]/)[0].trim()}` : `${L('Real embryo of this period', 'جنين حقيقي من هذه الفترة')}: CS${v}`; b.onclick = () => { qbClose(); focusQb(null); location.hash = k === 'a' ? `anim=${v}` : `embryo=cs${v}`; }; box.appendChild(b); }
}
let TT = {}; import('./engine.js?v=e65').then(m => { TT = Object.fromEntries(m.ANIMS.map(a => [a.id, a.title])); });
export function qbClose() { $('#qbCard').hidden = true; $('#qbEnd').hidden = true; }

/* wire the card's own buttons once */
$('#qbNext').onclick = () => { S.i++; next(); };
$('#qbExit').onclick = () => end();
$('#qbRetry').onclick = () => { S.list = shuffle(S.missed.slice()); S.i = 0; S.score = 0; S.missed = []; $('#qbEnd').hidden = true; $('#qbCard').hidden = false; next(); };
$('#qbEndClose').onclick = () => qbClose();
$('#qbNextCase').onclick = () => { const k = CASES.indexOf(S.case); csStart(CASES[(k + 1) % CASES.length].id); };

/* panel wiring: mode (question bank or cases), sets, length, start */
let ready = null;
const load = () => ready || (ready = qbInit({}).catch((e) => { ready = null; console.warn('qbank', e); }));
function mode(m) {
  for (const b of $('#quizMode').children) b.classList.toggle('on', b.dataset.m === m);
  const cs = m === 'case';
  $('#qbSets').hidden = $('#qbSetsH').hidden = cs; $('#quizLen').hidden = $('#quizLenH').hidden = $('#qbKind').hidden = $('#qbNote').hidden = cs;
  $('#csList').hidden = $('#csListH').hidden = !cs;
  $('#quizStart').textContent = t(cs ? 'cs_random' : 'start_quiz');
  if (cs) load().then(() => csInit());
}
$('#quizMode').onclick = (e) => { const m = e.target.closest('button')?.dataset.m; if (m) mode(m); };
$('#qbKind').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#qbKind').children) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); } $('#qbNote').textContent = ''; };
$('#quizLen').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#quizLen').children) x.classList.toggle('on', x === b); };
$('#quizStart').onclick = async () => {
  await load();
  if ($('#quizMode .on').dataset.m === 'case') csStart(); else qbStart(+$('#quizLen .on').dataset.n);
};
load();
new MutationObserver(() => { if (INDEX) qbLang(); else if (!$('#quizMode .on') || $('#quizMode .on').dataset.m !== 'case') $('#quizStart').textContent = t('start_quiz'); })
  .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

/* top-bar buttons: the side panel shows only the question bank or the cases until the reader goes back to the chapters */
function focusQb(m) {
  const on = !!m; document.body.classList.toggle('qbMode', on);
  $('#goQb').classList.toggle('on', m === 'mcq'); $('#goCs').classList.toggle('on', m === 'case');
  if (on) { for (const b of document.querySelectorAll('.b3d.go.on')) { b.classList.remove('on'); b.dataset.was = 1; } }
  else for (const b of document.querySelectorAll('.b3d.go[data-was]')) { delete b.dataset.was; if (!document.querySelector('.b3d.on')) b.classList.add('on'); }
  if (!on) return;
  mode(m); $('#side').classList.remove('closed'); $('#side').scrollTop = 0; qbClose();
}
const pressed = (m) => document.body.classList.contains('qbMode') && $('#quizMode .on').dataset.m === m && !$('#side').classList.contains('closed') && $('#qbCard').hidden;
$('#goQb').onclick = () => focusQb(pressed('mcq') ? null : 'mcq');
$('#goCs').onclick = () => focusQb(pressed('case') ? null : 'case');
$('#qbBack').onclick = () => { qbClose(); focusQb(null); };
$('#quizMode').addEventListener('click', (e) => { const m = e.target.closest('button')?.dataset.m; if (m) focusQb(m); });
// on a phone the panel covers the page: put it away once a question is open
new MutationObserver(() => { if (!$('#qbCard').hidden && (innerWidth < 760 || innerHeight < 481)) $('#side').classList.add('closed'); }).observe($('#qbCard'), { attributes: true, attributeFilter: ['hidden'] });

// the other top-bar buttons leave the question bank; the atlas script opens the page itself
for (const b of document.querySelectorAll('.b3d.go')) b.addEventListener('click', () => { qbClose(); focusQb(null); if (innerWidth < 760 || innerHeight < 481) $('#side').classList.add('closed'); });

reviewButton($('#quizStart'), () => load().then(dueStart).catch((e) => console.warn('review', e)));
