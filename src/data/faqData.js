export const FAQ_CATEGORIES = [
  { id: 'all', label: { en: 'All Questions', hi: 'सभी प्रश्न' } },
  { id: 'appointments', label: { en: 'Appointments & Visits', hi: 'अपॉइंटमेंट और क्लिनिक विज़िट' } },
  { id: 'retina', label: { en: 'Retina & Vitrectomy', hi: 'रेटिना और विट्रेक्टॉमी' } },
  { id: 'cataract', label: { en: 'Cataract Surgery', hi: 'मोतियाबिंद सर्जरी' } },
  { id: 'glaucoma', label: { en: 'Glaucoma & Eye Pressure', hi: 'ग्लूकोमा और आंखों का दबाव' } },
  { id: 'digital', label: { en: 'Digital Eye Strain & CVS', hi: 'डिजिटल आई स्ट्रेन (CVS)' } },
  { id: 'injections', label: { en: 'Anti-VEGF Injections', hi: 'Anti-VEGF इंजेक्शन' } },
  { id: 'insurance', label: { en: 'Insurance & Checklist', hi: 'बीमा और दस्तावेज़ सूची' } }
];

export const ALL_FAQS = [
  {
    id: 'appointment',
    category: 'appointments',
    categoryLabel: { en: 'Appointment Policy', hi: 'अपॉइंटमेंट नीति' },
    question: {
      en: 'Do I need an appointment before visiting Nirvaya Eyecare Centre?',
      hi: 'क्या निर्वाया आईकेयर सेंटर में आने से पहले अपॉइंटमेंट लेना जरूरी है?'
    },
    answer: {
      en: 'Prior slot pre-booking is strongly recommended to minimize waiting times and ensure Dr. Sandhya Gaur can give you dedicated, unhurried clinical time. However, sudden ocular emergencies (such as sudden loss of vision, acute eye trauma, severe sudden pain, or fresh retinal detachment symptoms) are attended to promptly with priority emergency triage.',
      hi: 'अनावश्यक प्रतीक्षा समय से बचने तथा विस्तृत जांच एवं परामर्श हेतु पहले से स्लॉट बुक करना अत्यधिक उचित है। तथापि, दृष्टि में अचानक गिरावट या किसी भी नेत्र आघात (इमरजेंसी) पर तुरंत प्राथमिकता के साथ देखा जाता है।'
    },
    keyTakeaway: {
      en: 'Dedicated 20–30 min unhurried consultation; walk-in priority for acute emergencies.',
      hi: '20–30 मिनट का शांत व विस्तृत परामर्श; आपातकालीन स्थितियों में वॉक-इन प्राथमिकता।'
    },
    ctaText: { en: 'Pre-Book Appointment', hi: 'अपॉइंटमेंट प्री-बुक करें' },
    ctaLink: '/pre-book'
  },
  {
    id: 'retina-checkup',
    category: 'retina',
    categoryLabel: { en: 'Retina Diagnostics', hi: 'रेटिना डायग्नोस्टिक्स' },
    question: {
      en: 'How long does a comprehensive dilated retina evaluation take?',
      hi: 'विस्तृत डायलेटेड रेटिना जांच में कुल कितना समय लगता है?'
    },
    answer: {
      en: 'A comprehensive retinal evaluation requires pupil dilation using specialized eye drops, taking approximately 30 to 45 minutes to achieve maximum dilation. Subsequent High-Definition Spectral OCT imaging, indirect ophthalmoscopy, and doctor counselling take an additional 20 to 30 minutes. Vision remains temporarily blurred for 2 to 4 hours post-dilation, so we strongly advise bringing a companion to drive you home.',
      hi: 'रेटिना की सूक्ष्म जांच के लिए पुतली फैलाना जरूरी होता है, जिसमें दवा डालने के बाद 30 से 45 मिनट का समय लगता है। इसके उपरांत ओसीटी व विशेषज्ञ परामर्श में 20 से 30 मिनट लगते हैं। जांच के बाद कुछ समय दृष्टि धुंधली रह सकती है, अतः किसी सहयोगी के साथ आना उचित है।'
    },
    keyTakeaway: {
      en: 'Total clinic visit takes 60–75 minutes. Bring sunglasses and an accompanying family member.',
      hi: 'कुल क्लिनिक जांच में 60–75 मिनट लगते हैं। काला चश्मा पहनें और किसी सहयोगी को साथ लाएं।'
    },
    ctaText: { en: 'Explore Retina Tech', hi: 'रेटिना तकनीक देखें' },
    ctaLink: '/technology'
  },
  {
    id: 'cataract-daycare',
    category: 'cataract',
    categoryLabel: { en: 'Cataract Day-Care', hi: 'डे-केयर मोतियाबिंद' },
    question: {
      en: 'Is cataract surgery performed on a same-day (day-care) basis?',
      hi: 'क्या मोतियाबिंद सर्जरी उसी दिन घर लौटने के आधार पर की जाती है?'
    },
    answer: {
      en: 'Yes! Modern micro-incision phacoemulsification cataract surgery takes only 10 to 15 minutes in our HEPA-filtered Modular OT. You arrive 1 hour prior to surgery for preparation and painless topical numbing (no injections around the eye). You rest comfortably in our day-care recovery suite and return home within 1 to 2 hours post-procedure with crystal-clear vision and no hospital overnight stay.',
      hi: 'जी हाँ! आधुनिक माइक्रो-चीरा फेको सर्जरी में केवल 10 से 15 मिनट का समय लगता है। बिना किसी इंजेक्शन के केवल ड्रॉप्स डालकर आंख सुन्न की जाती है। सर्जरी के 1-2 घंटे बाद मरीज आराम से घर जा सकते हैं तथा अस्पताल में भर्ती रहने की कोई आवश्यकता नहीं होती।'
    },
    keyTakeaway: {
      en: '10–15 minute stitchless phaco surgery with zero injection pain; same-day home discharge within 2 hours.',
      hi: 'बिना इंजेक्शन दर्द के 10–15 मिनट की बिना टांके वाली फेको सर्जरी; 2 घंटे में घर वापसी।'
    },
    ctaText: { en: 'View Cataract Care', hi: 'मोतियाबिंद सेवाएं देखें' },
    ctaLink: '/services'
  },
  {
    id: 'eye-injections',
    category: 'injections',
    categoryLabel: { en: 'Retina Injections', hi: 'रेटिना इंजेक्शन' },
    question: {
      en: 'What is an Intravitreal Injection and is the procedure painful?',
      hi: 'इंट्राविट्रियल (Anti-VEGF) इंजेक्शन क्या है और क्या यह दर्दनाक होता है?'
    },
    answer: {
      en: 'Intravitreal injections deliver targeted anti-VEGF medication directly into the vitreous to treat diabetic macular edema, retinal vein occlusion, and age-related macular degeneration (AMD). Before the procedure, the eye surface is thoroughly numbed using specialized topical anesthetic drops. Patients feel only a momentary, mild sensation of gentle pressure, but no sharp needle pain. The entire injection takes less than 2 minutes in our sterile OT.',
      hi: 'इंट्राविट्रियल इंजेक्शन रेटिना की सूजन और असामान्य रक्त वाहिकाओं के उपचार के लिए दिया जाता है। प्रक्रिया से पूर्व आंख में एनेस्थेटिक ड्रॉप्स डालकर सुन्न किया जाता है, जिससे सुई का कोई दर्द नहीं होता। केवल हल्का सा दबाव महसूस हो सकता है। यह प्रक्रिया ओटी में 2 मिनट से भी कम समय में पूरी हो जाती है।'
    },
    keyTakeaway: {
      en: 'Topical numbing drops eliminate needle pain; completed in under 2 minutes in sterile surgical conditions.',
      hi: 'सुन्न करने वाली ड्रॉप्स से सुई का दर्द समाप्त होता है; स्टेराइल OT में 2 मिनट से कम समय में पूर्ण।'
    },
    ctaText: { en: 'Consult Specialist', hi: 'विशेषज्ञ से परामर्श करें' },
    ctaLink: '/pre-book'
  },
  {
    id: 'documents-checklist',
    category: 'insurance',
    categoryLabel: { en: 'Patient Checklist', hi: 'रोगी दस्तावेज़ सूची' },
    question: {
      en: 'What clinical documents and medical records should I bring?',
      hi: 'आंखों के परामर्श के लिए आते समय कौन से दस्तावेज व पुराने रिकॉर्ड साथ लाएं?'
    },
    answer: {
      en: 'Please bring all previous eye prescription glasses, prior ophthalmology case files, and any past retinal scans (OCT, FFA, B-Scan ultrasound) if available. Also bring medical summaries of systemic conditions—particularly diabetes blood sugar records (HbA1c), blood pressure readings, and any ongoing medications (such as blood thinners or cardiac drugs). This helps Dr. Gaur safely tailor your personalized clinical plan.',
      hi: 'कृपया अपने पुराने चश्मे, पिछली जांच पर्चियां, पहले हुए नेत्र परीक्षण या लेजर के कागजात अवश्य लाएं। यदि आप मधुमेह (डायबिटीज) या उच्च रक्तचाप के मरीज हैं, तो हालिया ब्लड शुगर (HbA1c) रिपोर्ट व चल रही दवाओं की सूची अवश्य साथ रखें।'
    },
    keyTakeaway: {
      en: 'Bring old glasses, previous scan reports, recent HbA1c/blood sugar log, and active medication list.',
      hi: 'पुराने चश्मे, पिछली जांच रिपोर्ट, हालिया HbA1c/शुगर रिपोर्ट और चल रही दवाओं की सूची साथ लाएं।'
    },
    ctaText: { en: 'Clinic Location & Info', hi: 'क्लिनिक स्थान व जानकारी' },
    ctaLink: '/contact'
  },
  {
    id: 'consultation-fee',
    category: 'appointments',
    categoryLabel: { en: 'Consultation & Fees', hi: 'परामर्श एवं शुल्क' },
    question: {
      en: 'What is the OPD consultation fee, and what does the consultation include?',
      hi: 'ओपीडी (OPD) परामर्श शुल्क क्या है और इसमें क्या-क्या शामिल होता है?'
    },
    answer: {
      en: 'Please call or WhatsApp our clinic desk for the current OPD consultation fee, as charges depend on the type of visit. A standard outpatient consultation includes patient registration, visual acuity testing, refraction check where needed, intraocular pressure (IOP) measurement, and slit-lamp anterior segment and retinal evaluation by the ophthalmologist. Specialized diagnostic imaging or tests — such as Spectral-Domain OCT, optical biometry, automated perimetry, fundus photography, or B-scan ultrasound — are performed only when clinically indicated and billed transparently as separate items.',
      hi: 'वर्तमान ओपीडी परामर्श शुल्क की जानकारी के लिए कृपया हमारे क्लिनिक डेस्क पर कॉल या WhatsApp करें। एक मानक ओपीडी परामर्श में पंजीकरण, विज़ुअल एक्यूटी जांच, आवश्यकतानुसार चश्मे के नंबर का परीक्षण, आंखों के दबाव (IOP) की जांच और नेत्र विशेषज्ञ द्वारा स्लिट-लैंप व फंडस जांच शामिल होते हैं। यदि चिकित्सकीय आवश्यकता हो, तो SD-OCT, ऑप्टिकल बायोमेट्री, ऑटोमेटेड पेरीमेट्री, फंडस फ़ोटोग्राफ़ी या B-स्कैन अल्ट्रासाउंड जैसी विशेष जांचें अलग से की जाती हैं और उनका शुल्क पहले स्पष्ट रूप से बताया जाता है।'
    },
    keyTakeaway: {
      en: 'Includes vision testing, eye pressure (IOP), slit-lamp & specialist evaluation; specialized scans (OCT, biometry, B-scan) are billed separately only if advised.',
      hi: 'दृष्टि परीक्षण, आंखों का दबाव (IOP), स्लिट-लैंप व विशेषज्ञ मूल्यांकन शामिल; विशेष स्कैन (OCT, बायोमेट्री, B-स्कैन) सलाह होने पर ही अलग से किए जाते हैं।'
    },
    ctaText: { en: 'Ask Desk / Pre-Book Slot', hi: 'डेस्क से पूछें / स्लॉट बुक करें' },
    ctaLink: '/pre-book'
  },
  {
    id: 'vitrectomy-recovery',
    category: 'retina',
    categoryLabel: { en: 'Vitreo-Retina', hi: 'विट्रियो-रेटिना' },
    question: {
      en: 'What is recovery like after 25G / 27G sutureless vitrectomy surgery?',
      hi: '25G / 27G विट्रेक्टॉमी सर्जरी के बाद ठीक होने में कितना समय लगता है?'
    },
    answer: {
      en: 'Micro-incisional 25-gauge and 27-gauge sutureless vitrectomy uses self-sealing micro-cannulas that heal without surface stitches. If a gas bubble or silicone oil tamponade is placed inside the eye (common for retinal detachment or macular hole repair), you may be advised to maintain a specific prone (face-down) posture for 3 to 7 days. Most patients resume gentle routine desk activities within 1 to 2 weeks while vision steadily improves over weeks to months.',
      hi: '25G और 27G विट्रेक्टॉमी में टांकों की आवश्यकता नहीं होती। यदि आंख में गैस या सिलिकॉन ऑयल डाला गया है, तो कुछ दिन सिर झुकाकर (प्रोन पोजिशन) रखने की सलाह दी जा सकती है। अधिकांश मरीज 1 से 2 सप्ताह में सामान्य दैनिक कार्य शुरू कर सकते हैं।'
    },
    keyTakeaway: {
      en: 'Sutureless self-sealing micro-incisions; posture guidance provided when gas or oil tamponade is used.',
      hi: 'बिना टांके के स्वतः बंद होने वाले सूक्ष्म चीरे; गैस या सिलिकॉन ऑयल की स्थिति में उचित पोस्चर मार्गदर्शन।'
    },
    ctaText: { en: 'Learn Vitrectomy Details', hi: 'विट्रेक्टॉमी विवरण जानें' },
    ctaLink: '/services'
  },
  {
    id: 'diabetic-retinopathy-screening',
    category: 'retina',
    categoryLabel: { en: 'Diabetic Eye Care', hi: 'डायबिटिक नेत्र देखभाल' },
    question: {
      en: 'How frequently should a diabetic patient get their retina screened?',
      hi: 'डायबिटीज के मरीजों को कितनी बार अपने पर्दे (रेटिना) की जांच करानी चाहिए?'
    },
    answer: {
      en: 'Every individual with Type 2 diabetes should undergo a comprehensive dilated retinal evaluation at least once a year, even if vision seems 100% normal. Diabetic retinopathy often develops silently with microscopic bleeding and swelling before any blurring is noticed. If early retinopathy or macular edema is detected, Dr. Gaur will recommend monitoring every 3 to 6 months or initiating timely retinal laser or anti-VEGF therapy to prevent permanent vision loss.',
      hi: 'टाइप 2 डायबिटीज के प्रत्येक मरीज को वर्ष में कम से कम एक बार विस्तृत डायलेटेड रेटिना जांच करानी चाहिए, भले ही आंखों में कोई परेशानी महसूस न हो रही हो। शुरुआती रेटिनोपैथी का पता समय पर लगने से दृष्टि की स्थायी क्षति को रोका जा सकता है।'
    },
    keyTakeaway: {
      en: 'Annual mandatory screening for all diabetics; 3-6 month follow-ups if early diabetic changes are found.',
      hi: 'सभी मधुमेह रोगियों के लिए वार्षिक जांच अनिवार्य; प्रारंभिक बदलाव दिखने पर 3–6 माह में फॉलो-अप।'
    },
    ctaText: { en: 'Book Diabetic Retina Scan', hi: 'डायबिटिक रेटिना जांच बुक करें' },
    ctaLink: '/pre-book'
  },
  {
    id: 'rop-screening-timeline',
    category: 'retina',
    categoryLabel: { en: 'Neonatal ROP', hi: 'नवजात ROP देखभाल' },
    question: {
      en: 'When should a premature newborn undergo Retinopathy of Prematurity (ROP) screening?',
      hi: 'समय से पहले जन्मे (प्रीमैच्योर) शिशु की ROP जांच कब करानी चाहिए?'
    },
    answer: {
      en: 'National MoHFW/RBSK ROP guidelines mandate that premature babies born at less than 34 weeks of gestation, or weighing under 2,000 grams at birth, as well as sick babies above those cutoffs who received prolonged oxygen support or had a stormy NICU course must be screened within 20 to 30 days of birth (ideally by the 4th week of life). In very premature infants (<28 weeks), screening is done by 2 to 3 weeks of age. Timely laser or anti-VEGF intervention prevents irreversible childhood blindness.',
      hi: 'राष्ट्रीय MoHFW/RBSK ROP दिशानिर्देशों के अनुसार 34 सप्ताह से पहले जन्मे, 2,000 ग्राम से कम वजन वाले, या इससे अधिक वजन/अवधि के बीमार (NICU में रहे) शिशुओं की पहली आर.ओ.पी जांच जन्म के 20 से 30 दिनों के भीतर अवश्य हो जानी चाहिए। समय पर जांच और उपचार से बच्चे की दृष्टि को जीवन भर के लिए सुरक्षित किया जा सकता है।'
    },
    keyTakeaway: {
      en: 'Mandatory within 20–30 days of birth for premature or low-birth-weight babies (Tees Din Roshni Ke).',
      hi: 'समय से पूर्व या कम वजन वाले शिशुओं में जन्म के 20–30 दिनों के भीतर अनिवार्य जांच (तीस दिन रोशनी के)।'
    },
    ctaText: { en: 'ROP Screening Details', hi: 'ROP स्क्रीनिंग विवरण' },
    ctaLink: '/services'
  },
  {
    id: 'cataract-lens-options',
    category: 'cataract',
    categoryLabel: { en: 'Intraocular Lenses', hi: 'इंट्राऑकुलर लेंस (IOL)' },
    question: {
      en: 'Which intraocular lens (IOL) is best: Monofocal, Toric, or Multifocal?',
      hi: 'मोतियाबिंद में कौन सा लेंस सबसे अच्छा है: मोनोफोकल, टॉरिक या मल्टीफोकल?'
    },
    answer: {
      en: 'The optimal lens choice depends on your corneal astigmatism, retinal health, lifestyle, and visual demands. Monofocal IOLs offer razor-sharp distance vision (reading glasses needed). Toric IOLs correct corneal cylindrical astigmatism. Extended Depth of Focus (EDOF) and Trifocal lenses provide independence from glasses for distance, computer, and reading. Dr. Gaur performs computerized optical biometry to help you select the safest, most suitable lens.',
      hi: 'लेंस का चयन आपकी आंखों की बनावट, पर्दे के स्वास्थ्य और दैनिक आवश्यकताओं पर निर्भर करता है। मोनोफोकल लेंस दूर की स्पष्ट दृष्टि देते हैं, जबकि टॉरिक लेंस एस्टिग्मेटिज्म (सिलेंडर नंबर) को ठीक करते हैं। ईडॉफ या ट्राइफोकल लेंस से चश्मे पर निर्भरता काफी कम हो जाती है।'
    },
    keyTakeaway: {
      en: 'High-precision optical biometry determines the ideal customized IOL choice based on retinal health.',
      hi: 'सटीक ऑप्टिकल बायोमेट्री और रेटिना स्वास्थ्य के आधार पर आपके लिए सर्वोत्तम IOL लेंस का चयन।'
    },
    ctaText: { en: 'Explore Surgical Facilities', hi: 'सर्जरी सुविधाएं देखें' },
    ctaLink: '/technology'
  },
  {
    id: 'cashless-insurance',
    category: 'insurance',
    categoryLabel: { en: 'Insurance & Reimbursement', hi: 'बीमा व रीइम्बर्समेंट' },
    question: {
      en: 'Is cashless mediclaim or insurance reimbursement support available?',
      hi: 'क्या यहां कैशलेस मेडिक्लेम या बीमा रीइम्बर्समेंट की सुविधा उपलब्ध है?'
    },
    answer: {
      en: 'We currently provide reimbursement paperwork (itemised bills, operative notes, discharge summary). Cashless facility with TPAs is being set up — please check with our desk for the latest status.',
      hi: 'वर्तमान में हम बीमा रीइम्बर्समेंट के लिए आवश्यक दस्तावेज (विस्तृत बिल, ऑपरेटिव नोट्स और डिस्चार्ज समरी) प्रदान करते हैं। टीपीए (TPA) के साथ कैशलेस सुविधा स्थापित करने की प्रक्रिया चल रही है — कृपया अद्यतन जानकारी के लिए हमारे डेस्क से संपर्क करें।'
    },
    keyTakeaway: {
      en: 'Reimbursement documentation (itemised bills, operative notes, discharge summary) is provided; cashless TPA facility is being set up.',
      hi: 'रीइम्बर्समेंट दस्तावेज (विस्तृत बिल, ऑपरेटिव नोट्स व डिस्चार्ज समरी) उपलब्ध; कैशलेस TPA सुविधा की प्रक्रिया जारी है।'
    },
    ctaText: { en: 'Check with Billing Desk', hi: 'डेस्क से जानकारी लें' },
    ctaLink: '/contact'
  },
  {
    id: 'laser-treatment-safety',
    category: 'retina',
    categoryLabel: { en: 'Retina Green Laser', hi: 'रेटिना ग्रीन लेजर' },
    question: {
      en: 'Is retinal green laser treatment safe and does it hurt?',
      hi: 'क्या रेटिना ग्रीन लेजर सुरक्षित है और क्या इसमें दर्द होता है?'
    },
    answer: {
      en: 'Retinal photocoagulation (532nm Green Laser) is an OPD day-care procedure used to seal retinal tears, prevent retinal detachment, and treat diabetic retinopathy. It is completely non-invasive and performed while you sit comfortably at a slit-lamp. Topical anesthetic drops are applied first. Patients may perceive bright flashes of light and mild prickling warmth, but no surgical pain. You can return home immediately after the 10-minute session.',
      hi: '532nm ग्रीन लेजर एक सुरक्षित ओपीडी प्रक्रिया है। आंख में सुन्न करने की दवा डालकर यह प्रक्रिया केवल 10 मिनट में पूरी हो जाती है। मरीज तुरंत घर लौट सकते हैं और कोई बड़ा परहेज नहीं होता।'
    },
    keyTakeaway: {
      en: 'Quick 10-minute OPD procedure; seals tears and prevents retinal detachment with zero surgical cutting.',
      hi: 'त्वरित 10 मिनट की ओपीडी प्रक्रिया; बिना किसी चीरे के रेटिना के छेद/फटाव को सील कर डिटैचमेंट से बचाती है।'
    },
    ctaText: { en: 'View Laser Tech', hi: 'लेजर तकनीक देखें' },
    ctaLink: '/technology'
  },
  {
    id: 'emergency-signs',
    category: 'retina',
    categoryLabel: { en: 'Emergency Triage', hi: 'आपातकालीन ट्रायज' },
    question: {
      en: 'What eye symptoms require immediate same-day emergency medical attention?',
      hi: 'आंखों के कौन से लक्षणों पर तुरंत इमरजेंसी डॉक्टर को दिखाना चाहिए?'
    },
    answer: {
      en: 'You must seek immediate same-day ophthalmic consultation if you experience: (1) Sudden total or partial loss of vision in one eye, (2) Sudden shower of dark floaters or persistent bright lightning flashes of light, (3) A dark curtain or shadow falling across your visual field (classic retinal detachment sign), (4) Severe sudden ocular pain with redness and nausea, or (5) Direct blunt eye trauma or chemical splash.',
      hi: 'यदि अचानक आंख की रोशनी चली जाए, अचानक बहुत सारे काले धब्बे या बिजली जैसी चमक (फ्लैशेज) दिखाई दें, दृष्टि के सामने काला पर्दा आ जाए, या आंख में गंभीर चोट लगे—तो तुरंत बिना देरी किए विशेषज्ञ डॉक्टर को दिखाएं।'
    },
    keyTakeaway: {
      en: 'Sudden vision loss, dark curtain, showers of floaters, and trauma receive immediate triage priority.',
      hi: 'अचानक दृष्टि हानि, काला पर्दा, अचानक फ्लोटर्स और नेत्र चोट को तत्काल आपातकालीन प्राथमिकता मिलती है।'
    },
    ctaText: { en: 'Call Clinic Emergency', hi: 'क्लिनिक इमरजेंसी पर कॉल करें' },
    ctaLink: 'tel:+917554928200'
  },
  {
    id: 'cvs-20-20-20-faq',
    category: 'digital',
    categoryLabel: { en: 'Digital Eye Strain', hi: 'डिजिटल आई स्ट्रेन' },
    question: {
      en: 'What is Computer Vision Syndrome and how does the 20-20-20 rule relieve screen fatigue?',
      hi: 'कंप्यूटर विजन सिंड्रोम क्या है और 20-20-20 नियम आंखों की थकान को कैसे दूर करता है?'
    },
    answer: {
      en: 'Staring at computers and smartphones cuts your normal blink rate by more than 50% (from 15–20 down to 5–7 blinks/min), causing tears to evaporate and ciliary focusing muscles to remain in continuous spasm. The 20-20-20 rule dictates: every 20 minutes of screen work, pause and look at something 20 feet away for 20 seconds. This relaxes the focusing muscles, encourages natural full blinking, and prevents digital eye strain.',
      hi: 'लगातार स्क्रीन देखने से पलकें झपकने की दर आधी से भी कम हो जाती है। 20-20-20 नियम के अनुसार हर 20 मिनट में 20 सेकंड के लिए 20 फीट दूर देखें। इससे आंखों की मांसपेशियों को आराम मिलता है और सूखापन दूर होता है।'
    },
    keyTakeaway: {
      en: 'Every 20 minutes, look 20 feet away for 20 seconds; ensures regular blinking and muscular relaxation.',
      hi: 'हर 20 मिनट में 20 फीट दूर 20 सेकंड देखें; यह नियमित पलक झपकाने व मांसपेशियों को आराम देता है।'
    },
    ctaText: { en: 'Read CVS Guide', hi: 'CVS गाइड पढ़ें' },
    ctaLink: '/article/computer-vision-syndrome-digital-eye-strain-prevention'
  },
  {
    id: 'glaucoma-screening-faq',
    category: 'glaucoma',
    categoryLabel: { en: 'Glaucoma Prevention', hi: 'ग्लूकोमा रोकथाम' },
    question: {
      en: 'Why is glaucoma called the silent thief of sight, and who needs annual screening?',
      hi: 'ग्लूकोमा (काला मोतिया) को आंखों का मूक चोर क्यों कहा जाता है, और किसे जांच करानी चाहिए?'
    },
    answer: {
      en: 'Glaucoma slowly damages the optic nerve, usually without pain or noticeable early symptoms, starting from peripheral side vision while central vision remains clear. Vision lost to glaucoma cannot be recovered, but early detection preserves your remaining sight. Annual screening is essential for individuals over 40, anyone with a family history of glaucoma, people with diabetes or hypertension, high minus glasses, or past steroid use.',
      hi: 'काला मोतिया धीरे-धीरे बिना किसी दर्द के साइड की रोशनी छीन लेता है। खोई हुई रोशनी वापस नहीं आ सकती, लेकिन समय पर जांच से बची हुई रोशनी को सुरक्षित रखा जा सकता है। 40 वर्ष से अधिक उम्र और पारिवारिक इतिहास वाले लोगों को प्रतिवर्ष जांच अवश्य करानी चाहिए।'
    },
    keyTakeaway: {
      en: 'Painless peripheral vision loss; yearly screening after 40 preserves sight before irreversible damage occurs.',
      hi: 'बिना दर्द के किनारों की दृष्टि में कमी; 40 के बाद वार्षिक जांच स्थायी दृष्टि हानि को रोकती है।'
    },
    ctaText: { en: 'Read Glaucoma Guide', hi: 'ग्लूकोमा गाइड पढ़ें' },
    ctaLink: '/article/glaucoma-symptoms-types-and-complications'
  },
  {
    id: 'lazy-eye-treatment-faq',
    category: 'appointments',
    categoryLabel: { en: 'Pediatric Eye Care', hi: 'बच्चों की नेत्र देखभाल' },
    question: {
      en: 'What is Amblyopia (lazy eye) in children and why must it be treated before age 7–8?',
      hi: 'बच्चों में एम्ब्लियोपिया (लेजी आई) क्या है और 7–8 साल की उम्र से पहले इसका इलाज क्यों जरूरी है?'
    },
    answer: {
      en: 'Amblyopia occurs when the brain and eye fail to establish proper visual pathways during early childhood due to unequal glasses power, squint, or pediatric cataract. Because the brain plastic development window closes around age 7 to 8, patching therapy (covering the stronger eye) and glasses must be started early to force the brain to develop the weaker eye. Every child should have an eye check before starting school.',
      hi: 'बचपन में चश्मे का नंबर न पहचानने या भेंगेपन के कारण दिमाग कमजोर आंख से देखना बंद कर देता है। 7-8 साल की उम्र से पहले पैचिंग (अच्छी आंख को ढककर कमजोर आंख से देखने) द्वारा इसे पूरी तरह ठीक किया जा सकता है।'
    },
    keyTakeaway: {
      en: 'Best treated before age 7–8 with full-time glasses and patching; pre-school eye screening is vital.',
      hi: '7–8 वर्ष की आयु से पहले चश्मे व पैचिंग थेरेपी से सर्वोत्तम उपचार; स्कूल से पूर्व नेत्र जांच अत्यंत महत्वपूर्ण।'
    },
    ctaText: { en: 'Read Eye Health Guide', hi: 'नेत्र स्वास्थ्य गाइड पढ़ें' },
    ctaLink: '/article/dry-eye-lazy-eye-and-red-eye-guide'
  },
  {
    id: 'red-eye-steroids-faq',
    category: 'appointments',
    categoryLabel: { en: 'Medication Safety', hi: 'दवा सुरक्षा मार्गदर्शन' },
    question: {
      en: 'Why should you never purchase over-the-counter steroid eye drops for a red eye?',
      hi: 'लाल आंख होने पर मेडिकल स्टोर से बिना डॉक्टर की सलाह के स्टेरॉयड ड्रॉप्स क्यों नहीं लेनी चाहिए?'
    },
    answer: {
      en: 'Self-medicating a red eye with over-the-counter steroid eye drops is dangerous. If the red eye is caused by a fungal infection, herpes virus, or corneal scratch, steroids suppress the eye natural immune response, causing rapid corneal ulceration, fungal melting, severe steroid-induced glaucoma (high eye pressure), and early cataracts. Always consult an eye specialist before using any medicated drops.',
      hi: 'केमिस्ट से बिना पर्ची के स्टेरॉयड आई ड्रॉप्स डालने से कॉर्निया में गहरा छाला (अल्सर), काला मोतिया और दृष्टि को स्थायी नुकसान हो सकता है। किसी भी लाल आंख पर केवल डॉक्टर की जांच के बाद ही दवा डालें।'
    },
    keyTakeaway: {
      en: 'OTC steroid drops risk corneal ulcers, glaucoma, and irreversible sight loss; always consult an ophthalmologist.',
      hi: 'बिना सलाह की स्टेरॉयड ड्रॉप्स से कॉर्नियल अल्सर, ग्लूकोमा और स्थायी दृष्टि हानि का गंभीर जोखिम होता है।'
    },
    ctaText: { en: 'Book Clinical Evaluation', hi: 'क्लिनिकल जांच बुक करें' },
    ctaLink: '/pre-book'
  }
];

// Top 5 compact questions for the homepage FAQ accordion
export const HOMEPAGE_FAQS = ALL_FAQS.slice(0, 5);
