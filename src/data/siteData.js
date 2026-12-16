import en from '@/locales/en.json';

export const CLINIC_INFO = {
  name: en.clinic.name,
  legalEntity: en.clinic.legalEntity,
  tagline: en.clinic.tagline,
  shortDescription: en.clinic.shortDescription,
  medicalDirector: en.clinic.medicalDirector,
  qualifications: en.clinic.qualifications,
  publicationsCount: 18,

  // Contact details (Configurable placeholders)
  phone: "+91 755 492 8200",
  phoneRaw: "+917554928200",
  phoneEmergency: "+91 94250 18200",
  whatsapp: "+91 94250 18200",
  whatsappRaw: "919425018200",
  whatsappDefaultMessage: "Hello Nirvaya Eyecare Centre, I would like to enquire about an eye consultation.",
  email: "info@nirvayaeyecare.com",
  medicalDirectorEmail: "medical.director@nirvayaeyecare.com",

  // Location
  addressLine1: en.clinic.addressLine1,
  addressLine2: en.clinic.addressLine2,
  city: en.clinic.city,
  state: en.clinic.state,
  pincode: en.clinic.pincode,
  landmark: en.clinic.landmark,
  fullAddress: en.clinic.fullAddress,

  // Timings
  timings: en.clinic.timings,

  social: {
    instagram: "https://instagram.com/nirvayaeyecare",
    linkedin: "https://linkedin.com/company/nirvaya-eyecare",
    googleBusiness: "https://maps.google.com/?q=Nirvaya+Eyecare+Centre+Bhopal"
  }
};

export const NAVIGATION_ITEMS = [
  { label: en.nav.home, href: "/" },
  { label: en.nav.about, href: "/about" },
  { label: en.nav.doctors, href: "/doctors" },
  {
    label: en.nav.services,
    href: "/services",
    isDropdown: true,
    children: [
      { label: "Retina & Vitreoretinal Surgery", href: "/services#services-vitreoretinal", desc: "Advanced vitrectomy for detachment, macular holes & trauma" },
      { label: "Intravitreal Injections (Anti-VEGF)", href: "/services#services-injections", desc: "Targeted therapy for AMD, DME & retinal vein occlusions" },
      { label: "Diabetic Eye Care", href: "/services#services-lasers", desc: "Systematic screening, laser photocoagulation & maculopathy management" },
      { label: "ROP Screening & Treatment", href: "/services#services-rop", desc: "Laser in the NICU & anti-VEGF for preterm neonatal retinopathy" },
      { label: "Cataract Surgery (Phaco)", href: "/services#services-cataract", desc: "Stitchless, topical-anaesthesia phaco with premium toric & multifocal IOLs" },
      { label: "Uveitis & Ocular Inflammation", href: "/services#services-uveitis", desc: "Precise diagnostic workup and immunosuppressive management" },
      { label: "Comprehensive Eye Check-up", href: "/services#services-comprehensive", desc: "Complete dilated anterior & posterior segment evaluations" }
    ]
  },
  {
    label: en.nav.knowledgeHub,
    href: "/article",
    isDropdown: true,
    children: [
      { label: "Articles & Patient Guides", href: "/article", desc: "Evidence-based eye health guides & retina care articles" },
      { label: "Research Publications", href: "/research", desc: "18+ Peer-reviewed clinical papers by Dr Sandhya Gaur" }
    ]
  },
  { label: en.nav.technology, href: "/technology" },
  { label: en.nav.contact, href: "/contact" }
];

const STAGE_PROGRESS_RANGES = [
  [0, 0.15],
  [0.15, 0.29],
  [0.29, 0.43],
  [0.43, 0.57],
  [0.57, 0.71],
  [0.71, 0.85],
  [0.85, 1.0]
];

export const HERO_STAGES = en.heroStages.map((stageItem, idx) => ({
  ...stageItem,
  progressRange: STAGE_PROGRESS_RANGES[idx] || [0, 1]
}));

