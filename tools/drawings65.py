import subprocess,math,sys,asyncio
W,H=1440,960
C=dict(b='#3f82c8',g='#4d9a63',o='#d98a24',r='#c0392b',p='#7e4ba6',t='#2b9d97',y='#e6c229',k='#5a5563',n='#e8ad86')
def lite(c,f=.45):
    v=[int(c[i:i+2],16) for i in(1,3,5)]; return '#'+''.join('%02x'%int(x+(255-x)*f) for x in v)
def dark(c,f=.25):
    v=[int(c[i:i+2],16) for i in(1,3,5)]; return '#'+''.join('%02x'%int(x*(1-f)) for x in v)
G={}
def gr(c):
    i='g'+c[1:]; G[i]=f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{lite(c,.28)}"/><stop offset="1" stop-color="{dark(c,.12)}"/></linearGradient>'; return f'url(#{i})'
def sp(c):
    i='s'+c[1:]; G[i]=f'<radialGradient id="{i}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="{lite(c,.6)}"/><stop offset=".55" stop-color="{c}"/><stop offset="1" stop-color="{dark(c,.4)}"/></radialGradient>'; return f'url(#{i})'
def box(x,y,w,h,t,c,fs=26,tc='#fff',r=18):
    L=t.split('\n'); s=f'<rect x="{x+4}" y="{y+6}" width="{w}" height="{h}" rx="{r}" fill="#000" opacity=".18"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{gr(c)}" stroke="{dark(c)}" stroke-width="1.500"/>'
    for i,l in enumerate(L): s+=tx(x+w/2,y+h/2+fs*.36+(i-(len(L)-1)/2)*fs*1.25,l,fs,tc,'middle',700)
    return s
def tx(x,y,t,fs=26,c='#2c2833',a='middle',w=400): return f'<text x="{x}" y="{y}" font-size="{fs}" fill="{c}" text-anchor="{a}" font-weight="{w}">{t}</text>'
def ball(x,y,r,c,o=1): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{sp(c)}" opacity="{o}"/>'
def line(p,c,w=6,dash='',arrow=False,bar=False,o=1):
    d='M'+' L'.join(f'{a},{b}' for a,b in p) if isinstance(p,list) else p
    s=f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {"stroke-dasharray="+chr(34)+dash+chr(34) if dash else ""} opacity="{o}"/>'
    if arrow or bar:
        (x0,y0),(x1,y1)=p[-2],p[-1]; a=math.atan2(y1-y0,x1-x0)
        if arrow:
            k=w*2.8; q=[(x1+k*.9*math.cos(a),y1+k*.9*math.sin(a)),(x1+k*.8*math.cos(a+2.2),y1+k*.8*math.sin(a+2.2)),(x1+k*.8*math.cos(a-2.2),y1+k*.8*math.sin(a-2.2))]
            s+=f'<polygon points="{" ".join(f"{u:.1f},{v:.1f}" for u,v in q)}" fill="{c}"/>'
        else:
            k=w*2.6; s+=f'<line x1="{x1+k*math.cos(a+1.571)}" y1="{y1+k*math.sin(a+1.571)}" x2="{x1-k*math.cos(a+1.571)}" y2="{y1-k*math.sin(a+1.571)}" stroke="{c}" stroke-width="{w*1.2}" stroke-linecap="round"/>'
    return s
def cell(x,y,rx,ry,c,nx=None,ny=None,nr=34,nc='#6a55a8'):
    s=f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{sp(c)}" stroke="{dark(c,.3)}" stroke-width="3" opacity=".96"/>'
    return s+(ball(nx if nx else x,ny if ny else y,nr,nc) if nr else '')
def svg(b): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="DejaVu Sans, sans-serif"><defs><radialGradient id="bg"><stop offset="0" stop-color="#fdfcfb"/><stop offset="1" stop-color="#efedf2"/></radialGradient>{"".join(G.values())}</defs><rect width="{W}" height="{H}" fill="url(#bg)"/>{b}</svg>'
D={}
# 1. signals
s=tx(380,80,'PARACRINE: through the space',32,w=700)+tx(1080,80,'JUXTACRINE: by contact',32,w=700)+line([(730,60),(730,900)],'#bbb6c4',3,'10 12')
s+=cell(170,360,125,115,C['o'])+cell(590,360,115,115,C['b'])
import random; random.seed(4)
for i in range(26):
    u=random.random()**1.5; s+=ball(306+u*126,360+random.uniform(-100,100)*(1-.4*u),9,C['r'])
