# Adds the lecture "Genes and signals of development" and the topics found missing when the lectures were compared with the indexes of the reference textbooks (e65). Run from the atlas folder.
import json,os
R='data-les/'
def load(i): return json.load(open(f'{R}e{i}.json'))
P=dict(
 signals4=("Two ways to send a signal","Drawing. Left: growth factors leave one cell and reach the receptors of its neighbours. Right: a protein in the membrane of one cell touches Notch in the membrane of the next cell."),
 genesw=("How a gene is switched on, and epigenetics","Drawing. Top: transcription factors on the enhancer bring the RNA polymerase to work at the promoter. Bottom: open and closed chromatin."),
 nodeind=("Neural induction","Drawing of the ectoderm in the third week, cut across. Where BMP4 acts, the ectoderm becomes epidermis; where the node and the notochord block it, the neural plate forms."),
 cilium=("Sonic hedgehog and the primary cilium","Drawing. Without the signal PTCH1 keeps SMO out of the cilium and the genes stay off. With SHH, PTCH1 leaves, SMO enters and the genes are switched on."),
 limbart=("Arteries of the limbs, from the axis artery to the adult","Schematic drawing, not to scale. The axis artery is the first artery of each limb bud."),
 ectopkid=("Crossed ectopia and extra kidney","Schematic drawing. The number of ureters and the side where they open show how each anomaly arose."))
def f(k): return {"f":f"data-les/img/{k}.webp","t":P[k][0],"d":P[k][1],"l":[]}
def a(i,s,*z): return {"a":[i,s,*z]}
def add(i,title,im,after=None,**o):
    d=load(i); T=d['topics']; T[:]=[t for t in T if t['t']!=title]; T.append({"t":title,"im":im,**o}); save(i,d)
def save(i,d):
    p=f'{R}e{i}.json'
    if os.path.exists(p): os.remove(p)
    json.dump(d,open(p,'w'),ensure_ascii=False,separators=(',',':'))