export const SPECIALTIES = [
  {
    id: "services-vitreoretinal",
    slug: "vitreoretinal-surgery",
    title: "Vitreoretinal Surgery (Vitrectomy)",
    category: "Retina & Vitreous",
    secondaryLabel: "Surgical Retina",
    badge: "Core Surgical Specialty",
    image: "/images/specialties/vitreoretinal-surgery.jpg",
    shortDescription: "Sutureless vitrectomy for retinal detachment, macular hole, epiretinal membrane, vitreous haemorrhage and dislocated lens — fellowship-trained surgical retina care in Bhopal.",
    symptoms: ["Sudden flashes or shower of floaters", "Curtain falling over visual field", "Distorted or wavy central vision"],
    badgeColor: "gold"
  },
  {
    id: "services-lasers",
    slug: "retinal-lasers",
    title: "Retinal Laser Procedures",
    category: "Retina & Vitreous",
    secondaryLabel: "Medical Retina",
    badge: "Outpatient Laser",
    image: "/images/specialties/retinal-lasers.jpg",
    shortDescription: "Laser photocoagulation for diabetic retinopathy, retinal tears, and retinal vein occlusion; barrage laser for lattice degeneration.",
    symptoms: ["Peripheral retinal thinning (lattice)", "Retinal tears with light flashes", "Proliferative diabetic retinopathy"],
    badgeColor: "navy"
  },
  {
    id: "services-injections",
    slug: "intravitreal-injections",
    title: "Intravitreal Injections",
    category: "Retina & Vitreous",
    secondaryLabel: "Medical Retina",
    badge: "Targeted Pharmacotherapy",
    image: "/images/specialties/intravitreal-injections.jpg",
    shortDescription: "Anti-VEGF and steroid injections for wet AMD, diabetic macular oedema and vein occlusion, delivered under strict aseptic protocol.",
    symptoms: ["Blurry central reading vision", "Dark spot in center of vision", "Sudden painless drop in vision in one eye"],
    badgeColor: "blue"
  },
  {
    id: "services-rop",
    slug: "rop-screening",
    title: "ROP Screening & Treatment",
    category: "Retina & Vitreous",
    secondaryLabel: "Pediatric Retina",
    badge: "Neonatal Care",
    image: "/images/specialties/rop-neonatal.jpg",
    shortDescription: "Retinopathy of Prematurity screening for premature babies with timely laser and injection treatment — a critical, time-sensitive service for newborns.",
    symptoms: ["Infants born <34 weeks or <2000g (plus sick newborns above this)", "Requirement of prolonged oxygen support", "Pediatrician / Neonatologist referral"],
    badgeColor: "gold"
  },
  {
    id: "services-cataract",
    slug: "cataract-surgery",
    title: "Cataract Surgery (Phaco & SICS)",
    category: "Cataract & Glaucoma",
    badge: "Micro-Incision",
    image: "/images/specialties/cataract-phaco.jpg",
    shortDescription: "Phacoemulsification and small-incision cataract surgery (SICS) with premium IOL options and research-backed IOL power planning.",
    symptoms: ["Cloudy or foggy eyesight", "Glare and halos around lights at night", "Faded or yellowish colour perception"],
    badgeColor: "blue"
  },
  {
    id: "services-refractive",
    slug: "refractive-surgery",
    title: "Refractive Surgery & LASIK",
    category: "Cornea & Refractive Surgery",
    badge: "Coming Soon",
    comingSoon: true,
    image: "/images/specialties/refractive-lasik.jpg",
    shortDescription: "Planned for our next clinical phase (once laser equipment tie-up is finalized). Not available for booking at launch.",
    symptoms: ["High myopia or astigmatism", "Spectacle independence (upcoming phase)", "Not open for booking yet"],
    badgeColor: "navy"
  },
  {
    id: "services-glaucoma",
    slug: "glaucoma-care",
    title: "Glaucoma Care & Laser Iridotomy",
    category: "Cataract & Glaucoma",
    badge: "Silent Sight Protector",
    image: "/images/specialties/glaucoma-care.jpg",
    shortDescription: "Goldmann tonometry, automated visual fields (HFA), OCT RNFL nerve mapping and preventive YAG laser peripheral iridotomy.",
    symptoms: ["Family history of glaucoma", "Gradual peripheral field loss", "Rainbow halos or eye aches after 40"],
    badgeColor: "navy"
  },
  {
    id: "services-cornea",
    slug: "cornea-services",
    title: "Cornea & Corneal Disorders",
    category: "Cornea & Refractive Surgery",
    badge: "Anterior Segment",
    image: "/images/specialties/cornea-services.jpg",
    shortDescription: "Pentacam corneal topography, collagen cross-linking (C3R) for keratoconus, microbial keratitis management and pterygium excision.",
    symptoms: ["Rapidly shifting astigmatism", "Severe eye pain with light sensitivity", "Fleshy growth creeping over cornea"],
    badgeColor: "blue"
  },
  {
    id: "services-dry-eye",
    slug: "dry-eye-care",
    title: "Dry Eye & Red Eye Care",
    category: "Pediatric & General Eye Care",
    badge: "Ocular Surface Care",
    image: "/images/specialties/dry-eye-care.jpg",
    shortDescription: "MGD and tear-film therapy for burning, gritty eyes, plus targeted red-eye evaluation using steroids only under medical supervision.",
    symptoms: ["Gritty, burning tired eyes", "Watering or seasonal eye itching", "Redness or morning eyelid stickiness"],
    badgeColor: "blue"
  },
  {
    id: "services-amblyopia",
    slug: "pediatric-amblyopia",
    title: "Pediatric Amblyopia (Lazy Eye)",
    category: "Pediatric & General Eye Care",
    badge: "Pediatric Eye Care",
    image: "/images/specialties/pediatric-amblyopia.jpg",
    shortDescription: "Early preschool occlusion therapy, cycloplegic refraction, and squint assessment — best results when treated early, ideally before 7–8 years.",
    symptoms: ["Child squinting or holding books close", "One eye drifting inward or outward", "Difficulty judging depth or tilting head"],
    badgeColor: "gold"
  },
  {
    id: "services-computer-vision",
    slug: "computer-vision-syndrome",
    title: "Computer Vision Syndrome",
    category: "Pediatric & General Eye Care",
    badge: "Digital Wellness",
    image: "/images/specialties/computer-vision.jpg",
    shortDescription: "Evidence-based ergonomic analysis, accommodation testing, tear-film evaluation and 20-20-20 break routines for digital screen workers.",
    symptoms: ["Evening brow aches and headaches", "Dry, red or watery eyes at screen", "Temporary distance blur after working"],
    badgeColor: "blue"
  },
  {
    id: "services-uveitis",
    slug: "uveitis-care",
    title: "Uveitis Care",
    category: "Uveitis & Ocular Inflammation",
    badge: "Complex Diagnostics",
    image: "/images/specialties/uveitis-care.jpg",
    shortDescription: "Diagnosis and management of uveitis and inflammatory eye disease in adults and children, including immune-mediated and infective causes.",
    symptoms: ["Painful red eye with light sensitivity", "Floaters with dull ache", "Recurrent episodes of eye redness"],
    badgeColor: "navy"
  },
  {
    id: "services-comprehensive",
    slug: "comprehensive-ophthalmology",
    title: "Comprehensive Ophthalmology",
    category: "Pediatric & General Eye Care",
    badge: "General Ophthalmology",
    image: "/images/specialties/comprehensive-eye.jpg",
    shortDescription: "Complete eye evaluation with dilated retinal examination and modern imaging — for routine check-ups, referrals and second opinions.",
    symptoms: ["Routine annual screening", "Eyestrain, headache from screen work", "Family history of glaucoma or retina issues"],
    badgeColor: "blue"
  }
];

