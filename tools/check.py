#!/usr/bin/env python3
"""Automatic check of the atlas: files, data, licences, links. Run from the root of the repository:
   python3 tools/check.py            files and data only (offline)
   python3 tools/check.py --online   also every outside link (slow, polite: one request a second per site)"""
import json, os, re, sys, time, glob, urllib.request, urllib.parse
bad, warn, n = [], [], {}
J = lambda p: json.load(open(p, encoding='utf-8'))
need = lambda p, who: os.path.isfile(p) or bad.append(f'missing file {p} ({who})')
OPEN = re.compile(r'public domain|^pd|cc0|cc[- ]by|cc[- ]sa|no restrictions|copyrighted free use|gfdl|fal', re.I)
# 1 images
idx = J('data-embryo/index.json'); words = J('data-embryo/words.json'); links = {}
ids = set()
for c in idx['chapters']:
    it = J(f"data-embryo/{c['id']}.json")['items']
    if not (len(it) == c['n'] == len(c['titles']) == len(c['ids']) == len(words[c['id']])): bad.append(f"chapter {c['id']}: counts differ")
    if sorted(k for t in c['topics'] for k in t['items']) != list(range(len(it))): bad.append(f"chapter {c['id']}: topic lists do not cover every image once")
    for k, x in enumerate(it):
        if x['id'] in ids: bad.append(f"image {x['id']} twice")
        ids.add(x['id']); need(f"data-embryo/img/{x['id']}.webp", c['id'])
        if x['id'] != c['ids'][k]: bad.append(f"{x['id']}: order differs from the index")
        for f in ('t', 'desc', 'lic', 'link'):
            if not x.get(f): bad.append(f"image {x['id']}: no {f}")
        if not OPEN.search(x['lic']) or re.search(r'-nd|noderiv', x['lic'], re.I): bad.append(f"image {x['id']}: licence {x['lic']!r}")
        if x['lic'].lower().startswith('cc by') and not x.get('by'): bad.append(f"image {x['id']}: author missing")
        for p in x.get('pts') or []:
            if not (0 <= p[1] <= 1000 and 0 <= p[2] <= 1000): bad.append(f"image {x['id']}: point {p[0]} outside")
        links.setdefault(x['link'], x['id'])
n['images'] = len(ids)
# 2 animations
A = J('anims/index.json'); V = J('data-embryo/voice/index.json'); T = J('data-embryo/text.json'); AR = J('data-embryo/ar.json'); aid = {a['id'] for a in A}
for a in A:
    i = a['id']; need(f'anims/{i}.js', 'animation'); need(f'data-embryo/anim/{i}.webp', 'cover')
    if i not in T: bad.append(f'text of {i} missing')
    elif i in V and len(V[i]) != len(T[i]): bad.append(f'{i}: {len(V[i])} recordings, {len(T[i])} steps')
    for k, d in enumerate(V.get(i, [])):
        if d: need(f'data-embryo/voice/{i}-{k}.mp3', 'narration')
    if i in AR and len(AR[i]) != len(T[i]): bad.append(f'{i}: Arabic steps {len(AR[i])} of {len(T[i])}')
n['animations'] = len(A); n['animations with Arabic text'] = len(AR)
for k, g in J('data-embryo/goals.json').items():
    bad += [f'goals {k}: unknown animation {a}' for a in g.get('a', []) if a not in aid]
# 3 real embryos
s = open('stages.js', encoding='utf-8').read(); m = re.findall(r"cs: (\d+), src: \[([^\]]*)\]", s); k3 = 0
for cs, src in m:
    for x in re.findall(r"'(\w+)'", src):
        k3 += 1; need(f"data-embryo/3d/{ {'n3': 'cs'}.get(x, x) }{cs}.bin.gz".replace(' ', ''), 'embryo')
        if x == 'mr': need(f'data-embryo/3d/mv{cs}.webp', 'MRI section')