N='\u00a0'
save(44,{"t":"Genes and signals of development","topics":[
 {"t":"From gene to protein","im":[f('genesw'),a('hox',1),a('stemcells',0)],
  "n":["About **20,000** genes make many more proteins: one gene can be cut and joined in different ways (**alternative splicing**).","DNA → (transcription) → **mRNA** → (translation) → **protein**. Exons stay in the mRNA, introns are cut out.","Every cell has the same genes. Cells differ because **different genes are switched on**."]},
 {"t":"Switching a gene on: promoter, enhancer, transcription factor","im":[f('genesw'),a('cordcode',2),a('hox',2)],
  "tb":[[["Part","Work"],["**Promoter**","Just before the gene; RNA polymerase starts here"],["**Enhancer**","May lie far away; says **where and when** the gene works"],["**Silencer**","Turns the gene down"],["**Transcription factor**","Protein that binds the DNA: HOX, PAX, SOX, TBX, GATA"]]],
  "n":["One transcription factor can start a whole programme: **MYOD** makes a cell a muscle cell, **SRY** starts the testis."],
  "cl":["The gene can be healthy and its **enhancer** faulty: a change in the limb enhancer of *SHH* gives an extra thumb while the rest of the body is normal."]},
 {"t":"Epigenetics, imprinting and X-inactivation","im":[f('genesw'),a('imprinting',2),a('imprinting',3),a('xinact',0),a('xinact',1)],
  "n":["**Epigenetics:** marks on the DNA or the histones that change the reading of a gene, not its sequence, and pass to the daughter cells.","**Methylation of DNA** silences a gene. **Acetylation of histones** opens it.","**Imprinting:** a small group of genes works only from the copy of the father or only from that of the mother."],
  "cl":["**Prader–Willi** and **Angelman** syndromes, **Beckwith–Wiedemann** syndrome: faults of imprinting. **Rett** syndrome: the protein that reads methylated DNA (MECP2) is missing."]},
 {"t":"Induction and competence","im":[a('eyegenes',0),a('eyegenes',1),a('eyegenes',4),a('kidgenes',1),a('kidgenes',2)],
  "n":["**Induction:** one tissue (the inducer) makes another (the responder) change.","**Competence:** the responder must be able to answer, and only for a limited time.","Often the two talk in turns, epithelium with mesenchyme."],
  "tb":[[["Inducer","Responder","Result"],["Notochord","Ectoderm","Neural plate"],["Optic vesicle","Surface ectoderm","Lens"],["Ureteric bud","Metanephric mesenchyme","Nephrons, and the bud branches"],["Apical ridge","Limb mesenchyme","Outgrowth of the limb"],["Tooth mesenchyme","Oral epithelium","Enamel organ"]]]},
 {"t":"Signals that travel: FGF, WNT, Hedgehog, TGF-β","im":[f('signals4'),a('morphogens',1),a('morphogens',2),a('cordcode',1)],
  "n":["**Paracrine** signals leave the cell and reach its neighbours. A **morphogen** acts by its concentration: high, middle and low levels give different cells."],
  "tb":[[["Family","Examples of its work"],["**FGF**","Outgrowth of the limb, midbrain–hindbrain border, bone growth, branching of the lung"],["**WNT**","Primitive streak, dorsal side of the limb, kidney, ovary"],["**Hedgehog** (SHH, IHH, DHH)","Ventral neural tube, thumb-to-little-finger axis, midline of the face; cartilage; testis"],["**TGF-β** family (BMP, nodal, activin, AMH)","Left side of the body, dorsal neural tube, bone, loss of the female ducts in the male"]]]},
 {"t":"Signals by contact: Notch","im":[f('signals4'),a('somites',1),a('somites',2),a('angiogenesis',1)],
  "n":["**Juxtacrine** signals need touch. **Delta** or **Jagged** on one cell binds **Notch** on the next; the inner part of Notch is cut off and goes to the nucleus.","**Lateral inhibition:** a cell that becomes a neuron stops its neighbours from doing the same."],
  "cl":["*JAG1* or *NOTCH2*: **Alagille** syndrome (few bile ducts, heart, vertebrae). *DLL3*: vertebrae that are not separated properly (**spondylocostal dysostosis**)."]},
 {"t":"From the receptor to the nucleus","im":[f('signals4'),f('cilium'),a('achondro',2)],
  "tb":[[["Signal","Receptor","Messenger to the nucleus"],["FGF, EGF, VEGF, GDNF","**Receptor tyrosine kinase**","RAS–MAP kinase"],["TGF-β, BMP","Serine–threonine kinase","**SMAD**"],["WNT","Frizzled","**β-catenin**"],["Hedgehog","PTCH1, then SMO","**GLI**"],["Delta, Jagged","Notch","Its own inner part"],["Retinoic acid, steroids","Inside the cell","The receptor itself binds the DNA"]]],
  "cl":["Too much signal can harm as much as too little: **FGFR3** that is always on gives **achondroplasia**; **RET** that does not work gives **Hirschsprung** disease, and RET that is always on gives tumours of the thyroid (**MEN 2**)."]},
 {"t":"Hedgehog and the primary cilium","im":[f('cilium'),a('morphogens',2),a('morphogens',3),a('holopros',4),a('holopros',1)],
  "n":["Almost every cell carries one **primary cilium** that does not beat: an antenna for signals.","No SHH: **PTCH1** holds back **SMO**, and GLI keeps the genes off. SHH present: SMO enters the cilium and GLI switches the genes on."],
  "cl":["Loss of *SHH*: **holoprosencephaly**. Loss of one *PTCH1*: **Gorlin** syndrome (basal cell cancers, jaw cysts). *GLI3*: **Greig** and **Pallister–Hall** syndromes, with extra fingers.","Cholesterol is bound to SHH: in **Smith–Lemli–Opitz** syndrome (cholesterol cannot be made) the signal suffers."]},
 {"t":"Ciliopathies: diseases of the cilia","im":[f('cilium'),a('situs',0),a('situs',2),a('pkd',1),a('pkd',2)],
  "n":["**Motile** cilia move mucus, sperm and the fluid at the node. **Primary** cilia receive signals. One fault can touch many organs."],
  "tb":[[["Disease","Main signs"],["**Primary ciliary dyskinesia**","Chronic cough, sinusitis, infertility; organs reversed in about half (**Kartagener**)"],["**Polycystic kidney disease**","Cysts of the kidney; liver"],["**Bardet–Biedl**","Extra fingers, obesity, retina fails, kidney"],["**Joubert**","Cerebellar vermis small (\"molar tooth\" on MRI), breathing irregular"],["**Meckel–Gruber**","Encephalocele, cystic kidneys, extra fingers; lethal"]]]},
 {"t":"The organizer and neural induction","im":[f('nodeind'),a('bmpborder',0),a('bmpborder',1),a('bmpborder',2),a('neurulation',0)],
  "n":["The **primitive node** is the organizer of the embryo.","**BMP4** in the ectoderm makes **epidermis**. The node, the notochord and the prechordal plate secrete **noggin, chordin and follistatin**, which block BMP4: here the ectoderm becomes **neural plate**.","**FGF** and **WNT** give the caudal part the character of hindbrain and spinal cord."],
  "cl":["A second organizer gives a second axis: this is one way to explain **conjoined twins**."]},
 {"t":"The axes of the body and the fate map","im":[a('gastrulation',1),a('gastrulation',3),a('gastrulation',4),a('situs',0),a('hox',0)],
  "tb":[[["Axis","Who decides"],["**Head–tail**","Anterior visceral endoderm (blocks nodal in the head end), primitive streak (**nodal**), then **HOX** genes"],["**Dorsal–ventral**","BMP4 (ventral) against chordin, noggin (dorsal)"],["**Left–right**","Cilia at the node → **NODAL, LEFTY2** on the left → **PITX2**"]],
        [["Epiblast cells that enter","Become"],["Through the **node**","Prechordal plate, notochord"],["Cranial part of the streak","Paraxial mesoderm: somites"],["Middle part","Intermediate mesoderm: kidney, gonads"],["Further caudal","Lateral plate mesoderm"],["Caudal end","Extra-embryonic mesoderm"]]],
  "n":["**Brachyury (T)** is needed for the cells to move in and for the notochord."],
  "cl":["Too little caudal mesoderm: **caudal regression syndrome** (maternal diabetes)."]},
 {"t":"Genes behind birth defects","im":[a('cranio',4,0.6),a('holopros',4),a('achondro',2)],
  "tb":[[["Gene","Defect"],["*SHH*","Holoprosencephaly"],["*PAX3*","Waardenburg syndrome"],["*PAX6*","Aniridia"],["*PAX2*","Renal–coloboma syndrome"],["*TBX5*","Holt–Oram: heart and thumb"],["*TBX1* (22q11.2)","DiGeorge syndrome"],["*NKX2-5*","Atrial septal defect with heart block"],["*FGFR2*","Apert, Crouzon, Pfeiffer syndromes"],["*FGFR3*","Achondroplasia"],["*SOX9*","Campomelic dysplasia, often with sex reversal in 46,XY"],["*HOXD13*","Fingers joined and doubled (synpolydactyly)"],["*RET*, *EDNRB*","Hirschsprung disease"],["*WT1*","Wilms tumour, gonads"],["*TCOF1*","Treacher Collins syndrome"]]]}]})