export const CONDITIONS_TREATED = [
  { name: "Diabetic Retinopathy", blurb: "Diabetes can silently damage the retina. Regular retina check-ups, lasers and injections protect vision — essential for every diabetic." },
  { name: "Age-related Macular Degeneration (AMD)", blurb: "A leading cause of central vision loss after 50. Wet AMD is treatable with anti-VEGF intravitreal injections when caught early." },
  { name: "Retinal Detachment & Retinal Tears", blurb: "Sudden floaters, flashes or a curtain over vision is an emergency. Timely laser or vitrectomy surgery can save sight." },
  { name: "Glaucoma (Silent Sight Thief)", blurb: "Slow, painless damage to the optic nerve from eye pressure. Irreversible if ignored, but early detection and pressure drops preserve sight." },
  { name: "Refractive Errors (Myopia & Astigmatism)", blurb: "Blurred vision from light focusing errors, corrected with glasses, contact lenses, or permanent laser refractive surgery." },
  { name: "Cataract (Micro-Incision Phaco)", blurb: "Clouding of the natural lens causing blur and glare — restored with quick, stitchless phacoemulsification surgery and lens implants." },
  { name: "Dry Eye & Digital Eye Strain (CVS)", blurb: "Burning, grittiness and fatigue from long screen hours and poor tear film, relieved with lubricant therapy and the 20-20-20 rule." },
  { name: "Corneal Ulcers & Keratoconus", blurb: "Corneal infections, scratches and progressive cone-shaped thinning (keratoconus) managed with C3R cross-linking, scleral lenses and transplants." },
  { name: "Lazy Eye (Amblyopia in Children)", blurb: "Reduced vision when the brain ignores a weaker eye. Highly treatable with glasses and patching therapy when caught before age 7–8." },
  { name: "Retinopathy of Prematurity (ROP)", blurb: "Premature and low-birth-weight babies need retina screening in the first weeks of life. Timely treatment prevents lifelong blindness." },
  { name: "Uveitis (Eye Inflammation)", blurb: "Redness, pain and light sensitivity from inflammation inside the eye — needs specialist work-up to find and treat the cause." },
  { name: "Retinal Vein Occlusion", blurb: "A 'stroke' of the eye's veins causing sudden blurred vision — managed with injections and laser to control swelling." },
  { name: "Macular Hole", blurb: "A small gap in the central retina causing distorted reading vision — repaired with modern vitrectomy and ILM-flap techniques." }
];