bad += [f'stages: unknown animation {a}' for r in re.findall(r'rel: \[([^\]]*)\]', s) for a in re.findall(r"'(\w+)'", r) if a not in aid]
n['stages'] = len(m); n['3D embryos'] = k3
# 4 questions and cases
Q = J('data-qbank/index.json'); qid = set(); tot = 0
def ask(q, w):
    global tot; tot += 1
    if q['id'] in qid: bad.append(f"question {q['id']} twice")
    qid.add(q['id'])
    if len(q['options']) < 4 or len({o.strip().lower() for o in q['options']}) != len(q['options']): bad.append(f"{q['id']}: options")
    if not 0 <= q['answer'] < len(q['options']): bad.append(f"{q['id']}: answer")
    if not q.get('explanation'): bad.append(f"{q['id']}: no explanation")
    if 'why' in q and len(q['why']) != len(q['options']): bad.append(f"{q['id']}: explanations of the options")
    if q.get('pic'): need(q['pic']['src'], q['id'])
for st in Q['sets']:
    qs = J('data-qbank/' + st['file'])['questions']
    if len(qs) != st['n']: bad.append(f"set {st['id']}: {len(qs)} questions, index says {st['n']}")
    for q in qs: ask(q, st['id'])
n['questions'] = tot; C = J('data-qbank/cases.json')['cases']; n['cases'] = len(C)
for c in C:
    for q in c['questions']: ask(q, c['id'])
# 5 page and modules
h = open('index.html', encoding='utf-8').read()
for u in re.findall(r'(?:src|href)="([^"#]+)"', h):
    if not re.match(r'(https?:|data:|mailto:)', u) and u not in ('./',): need(u.split('?')[0] + ('index.html' if u.split('?')[0].endswith('/') else ''), 'index.html')
for f in glob.glob('*.js') + glob.glob('anims/*.js'):
    for u in re.findall(r"""from '(\.[^']+)'""", open(f, encoding='utf-8').read()): need(os.path.normpath(os.path.join(os.path.dirname(f), u.split('?')[0])), f)
vers = {v for f in glob.glob('*.js') + glob.glob('anims/*.js') + ['index.html'] for v in re.findall(r"\?v=(e\d+)", open(f, encoding='utf-8').read())}
if len(vers) > 1: bad.append(f'several versions in one release: {sorted(vers)}')
# 6 outside links
if '--online' in sys.argv:
    ua = {'User-Agent': 'VirtualEmbryologyAtlas-linkcheck/1.0 (https://hesham977.github.io/Virtual-Embryology-Atlas/)'}
    com = [u for u in links if 'commons.wikimedia.org/wiki/File:' in u]; titles = [urllib.parse.unquote(u.split('/wiki/')[1]).split('#')[0].replace('_', ' ') for u in com]
    for i in range(0, len(titles), 50):
        d = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'redirects': 1, 'titles': '|'.join(titles[i:i + 50])}).encode()
        for _ in range(4):
            try: r = json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php', d, ua), timeout=60)); break
            except Exception as e: err = e; time.sleep(20)
        else: warn.append(f'Commons did not answer: {err}'); break
        bad += [f"Commons file gone: {p['title']}" for p in r['query']['pages'].values() if 'missing' in p]; time.sleep(1.5)
    rest = [u for u in links if u not in com] + [u for u in re.findall(r'href="(https?://[^"]+)"', h)]
    for u in dict.fromkeys(rest):
        try: urllib.request.urlopen(urllib.request.Request(u, headers=ua), timeout=40)
        except urllib.error.HTTPError as e: (bad if e.code in (404, 410) else warn).append(f'{e.code} {u}')
        except Exception as e: warn.append(f'{type(e).__name__} {u}')
        time.sleep(1)
    n['outside links'] = len(com) + len(dict.fromkeys(rest))
print(' · '.join(f'{v} {k}' for k, v in n.items()))
for x in warn: print('note:', x)
print('\n'.join('ERROR: ' + x for x in bad) or 'No errors.'); sys.exit(bool(bad))
