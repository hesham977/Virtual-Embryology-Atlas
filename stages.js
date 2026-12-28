/* Carnegie stages 9-23: ages, lengths and external features, in English and Arabic.
   day, len, features: Moore, Persaud & Torchia, The Developing Human, 10th ed., table 5-1. rev: revised ages of O'Rahilly & Müller 2010
   (Cells Tissues Organs 192:73-84), as given by the HDBR Atlas. Reviewed 28 December 2026. */
export const NAMES = {
  body: ['Body surface', 'السطح الخارجي', 0xeab9a3], ntube: ['Brain and spinal cord', 'المخ والحبل الشوكي', 0xf2d36b], somites: ['Somites', 'السوميتات (الفلقات)', 0xe9e4d8],
  crest: ['Cranial neural crest', 'العرف العصبي القحفي', 0xffb347], drg: ['Dorsal root ganglia', 'عقد الجذور الظهرية', 0xff9f3f], nerves: ['Cranial and spinal nerves', 'الأعصاب القحفية والشوكية', 0xffe6a0],
  eyes: ['Eyes', 'العينان', 0x5b7fd6], otic: ['Inner ears', 'الأذنان الداخليتان', 0x49b3c9], heart: ['Heart', 'القلب', 0xe0473f], vessels: ['Dorsal aorta and veins', 'الأبهر الظهري والأوردة', 0xc23b6b],
  lungs: ['Trachea and lungs', 'القصبة الهوائية والرئتان', 0xf29bb0], liver: ['Liver', 'الكبد', 0x9a4630], stomach: ['Oesophagus and stomach', 'المريء والمعدة', 0x6fb7a0], gut: ['Gut tube', 'الأنبوب المعوي', 0x7fc08a],
  pancreas: ['Pancreas', 'البنكرياس', 0xd9c26a], suprarenals: ['Suprarenal glands', 'الغدتان الكظريتان', 0xf08a2c], meso: ['Mesonephros', 'الكلية المتوسطة', 0xb28ae0], kidneys: ['Kidneys (metanephros)', 'الكليتان (الكلية التالية)', 0xa86bd0],
  // stages 9 and 10 (reconstructions of Hikspoors et al.)
  somitomeres: ['Somitomeres (not yet segmented)', 'السوميتوميرات (لم تنقسم بعد)', 0xb8b09c], endo: ['Endoderm: pharynx and yolk sac', 'الإندوديرم: البلعوم وكيس المح', 0x8f98a8], coelom: ['Coelom', 'جوف الجسم (coelom)', 0xf2c88f], pericard: ['Pericardium', 'التامور (pericardium)', 0xc9622f],
  septum: ['Transverse septum', 'الحاجز المستعرض (septum transversum)', 0xf08c74], dao: ['Dorsal aortas', 'الأبهران الظهريان', 0xe02a2a], vao: ['Ventral aortas', 'الأبهران البطنيان', 0xb01818], venplex: ['Venous plexus', 'الضفيرة الوريدية', 0x3f5fe0],
  vitv: ['Vitelline veins and plexus', 'الأوردة المحية وضفيرتها (vitelline)', 0x8fdcdc], umbv: ['Umbilical veins', 'الوريدان السريان', 0xc04be0], hcc: ['Hepatocardiac channels', 'القناتان الكبديتان القلبيتان (hepatocardiac)', 0x8f6be8],
  inflow: ['Lumen of the inflow tract', 'تجويف مسلك الدخول (inflow tract)', 0x3558d8], atria: ['Lumen of the atria', 'تجويف الأذينين', 0x35a0f0], atrmyo: ['Myocardium of the atria', 'عضلة الأذينين', 0x2f8f4a], jelly: ['Cardiac jelly', 'الهلام القلبي (cardiac jelly)', 0xe2b4f2],
  lvl: ['Lumen of the left ventricle', 'تجويف البطين الأيسر', 0x28c4d6], lvm: ['Myocardium of the left ventricle', 'عضلة البطين الأيسر', 0x4cc866], rvl: ['Lumen of the right ventricle', 'تجويف البطين الأيمن', 0x86eaf0], rvm: ['Myocardium of the right ventricle', 'عضلة البطين الأيمن', 0xa6e88c],
};
/* the parts of the heart in stages 9 and 10: its wall, and the way of the blood */
export const HEART = ['jelly', 'atrmyo', 'lvm', 'rvm', 'inflow', 'atria', 'lvl', 'rvl'], BLOOD = ['inflow', 'atria', 'lvl', 'rvl', 'hcc', 'umbv', 'vitv', 'venplex', 'vao', 'dao'];
// a structure has another name in the first stages
export const nameOf = (n, cs, src, ar) => {
  const k = ar ? 1 : 0;
  if (n === 'ntube' && cs === 9) return ['Neural plate', 'الصفيحة العصبية'][k];
  if (n === 'ntube' && cs === 10) return ['Neural plate and neural tube', 'الصفيحة العصبية والأنبوب العصبي'][k];
  if (n === 'dao' && cs === 9) return ['Dorsal aortas and arterial plexus', 'الأبهران الظهريان والضفيرة الشريانية'][k];
  if (n === 'lvm' && cs === 9) return ['Myocardium (left ventricle)', 'عضلة القلب (البطين الأيسر)'][k];
  if (n === 'eyes' && cs < 14) return ['Optic vesicles', 'الحويصلتان البصريتان'][k];
  if (n === 'otic' && cs < 17) return ['Otic vesicles', 'الحويصلتان السمعيتان'][k];
  if (n === 'ntube' && cs < 13) return ['Neural tube', 'الأنبوب العصبي'][k];
  if (n === 'heart' && src === 'mr' && cs === 17) return ['Heart and blood-filled vessels', 'القلب والأوعية الممتلئة بالدم'][k];
  if (n === 'stomach' && src === 'mr' && cs < 18) return ['Stomach', 'المعدة'][k];
  return NAMES[n] ? NAMES[n][k] : n;
};
/* src: the specimens of the stage, the first is shown first. hd = HDBR Atlas, mr = MRI, n3 = NIH 3D, hk = Hikspoors et al. */
export const STAGES = [
  { cs: 9, src: ['hk'], day: '20–21', rev: 26, len: [1.5, 3], som: '1–3', t: ['The neural plate and the first somites', 'الصفيحة العصبية وأول السوميتات'],
    f: [['The disc is still flat, but the head fold has begun', 'The neural groove lies deep between raised neural folds', 'The first somites can be counted: one to three pairs'], ['القرص الجنيني ما زال مسطّحًا، وبدأت الطية الرأسية (head fold)', 'الأخدود العصبي (neural groove) عميق بين طيّتين عصبيتين مرتفعتين', 'يمكن عدّ أول السوميتات: من زوج واحد إلى ثلاثة أزواج']],
    note: ['This specimen (Carnegie no. 3709, 1.5 mm in the model) has five pairs of somites, more than the 1–3 pairs of the stage. The authors say that its somites would place it at the beginning of stage 10, while its heart and vessels are the least developed of their series. Hensen’s node lies at the caudal end of the columns of somitomeres. The heart is still symmetrical: two vascular networks inside the cardiac jelly, under a horseshoe-shaped pericardium.', 'هذه العينة (كارنيجي رقم 3709، وطولها 1.5 مم في النموذج) بها خمسة أزواج من السوميتات، أي أكثر من 1–3 المعروفة لهذه المرحلة. ويذكر الباحثون أن عدد السوميتات يضعها في بداية المرحلة 10، بينما قلبها وأوعيتها هي الأقل تطورًا في مجموعتهم. تقع عقدة هنسن (Hensen’s node) عند الطرف الذيلي لعمودي السوميتوميرات. والقلب ما زال متماثلًا: شبكتان وعائيتان داخل الهلام القلبي، تحت تامور على شكل حدوة الحصان.'],
    rel: ['neurulation', 'notostages', 'somites', 'cardfield', 'headfoldheart', 'ucoelom'] },
  { cs: 10, src: ['hk'], day: '22–23', rev: 28, len: [1, 3.5], som: '4–12', t: ['The neural tube begins to close', 'يبدأ انغلاق الأنبوب العصبي'],
    f: [['The body is nearly straight or bends only a little', 'The neural folds meet beside the somites, while both neuropores are still wide open', 'The first two pairs of pharyngeal arches appear'], ['الجسم شبه مستقيم أو منحنٍ قليلًا', 'تلتقي الطيّتان العصبيتان بجوار السوميتات، وما زالت الفتحتان العصبيتان (neuropores) مفتوحتين باتساع', 'يظهر أول زوجين من الأقواس البلعومية (pharyngeal arches)']],
    note: ['This specimen (Carnegie no. 6330, 2.5 mm in the model) has eight pairs of somites. The neural tube is closing at the level of somite 4. The heart is now one tube with a lumen like an hourglass: the left ventricle is caudal and the right ventricle cranial. At the junction of the two ventricles the heart tube bends to the right and, mainly in its cranial part, ventrally: the first sign of looping.', 'هذه العينة (كارنيجي رقم 6330، وطولها 2.5 مم في النموذج) بها ثمانية أزواج من السوميتات. ينغلق الأنبوب العصبي عند مستوى السوميت الرابع. أصبح القلب أنبوبًا واحدًا تجويفه يشبه الساعة الرملية: البطين الأيسر ذيليًا والبطين الأيمن رأسيًا. وعند اتصال البطينين ينحني أنبوب القلب إلى اليمين، وينحني أيضًا إلى الأمام (بطنيًا) خصوصًا في جزئه الرأسي، وهي أول علامة على التفاف القلب (looping).'],
    rel: ['tubefusion', 'looping', 'heartwall', 'neurulation', 'folding', 'dorsaorta'] },
  { cs: 11, src: ['hd'], day: '24–25', rev: 29, len: [2.5, 4.5], som: '13–20', t: ['The rostral neuropore closes', 'تنغلق الفتحة العصبية الأمامية'],
    f: [['Embryo curved by the head and tail folds', 'Rostral neuropore closing', 'Optic vesicles formed, otic placodes present', 'No limb buds yet'], ['الجنين منحنٍ بفعل الطية الرأسية والطية الذيلية', 'الفتحة العصبية الأمامية (rostral neuropore) في طور الانغلاق', 'تكوّنت الحويصلات البصرية (optic vesicles) وظهرت اللوحات السمعية (otic placodes)', 'لا توجد براعم أطراف بعد']],
    rel: ['realorgans', 'criticalreal', 'folding', 'neurulation', 'looping', 'somites'] },
  { cs: 12, src: ['hd', 'n3'], day: '26–27', rev: 30, len: [3, 5], som: '21–29', t: ['Upper limb buds appear', 'ظهور برعمي الطرفين العلويين'],
    f: [['Upper limb buds appear', 'Rostral neuropore closed, caudal neuropore closing', 'Three pairs of pharyngeal arches', 'Heart prominence distinct, otic pits present'], ['ظهور برعمي الطرفين العلويين (upper limb buds)', 'انغلاق الفتحة العصبية الأمامية، والخلفية (caudal neuropore) في طور الانغلاق', 'ثلاثة أزواج من الأقواس البلعومية (pharyngeal arches)', 'بروز القلب واضح، والحفر السمعية (otic pits) موجودة']],
    rel: ['pharyngeal', 'npfail', 'ear', 'lungbud', 'heart'] },
  { cs: 13, src: ['hd', 'mr'], day: '28–30', rev: 32, len: [4, 6], som: '30–35', t: ['Four limb buds', 'أربعة براعم للأطراف'],
    f: [['C-shaped curve', 'Caudal neuropore closed', 'Four pairs of pharyngeal arches', 'Lower limb buds appear', 'Otic vesicles present, lens placodes distinct', 'Tail-like caudal eminence'], ['انحناء على شكل حرف C', 'انغلاق الفتحة العصبية الخلفية', 'أربعة أزواج من الأقواس البلعومية', 'ظهور برعمي الطرفين السفليين (lower limb buds)', 'الحويصلات السمعية (otic vesicles) موجودة، ولوحات العدسة (lens placodes) واضحة', 'بروز ذيلي (caudal eminence)']],
    rel: ['criticalreal', 'growth', 'limb', 'foregut', 'atrial', 'archarteries'] },
  { cs: 14, src: ['mr', 'hd', 'n3'], day: '31–32', rev: 34, len: [5, 7], t: ['Lens pits and nasal pits', 'حفر العدسة وحفر الأنف'],
    f: [['Lens pits and nasal pits visible', 'Optic cups present', 'Upper limb buds lengthen and taper'], ['ظهور حفر العدسة (lens pits) وحفر الأنف (nasal pits)', 'تكوّن الكأس البصرية (optic cup)', 'يستطيل برعما الطرفين العلويين ويستدقان']],
    rel: ['eye', 'nasalcav', 'brain', 'kidney', 'spinalcord'] },
  { cs: 15, src: ['hd', 'mr'], day: '33–36', rev: 36, len: [7, 9], t: ['Hand plates', 'صفيحتا اليدين'],
    f: [['Hand plates formed', 'Lens vesicles present', 'Nasal pits prominent', 'Cervical sinuses visible'], ['تكوّن صفيحتي اليدين (hand plates)', 'وجود حويصلات العدسة (lens vesicles)', 'حفر الأنف بارزة', 'ظهور الجيوب العنقية (cervical sinuses)']],
    rel: ['limb', 'lensgrow', 'branchial', 'bronchtree', 'cloaca'] },
  { cs: 16, src: ['hd', 'mr', 'n3'], day: '37–40', rev: 38, len: [8, 11], t: ['Foot plates and eye pigment', 'صفيحتا القدمين وصبغة العين'],
    f: [['Foot plates formed', 'Pigment visible in the retina', 'Auricular hillocks developing'], ['تكوّن صفيحتي القدمين (foot plates)', 'ظهور الصبغة في الشبكية (retina)', 'بدء تكوّن الحديبات الأذنية (auricular hillocks)']],
    rel: ['extear', 'face', 'outflow', 'muscseptum', 'flexures'] },
  { cs: 17, src: ['hd', 'mr'], day: '41–43', rev: 40, len: [11, 14], t: ['Digital rays in the hands', 'أشعة الأصابع في اليدين'],
    f: [['Digital rays clearly visible in the hand plates', 'Auricular hillocks outline the future auricle', 'Trunk begins to straighten', 'Cerebral vesicles prominent'], ['أشعة الأصابع (digital rays) واضحة في صفيحة اليد', 'الحديبات الأذنية ترسم حدود صيوان الأذن', 'يبدأ الجذع في الاستقامة', 'الحويصلات المخية (cerebral vesicles) بارزة']],
    rel: ['cranialn', 'cnganglia', 'midgut', 'membseptum', 'mesoneph'] },
  { cs: 18, src: ['mr', 'hd', 'n3'], day: '44–46', rev: 43, len: [13, 17], t: ['Elbows and eyelids', 'المرفقان والجفنان'],
    f: [['Digital rays clearly visible in the foot plates', 'Notches between the digital rays of the hands', 'Elbow region visible', 'Eyelids forming'], ['أشعة الأصابع واضحة في صفيحة القدم', 'ثلمات بين أشعة أصابع اليد', 'ظهور منطقة المرفق', 'بدء تكوّن الجفنين (eyelids)']],
    rel: ['apoptosis', 'eyelids', 'diaphragm', 'semicirc', 'ossification'] },
  { cs: 19, src: ['hd', 'mr'], day: '47–48', rev: 46, len: [16, 18], t: ['The trunk straightens', 'الجذع يستقيم'],
    f: [['Limbs extend ventrally', 'Trunk elongating and straightening', 'Midgut herniation prominent'], ['تمتد الأطراف إلى الأمام (بطنيًا)', 'يستطيل الجذع ويستقيم', 'فتق المعي المتوسط الفسيولوجي (midgut herniation) بارز']],
    rel: ['midgut', 'rot270', 'liver', 'lungs', 'adrenal'] },
  { cs: 20, src: ['hd', 'mr', 'n3'], day: '49–51', rev: 49, len: [18, 22], t: ['Limbs bend at the elbows', 'انثناء الطرفين العلويين عند المرفق'],
    f: [['Upper limbs longer and bent at the elbows', 'Fingers distinct but webbed', 'Notches between the digital rays of the feet', 'Scalp vascular plexus appears'], ['الطرفان العلويان أطول ومنثنيان عند المرفق', 'الأصابع واضحة ولكن بينها غشاء', 'ثلمات بين أشعة أصابع القدم', 'ظهور الضفيرة الوعائية لفروة الرأس (scalp vascular plexus)']],
    rel: ['limbrot', 'dermatomes', 'joints', 'cochlea', 'stomach'] },
  { cs: 21, src: ['hd'], day: '52–53', rev: 51, len: [22, 24], t: ['The fingers are free', 'تحرر أصابع اليد'],
    f: [['Hands and feet approach each other', 'Fingers free and longer', 'Toes distinct but webbed'], ['تقترب اليدان من بعضهما وكذلك القدمان', 'أصابع اليد حرة وأطول', 'أصابع القدم واضحة ولكن بينها غشاء']],
    rel: ['apoptosis', 'limbdef', 'cortex', 'genital', 'skull'] },
  { cs: 22, src: ['hd', 'mr'], day: '54–55', rev: 53, len: [23, 28], t: ['The toes are free', 'تحرر أصابع القدم'],
    f: [['Toes free and longer', 'Eyelids and auricles more developed'], ['أصابع القدم حرة وأطول', 'الجفنان وصيوانا الأذنين أكثر تطورًا']],
    rel: ['extear', 'eyelids', 'kidneyasc', 'pancreas', 'tooth'] },
  { cs: 23, src: ['hd', 'mr', 'n3'], day: '56', rev: 56, len: [27, 31], t: ['End of the embryonic period', 'نهاية الفترة المضغية (embryonic period)'],
    f: [['Head more rounded, with human characteristics', 'External genitalia still indistinct', 'Bulge of the herniated gut in the umbilical cord', 'The tail has disappeared'], ['الرأس أكثر استدارة وله ملامح بشرية', 'الأعضاء التناسلية الخارجية ما زالت غير متمايزة', 'انتفاخ في الحبل السري بسبب المعي المنفتق', 'اختفاء الذيل']],
    rel: ['realorgans', 'criticalreal', 'bodyprop', 'fetalperiod', 'extgenitalia', 'limbmap', 'teratogens'] },
];
export const SRC = {
  hk: { n: ['Hikspoors et al.', 'Hikspoors وزملاؤها'], how: ['Reconstruction from the serial sections of a Carnegie Collection embryo; the surface of the body was not reconstructed', 'إعادة بناء من المقاطع المتسلسلة لجنين من مجموعة كارنيجي؛ ولم يُعَد بناء السطح الخارجي للجسم'], ad: ['adapted (simplified, regrouped and recoloured)', 'بتصرف (تبسيط وتجميع وتلوين)'],
    cr: 'Hikspoors JPJM et al., Commun Biol 2022;5:226 (Figshare)', url: (cs) => `https://doi.org/10.6084/m9.figshare.${{ 9: 17033156, 10: 17033189 }[cs]}`, lic: 'CC BY 4.0', lu: 'https://creativecommons.org/licenses/by/4.0/' },
  hd: { n: ['HDBR Atlas', 'أطلس HDBR'], how: ['Optical projection tomography, high-resolution episcopic microscopy or micro-CT of a real embryo; organs outlined by the HDBR team', 'تصوير ثلاثي الأبعاد لجنين حقيقي (OPT أو HREM أو micro-CT)، والأعضاء حدّدها فريق HDBR'],
    cr: 'HDBR Atlas (hdbratlas.org), Human Developmental Biology Resource, Newcastle & UCL; Kerwin et al. 2010, Gerrelli et al. 2015', url: (cs) => `https://hdbratlas.org/carnegie-stages/CS${cs}.html`, lic: 'CC BY-NC-SA 4.0', lu: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' },
  mr: { n: ['MRI', 'رنين مغناطيسي'], how: ['Magnetic resonance microscopy of a Carnegie Collection embryo; sections can be opened', 'تصوير مجهري بالرنين المغناطيسي لجنين من مجموعة كارنيجي، ويمكن فتح مقاطعه'],
    cr: 'Brad Smith, University of Michigan, Multi-dimensional Human Embryo (NIH N01-HD-6-3257); imaging: Duke Center for In Vivo Microscopy', url: () => 'https://humanembryo.embryo.brsimage.com/', lic: 'CC BY-NC-SA 4.0', lu: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' },
  n3: { n: ['NIH 3D', 'NIH 3D'], how: ['Surface of a sectioned Carnegie Collection embryo, Virtual Human Embryo project', 'سطح جنين من مجموعة كارنيجي، مشروع Virtual Human Embryo'],
    cr: 'kbrowne, NIH 3D, from the Virtual Human Embryo project (Carnegie Collection)', url: (cs) => `https://3d.nih.gov/entries/3DPX-0${{ 12: 16955, 14: 16954, 16: 16953, 18: 16952, 20: 16951, 23: 16950 }[cs]}`, lic: 'CC BY 4.0', lu: 'https://creativecommons.org/licenses/by/4.0/' },
};