export const DOCTOR_PROFILE = {
  name: "Dr. Sandhya Gaur",
  image: "/assets/dr-sandhya-gaur-portrait.jpg",
  designation: "Founder & Medical Director · Vitreoretina Surgeon",
  degrees: "MD (AIIMS, New Delhi) · DNB · FVRS (Sadguru Netra Chikitsalaya, Chitrakoot) · FAICO Retina (Gold Medalist)",
  qualifications: [
    { title: "MD (Ophthalmology)", institution: "All India Institute of Medical Sciences (AIIMS), New Delhi", note: "Dr. R.P. Centre for Ophthalmic Sciences" },
    { title: "DNB (Ophthalmology)", institution: "National Board of Examinations (NBE)", note: "New Delhi" },
    { title: "Fellowship in Vitreoretina & Uvea (FVRS)", institution: "Sadguru Netra Chikitsalaya (SNC), Chitrakoot", note: "2-Year Senior Residency & Surgical Fellowship · Chitrakoot" },
    { title: "FAICO (Retina & Vitreous)", institution: "All India Ophthalmological Society (AIOS)", note: "Gold Medalist" }
  ],
  awards: [
    "FAICO (Retina & Vitreous) — Gold Medalist (All India Ophthalmological Society)",
    "Associate Editor — Haryana Journal of Ophthalmology",
    "Author of 18+ Peer-Reviewed Publications in Indexed National and International Journals",
    "Life Member — All India Ophthalmological Society (AIOS)",
    "Life Member — Vitreo Retina Society of India (VRSI)",
    "Member — European Society of Retina Specialists (EURETINA)",
    "Life Member — Young Ophthalmologists Society of India (YOSI)",
    "Life Member — Delhi Ophthalmological Society (DOS)",
    "Life Member — Haryana Ophthalmological Society (HOS)"
  ],
  expertiseAreas: [
    "Vitreoretinal Surgery (Vitrectomy 25G/27G)",
    "Retinal Laser Procedures & Barrage Laser",
    "Intravitreal Injections (Anti-VEGF & Steroids)",
    "Retinopathy of Prematurity (ROP) Screening & Laser",
    "Uveitis & Ocular Inflammation",
    "Cataract Surgery (Phacoemulsification & SICS)",
    "Comprehensive Ophthalmology & Retinal Diagnostics"
  ],
  languages: ["Hindi", "English"],
  opdDays: "Monday to Saturday: 9:30 AM – 7:30 PM",
  philosophy: "Eye care demands patient-focused honesty, delicate surgical precision, and unhurried clinical listening. Our aim at Nirvaya is to provide ethical, transparent, specialist retina and cataract care directly to families in central India.",
  social: {
    googleScholar: "https://scholar.google.com/citations?hl=en&user=_4PoQfIAAAAJ",
    linkedin: "https://www.linkedin.com/in/dr-sandhya-gaur-593802206",
    instagram: "https://www.instagram.com/surgeon_in_heels/",
    googleReviews: "https://share.google/VmrWZpduI5fiBXcYK"
  }
};