add(24,'Arteries of the limbs',[f('limbart'),a('angiogenesis',1),a('limb',2)],
 n=["The first artery of each limb bud is the **axis artery**. New branches join it and most of it is replaced.","**Upper limb:** it becomes the **axillary, brachial and anterior interosseous** arteries. A **median artery** feeds the hand for a time and shrinks after about week 8, when the **radial** and **ulnar** arteries take over.","**Lower limb:** the axis artery is the **sciatic artery**, from the umbilical (internal iliac) artery. The **femoral** artery, from the external iliac, joins it at the knee. What stays: part of the **inferior gluteal**, the **popliteal** and the **fibular** arteries. Some textbooks also name the deep artery of the thigh."],
 cl=["**Persistent median artery:** common in the forearm; one that reaches the hand can press the median nerve in the carpal tunnel.","**Persistent sciatic artery:** rare (well under 0.1"+N+"%); it runs with the sciatic nerve, and an aneurysm forms in the buttock. The femoral pulse is weak while the foot pulses are present."])
add(28,'FGFR syndromes and severe dwarfism',[a('cranio',3),a('cranio',4,0.6),a('achondro',2),a('achondro',3)],
 n=["The receptor is **too active**, so sutures close early or cartilage grows too little. All are dominant; many are new mutations, more often from an **older father**."],
 tb=[[["Syndrome","Gene","Signs"],["**Crouzon**","FGFR2","Sutures closed early, shallow orbits, prominent eyes; hands normal"],["**Apert**","FGFR2","As Crouzon + fingers and toes joined (\"mitten\" hand)"],["**Pfeiffer**","FGFR1, FGFR2","Broad thumbs and big toes, sometimes cloverleaf skull"],["**Achondroplasia**","FGFR3","Short limbs, large head"],["**Hypochondroplasia**","FGFR3","Milder form"],["**Thanatophoric dysplasia**","FGFR3","Very short limbs, narrow chest, lethal; type II with **cloverleaf skull**"]]])