for d in(-55,0,55): s+=line([(466,360+d*.95),(488,360+d*.95)],C['k'],9)+f'<path d="M448,{360+d*.95-17} a17,17 0 0 1 0,34" fill="none" stroke="{C["k"]}" stroke-width="8"/>'
s+=tx(170,520,'sending cell',26,w=700)+tx(590,520,'receiving cell',26,w=700)+tx(380,205,'growth factors',26,C['r'],w=700)+tx(432,250,'receptors',24,C['k'],w=700)
for i,(t,c) in enumerate((('FGF',C['b']),('WNT',C['g']),('HEDGEHOG',C['o']),('TGF-β / BMP',C['p']))): s+=box(70+(i%2)*330,610+(i//2)*110,300,84,t,c)
s+=tx(380,890,'The four large families of signals',25)
s+=cell(930,360,135,125,C['p'])+cell(1240,360,135,125,C['t'])
for d in(-60,0,60):
    s+=ball(1066,360+d,14,C['y'])+f'<path d="M1070,{360+d-19} a19,19 0 0 1 0,38" fill="none" stroke="{C["r"]}" stroke-width="8"/>'
s+=tx(1000,190,'Delta, Jagged',26,dark(C['y'],.3),w=700)+tx(1190,190,'Notch',26,C['r'],w=700)+line([(1135,360),(1180,360)],C['r'],6,arrow=True)
s+=tx(930,530,'signal',26,w=700)+tx(1230,530,'receiver',26,w=700)
s+=tx(1080,640,'Notch is cut inside the receiving cell.',25)+tx(1080,680,'Its inner part goes to the nucleus',25)+tx(1080,720,'and switches genes on.',25)+tx(1080,800,'Uses: somite clock, neurons, arteries,',25)+tx(1080,840,'bile ducts',25)
D['signals4']=s
# 2. gene switch
s=tx(720,70,'A GENE IS SWITCHED ON',32,w=700)+line('M60,250 L1380,250','#8d88a0',12)
s+=box(110,218,210,64,'ENHANCER',C['p'],24)+box(640,218,200,64,'PROMOTER',C['o'],24)+box(860,218,460,64,'GENE',C['b'],26)
s+=ball(180,182,32,C['r'])+ball(250,182,32,C['g'])+line('M300,185 C400,110 560,110 650,160',C['k'],5,'12 10')+tx(215,128,'transcription factors',24,w=700)
s+=f'<ellipse cx="735" cy="178" rx="78" ry="40" fill="{sp(C["t"])}"/>'+tx(735,186,'RNA pol',22,'#fff',w=700)+line([(820,178),(900,178)],C['t'],7,arrow=True)
s+=line([(1090,290),(1090,340)],C['k'],7,arrow=True)+tx(1130,330,'transcription',23,a='start')
s+=line('M930,395 q20,-22 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0',C['r'],8)+tx(1290,403,'mRNA',25,C['r'],'start',700)
s+=line([(1090,430),(1090,470)],C['k'],7,arrow=True)+tx(1130,462,'translation',23,a='start')
for i in range(9): s+=ball(960+i*32,525+(10 if i%2 else -10),20,C['g'])
s+=tx(1290,535,'protein',25,C['g'],'start',700)
s+=tx(350,360,'The enhancer can lie far away:',24)+tx(350,395,'the DNA bends and brings it',24)+tx(350,430,'to the promoter.',24)
s+=line([(60,590),(1380,590)],'#cfcad8',3)+tx(720,640,'EPIGENETICS: the sequence stays the same, the reading changes',28,w=700)
def nuc(x,y): return f'<ellipse cx="{x}" cy="{y}" rx="44" ry="50" fill="{sp(C["n"])}"/>'+line(f'M{x-46},{y-14} q46,26 92,0',C['k'],7)+line(f'M{x-46},{y+18} q46,26 92,0',C['k'],7)
for i in range(3):
    x=140+i*190; s+=nuc(x,770)+(line(f'M{x+46},788 q50,40 98,-32',C['k'],7) if i<2 else '')+line([(x+10,720),(x+22,690)],C['g'],6)+ball(x+24,684,12,C['g'])
s+=tx(330,870,'OPEN: histones acetylated',26,C['g'],w=700)+tx(330,908,'gene can be read',24)
for i in range(5):
    x=880+i*92; s+=nuc(x,770)+line([(x,722),(x,700)],C['r'],6)+f'<rect x="{x-11}" y="678" width="22" height="22" rx="4" fill="{C["r"]}"/>'
s+=tx(1064,870,'CLOSED: DNA methylated',26,C['r'],w=700)+tx(1064,908,'gene is silent',24)
D['genesw']=s
# 3. neural induction
s=tx(720,70,'NEURAL INDUCTION: the default of the ectoderm is neural',32,w=700)
for i in range(22):
    x=95+i*59.5; m=6<=i<=15; s+=f'<rect x="{x-27}" y="{300}" width="54" height="104" rx="13" fill="{gr(C["b"] if m else C["n"])}" stroke="#7a6a78" stroke-width="1.500"/>'+ball(x,366,13,'#6a55a8')
random.seed(2)
for i in range(70):
    x=random.uniform(70,1370); 
    if 430<x<1010 and random.random()<.94: continue
    s+=ball(x,random.uniform(205,285),9,C['r'])
s+=tx(230,170,'BMP4 present',28,C['r'],w=700)+tx(1210,170,'BMP4 present',28,C['r'],w=700)+tx(720,170,'BMP4 blocked',28,C['b'],w=700)
s+=tx(230,450,'EPIDERMIS',28,dark(C['n'],.35),w=700)+tx(1210,450,'EPIDERMIS',28,dark(C['n'],.35),w=700)+tx(720,450,'NEURAL PLATE',28,C['b'],w=700)
s+=f'<ellipse cx="720" cy="640" rx="150" ry="58" fill="{sp(C["t"])}"/>'+tx(720,636,'NODE, NOTOCHORD',22,'#fff',w=700)+tx(720,664,'prechordal plate',20,'#fff')
for a in(520,720,920): s+=line([(720+(a-720)*.5,575),(a,482)],C['g'],8,arrow=True)
s+=box(150,540,270,58,'NOGGIN',C['g'])+box(150,612,270,58,'CHORDIN',C['g'])+box(150,684,270,58,'FOLLISTATIN',C['g'])
s+=line([(440,640),(560,640)],C['k'],5,'8 9')
s+=box(1020,590,330,100,'WNT and FGF\nhindbrain, spinal cord',C['p'],23)
s+=tx(720,808,'The organizer secretes blockers of BMP4. Ectoderm without BMP4 becomes neural tissue.',25)+tx(720,850,'WNT3A and FGF then give its caudal part the character of hindbrain and spinal cord.',25)
s+=tx(720,908,'At the border a middle level of BMP makes the neural crest.',25)
D['nodeind']=s
# 4. cilium
s=line([(720,40),(720,845)],'#bbb6c4',3,'10 12')+tx(360,70,'NO SIGNAL',32,C['r'],w=700)+tx(1080,70,'SHH PRESENT',32,C['g'],w=700)
for k,ox in((0,360),(1,1080)):
    s+=f'<path d="M{ox-280},470 q0,-60 60,-60 L{ox-34},410 L{ox-34},190 a34,34 0 0 1 68,0 L{ox+34},410 L{ox+220},410 q60,0 60,60 L{ox+280},770 q0,60 -60,60 L{ox-220},830 q-60,0 -60,-60 z" fill="{sp(C["n"])}" stroke="{dark(C["n"],.35)}" stroke-width="5"/>'
    s+=line([(ox-10,200),(ox-10,430)],'#a07b66',4)+line([(ox+10,200),(ox+10,430)],'#a07b66',4)+f'<ellipse cx="{ox}" cy="700" rx="130" ry="85" fill="{sp("#8f7cc4")}"/>'
    s+=line([(ox-90,700),(ox+90,700)],'#fff',5)
s+=box(300,300,120,46,'PTCH1',C['r'],22,r=10)+box(150,480,110,46,'SMO',C['t'],22,r=10)+line([(292,323),(205,323),(205,460)],C['r'],5,bar=True)
s+=tx(60,240,'primary cilium',24,a='start',w=700)+line([(255,232),(318,232)],C['k'],3)
s+=box(270,560,180,46,'GLI repressor',C['k'],20,r=10)+line([(360,612),(360,668)],C['k'],6,bar=True)+tx(360,745,'genes off',25,'#fff',w=700)
s+=ball(1176,232,14,C['y'])+ball(1200,262,14,C['y'])+ball(1220,222,14,C['y'])+tx(1240,240,'SHH',26,dark(C['y'],.35),'start',700)+box(1200,300,120,46,'PTCH1',C['r'],22,r=10)+tx(1335,332,'leaves',20,a='start')
s+=box(1025,255,110,46,'SMO',C['t'],22,r=10)+line([(1080,310),(1080,540)],C['t'],6,arrow=True)+box(990,560,180,46,'GLI activator',C['g'],20,r=10)+line([(1080,612),(1080,662)],C['g'],7,arrow=True)+tx(1080,745,'genes on',25,'#fff',w=700)
s+=tx(720,880,'The Hedgehog pathway works in the primary cilium. A faulty cilium disturbs',23)+tx(720,914,'the limbs, the face, the brain and the kidney.',23)
D['cilium']=s
# 5. arteries of the limbs
R='#c8372d'; O='#d98a24'; Pn='#7e4ba6'; Gy='#a9a3b2'
def limb(x,y,L,w): return f'<path d="M{x-w},{y} C{x-w-6},{y+L*.4} {x-w*.7},{y+L*.6} {x-w*.75},{y+L*.8} Q{x-w*.9},{y+L} {x},{y+L} Q{x+w*.9},{y+L} {x+w*.75},{y+L*.8} C{x+w*.7},{y+L*.6} {x+w+6},{y+L*.4} {x+w},{y} Z" fill="{lite(C["n"],.45)}" stroke="{C["n"]}" stroke-width="4"/>'
s=tx(360,56,'UPPER LIMB',32,w=700)+tx(1080,56,'LOWER LIMB',32,w=700)+line([(720,40),(720,930)],'#bbb6c4',3,'10 12')
for x,t in((130,'1. axis artery'),(360,'2. median artery'),(590,'3. adult')): s+=limb(x,110,690,72)+tx(x,850,t,24,w=700)
s+=line([(130,110),(130,690)],R,12)+line('M95,720 Q130,690 165,720 M130,690 L130,735',R,6)
s+=line([(360,110),(360,430)],R,12)+line([(360,430),(360,690)],Pn,10)+line([(374,430),(374,640)],O,6)+line('M325,720 Q360,690 395,720 M360,690 L360,735',R,6)
s+=line([(590,110),(590,430)],R,12)+line('M590,430 C540,470 548,600 556,700',R,10)+line('M590,430 C640,470 632,600 624,700',R,10)+line([(590,440),(590,640)],O,7)+line('M556,700 Q590,735 624,700',R,8)
s+=tx(500,190,'brachial',20,R,'end',700)+line([(505,184),(580,184)],R,2)+tx(480,560,'radial',20,R,'end',700)+line([(484,553),(540,553)],R,2)+tx(655,480,'ulnar',20,R,'start',700)+line([(652,474),(620,474)],R,2)
s+=tx(350,893,'orange: anterior interosseous, rest of the axis artery',20)+tx(350,923,'violet: median artery, normally shrinks',20)
for x,t in((850,'1. axis (sciatic)'),(1080,'2. femoral joins'),(1310,'3. adult')): s+=limb(x,110,690,78)+tx(x,850,t,24,w=700)
s+=line([(850,110),(850,720)],O,12)
s+=line([(1062,110),(1062,430)],O,9)+line('M1105,110 C1108,250 1100,360 1072,430',R,11)+line([(1067,430),(1067,720)],O,10)
s+=line('M1290,110 L1290,200',O,8)+line([(1290,215),(1290,400)],Gy,4,'7 11')+line('M1335,110 C1340,250 1330,370 1300,430',R,12)+line([(1300,430),(1300,520)],O,11)+line('M1300,520 C1276,560 1276,640 1282,710',R,8)+line([(1303,520),(1308,700)],O,8)+line('M1300,520 C1338,560 1338,640 1332,710',R,8)
s+=tx(1432,300,'femoral',20,R,'end',700)+tx(1225,470,'popliteal',20,O,'end',700)+line([(1229,463),(1288,463)],O,2)+tx(1262,170,'inferior',19,O,'end',700)+tx(1262,192,'gluteal',19,O,'end',700)+tx(1225,600,'fibular',19,O,'end',700)+line([(1229,594),(1300,594)],O,2)
s+=tx(1080,893,'orange: axis artery and what stays of it',20)+tx(1080,923,'red: femoral artery and the new tibial arteries',20)
D['limbart']=s
# 6. kidneys
def kid(x,y,sc,c,flip=1,rot=0): return f'<g transform="translate({x},{y}) rotate({rot}) scale({sc*flip},{sc})"><path d="M0,-70 C48,-70 58,-20 52,10 C46,56 20,74 -4,70 C-30,66 -30,34 -14,14 C-6,4 -6,-8 -14,-18 C-32,-44 -28,-70 0,-70 Z" fill="{sp(c)}" stroke="{dark(c,.35)}" stroke-width="3"/></g>'
def bl(x,y): return f'<path d="M{x-56},{y-20} Q{x},{y-52} {x+56},{y-20} Q{x+52},{y+48} {x},{y+56} Q{x-52},{y+48} {x-56},{y-20} Z" fill="{sp(C["y"])}" stroke="#a98a20" stroke-width="3"/>'
s=''
Kc='#a8433a'; U='#e0a020'
for i,(x,t) in enumerate(((210,'NORMAL'),(550,'CROSSED'),(890,'CROSSED, FUSED'),(1230,'EXTRA KIDNEY'))):
    s+=tx(x,70,t,25,w=700)+line([(x,120),(x,470)],'#c8372d',16)+line([(x,470),(x-60,560)],'#c8372d',12)+line([(x,470),(x+60,560)],'#c8372d',12)+bl(x,770)
def ur(d): return line(d,U,8)
s+=kid(120,260,1,Kc,-1)+kid(300,240,1,Kc)+ur('M134,280 C160,420 150,600 178,756')+ur('M286,260 C262,420 270,600 242,756')
s+=kid(460,240,1,Kc,-1)+kid(462,420,.92,'#c96a3a',-1)+ur('M474,260 C500,420 490,600 518,756')+ur('M476,440 C520,560 640,560 582,756')
s+=kid(800,240,1,Kc,-1)+kid(812,352,1,'#c96a3a',-1,-8)+ur('M814,260 C838,430 830,600 858,756')+ur('M826,372 C850,520 990,560 922,756')
s+=kid(1140,260,1,Kc,-1)+kid(1320,230,.95,Kc)+kid(1322,400,.6,'#c96a3a')+ur('M1154,280 C1180,420 1170,600 1198,756')+ur('M1306,250 C1270,420 1290,600 1262,756')+ur('M1313,412 C1290,460 1284,500 1283,560')
s+=tx(210,890,'each ureter on its own side',21)+tx(550,890,'one kidney has crossed;',21)+tx(550,920,'its ureter opens normally',21)+tx(890,890,'its upper pole joins the',21)+tx(890,920,'lower pole of the other',21)+tx(1230,890,'very rare; often small, with',21)+tx(1230,920,'its own or a shared ureter',21)
D['ectopkid']=s
names=sys.argv[1:] or list(D)
H0='<!doctype html><style>*{margin:0}</style>'
import json
for n in names: open(f'dr/{n}.html','w').write(H0+svg(D[n]))
json.dump(names,open('dr/list.json','w'))