export const TECHNOLOGY_FACILITIES = [
  {
    title: "High-Definition Spectral OCT & Angiography",
    category: "Retina Diagnostics",
    description: "Non-invasive, high-resolution cross-sectional imaging of retinal layers and choriocapillaris for earliest detection of macular degenerations and diabetic changes.",
    features: ["High-resolution axial imaging", "Autofluorescence & EDI-OCT", "Vessel-density microvascular mapping"]
  },
  {
    title: "Advanced 25G / 27G Micro-Incision Vitrectomy System",
    category: "Surgical Suite",
    description: "High-speed dual-pneumatic vitrectomy cutter with active intraocular pressure control, ensuring maximum retinal stability during complex vitreoretinal procedures.",
    features: ["Up to 10,000 cuts/minute", "Sutureless self-sealing ports", "Integrated chandelier illumination"]
  },
  {
    title: "Cold Phacoemulsification System with Active Fluidics",
    category: "Cataract Suite",
    description: "Micro-coaxial cataract removal maintaining physiological eye chamber pressure, enabling minimal energy delivery and crystal-clear post-operative day one corneas.",
    features: ["Torsional ultrasound energy", "Real-time IOP stabilization", "Customized torsional surge suppression"]
  },
  {
    title: "Green Laser Photocoagulator with Slit-Lamp & LIO Delivery",
    category: "Retina Laser",
    description: "Precision 532nm diode-pumped green laser for pan-retinal photocoagulation, retinal tear barrier treatment, and pediatric ROP laser delivery in the NICU.",
    features: ["Uniform spot laser profile", "Short pulse duration options", "Minimal collateral tissue heating"]
  },
  {
    title: "Modular Positive-Pressure Laminar-Airflow HEPA OT",
    category: "Infection Control",
    description: "Dedicated ophthalmic surgical theatre engineered with laminar-airflow HEPA filtration and strict infection-control protocols to minimise endophthalmitis risk.",
    features: ["HEPA-filtered laminar airflow", "Seamless anti-microbial surfaces", "Strict protocol sterilization monitoring"]
  },
  {
    title: "Comfort Day-Care Recovery Suites",
    category: "Patient Comfort",
    description: "Quiet, dignified recovery spaces designed specifically for same-day cataract and vitreo-retina discharge, allowing patients to rest comfortably before returning home.",
    features: ["Individual monitored recliners", "Dedicated post-op medication counselling", "Family companion seating"]
  }
];

export { DOCTOR_REVIEWS } from './doctorReviews';

export const PATIENT_ARTICLES = [
  {
    id: "diabetic-retinopathy-guide",
    category: "Diabetic Eye Care",
    readTime: "4 min read",
    date: "Patient Education",
    title: "Why People with Diabetes Need Annual Dilated Retina Examinations",
    excerpt: "Diabetic retinopathy often produces zero symptoms in its earliest treatable stages. Learn how early OCT screening and timely intervention prevent irreversible vision impairment.",
    actionText: "Read Article"
  },
  {
    id: "modern-cataract-iol-choices",
    category: "Cataract",
    readTime: "5 min read",
    date: "Patient Guide",
    title: "Understanding Monofocal vs Toric vs Multifocal IOLs for Cataract Surgery",
    excerpt: "Choosing the correct intraocular lens depends on your lifestyle, night driving habits, and corneal astigmatism. Here is an honest, clinical breakdown of lens technologies.",
    actionText: "Read Article"
  },
  {
    id: "what-is-rop-screening",
    category: "Pediatric Retina",
    readTime: "4 min read",
    date: "Infant Health",
    title: "What Every Parent of a Preterm Baby Must Know About ROP",
    excerpt: "Retinopathy of Prematurity is a critical developmental condition. The 'Golden Month' window for screening premature infants can preserve a child's sight for life.",
    actionText: "Read Article"
  }
];

export const FAQ_ITEMS = [
  {
    question: "Do I need an appointment before visiting Nirvaya Eyecare Centre?",
    answer: "Prior slot pre-booking is recommended to minimize waiting times and ensure Dr Sandhya Gaur can give you dedicated, unhurried time. However, sudden emergencies (like sudden loss of vision, eye trauma, or acute retinal tears) are attended to promptly."
  },
  {
    question: "How long does a comprehensive dilated retina evaluation take?",
    answer: "A complete retina checkup requires pupil dilation using specialized eye drops, which takes approximately 30 to 45 minutes to achieve adequate dilation. The examination, retinal imaging and counselling take another 20 to 30 minutes. We advise having a companion to drive you home as vision remains blurred for 2–4 hours after dilation."
  },
  {
    question: "Is cataract surgery performed on a day-care basis?",
    answer: "Yes. Modern micro-incision phacoemulsification takes only 10 to 15 minutes in the operating room. You will arrive 1 hour prior to surgery for preparation and can comfortably return home within 1 to 2 hours post-procedure."
  },
  {
    question: "What is an Intravitreal Injection and is it painful?",
    answer: "Intravitreal injections deliver targeted anti-VEGF medication directly into the vitreous gel for conditions like macular degeneration or diabetic edema. The eye is thoroughly numbed with topical anesthetic drops; patients feel slight mild pressure, but the procedure is quick and virtually painless."
  },
  {
    question: "What documents should I bring for my first consultation?",
    answer: "Please bring all previous eye prescription glasses, prior ophthalmology reports, medical history summaries (particularly diabetes, hypertension, blood thinners), and any recent retinal scans if available."
  }
];