add(20,'Metals, chemicals and newer drugs',[a('teratogens',3),a('drugsone',2),a('drugsone',3),a('drugstwo',3)],
 tb=[[["Agent","Effect"],["**Organic mercury** (fish, polluted water)","Brain damage like cerebral palsy: **Minamata** disease"],["**Lead**","Abortion, small child, slow mental development"],["**Polychlorinated biphenyls**","Small child, dark skin"],["**Mycophenolate** (after a transplant)","Ear defects, cleft lip and palate, heart; early loss"],["**Methotrexate, aminopterin**","Skull and limb defects, small head; block folic acid"],["**Lithium**","Heart defects; the risk is small, Ebstein anomaly rare"],["**Topiramate**","Cleft lip"]]],
 n=["A medicine that the mother needs is **not** stopped without advice: untreated epilepsy or depression also harms. The aim is the safest drug in the lowest dose, planned before pregnancy."])
add(16,'Fetal origins of adult disease',[a('fgr',0),a('fgr',2),a('mothersick',3)],
 n=["**Barker hypothesis:** a fetus that is poorly fed adapts to save energy. In a rich world after birth the same settings favour disease.","Low birth weight is linked with **high blood pressure, coronary disease, type 2 diabetes and obesity** in adults.","Ways: fewer **nephrons**, changed insulin action, **epigenetic** marks."],
 cl=["It is a link in large groups, not a fate: most small babies are healthy adults, and growth, food and exercise after birth count as well."])
add(15,'Parasitic twin and fetus in fetu',[a('conjoined',1),a('conjoined',2,0.5),a('twinloss',3)],
 n=["**Parasitic (heteropagus) twin:** conjoined twins of unequal size; the small one is incomplete and depends on the other.","**Fetus in fetu:** a small monozygotic twin enclosed in the other, usually behind the peritoneum; it has a **vertebral column**, which a teratoma lacks.","**Acardiac twin:** no working heart; the other twin pumps for both (TRAP sequence)."])
add(7,'Rare sites: interstitial and heterotopic pregnancy',[a('ectopic',1),a('ectopic',4),a('ectopic',3)],
 tb=[[["Name","Meaning"],["**Interstitial (cornual)**","In the part of the tube inside the wall of the uterus; ruptures **later** and bleeds heavily"],["**Caesarean scar**","In the scar of the uterus: danger of accreta and rupture"],["**Cervical, ovarian, abdominal**","Each about 1–3"+N+"% of ectopic pregnancies or less"],["**Heterotopic**","One embryo in the uterus **and** one outside at the same time; very rare in nature, up to about 1 in 100 after IVF"]]],
 cl=["After assisted reproduction an embryo seen in the uterus does **not** exclude a second one in the tube."])
add(35,'Crossed kidney and extra kidney',[f('ectopkid'),a('kidneyasc',1),a('kidneyasc',4),a('ureterdup',2)],
 n=["**Crossed renal ectopia:** both kidneys on one side; more often the **left** one crosses to the right. About **90"+N+"%** are fused. The ureter of the crossed kidney returns and opens on its **own** side.","**Supernumerary kidney:** very rare; a second ureteric bud, or an early split, meets a separate piece of the metanephric blastema.","**Malrotation:** the hilum stays in front (not turned) or faces laterally (turned too far)."],
 cl=["Mostly silent, found by chance. Stones and obstruction are more common. An empty renal bed on ultrasound: look in the pelvis and on the other side before you say agenesis."])
