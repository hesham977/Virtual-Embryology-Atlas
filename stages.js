/* Carnegie stages 9-23: ages, lengths and external features, in English and Arabic.
   day, len, features: Moore, Persaud & Torchia, The Developing Human, 10th ed., table 5-1. rev: revised ages of O'Rahilly & Müller 2010
   (Cells Tissues Organs 192:73-84), as given by the HDBR Atlas. Reviewed 28 December 2026. */
export const NAMES = {
  body: ['Body surface', 'السطح الخارجي', 0xeab9a3], ntube: ['Brain and spinal cord', 'المخ والحبل الشوكي', 0xf2d36b], somites: ['Somites', 'السوميتات (الفلقات)', 0xe9e4d8],
  crest: ['Cranial neural crest', 'العرف العصبي القحفي', 0xffb347], drg: ['Dorsal root ganglia', 'عقد الجذور الظهرية', 0xff9f3f], nerves: ['Cranial and spinal nerves', 'الأعصاب القحفية والشوكية', 0xffe6a0],
  eyes: ['Eyes', 'العينان', 0x5b7fd6], otic: ['Inner ears', 'الأذنان الداخليتان', 0x49b3c9], heart: ['Heart', 'القلب', 0xe0473f], vessels: ['Dorsal aorta and veins', 'الأبهر الظهري والأوردة', 0xc23b6b],
  lungs: ['Trachea and lungs', 'القصبة الهوائية والرئتان', 0xf29bb0], liver: ['Liver', 'الكبد', 0x9a4630], stomach: ['Oesophagus and stomach', 'المريء والمعدة', 0x6fb7a0], gut: ['Gut tube', 'الأنبوب المعوي', 0x7fc08a],
  pancreas: ['Pancreas', 'البنكرياس', 0xd9c26a], suprarenals: ['Suprarenal glands', 'الغدتان الكظريتان', 0xf08a2c], meso: ['Mesonephros', 'الكلية المتوسطة', 0xb28ae0], kidneys: ['Kidneys (metanephros)', 'الكليتان (الكلية التالية)', 0xa86bd0],
  // reconstructions of Hikspoors et al.
  somitomeres: ['Somitomeres (not yet segmented)', 'السوميتوميرات (لم تنقسم بعد)', 0xb8b09c], endo: ['Endoderm: pharynx and yolk sac', 'الإندوديرم: البلعوم وكيس المح', 0x8f98a8], coelom: ['Coelom', 'جوف الجسم (coelom)', 0xf2c88f], pericard: ['Pericardium', 'التامور (pericardium)', 0xc9622f],
  septum: ['Transverse septum', 'الحاجز المستعرض (septum transversum)', 0xf08c74], dao: ['Dorsal aortas', 'الأبهران الظهريان', 0xe02a2a], vao: ['Ventral aortas', 'الأبهران البطنيان', 0xb01818], venplex: ['Venous plexus', 'الضفيرة الوريدية', 0x3f5fe0],
  vitv: ['Vitelline veins and plexus', 'الأوردة المحية وضفيرتها (vitelline)', 0x8fdcdc], umbv: ['Umbilical veins', 'الوريدان السريان', 0xc04be0], hcc: ['Hepatocardiac channels', 'القناتان الكبديتان القلبيتان (hepatocardiac)', 0x8f6be8],
  inflow: ['Lumen of the inflow tract', 'تجويف مسلك الدخول (inflow tract)', 0x3558d8], atria: ['Lumen of the atria', 'تجويف الأذينين', 0x35a0f0], atrmyo: ['Myocardium of the atria', 'عضلة الأذينين', 0x2f8f4a], jelly: ['Cardiac jelly', 'الهلام القلبي (cardiac jelly)', 0xe2b4f2],
  lvl: ['Lumen of the left ventricle', 'تجويف البطين الأيسر', 0x28c4d6], lvm: ['Myocardium of the left ventricle', 'عضلة البطين الأيسر', 0x4cc866], rvl: ['Lumen of the right ventricle', 'تجويف البطين الأيمن', 0x86eaf0], rvm: ['Myocardium of the right ventricle', 'عضلة البطين الأيمن', 0xa6e88c],
  // the heart and its vessels in stages 10 to 23 (Hikspoors et al. and Faber et al.)
  proep: ['Proepicardium', 'طليعة النخاب (proepicardium)', 0xf5d08a], epi: ['Epicardium', 'النخاب (epicardium)', 0xd9a86c], ta: ['Aortic sac', 'الكيس الأبهري (aortic sac)', 0xd84040], paa: ['Pharyngeal arch arteries', 'شرايين الأقواس البلعومية', 0xf0603a],
  asao: ['Ascending aorta', 'الأبهر الصاعد', 0xd92b2b], putr: ['Pulmonary trunk', 'الجذع الرئوي', 0x4a6fe3], puart: ['Pulmonary arteries', 'الشرايين الرئوية', 0x6f9cf5], cor: ['Coronary arteries', 'الشرايين التاجية', 0xff5a5a],
  veins: ['Systemic veins', 'الأوردة الجهازية', 0x4666d8], cardv: ['Cardinal veins', 'الأوردة الكاردينالية', 0x3f5fe0], ivc: ['Inferior vena cava', 'الوريد الأجوف السفلي', 0x5a49c9], sinmyo: ['Wall of the sinus venosus', 'جدار الجيب الوريدي', 0x3f9c8c], san: ['Sinuatrial node', 'العقدة الجيبية الأذينية', 0xffe14d],
  vval: ['Venous valves', 'الصمامان الوريديان (venous valves)', 0xe08fd0], atsep: ['Atrial septa and dorsal mesenchymal protrusion', 'الحواجز الأذينية والبروز المتوسطي الظهري', 0xf0a35a], pv: ['Pulmonary vein', 'الوريد الرئوي', 0xf07f9f], avl: ['Lumen of the atrioventricular canal', 'تجويف القناة الأذينية البطينية', 0x2fb0d0], avmyo: ['Myocardium of the atrioventricular canal', 'عضلة القناة الأذينية البطينية', 0x7ab648],
  avcush: ['Atrioventricular cushions', 'الوسائد الأذينية البطينية', 0xffc48a], avv: ['Mitral and tricuspid valves', 'الصمامان التاجي وثلاثي الشرفات', 0xffc48a], venl: ['Lumen of the ventricles', 'تجويف البطين', 0x28c4d6], venmyo: ['Myocardium of the ventricles', 'عضلة البطين', 0x4cc866], ivs: ['Muscular ventricular septum', 'الحاجز البطيني العضلي', 0x2f9c55], ccs: ['Ventricular conduction system', 'الجهاز الموصل في البطينين', 0xfff08a],
  oftl: ['Lumen of the outflow tract', 'تجويف مسلك الخروج (outflow tract)', 0xf26d6d], oftc: ['Outflow tract cushions', 'وسائد مسلك الخروج', 0xf7b2d9], oftmyo: ['Myocardium of the outflow tract', 'عضلة مسلك الخروج', 0xc2d95a], slv: ['Aortic and pulmonary valve leaflets', 'وريقات الصمامين الأبهري والرئوي', 0xf7b2d9], ncc: ['Neural crest cells in the outflow tract', 'خلايا العرف العصبي في مسلك الخروج', 0xffb347],
};
/* the parts of the heart in the models without a body surface: its wall, and the way of the blood */
export const LUMEN = ['inflow', 'atria', 'avl', 'venl', 'lvl', 'rvl', 'oftl'];
export const HEART = ['jelly', 'sinmyo', 'atrmyo', 'avmyo', 'venmyo', 'lvm', 'rvm', 'ivs', 'oftmyo', 'san', 'ccs', 'vval', 'atsep', 'avcush', 'avv', 'oftc', 'slv', 'ncc', ...LUMEN];
export const BLOOD = [...LUMEN, 'hcc', 'umbv', 'vitv', 'cardv', 'ivc', 'veins', 'pv', 'venplex', 'ta', 'vao', 'paa', 'asao', 'putr', 'puart', 'cor', 'dao'];
/* the models of these two collections have no body surface */
export const BARE = ['hk', 'tu'];
// a structure has another name in the first stages
export const nameOf = (n, cs, src, ar) => {
  const k = ar ? 1 : 0;
  if (n === 'somites' && src === 'hk' && cs === 11) return ['Somites and somitomeres', 'السوميتات والسوميتوميرات'][k];
  if (n === 'dao' && src === 'hk' && cs > 12) return ['Dorsal aorta', 'الأبهر الظهري'][k];
  if (n === 'pericard' && src === 'hk' && cs > 10) return ['Pericardium', 'التامور (pericardium)'][k];
  if (n === 'cardv' && cs === 23) return ['Superior vena cava, cranial and azygos veins', 'الوريد الأجوف العلوي والأوردة القحفية والأزيغوس'][k];
  if (n === 'hcc' && cs > 13) return ['Right hepatocardiac channel', 'القناة الكبدية القلبية اليمنى'][k];
  if (n === 'lungs' && src === 'hk') return [cs < 23 ? 'Trachea and lung buds' : 'Bronchi and lungs', cs < 23 ? 'القصبة الهوائية وبرعما الرئتين' : 'الشعب الهوائية والرئتان'][k];
  if (n === 'inflow' && cs > 11) return ['Lumen of the sinus venosus', 'تجويف الجيب الوريدي'][k];
  if (n === 'sinmyo' && cs < 12) return ['Myocardium of the inflow tract', 'عضلة مسلك الدخول'][k];
  if (n === 'atsep' && cs < 14) return ['Dorsal mesenchymal protrusion', 'البروز المتوسطي الظهري (dorsal mesenchymal protrusion)'][k];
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
/* src: the specimens of the stage, the first is shown first. hd = HDBR Atlas, mr = MRI, n3 = NIH 3D, hk = Hikspoors et al., tu = hearts of Faber et al. */
export const STAGES = [
  { cs: 9, src: ['hk'], day: '20–21', rev: 26, len: [1.5, 3], som: '1–3', t: ['The neural plate and the first somites', 'الصفيحة العصبية وأول السوميتات'],
    f: [['The disc is still flat, but the head fold has begun', 'The neural groove lies deep between raised neural folds', 'The first somites can be counted: one to three pairs'], ['القرص الجنيني ما زال مسطّحًا، وبدأت الطية الرأسية (head fold)', 'الأخدود العصبي (neural groove) عميق بين طيّتين عصبيتين مرتفعتين', 'يمكن عدّ أول السوميتات: من زوج واحد إلى ثلاثة أزواج']],
    note: ['This specimen (Carnegie no. 3709, 1.5 mm in the model) has five pairs of somites, more than the 1–3 pairs of the stage. The authors say that its somites would place it at the beginning of stage 10, while its heart and vessels are the least developed of their series. Hensen’s node lies at the caudal end of the columns of somitomeres. The heart is still symmetrical: two vascular networks inside the cardiac jelly, under a horseshoe-shaped pericardium.', 'هذه العينة (كارنيجي رقم 3709، وطولها 1.5 مم في النموذج) بها خمسة أزواج من السوميتات، أي أكثر من 1–3 المعروفة لهذه المرحلة. ويذكر الباحثون أن عدد السوميتات يضعها في بداية المرحلة 10، بينما قلبها وأوعيتها هي الأقل تطورًا في مجموعتهم. تقع عقدة هنسن (Hensen’s node) عند الطرف الذيلي لعمودي السوميتوميرات. والقلب ما زال متماثلًا: شبكتان وعائيتان داخل الهلام القلبي، تحت تامور على شكل حدوة الحصان.'],
    rel: ['neurulation', 'notostages', 'somites', 'cardfield', 'headfoldheart', 'ucoelom'] },
  { cs: 10, src: ['hk', 'tu'], day: '22–23', rev: 28, len: [1, 3.5], som: '4–12', t: ['The neural tube begins to close', 'يبدأ انغلاق الأنبوب العصبي'],
    f: [['The body is nearly straight or bends only a little', 'The neural folds meet beside the somites, while both neuropores are still wide open', 'The first two pairs of pharyngeal arches appear'], ['الجسم شبه مستقيم أو منحنٍ قليلًا', 'تلتقي الطيّتان العصبيتان بجوار السوميتات، وما زالت الفتحتان العصبيتان (neuropores) مفتوحتين باتساع', 'يظهر أول زوجين من الأقواس البلعومية (pharyngeal arches)']],
    note: ['This specimen (Carnegie no. 6330, 2.5 mm in the model) has eight pairs of somites. The neural tube is closing at the level of somite 4. The heart is now one tube with a lumen like an hourglass: the left ventricle is caudal and the right ventricle cranial. At the junction of the two ventricles the heart tube bends to the right and, mainly in its cranial part, ventrally: the first sign of looping.', 'هذه العينة (كارنيجي رقم 6330، وطولها 2.5 مم في النموذج) بها ثمانية أزواج من السوميتات. ينغلق الأنبوب العصبي عند مستوى السوميت الرابع. أصبح القلب أنبوبًا واحدًا تجويفه يشبه الساعة الرملية: البطين الأيسر ذيليًا والبطين الأيمن رأسيًا. وعند اتصال البطينين ينحني أنبوب القلب إلى اليمين، وينحني أيضًا إلى الأمام (بطنيًا) خصوصًا في جزئه الرأسي، وهي أول علامة على التفاف القلب (looping).'],
    rel: ['tubefusion', 'looping', 'heartwall', 'neurulation', 'folding', 'dorsaorta'] },
  { cs: 11, src: ['hd', 'hk', 'tu'], day: '24–25', rev: 29, len: [2.5, 4.5], som: '13–20', t: ['The rostral neuropore closes', 'تنغلق الفتحة العصبية الأمامية'],
    f: [['Embryo curved by the head and tail folds', 'Rostral neuropore closing', 'Optic vesicles formed, otic placodes present', 'No limb buds yet'], ['الجنين منحنٍ بفعل الطية الرأسية والطية الذيلية', 'الفتحة العصبية الأمامية (rostral neuropore) في طور الانغلاق', 'تكوّنت الحويصلات البصرية (optic vesicles) وظهرت اللوحات السمعية (otic placodes)', 'لا توجد براعم أطراف بعد']],
    rel: ['realorgans', 'criticalreal', 'folding', 'neurulation', 'looping', 'somites'] },
  { cs: 12, src: ['hd', 'n3', 'hk', 'tu'], day: '26–27', rev: 30, len: [3, 5], som: '21–29', t: ['Upper limb buds appear', 'ظهور برعمي الطرفين العلويين'],
    f: [['Upper limb buds appear', 'Rostral neuropore closed, caudal neuropore closing', 'Three pairs of pharyngeal arches', 'Heart prominence distinct, otic pits present'], ['ظهور برعمي الطرفين العلويين (upper limb buds)', 'انغلاق الفتحة العصبية الأمامية، والخلفية (caudal neuropore) في طور الانغلاق', 'ثلاثة أزواج من الأقواس البلعومية (pharyngeal arches)', 'بروز القلب واضح، والحفر السمعية (otic pits) موجودة']],
    rel: ['pharyngeal', 'npfail', 'ear', 'lungbud', 'heart'] },
  { cs: 13, src: ['hd', 'mr', 'hk', 'tu'], day: '28–30', rev: 32, len: [4, 6], som: '30–35', t: ['Four limb buds', 'أربعة براعم للأطراف'],
    f: [['C-shaped curve', 'Caudal neuropore closed', 'Four pairs of pharyngeal arches', 'Lower limb buds appear', 'Otic vesicles present, lens placodes distinct', 'Tail-like caudal eminence'], ['انحناء على شكل حرف C', 'انغلاق الفتحة العصبية الخلفية', 'أربعة أزواج من الأقواس البلعومية', 'ظهور برعمي الطرفين السفليين (lower limb buds)', 'الحويصلات السمعية (otic vesicles) موجودة، ولوحات العدسة (lens placodes) واضحة', 'بروز ذيلي (caudal eminence)']],
    rel: ['criticalreal', 'growth', 'limb', 'foregut', 'atrial', 'archarteries'] },
  { cs: 14, src: ['mr', 'hd', 'n3', 'hk', 'tu'], day: '31–32', rev: 34, len: [5, 7], t: ['Lens pits and nasal pits', 'حفر العدسة وحفر الأنف'],
    f: [['Lens pits and nasal pits visible', 'Optic cups present', 'Upper limb buds lengthen and taper'], ['ظهور حفر العدسة (lens pits) وحفر الأنف (nasal pits)', 'تكوّن الكأس البصرية (optic cup)', 'يستطيل برعما الطرفين العلويين ويستدقان']],
    rel: ['eye', 'nasalcav', 'brain', 'kidney', 'spinalcord'] },
  { cs: 15, src: ['hd', 'mr', 'hk', 'tu'], day: '33–36', rev: 36, len: [7, 9], t: ['Hand plates', 'صفيحتا اليدين'],
    f: [['Hand plates formed', 'Lens vesicles present', 'Nasal pits prominent', 'Cervical sinuses visible'], ['تكوّن صفيحتي اليدين (hand plates)', 'وجود حويصلات العدسة (lens vesicles)', 'حفر الأنف بارزة', 'ظهور الجيوب العنقية (cervical sinuses)']],
    rel: ['limb', 'lensgrow', 'branchial', 'bronchtree', 'cloaca'] },
  { cs: 16, src: ['hd', 'mr', 'n3', 'hk', 'tu'], day: '37–40', rev: 38, len: [8, 11], t: ['Foot plates and eye pigment', 'صفيحتا القدمين وصبغة العين'],
    f: [['Foot plates formed', 'Pigment visible in the retina', 'Auricular hillocks developing'], ['تكوّن صفيحتي القدمين (foot plates)', 'ظهور الصبغة في الشبكية (retina)', 'بدء تكوّن الحديبات الأذنية (auricular hillocks)']],
    rel: ['extear', 'face', 'outflow', 'muscseptum', 'flexures'] },
  { cs: 17, src: ['hd', 'mr', 'hk'], day: '41–43', rev: 40, len: [11, 14], t: ['Digital rays in the hands', 'أشعة الأصابع في اليدين'],
    f: [['Digital rays clearly visible in the hand plates', 'Auricular hillocks outline the future auricle', 'Trunk begins to straighten', 'Cerebral vesicles prominent'], ['أشعة الأصابع (digital rays) واضحة في صفيحة اليد', 'الحديبات الأذنية ترسم حدود صيوان الأذن', 'يبدأ الجذع في الاستقامة', 'الحويصلات المخية (cerebral vesicles) بارزة']],
    rel: ['cranialn', 'cnganglia', 'midgut', 'membseptum', 'mesoneph'] },
  { cs: 18, src: ['mr', 'hd', 'n3', 'tu'], day: '44–46', rev: 43, len: [13, 17], t: ['Elbows and eyelids', 'المرفقان والجفنان'],
    f: [['Digital rays clearly visible in the foot plates', 'Notches between the digital rays of the hands', 'Elbow region visible', 'Eyelids forming'], ['أشعة الأصابع واضحة في صفيحة القدم', 'ثلمات بين أشعة أصابع اليد', 'ظهور منطقة المرفق', 'بدء تكوّن الجفنين (eyelids)']],
    rel: ['apoptosis', 'eyelids', 'diaphragm', 'semicirc', 'ossification'] },
  { cs: 19, src: ['hd', 'mr'], day: '47–48', rev: 46, len: [16, 18], t: ['The trunk straightens', 'الجذع يستقيم'],
    f: [['Limbs extend ventrally', 'Trunk elongating and straightening', 'Midgut herniation prominent'], ['تمتد الأطراف إلى الأمام (بطنيًا)', 'يستطيل الجذع ويستقيم', 'فتق المعي المتوسط الفسيولوجي (midgut herniation) بارز']],
    rel: ['midgut', 'rot270', 'liver', 'lungs', 'adrenal'] },
  { cs: 20, src: ['hd', 'mr', 'n3', 'hk', 'tu'], day: '49–51', rev: 49, len: [18, 22], t: ['Limbs bend at the elbows', 'انثناء الطرفين العلويين عند المرفق'],
    f: [['Upper limbs longer and bent at the elbows', 'Fingers distinct but webbed', 'Notches between the digital rays of the feet', 'Scalp vascular plexus appears'], ['الطرفان العلويان أطول ومنثنيان عند المرفق', 'الأصابع واضحة ولكن بينها غشاء', 'ثلمات بين أشعة أصابع القدم', 'ظهور الضفيرة الوعائية لفروة الرأس (scalp vascular plexus)']],
    rel: ['limbrot', 'dermatomes', 'joints', 'cochlea', 'stomach'] },
  { cs: 21, src: ['hd'], day: '52–53', rev: 51, len: [22, 24], t: ['The fingers are free', 'تحرر أصابع اليد'],
    f: [['Hands and feet approach each other', 'Fingers free and longer', 'Toes distinct but webbed'], ['تقترب اليدان من بعضهما وكذلك القدمان', 'أصابع اليد حرة وأطول', 'أصابع القدم واضحة ولكن بينها غشاء']],
    rel: ['apoptosis', 'limbdef', 'cortex', 'genital', 'skull'] },
  { cs: 22, src: ['hd', 'mr'], day: '54–55', rev: 53, len: [23, 28], t: ['The toes are free', 'تحرر أصابع القدم'],
    f: [['Toes free and longer', 'Eyelids and auricles more developed'], ['أصابع القدم حرة وأطول', 'الجفنان وصيوانا الأذنين أكثر تطورًا']],
    rel: ['extear', 'eyelids', 'kidneyasc', 'pancreas', 'tooth'] },
  { cs: 23, src: ['hd', 'mr', 'n3', 'hk', 'tu'], day: '56', rev: 56, len: [27, 31], t: ['End of the embryonic period', 'نهاية الفترة المضغية (embryonic period)'],
    f: [['Head more rounded, with human characteristics', 'External genitalia still indistinct', 'Bulge of the herniated gut in the umbilical cord', 'The tail has disappeared'], ['الرأس أكثر استدارة وله ملامح بشرية', 'الأعضاء التناسلية الخارجية ما زالت غير متمايزة', 'انتفاخ في الحبل السري بسبب المعي المنفتق', 'اختفاء الذيل']],
    rel: ['realorgans', 'criticalreal', 'bodyprop', 'fetalperiod', 'extgenitalia', 'limbmap', 'teratogens'] },
];
/* the specimens of the two collections without a body surface. hk: Carnegie number, crown-rump length in mm (supplementary table 2 of the paper), parts of the original left out here */
const HKS = { 11: [6344, 2.5], 12: [8943, 3.9], 13: [836, 4], 14: [6502, 6.7, 'the neural tube', 'الأنبوب العصبي'], 15: [721, 9, 'the lumen of the left ventricle', 'تجويف البطين الأيسر'], 16: [6517, 10.5, 'the neural tube and the lumen of the left ventricle', 'الأنبوب العصبي وتجويف البطين الأيسر'],
  17: [6520, 14.2, 'the lumen of the right ventricle', 'تجويف البطين الأيمن'], 20: [462, 20, 'the neural tube and the lumen of the right ventricle', 'الأنبوب العصبي وتجويف البطين الأيمن'], 23: [9226, 31, 'the gut and the lumen of the right ventricle', 'المعي وتجويف البطين الأيمن'] };
const TUS = { 10: '013', 11: '071', 12: '054', 13: '028', 14: '026', 15: '059', 16: '078', 18: '006', 20: '005', 23: '084' };
export function noteOf(cs, src, k) {
  if (src === 'hk' && HKS[cs]) { const [no, mm, e, a] = HKS[cs]; return k ? `كارنيجي رقم ${no}، وطول الجنين (crown–rump) ${mm} مم. يعرض النموذج القلب والأوعية الكبيرة والأعضاء المجاورة، بدون السطح الخارجي للجسم.${cs === 15 ? ' ويذكر الباحثون أن في هذه العينة احتقانًا وريديًا.' : ''}${a ? ` وغير معروض هنا من النموذج الأصلي: ${a}.` : ''}` : `Carnegie no. ${no}, crown–rump length ${mm} mm. The model shows the heart, the great vessels and the neighbouring organs, without the body surface.${cs === 15 ? ' The authors report venous congestion in this specimen.' : ''}${e ? ` Not shown here from the original model: ${e}.` : ''}`; }
  if (src === 'tu') return k ? `قلب جنين بشري حقيقي (\u200EEMB\u2011${TUS[cs]}\u200E) من مجموعة مستشفى جامعة تارتو في إستونيا، أُعيد بناؤه من مقاطع نسيجية سُمكها ${cs === 20 ? 10 : 7} ميكرون. يعرض النموذج القلب وبداية أوعيته فقط، وليس الجنين كله. واتجاه القلب هنا تقريبي، ضُبط من علاقة أجزائه ببعضها.` : `The heart of a real human embryo (EMB-${TUS[cs]}) from the collection of Tartu University Hospital, Estonia, rebuilt from histological sections ${cs === 20 ? 10 : 7} µm thick. It shows only the heart and the beginning of its vessels, not the whole embryo. The orientation is approximate and was set from the position of the chambers.`;
  const s = STAGES.find(x => x.cs === cs); return s.note && src === 'hk' ? s.note[k] : '';
}
export const SRC = {
  tu: { n: ['Heart only (Faber et al.)', 'القلب فقط (Faber وزملاؤه)'], how: ['Reconstruction from the immunostained serial sections of the heart of a real embryo', 'إعادة بناء من مقاطع متسلسلة مصبوغة مناعيًا لقلب جنين حقيقي'], ad: ['adapted (surfaces made from the label volumes, smoothed, simplified, regrouped and recoloured)', 'بتصرف (أسطح محسوبة من بيانات المقاطع، مع تنعيم وتبسيط وتجميع وتلوين)'],
    cr: 'Faber JW, Hagoort J, Moorman AFM, Christoffels VM, Jensen B, Biol Open 2021;10:bio057059 (Figshare)', url: () => 'https://doi.org/10.6084/m9.figshare.13378742', lic: 'CC BY 4.0', lu: 'https://creativecommons.org/licenses/by/4.0/' },
  hk: { n: ['Hikspoors et al.', 'Hikspoors وزملاؤها'], how: ['Reconstruction from the serial sections of a Carnegie Collection embryo; the surface of the body was not reconstructed', 'إعادة بناء من المقاطع المتسلسلة لجنين من مجموعة كارنيجي؛ ولم يُعَد بناء السطح الخارجي للجسم'], ad: ['adapted (simplified, regrouped and recoloured)', 'بتصرف (تبسيط وتجميع وتلوين)'],
    cr: 'Hikspoors JPJM et al., Commun Biol 2022;5:226 (Figshare)', url: (cs) => `https://doi.org/10.6084/m9.figshare.${{ 9: 17033156, 10: 17033189, 11: 17033249, 12: 17033252, 13: 17033255, 14: 17085503, 15: 17085506, 16: 17085509, 17: 17085512, 20: 17085521, 23: 17085524 }[cs]}`, lic: 'CC BY 4.0', lu: 'https://creativecommons.org/licenses/by/4.0/' },
  hd: { n: ['HDBR Atlas', 'أطلس HDBR'], how: ['Optical projection tomography, high-resolution episcopic microscopy or micro-CT of a real embryo; organs outlined by the HDBR team', 'تصوير ثلاثي الأبعاد لجنين حقيقي (OPT أو HREM أو micro-CT)، والأعضاء حدّدها فريق HDBR'],
    cr: 'HDBR Atlas (hdbratlas.org), Human Developmental Biology Resource, Newcastle & UCL; Kerwin et al. 2010, Gerrelli et al. 2015', url: (cs) => `https://hdbratlas.org/carnegie-stages/CS${cs}.html`, lic: 'CC BY-NC-SA 4.0', lu: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' },
  mr: { n: ['MRI', 'رنين مغناطيسي'], how: ['Magnetic resonance microscopy of a Carnegie Collection embryo; sections can be opened', 'تصوير مجهري بالرنين المغناطيسي لجنين من مجموعة كارنيجي، ويمكن فتح مقاطعه'],
    cr: 'Brad Smith, University of Michigan, Multi-dimensional Human Embryo (NIH N01-HD-6-3257); imaging: Duke Center for In Vivo Microscopy', url: () => 'https://humanembryo.embryo.brsimage.com/', lic: 'CC BY-NC-SA 4.0', lu: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' },
  n3: { n: ['NIH 3D', 'NIH 3D'], how: ['Surface of a sectioned Carnegie Collection embryo, Virtual Human Embryo project', 'سطح جنين من مجموعة كارنيجي، مشروع Virtual Human Embryo'],
    cr: 'kbrowne, NIH 3D, from the Virtual Human Embryo project (Carnegie Collection)', url: (cs) => `https://3d.nih.gov/entries/3DPX-0${{ 12: 16955, 14: 16954, 16: 16953, 18: 16952, 20: 16951, 23: 16950 }[cs]}`, lic: 'CC BY 4.0', lu: 'https://creativecommons.org/licenses/by/4.0/' },
};
