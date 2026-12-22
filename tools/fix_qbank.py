"""Corrections to the embryology Question Bank and Clinical Cases after the full review (December 2026). Usage: python3 fix_qbank.py data-qbank"""
import json,sys,os
D=sys.argv[1]
Q={
'E-gameto-03':{'explanation':'They arise in the epiblast, move to the yolk sac wall, then migrate along the dorsal mesentery to the genital ridges, which they reach in about week 5 to 6. Stray cells may form teratomas.'},
'E-gameto-06':{'explanation':'ZP3 is the classical receptor; other zona proteins also take part. Acrosomal enzymes help the sperm pass through the zona.'},
'E-gameto-18':{'explanation':'Atresia reduces them to about 1 to 2 million at birth and, by most embryology textbooks, about 40,000 at puberty. Fewer than 500 are ever ovulated.'},
'E-face-13':{'explanation':'Most cases are due to mutations in TCOF1 (treacle), which reduce the neural crest cells that build the first arch skeleton.'},
'E-heart-01':{'explanation':'The cardiovascular system is the first system to function. Blood begins to circulate in the embryo around the same time, early in the fourth week.'},
'E-heart-10':{'explanation':'Without mixing through a shunt it is incompatible with life. It is the commonest cause of cyanotic heart disease in newborns and is more frequent when the mother has diabetes.'},
'E-uro-08':{'explanation':'The mesonephric ducts are at first taken into the wall as the trigone; their lining is later replaced by endodermal epithelium.'},
'E-terat-20':{'explanation':'Treponema pallidum can cross the placenta as early as 6 to 8 weeks, at any stage of maternal infection. Early treatment of the mother prevents most fetal disease.'},
}
OPT={'E-limbs-08':('Black infants mainly','Infants of diabetic mothers only')}
CQ={
'C15a':'It is a remnant of the cervical sinus and lies lateral, at the front border of the sternocleidomastoid.',
'C20a':'The aorta leaves the right ventricle and the pulmonary artery the left, so two separate circulations run in parallel.',
'C23c':'Turner syndrome (45,X): short stature and webbed neck with coarctation of the aorta.',
'C28a':'It is the commonest cause of painless, heavy rectal bleeding in a toddler; remember the rule of twos.',
'C35a':'In hypospadias the opening is on the ventral surface; in epispadias it is on the dorsum.',
'C40a':'Cataract, deafness and patent ductus arteriosus form the classic triad of congenital rubella.',
}
def dump(o,p,ind): json.dump(o,open(p,'w'),ensure_ascii=False,**({'indent':1} if ind else {'separators':(',',':')}))
n=0
for s in json.load(open(f'{D}/index.json'))['sets']:
    p=f"{D}/{s['file']}";raw=open(p).read();d=json.loads(raw);hit=0
    for q in d['questions']:
        if q['id'] in Q: q.update(Q[q['id']]);hit=1;n+=1
        if q['id'] in OPT: a,b=OPT[q['id']];q['options']=[b if o==a else o for o in q['options']];assert b in q['options'];hit=1;n+=1
    if hit: dump(d,p,'\n ' in raw[:50])
p=f'{D}/cases.json';raw=open(p).read();d=json.loads(raw)
for c in d['cases']:
    for q in c['questions']:
        if q['id'] in CQ: q['explanation']=CQ[q['id']];n+=1
dump(d,p,'\n ' in raw[:50]);print(n,'of',len(Q)+len(OPT)+len(CQ))