add(19,'Fourth pouch sinus and other remnants',[a('digeorge',1),a('branchial',2),a('branchial',3)],
 n=["**Piriform sinus fistula:** a remnant of the third or fourth pouch from the piriform fossa to the thyroid, nearly always on the **left**.","**Ectopic thymus or parathyroid:** anywhere on the way from the jaw to the chest."],
 cl=["A child with a painful swelling of the **left lobe of the thyroid** again and again: think of this fistula.","If one parathyroid cannot be found at operation, look along the path of the **thymus**: the inferior ones travel with it."])
add(33,'Variations of the bile ducts and ectopic pancreas',[a('gallbud',4),a('gallbud',2),a('biliary',0,0.5)],
 n=["**Accessory hepatic ducts:** small extra ducts from the right lobe to the cystic duct or the gallbladder.","**Gallbladder:** folded fundus (Phrygian cap, common), double, inside the liver, or absent (rare).","**Ectopic pancreas:** small islands in the wall of the stomach, the duodenum or a Meckel diverticulum."],
 cl=["An accessory duct that is cut unseen in removal of the gallbladder leaks **bile** into the abdomen."])
add(39,'Epithalamus and the portal vessels of the pituitary',[a('diencep',1),a('diencep',4),a('pituitary',2)],
 n=["**Epithalamus:** from the roof and the uppermost part of the wall: **pineal gland, habenula, posterior commissure**. It is large at first and small in the adult.","**Hypophyseal portal system:** capillaries in the median eminence → portal veins along the stalk → capillaries of the anterior lobe. Vessels are present in the third month, and by about mid-pregnancy the hypothalamus can control the gland through them.","The posterior lobe has no such system: nerve fibres bring its hormones."],
 cl=["Calcium in the **pineal** gland is normal in adults and marks the midline on CT."])
add(21,'Tests of well-being of the fetus',[a('ultrasnd',4),a('fgr',3),a('fgr',2)],
 tb=[[["Test","What it shows"],["**Biophysical profile**","Breathing movements, body movements, tone, amniotic fluid (+ heart rate): 0 to 2 points each"],["**Non-stress test**","The heart rate should rise when the fetus moves"],["**Doppler of the umbilical artery**","Flow in diastole low, absent or reversed: high resistance in the placenta"],["**Doppler of the middle cerebral artery**","Fast flow: anaemia. High flow in diastole: brain sparing"]]],
 n=["Amniotic fluid falls slowly (kidney perfusion), the heart rate and the movements change quickly."])
add(41,'Cryptophthalmos and lens out of place',[a('eyelids',0),a('eyelids',1),a('eyegenes',1)],
 n=["**Cryptophthalmos:** the lids do not form or do not separate; skin covers the eye. Often part of **Fraser** syndrome (joined fingers, kidney defects).","**Ectopia lentis:** the zonular fibres are weak and the lens moves."],
 tb=[[["Disease","Lens moves"],["**Marfan** (fibrillin-1)","Upwards"],["**Homocystinuria** (enzyme defect)","Downwards; also clots"]]],
 cl=["A tall child with a displaced lens: examine the **aorta**."])
I=[]
import glob
old=json.load(open(R+'index.json')); I=[x for x in old if x['id']!='e44']+[{"id":"e44","k":"44","t":"Genes and signals of development","q":[]}]
for x in I: x['q']=[t['t'] for t in load(x['id'][1:])['topics']]
os.remove(R+'index.json'); json.dump(I,open(R+'index.json','w'),ensure_ascii=False,separators=(',',':'))
bad=[]
for x in I:
    for t in load(x['id'][1:])['topics']:
        for m in t['im']:
            if isinstance(m,dict) and 'a' in m:
                if not os.path.exists(f"{R}th/{m['a'][0]}-{m['a'][1]}.webp"): bad.append((x['id'],t['t'],m))
            elif isinstance(m,dict) and not os.path.exists(m['f']): bad.append((x['id'],m['f']))
print(len(I),'lectures',sum(len(x['q']) for x in I),'topics',bad)
