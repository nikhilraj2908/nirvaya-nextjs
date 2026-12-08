/**
 * Authoritative clinical services directory for Nirvaya Eyecare Centre, Bhopal.
 * Curated from clinical documentation and patient care protocols guided by
 * Dr. Sandhya Gaur (MD (AIIMS New Delhi), DNB, FVRS, FAICO Retina (Gold Medalist)).
 */

export const SERVICES_DATA = {
  'retinal-lasers': {
    slug: 'retinal-lasers',
    id: 'services-lasers',
    title: 'Retinal Laser Procedures & Barrage Laser',
    shortTitle: 'Retinal Laser Procedures',
    category: 'Retina & Vitreous',
    secondaryLabel: 'Medical Retina',
    badge: 'Outpatient Laser',
    badgeColor: 'gold',
    image: '/images/specialties/retinal-lasers.jpg',
    metaTitle: 'Retinal Laser Procedures & Barrage Laser in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Advanced outpatient retinal laser therapy by Dr Sandhya Gaur (MD AIIMS) for retinal tears, diabetic retinopathy, lattice degeneration and vein occlusion in Bhopal.',
    preBookValue: 'Retinal Laser Procedures',
    preBookButtonText: 'Pre-book a Slot for Retinal Laser',
    heroLead: 'Specialized laser photocoagulation and barrage laser performed by Dr. Sandhya Gaur (MD AIIMS New Delhi) to seal retinal tears, protect areas of lattice thinning, and prevent diabetic vision loss — completely without incisions, needles, or hospital admission.',
    quickStats: [
      { label: 'Procedure Setting', value: 'Outpatient (OPD)' },
      { label: 'Anaesthesia', value: 'Topical Numbing Drops (Painless)' },
      { label: 'Laser Duration', value: '15 – 20 Minutes' },
      { label: 'Recovery Timeline', value: 'Normal Routine in 24–48 Hours' }
    ],
    overview: 'The retina is the delicate, light-sensitive film at the back of the eye that captures visual images and transmits them to the brain through the optic nerve. Retinal laser therapy (photocoagulation) uses a microscopic, highly focused beam of light energy to create thermal micro-bonds in targeted areas of the retina. This secures torn edges, seals leaking blood vessels, and eliminates starving retinal tissue that causes diabetic bleeding — protecting your sight before irreversible damage occurs.',
    indications: [
      {
        title: 'Barrage Laser for Retinal Tears & Lattice Degeneration',
        desc: 'Peripheral thinning (lattice) or retinal tears allow vitreous fluid to seep behind the retina, triggering a catastrophic retinal detachment. Barrage laser creates a secure double-ring weld around the defect, sealing it permanently and preventing detachment.'
      },
      {
        title: 'Panretinal Photocoagulation (PRP) for Diabetic Retinopathy',
        desc: 'In proliferative diabetic retinopathy (PDR), starved retinal zones produce VEGF, growing abnormal, fragile blood vessels that bleed into the vitreous cavity. PRP laser stabilizes the retina and causes these dangerous vessels to regress.'
      },
      {
        title: 'Laser for Retinal Vein Occlusion (BRVO / CRVO)',
        desc: 'Vascular blockages cause severe retinal swelling and lack of oxygen. Sectoral laser treatment eliminates ischemia, controls macular edema, and prevents severe neovascular glaucoma.'
      },
      {
        title: 'Focal / Grid Laser for Diabetic Macular Edema',
        desc: 'Seals leaking microaneurysms in the parafoveal region, working synergistically with anti-VEGF injections to eliminate fluid accumulation at the visual center.'
      }
    ],
    emergencySigns: {
      title: 'Emergency Warning Signs: Require Same-Day Retinal Evaluation',
      signs: [
        'A sudden shower or burst of new floaters (dark spots, hair-like threads, or cobwebs)',
        'Flashes of light (bright lightning streaks or spark-like arcs in side vision)',
        'A dark curtain, veil, or shadow spreading across part of your visual field',
        'Sudden, painless blurring or partial loss of vision in one eye'
      ],
      note: 'These symptoms can signal an acute retinal tear or developing detachment. Receiving barrage laser within hours can seal the tear and prevent major surgical vitrectomy.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Dilated Retinal Evaluation & High-Definition OCT',
        desc: 'Pupils are gently dilated so Dr. Sandhya Gaur can perform indirect ophthalmoscopy and Optical Coherence Tomography (OCT) scans to precisely map every micro-tear and vascular leakage zone.'
      },
      {
        step: '02',
        title: 'Topical Anaesthetic Drops Applied',
        desc: 'Surface numbing drops numb the eye completely in seconds. There are zero needles, zero injections into or around the eye, and zero pain.'
      },
      {
        step: '03',
        title: 'Precision Slit-Lamp Laser Delivery',
        desc: 'You sit comfortably at a specialized examination microscope. A lubricated contact lens focuses the laser pulses onto the exact target cells. The entire delivery takes only 15 to 20 minutes.'
      },
      {
        step: '04',
        title: 'Immediate Discharge & At-Home Recovery',
        desc: 'You can walk out immediately. Pupils remain dilated for 3 to 4 hours, after which vision clears. Most patients return to desk work, screen use, and daily tasks the very next day.'
      }
    ],
    whoShouldGetChecked: [
      'Anyone diagnosed with Diabetes Mellitus (type 1 or 2) — mandatory dilated retina screening at least once every year',
      'Individuals with moderate to high myopia (minus glasses power of -3.00D or higher)',
      'Anyone noticing sudden new floaters or persistent peripheral flashes of light',
      'Patients with high blood pressure, elevated cholesterol, or prior vascular blockages',
      'Individuals with a personal or family history of retinal tears or detachment',
      'Adults aged 50 and above noticing distorted, wavy lines or central dark spots'
    ],
    faqs: [
      {
        q: 'Is retinal laser treatment painful?',
        a: 'No. Topical anaesthetic eye drops numb the ocular surface completely before treatment begins. Patients typically feel only a mild sensation of bright light flashes or a faint, warm tingling. There is no sharp pain, cutting, or needles.'
      },
      {
        q: 'How long does the appointment take?',
        a: 'The laser delivery itself takes only 15 to 20 minutes per eye. The complete clinic visit, including pupil dilation drops and diagnostic fundus mapping, usually lasts between 1 to 2 hours.'
      },
      {
        q: 'How soon can I return to work and driving?',
        a: 'Because your pupils are dilated during the evaluation, your vision will be blurred and sensitive to light for 3 to 4 hours. We recommend having someone accompany you or taking a cab home. Desk work, computer use, and normal activities can be safely resumed the next day.'
      },
      {
        q: 'Does barrage laser permanently prevent retinal detachment?',
        a: 'Barrage laser creates a strong, permanent scar that seals the treated tear down to the eye wall. However, because new tears can occasionally form elsewhere in thin retinas (especially in high myopes), periodic follow-up retina check-ups are essential.'
      }
    ]
  },

  'vitreoretinal-surgery': {
    slug: 'vitreoretinal-surgery',
    id: 'services-vitreoretinal',
    title: 'Vitreoretinal Surgery (25G & 27G Vitrectomy)',
    shortTitle: 'Vitreoretinal Surgery',
    category: 'Retina & Vitreous',
    secondaryLabel: 'Surgical Retina',
    badge: 'Core Surgical Specialty',
    badgeColor: 'gold',
    image: '/images/specialties/vitreoretinal-surgery.jpg',
    metaTitle: 'Vitreoretinal Surgery & Vitrectomy in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Advanced sutureless 25G/27G vitrectomy for retinal detachment, macular hole, diabetic bleeding and trauma by AIIMS-trained surgeon Dr. Sandhya Gaur in Bhopal.',
    preBookValue: 'Vitreoretinal Surgery',
    preBookButtonText: 'Pre-book a Slot for Vitreoretinal Surgery',
    heroLead: 'Sutureless micro-incision vitrectomy surgery (MIVS) performed by AIIMS-trained, fellowship-trained vitreoretinal surgeon Dr. Sandhya Gaur in a laminar-airflow HEPA OT in Bhopal.',
    quickStats: [
      { label: 'Surgical Technique', value: '25G / 27G Sutureless MIVS' },
      { label: 'Sterility Standard', value: 'Laminar-Airflow HEPA OT' },
      { label: 'Discharge', value: 'Same-Day Daycare Discharge' },
      { label: 'Anesthesia', value: 'Local Monitored Block (Painless)' }
    ],
    overview: 'Vitreoretinal surgery addresses complex disorders of the retina, macula, and vitreous body. Using ultra-fine 25-gauge and 27-gauge instruments (thinner than an injection needle), Dr. Sandhya Gaur clears internal hemorrhages, re-attaches peeled retinas, relieves tractional membranes, and repairs macular holes without external stitches, ensuring rapid post-operative recovery.',
    indications: [
      {
        title: 'Rhegmatogenous & Tractional Retinal Detachment',
        desc: 'Emergency surgical repair using internal gas or silicon oil tamponade and endolaser to restore detached retinal layers and rescue central vision.'
      },
      {
        title: 'Full-Thickness Macular Hole Closure',
        desc: 'Delicate internal limiting membrane (ILM) peeling with inverted flap technique under microscopic visualization to restore reading vision.'
      },
      {
        title: 'Non-Clearing Vitreous Hemorrhage',
        desc: 'Clearing dense blood accumulation caused by diabetic retinopathy, retinal vein occlusions, or ocular trauma.'
      },
      {
        title: 'Epiretinal Membrane (Macular Pucker) Peeling',
        desc: 'Removal of wrinkling scar tissue over the macula to eliminate distorted and wavy vision.'
      }
    ],
    emergencySigns: {
      title: 'Emergency Signs of Retinal Detachment',
      signs: [
        'Curtain or shadow descending over vision',
        'Sudden intense shower of floaters',
        'Continuous light flashes in dim conditions',
        'Severe drop in vision without pain'
      ],
      note: 'Retinal detachment is a true ophthalmic emergency. Surgery within 24–72 hours provides the highest likelihood of preserving central visual acuity.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'High-Resolution Pre-Op Biometry & Vitreoretinal Mapping',
        desc: 'Multi-modal assessment including swept-source OCT, B-scan ultrasonography, and widefield fundus imaging.'
      },
      {
        step: '02',
        title: 'Laminar-Airflow HEPA Micro-Incision Surgery',
        desc: 'Micro-cannulas placed trans-conjunctivally. Vitreous gel removed and membrane peeling executed with high-magnification microsurgical precision.'
      },
      {
        step: '03',
        title: 'Internal Tamponade & Laser Seal',
        desc: 'Fluid-air exchange followed by medical gas (C3F8/SF6) or silicone oil tamponade to hold the retina securely in place.'
      },
      {
        step: '04',
        title: 'Same-Day Discharge & Monitored Follow-Up',
        desc: 'Patients rest in our post-op recovery lounge and return home the same day with clear positioning guidelines.'
      }
    ],
    whoShouldGetChecked: [
      'Patients experiencing sudden vision loss with floaters or flashes',
      'High myopes with sudden peripheral field cuts',
      'Diabetics with sudden painless dark clouds in their eyesight',
      'Patients previously diagnosed with macular holes or epiretinal membranes'
    ],
    faqs: [
      {
        q: 'Will I need stitches on my eye?',
        a: 'No. Modern 25-gauge and 27-gauge vitrectomy uses self-sealing micro-incisions that heal naturally without sutures, dramatically reducing discomfort.'
      },
      {
        q: 'What is prone positioning and will I need it?',
        a: 'If gas is placed to close a macular hole or seal a tear, you may be advised to maintain a face-down (prone) position for a few days to let the gas bubble press against the target area.'
      },
      {
        q: 'How long until my vision clears?',
        a: 'Vision clears gradually as the gas bubble naturally absorbs over 2 to 6 weeks, or after silicone oil is electively removed.'
      }
    ]
  },

  'refractive-surgery': {
    slug: 'refractive-surgery',
    id: 'services-refractive',
    comingSoon: true,
    comingSoonMessage: 'LASIK & laser refractive procedures (Femto, Excimer, SMILE, Contoura, PRK) are planned for a later phase once equipment tie-up is finalized, and are not open for booking at launch.',
    title: 'Refractive Surgery & LASIK (Coming Soon)',
    shortTitle: 'Refractive Surgery & LASIK',
    category: 'Cornea & Refractive Surgery',
    badge: 'Coming Soon',
    secondaryLabel: 'Later Phase Service',
    badgeColor: 'navy',
    image: '/images/specialties/refractive-lasik.jpg',
    metaTitle: 'Refractive Surgery & LASIK (Coming Soon) | Nirvaya Eyecare',
    metaDescription: 'LASIK & laser refractive vision correction are planned for an upcoming phase at Nirvaya Eyecare Centre, Bhopal (not a launch service).',
    preBookValue: '',
    preBookButtonText: 'Coming Soon — Booking Not Open',
    heroLead: 'Laser refractive procedures (LASIK, Femto, Excimer, Contoura, SMILE, PRK) are planned for a later phase once equipment tie-up is finalized. Not currently open for booking.',
    quickStats: [
      { label: 'Availability', value: 'Coming Soon (Later Phase)' },
      { label: 'Booking Status', value: 'Not Available at Launch' },
      { label: 'Pain Level', value: 'Numbing Eye Drops (Planned Phase)' },
      { label: 'Current Launch Care', value: 'Glasses & Anterior Eye Checkups' }
    ],
    overview: 'Refractive surgery encompasses cutting-edge laser and lens-based procedures designed to correct refractive errors — Myopia (minus power), Hyperopia (plus power), Astigmatism (cylindrical curvature), and Presbyopia (ageing reading vision). Procedures take only minutes, involve zero injections or stitches, and allow patients to return to professional work within days.',
    indications: [
      {
        title: 'Blade-Free Femtosecond LASIK',
        desc: 'An ultra-fast femtosecond laser creates a micro-thin corneal flap, followed by excimer laser bed reshaping in seconds. Flap adheres naturally without stitches. Clear vision within 24 hours.'
      },
      {
        title: 'Contoura Vision (Topography-Guided LASIK)',
        desc: 'Maps 22,000 unique corneal elevation points like an optical fingerprint, correcting micro-irregularities along with power for razor-sharp HD vision and minimal night glare.'
      },
      {
        title: 'PRK / Trans-PRK (Surface Ablation)',
        desc: 'Reshapes corneal surface without creating a flap. The safest, most durable option for patients with naturally thin corneas or active contact-sport lifestyles.'
      },
      {
        title: 'ICL (Implantable Collamer Lens)',
        desc: 'Biocompatible lens placed behind the iris for very high minus power (-8.0D to -18.0D) or ultra-thin corneas where laser surgery is unsuitable. Fully removable.'
      }
    ],
    emergencySigns: {
      title: 'Essential Pre-Surgery Eligibility Criteria',
      signs: [
        'At least 18 years of age',
        'Stable spectacle power for at least 12 months (change < 0.5D)',
        'Healthy corneas with no active keratoconus or severe dry eye',
        'Not currently pregnant or breastfeeding'
      ],
      note: 'Soft contact lens wearers must discontinue lenses 1 week prior to pre-op Pentacam tomography; rigid lens wearers 2–3 weeks prior.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Diagnostic Tomography & Pachymetry (Pentacam)',
        desc: 'Precise 3D corneal curvature and thickness mapping down to individual microns to confirm surgical safety.'
      },
      {
        step: '02',
        title: 'Dilated Peripheral Retina Check',
        desc: 'Crucial retina examination to identify and treat any asymptomatic peripheral lattice thinning with barrage laser before surgery.'
      },
      {
        step: '03',
        title: 'Laser Treatment Day',
        desc: 'Under gentle topical drops, the computer-guided laser completes correction in under 15 minutes for both eyes.'
      },
      {
        step: '04',
        title: 'Next-Day Clarity & Follow-up',
        desc: 'Wake up with clear, spectacle-free vision. Post-op drops administered for a few weeks to ensure optimal healing.'
      }
    ],
    whoShouldGetChecked: [
      'Individuals tired of wearing glasses or dealing with contact lens infections',
      'Candidates preparing for armed forces, aviation, or sports careers requiring uncorrected vision',
      'Professionals experiencing night driving halos or cylindrical blur',
      'Patients with high minus power looking for ICL phakic lens options'
    ],
    faqs: [
      {
        q: 'Is LASIK permanent?',
        a: 'Yes, the corneal reshaping is permanent. However, natural age-related changes like presbyopia (needing reading glasses after age 40) or cataracts in elderly age can still occur naturally later in life.'
      },
      {
        q: 'Will I feel any pain during the laser?',
        a: 'No. Topical anaesthetic drops numb the eye completely within seconds. You may feel a slight, painless sensation of gentle pressure for 15 to 20 seconds.'
      },
      {
        q: 'How quickly can I return to screen work?',
        a: 'Most LASIK and Contoura Vision patients comfortably resume computer screen work and reading within 2 to 3 days with protective lubricating drops.'
      }
    ]
  },

  'intravitreal-injections': {
    slug: 'intravitreal-injections',
    id: 'services-injections',
    title: 'Intravitreal Injections (Anti-VEGF & Steroids)',
    shortTitle: 'Intravitreal Injections',
    category: 'Retina & Vitreous',
    secondaryLabel: 'Medical Retina',
    badge: 'Targeted Pharmacotherapy',
    badgeColor: 'navy',
    image: '/images/specialties/intravitreal-injections.jpg',
    metaTitle: 'Anti-VEGF & Intravitreal Injections in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Targeted anti-VEGF (Ranibizumab, Aflibercept, Brolucizumab) and steroid implants for wet AMD and diabetic edema by Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'Intravitreal Injections',
    preBookButtonText: 'Pre-book a Slot for Intravitreal Injections',
    heroLead: 'Targeted intraocular pharmacotherapy administered under strict aseptic protocol in our sterile surgical suite to stop leaking vessels and preserve macular vision.',
    quickStats: [
      { label: 'Procedure Setting', value: 'Sterile Day-Care OT' },
      { label: 'Anesthesia', value: 'Topical Numbing Eye Drops' },
      { label: 'Injection Time', value: '< 2 Minutes' },
      { label: 'Hospital Stay', value: 'Zero (Walk In, Walk Out)' }
    ],
    overview: 'Intravitreal injections deliver microscopic doses of anti-VEGF medicines or slow-release steroid implants directly into the vitreous cavity. This rapidly dries up swelling at the macula, halts abnormal fragile vessel proliferation, and restores reading vision in conditions like Diabetic Macular Edema (DME), Wet Age-Related Macular Degeneration (AMD), and Retinal Vein Occlusion (RVO).',
    indications: [
      {
        title: 'Wet Age-Related Macular Degeneration (AMD)',
        desc: 'Halts leaking choroidal neovascular membranes (CNVM) that cause rapid, severe central vision distortion and blind spots in patients over 50.'
      },
      {
        title: 'Diabetic Macular Edema (DME)',
        desc: 'Reduces fluid leakage and retinal thickening in the central macula to restore fine detail perception for diabetics.'
      },
      {
        title: 'Retinal Vein Occlusion (BRVO / CRVO)',
        desc: 'Resolves sudden, dramatic macular swelling caused by vascular blockage in the retinal venous drainage system.'
      },
      {
        title: 'Myopic Choroidal Neovascularization',
        desc: 'Treats abnormal vessel growth beneath the retina in high myopes with elongated eye globes.'
      }
    ],
    emergencySigns: {
      title: 'Symptoms Requiring Urgent Anti-VEGF Evaluation',
      signs: [
        'Straight door frames or lines of text appearing wavy or bent (metamorphopsia)',
        'Dark or blurred patch in the exact center of your visual field',
        'Sudden, painless loss of ability to read or recognize faces',
        'Colors appearing washed out or dim in one eye'
      ],
      note: 'Early injection therapy within days of fluid accumulation prevents permanent photoreceptor cell death.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'OCT Guided Thickness Mapping',
        desc: 'High-resolution cross-sectional scan measuring macular thickness and fluid pockets down to single microns.'
      },
      {
        step: '02',
        title: 'Sterile Surgical Preparation',
        desc: 'Eye cleansed with povidone-iodine and numbing drops applied. Performed in our Laminar-Airflow HEPA OT to ensure stringent infection control.'
      },
      {
        step: '03',
        title: 'Micro-Needle Delivery',
        desc: 'Using a microscopic 30G/32G needle through the pars plana (safe zone). The injection takes less than 2 seconds with zero pain.'
      },
      {
        step: '04',
        title: 'Immediate Discharge & Monitoring',
        desc: 'Eye pressure verified. Antibiotic eye drops prescribed for 3 days. Return to normal activities immediately.'
      }
    ],
    whoShouldGetChecked: [
      'Diabetics with gradual or sudden drop in reading vision',
      'Patients over 50 noticing wavy distortion on the Amsler grid',
      'High myopes with sudden dark spots in central sight',
      'Patients experiencing retinal vein occlusion'
    ],
    faqs: [
      {
        q: 'Does the injection hurt?',
        a: 'Most patients are pleasantly surprised by how comfortable it is. Generous topical anaesthetic drops numb the eye completely so you only feel a slight momentary touch.'
      },
      {
        q: 'How many injections will I need?',
        a: 'Treatment typically begins with a loading phase of 3 monthly injections, followed by personalized treat-and-extend or PRN monitoring based on OCT scan response.'
      }
    ]
  },

  'glaucoma-care': {
    slug: 'glaucoma-care',
    id: 'services-glaucoma',
    title: 'Glaucoma Screening, Visual Fields & Laser Iridotomy',
    shortTitle: 'Glaucoma Care & Screening',
    category: 'Cataract & Glaucoma',
    badge: 'Silent Sight Protector',
    badgeColor: 'navy',
    image: '/images/specialties/glaucoma-care.jpg',
    metaTitle: 'Glaucoma Specialist & Laser Treatment in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Protect against silent vision loss with Goldmann applanation, Humphrey visual fields, OCT RNFL and YAG laser iridotomy by Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'Glaucoma Screening & Management',
    preBookButtonText: 'Pre-book a Slot for Glaucoma Screening',
    heroLead: 'Prevent irreversible optic nerve damage with comprehensive pressure checks, automated visual field testing, and prophylactic laser iridotomy.',
    quickStats: [
      { label: 'Evaluation Type', value: 'Tonometry + Perimetry + OCT' },
      { label: 'Laser Option', value: 'YAG Laser Peripheral Iridotomy' },
      { label: 'Monitoring', value: 'Long-Term Vision Preservation' },
      { label: 'Screening Age', value: 'Recommended for All Above 40' }
    ],
    overview: 'Glaucoma is known as the "silent thief of sight" because it causes progressive, irreversible damage to the optic nerve without pain or early warning signs. Peripheral side vision is lost first, going unnoticed until advanced stages. Regular screening with Goldmann tonometry, pachymetry, OCT RNFL imaging, and visual field testing allows early detection and lifelong vision preservation.',
    indications: [
      {
        title: 'Open-Angle Glaucoma Management',
        desc: 'Gradual increase in intraocular pressure (IOP) damaging optic nerve fibers. Managed with targeted prostaglandin and beta-blocker pressure-lowering eye drops.'
      },
      {
        title: 'Angle-Closure Glaucoma & YAG Laser Iridotomy',
        desc: 'In eyes with narrow drainage angles, pressure can spike acutely causing intense pain, headache, and vomiting. Prophylactic YAG laser creates a microscopic bypass opening in 5 minutes to permanently prevent acute closure.'
      },
      {
        title: 'Normal Tension Glaucoma (NTG)',
        desc: 'Optic nerve damage occurring despite normal pressure readings, requiring specialized neuroprotective and perfusion management.'
      },
      {
        title: 'Steroid-Induced Glaucoma',
        desc: 'Pressure spikes caused by unauthorized over-the-counter steroid eye drop usage for simple redness, which can silently cause total blindness.'
      }
    ],
    emergencySigns: {
      title: 'Acute Angle-Closure Glaucoma: Medical Emergency Signs',
      signs: [
        'Severe, throbbing eye pain with headache',
        'Nausea and vomiting accompanying red eye',
        'Rainbow halos around lights',
        'Sudden dramatic foggy vision in one eye'
      ],
      note: 'Acute angle-closure can destroy vision within 24 to 48 hours if eye pressure is not relieved immediately.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Goldmann Applanation Tonometry & Pachymetry',
        desc: 'Gold-standard eye pressure measurement calibrated against exact corneal thickness.'
      },
      {
        step: '02',
        title: 'Gonioscopy Drainage Angle Inspection',
        desc: 'Direct optical evaluation of the trabecular meshwork to classify open vs narrow angles.'
      },
      {
        step: '03',
        title: 'Humphrey Automated Perimetry & OCT RNFL',
        desc: 'Computerized mapping of peripheral field sensitivity and micro-thin nerve fiber layer scans.'
      },
      {
        step: '04',
        title: 'Targeted Pressure Control Plan',
        desc: 'Prescription of IOP-lowering drops or in-clinic YAG laser iridotomy with periodic stability monitoring.'
      }
    ],
    whoShouldGetChecked: [
      'Anyone aged 40 and above (baseline check every 1–2 years)',
      'Anyone with a family history of glaucoma in parents or siblings (4x–9x higher risk)',
      'People with diabetes, high blood pressure, or thyroid conditions',
      'Patients who have used steroid eye drops or skin creams around eyes',
      'High myopes and high hyperopes'
    ],
    faqs: [
      {
        q: 'Can vision lost to glaucoma be restored?',
        a: 'No. Optic nerve fibers cannot regenerate once damaged. However, with early diagnosis and pressure management, remaining vision can be preserved for life.'
      },
      {
        q: 'Do I have to take eye drops every day?',
        a: 'Yes. Glaucoma eye drops work by continuously lowering eye pressure. Missing doses allows pressure to rise silently, continuing optic nerve damage.'
      }
    ]
  },

  'cornea-services': {
    slug: 'cornea-services',
    id: 'services-cornea',
    title: 'Cornea & Corneal Disorders (Keratoconus, Infections & Trauma)',
    shortTitle: 'Cornea Services',
    category: 'Cornea & Refractive Surgery',
    badge: 'Anterior Segment',
    badgeColor: 'blue',
    image: '/images/specialties/cornea-services.jpg',
    metaTitle: 'Cornea Specialist & Keratoconus Treatment in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Expert corneal infection treatment, corneal topography, C3R collagen cross-linking and pterygium surgery with Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'Cornea & Anterior Segment',
    preBookButtonText: 'Pre-book a Slot for Cornea Care',
    heroLead: 'Comprehensive diagnosis and treatment of corneal infections, dystrophies, progressive keratoconus, and ocular surface trauma.',
    quickStats: [
      { label: 'Diagnostics', value: 'High-Res Pentacam Topography' },
      { label: 'Infection Protocol', value: 'Targeted Culture & Antimicrobial' },
      { label: 'Keratoconus', value: 'C3R Collagen Cross-Linking' },
      { label: 'Surface Surgery', value: 'Pterygium with Autograft' }
    ],
    overview: 'The cornea is the clear, dome-shaped window at the front of the eye. It protects the eye and helps focus light so you can see clearly. When the cornea gets infected, injured, scarred or loses its shape, vision becomes blurred. Most corneal problems can be treated well if seen early.',
    indications: [
      {
        title: 'Keratoconus & Corneal Cross-Linking (C3R)',
        desc: 'The cornea thins and bulges into a cone shape, causing blurred vision and changing glasses power. C3R strengthens the cornea with special vitamin drops and UV light to stop it from getting worse.'
      },
      {
        title: 'Corneal Ulcer (Keratitis) & Severe Infections',
        desc: 'An infection of the cornea by bacteria, fungus, or virus, often following injury from dust, leaves, or contact lens use. Requires urgent medical treatment.'
      },
      {
        title: 'Pterygium Removal with Tissue Graft',
        desc: 'Removal of fleshy growths extending from the white of the eye onto the cornea, with a protective tissue autograft to prevent recurrence.'
      },
      {
        title: 'Corneal Injury, Foreign Body & Scratches',
        desc: 'Painless, quick removal of dust, metal, or plant particles stuck in the eye, followed by protective bandage contact lens healing.'
      }
    ],
    emergencySigns: {
      title: 'Symptoms of Corneal Problems (Seek Immediate Care)',
      signs: [
        'Eye pain or a feeling that something is in the eye',
        'A white spot on the black part of the eye with pain and redness',
        'Sensitivity to light and blurred or hazy vision',
        'Redness of the eye with watering or discharge'
      ],
      note: 'See an eye doctor the same day if you have an eye injury, a white spot with pain and redness, or sudden vision loss. Corneal infections can worsen within hours. Do not use steroid or home-remedy eye drops without a doctor\'s advice.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Slit-Lamp Examination & Fluorescein Staining',
        desc: 'Microscopic inspection under cobalt blue light to highlight epithelial defects, infiltrates, and tear break-up.'
      },
      {
        step: '02',
        title: '3D Corneal Topography & Elevation Mapping',
        desc: 'Maps anterior and posterior corneal elevation to identify early subclinical keratoconus.'
      },
      {
        step: '03',
        title: 'Targeted Therapeutic Management',
        desc: 'Fortified antibiotics, anti-fungals, therapeutic bandage lenses, or in-clinic C3R cross-linking.'
      },
      {
        step: '04',
        title: 'Optical Rehabilitation & Scleral Lenses',
        desc: 'Custom rigid gas permeable (RGP) or mini-scleral contact lenses for keratoconus patients.'
      }
    ],
    whoShouldGetChecked: [
      'Children and young adults with rapidly changing cylindrical numbers',
      'Chronic eye rubbers with increasing blur',
      'Contact lens wearers experiencing pain or redness',
      'Patients with fleshy growths spreading across the eye corner'
    ],
    faqs: [
      {
        q: 'Why is eye rubbing so dangerous for the cornea?',
        a: 'Chronic vigorous eye rubbing weakens the collagen matrix of the cornea, causing it to thin and bulge outward into a cone (keratoconus).'
      },
      {
        q: 'Can a corneal ulcer heal without a scar?',
        a: 'If diagnosed and treated in the very early stages before infection reaches the deep stroma, healing can occur with minimal to no scarring.'
      }
    ]
  },

  'dry-eye-care': {
    slug: 'dry-eye-care',
    id: 'services-dry-eye',
    title: 'Dry Eye & Red Eye Care',
    shortTitle: 'Dry Eye & Red Eye Care',
    category: 'Pediatric & General Eye Care',
    badge: 'Ocular Surface Care',
    badgeColor: 'blue',
    image: '/images/specialties/dry-eye-care.jpg',
    metaTitle: 'Dry Eye & Red Eye Specialist in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Relieve chronic dry eyes, MGD and treat red eye safely without steroids with Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'Dry Eye & Red Eye Care',
    preBookButtonText: 'Pre-book a Slot for Dry Eye Care',
    heroLead: 'Specialized ocular surface therapy for chronic dry eye, meibomian gland dysfunction (MGD), and targeted red-eye care with steroids used only under medical supervision.',
    quickStats: [
      { label: 'Dry Eye Diagnosis', value: 'TBUT & Schirmer Tear Testing' },
      { label: 'Red Eye Protocol', value: 'Steroids Only Under Supervision' },
      { label: 'Therapy Options', value: 'Thermal Lid Care & Punctal Plugs' },
      { label: 'Specialist Care', value: 'Comprehensive Slit-Lamp Exam' }
    ],
    overview: 'Dry eye occurs when tear production is insufficient or tears evaporate too rapidly due to meibomian gland dysfunction. Proper slit-lamp evaluation distinguishes dry eye from allergic or infective red eye so patients receive targeted lubrication and inflammation control without unsafe over-the-counter steroid drops.',
    indications: [
      {
        title: 'Evaporative Dry Eye & Meibomian Gland Dysfunction (MGD)',
        desc: 'Blocked oil glands on the eyelid margins causing rapid tear film evaporation, burning, and morning grittiness. Treated with thermal expression, lid hygiene, and preservative-free lubricants.'
      },
      {
        title: 'Allergic Conjunctivitis & Safe Red Eye Care',
        desc: 'Eliminating itchy, red, watery eyes using safe mast-cell stabilizers and non-steroidal antihistamine drops, strictly avoiding blinding steroid abuse.'
      },
      {
        title: 'Subconjunctival Haemorrhage & Infective Eye Flu',
        desc: 'Prompt differentiation between mild viral conjunctivitis, harmless surface bleeds, and sight-threatening corneal ulcers.'
      }
    ],
    emergencySigns: {
      title: 'Crucial Warning: Never Use Over-the-Counter Red Eye Drops',
      signs: [
        'Many medical shop drops contain potent steroids (Dexamethasone/Prednisolone)',
        'Steroid drops provide quick false relief but cause permanent Glaucoma and Cataracts',
        'Can rapidly aggravate fungal corneal ulcers into total eye loss',
        'Always consult an ophthalmologist for any red eye lasting > 24 hours'
      ],
      note: 'A red eye should never be treated without a slit-lamp examination.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Comprehensive Tear Film Break-Up Analysis (TBUT)',
        desc: 'Measures tear stability and tear production volume with standardized Schirmer strips.'
      },
      {
        step: '02',
        title: 'Slit-Lamp Ocular Surface & Eyelid Evaluation',
        desc: 'Checks meibomian gland openings, allergic papillae, and corneal staining.'
      },
      {
        step: '03',
        title: 'Safe Anti-Inflammatory & Lid Hygiene Protocol',
        desc: 'Targeted preservative-free drops, warm compresses, and safe antihistamine relief.'
      },
      {
        step: '04',
        title: 'Advanced Lubrication & Punctal Plugs',
        desc: 'Tailored artificial tear therapy, nighttime gels, and microscopic silicone punctal plugs for severe dry eye.'
      }
    ],
    whoShouldGetChecked: [
      'Computer workers experiencing chronic gritty, burning eyes',
      'Patients suffering from recurrent red, itchy seasonal eye allergies',
      'Contact lens users with dryness or lens intolerance',
      'Anyone experiencing red eye with pain, discharge, or light sensitivity'
    ],
    faqs: [
      {
        q: 'Why do my dry eyes water so much?',
        a: 'When the eye surface becomes dry and irritated, the brain sends an emergency signal to produce reflex tears. These reflex tears are mostly water and lack protective oils, so they spill over without lubricating the eye.'
      },
      {
        q: 'Are over-the-counter red eye drops safe?',
        a: 'Many pharmacy red eye drops contain hidden steroids that can worsen infections and silently trigger glaucoma or cataracts. Always get a red eye examined before using medicated drops.'
      }
    ]
  },

  'pediatric-amblyopia': {
    slug: 'pediatric-amblyopia',
    id: 'services-amblyopia',
    title: 'Pediatric Amblyopia (Lazy Eye) & Squint Care',
    shortTitle: 'Pediatric Amblyopia (Lazy Eye)',
    category: 'Pediatric & General Eye Care',
    badge: 'Pediatric Eye Care',
    badgeColor: 'gold',
    image: '/images/specialties/pediatric-amblyopia.jpg',
    metaTitle: 'Pediatric Lazy Eye (Amblyopia) Specialist in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Early preschool screening, cycloplegic refraction, and occlusion therapy for pediatric lazy eye (Amblyopia) — best results when treated early, ideally before 7–8 years.',
    preBookValue: 'Pediatric Amblyopia (Lazy Eye)',
    preBookButtonText: 'Pre-book a Slot for Pediatric Eye Check-up',
    heroLead: 'Evidence-based occlusion therapy, cycloplegic refraction, and childhood squint evaluation for Amblyopia (Lazy Eye) — achieving the best results when treated early, ideally before 7–8 years.',
    quickStats: [
      { label: 'Amblyopia Window', value: 'Critical Treatment Before Age 7–8' },
      { label: 'Refraction Method', value: 'Accurate Cycloplegic Refraction' },
      { label: 'Core Therapy', value: 'Occlusion (Patching) & Glasses' },
      { label: 'Pediatric Checkup', value: 'Gentle, Child-Friendly Clinic' }
    ],
    overview: 'In children, unequal refractive power, squint, or a blocked visual pathway can lead to Amblyopia (Lazy Eye), where the brain suppresses input from one eye. Because children rarely notice or complain about poor vision in one eye, timely preschool screening is vital. Amblyopia achieves the best results when treated early, ideally before 7–8 years.',
    indications: [
      {
        title: 'Pediatric Amblyopia (Lazy Eye) Occlusion Therapy',
        desc: 'Prescribing exact corrective spectacles and structured patching (occlusion therapy) of the stronger eye to force the brain to develop crisp vision in the amblyopic eye.'
      },
      {
        title: 'Pediatric Squint (Strabismus) Evaluation',
        desc: 'Early identification of inward or outward eye turns in infants and children to preserve binocular depth perception.'
      },
      {
        title: 'Childhood Refractive Errors & School Screening',
        desc: 'Detecting hidden myopia, hyperopia, or astigmatism affecting reading, classroom board visibility, and attention.'
      },
      {
        title: 'Atropine Penalisation & Vision Stimulation',
        desc: 'Gentle medicated drop alternatives to patching when advised, alongside guided visual stimulation exercises.'
      }
    ],
    emergencySigns: {
      title: 'When to Bring Your Child for an Urgent Eye Check',
      signs: [
        'One eye drifting inward or outward, even occasionally',
        'Child sitting very close to the TV or holding books right near the face',
        'Tilting the head or closing one eye while reading or watching',
        'White reflex in the pupil (seen in flash photographs) or persistent watering'
      ],
      note: 'Children do not complain of poor vision because they assume everyone sees the way they do. Screen before age 5!'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Child-Friendly Visual Acuity Testing',
        desc: 'Age-appropriate picture, matching, and tumbling-E charts tailored for toddlers and school children.'
      },
      {
        step: '02',
        title: 'Cycloplegic Refraction for Children',
        desc: 'Dilating drops relax the child’s powerful focusing muscles to reveal the true glasses prescription.'
      },
      {
        step: '03',
        title: 'Ocular Alignment & Dilated Fundus Check',
        desc: 'Assessing eye muscle balance, stereopsis (3D vision), and healthy retina development.'
      },
      {
        step: '04',
        title: 'Structured Patching & Follow-Up Schedule',
        desc: 'Careful calibration of daily patching hours with engaging near-visual tasks and regular progress tracking.'
      }
    ],
    whoShouldGetChecked: [
      'Children who squint, sit too close to television, or hold books close',
      'Children with one eye that turns inward or outward',
      'All preschoolers prior to starting primary school',
      'Children with a family history of lazy eye, squint, or high glasses power'
    ],
    faqs: [
      {
        q: 'Can lazy eye be cured in adults?',
        a: 'The visual pathways in the brain develop rapidly in early childhood. Treatment is most effective before age 7 to 8. After age 10 to 12, reversal becomes significantly more difficult, making early preschool screening crucial.'
      },
      {
        q: 'Will glasses alone fix lazy eye?',
        a: 'Full-time wear of accurate glasses is the essential first step. If vision in the weaker eye still lags behind, patching the stronger eye for prescribed hours daily helps train the brain to use both eyes equally.'
      }
    ]
  },

  'computer-vision-syndrome': {
    slug: 'computer-vision-syndrome',
    id: 'services-computer-vision',
    title: 'Computer Vision Syndrome & Digital Eye Strain',
    shortTitle: 'Computer Vision Syndrome',
    category: 'Pediatric & General Eye Care',
    badge: 'Digital Wellness',
    badgeColor: 'blue',
    image: '/images/specialties/computer-vision.jpg',
    metaTitle: 'Computer Vision Syndrome & Eye Strain in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Relieve digital eye strain, computer headaches, and dry eyes with ergonomic screening, tear-film care, and 20-20-20 break routines in Bhopal.',
    preBookValue: 'Computer Vision Syndrome',
    preBookButtonText: 'Pre-book a Slot for Digital Eye Strain',
    heroLead: 'Evidence-based relief for screen fatigue, digital dry eye, headaches, and blurred vision caused by prolonged smartphone and computer monitor usage.',
    quickStats: [
      { label: 'Target Group', value: 'Office Workers, Students & Gamers' },
      { label: 'Evaluation', value: 'Accommodation & Tear Stability' },
      { label: 'Key Rule', value: '20-20-20 Practice Routine' },
      { label: 'Solutions', value: 'Anti-Reflective Lenses & Drops' }
    ],
    overview: 'Computer Vision Syndrome (Digital Eye Strain) affects millions of professionals, remote workers, students, and children attending online classes. When staring at digital screens, our natural blink rate drops from 15–20 blinks per minute down to only 5–7 blinks. This causes tear evaporation, muscle fatigue in the eye’s focusing system, neck strain, and headaches.',
    indications: [
      {
        title: 'Digital Eye Fatigue & Accommodative Spasm',
        desc: 'Focusing muscles become locked into near focus, making distant objects look temporarily blurred when looking up from screens.'
      },
      {
        title: 'Screen-Induced Dry Eye & Burning',
        desc: 'Incomplete and infrequent blinking exposes the cornea to room air conditioning, causing burning and redness.'
      },
      {
        title: 'Digital Headaches & Brow Ache',
        desc: 'Uncorrected low cylindrical power or hyperopia forces constant eye straining, resulting in late-afternoon tension headaches.'
      },
      {
        title: 'Poor Contrast & Glare Sensitivity',
        desc: 'Overcoming screen reflections, overhead fluorescent lighting glare, and improper monitor positioning.'
      }
    ],
    emergencySigns: {
      title: 'The Golden 20-20-20 Clinical Rule',
      signs: [
        'Every 20 minutes of screen work...',
        'Look away at an object at least 20 feet (6 meters) away...',
        'For at least 20 seconds, and make 3 full, deliberate blinks.',
        'This relaxes the ciliary focusing muscles and restores the tear film.'
      ],
      note: 'Proper workstation ergonomics: monitor should be 20–28 inches away, with the top of the screen slightly below eye level.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Precision Refraction for Intermediate Working Distance',
        desc: 'Testing exact glasses prescription tailored specifically to your desk-to-screen distance.'
      },
      {
        step: '02',
        title: 'Convergence & Accommodative Amplitude Assessment',
        desc: 'Evaluating how well your eyes team together and maintain focus over long hours.'
      },
      {
        step: '03',
        title: 'Tear Film Stability Check',
        desc: 'Determining tear break-up speed and prescribing preservative-free lubricating drops.'
      },
      {
        step: '04',
        title: 'Ergonomic & Screen-Comfort Recommendations',
        desc: 'Guidance on monitor distance, room illumination, blink habits, and standard anti-reflective lenses where needed.'
      }
    ],
    whoShouldGetChecked: [
      'Professionals spending > 4 hours daily on computer monitors or laptops',
      'Students and competitive exam aspirants experiencing frequent evening headaches',
      'Children using tablets and smartphones with frequent eye rubbing or blinking',
      'Anyone who notices blurred distance vision after long screen sessions'
    ],
    faqs: [
      {
        q: 'Do blue-cut glasses help with digital eye strain?',
        a: 'Current clinical evidence does not support blue-light filtering lenses for reducing digital eye strain or protecting eye health. Accurate refractive correction, regular screen breaks (20-20-20 rule), and managing dry eye remain the evidence-based approach.'
      },
      {
        q: 'Can screen time cause permanent eye damage?',
        a: 'Screen time does not permanently damage eye structures in adults, but it causes significant discomfort, productivity loss, and temporary vision blur. In children, prolonged near work is strongly linked to progressive myopia (increasing minus power).'
      }
    ]
  },

  'rop-screening': {
    slug: 'rop-screening',
    id: 'services-rop',
    title: 'ROP Screening & Treatment (Retinopathy of Prematurity)',
    shortTitle: 'ROP Screening & Laser',
    category: 'Retina & Vitreous',
    secondaryLabel: 'Pediatric Retina',
    badge: 'Neonatal Care',
    badgeColor: 'gold',
    image: '/images/specialties/rop-neonatal.jpg',
    metaTitle: 'Neonatal ROP Screening & Treatment in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Timely ROP screening and laser treatment in the NICU for premature newborns by fellowship-trained pediatric retina surgeon Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'ROP Screening & Treatment',
    preBookButtonText: 'Pre-book a Slot for ROP Screening',
    heroLead: 'Time-critical retinal screening and laser photocoagulation for premature and low-birth-weight infants to prevent irreversible childhood blindness.',
    quickStats: [
      { label: 'Screening Window', value: 'Day 20 – 30 After Birth' },
      { label: 'Target Babies', value: '< 34 Weeks or < 2000g' },
      { label: 'Treatments', value: 'Laser Photocoagulation & Anti-VEGF' },
      { label: 'Specialist', value: 'Dr. Sandhya Gaur (FVRS AIIMS)' }
    ],
    overview: 'Retinopathy of Prematurity (ROP) is a condition affecting premature, low-birth-weight babies where the retinal blood vessels stop developing normally, causing abnormal vessel proliferation, scarring, and total retinal detachment if left untreated. Timely screening within 3 to 4 weeks of birth can identify treatable stages and preserve lifetime sight.',
    indications: [
      {
        title: 'Zone I and Aggressive Posterior ROP (AP-ROP)',
        desc: 'Rapidly progressive disease requiring urgent anti-VEGF injection within 24 to 48 hours to arrest vessel progression.'
      },
      {
        title: 'Type 1 Pre-Threshold ROP with Plus Disease',
        desc: 'Dilated and tortuous retinal vessels in the posterior pole requiring laser photocoagulation to non-vascularized retina.'
      },
      {
        title: 'Stage 3 ROP with Extraretinal Fibrovascular Proliferation',
        desc: 'Careful indirect laser application under topical anaesthesia in the neonatal intensive care unit (NICU) or clinic.'
      }
    ],
    emergencySigns: {
      title: 'Mandatory ROP Screening Criteria (National MoHFW/RBSK ROP Guidelines)',
      signs: [
        'Born before 34 weeks of gestation',
        'Birth weight less than 2000 grams',
        'Sick babies > 34 weeks / > 2000g with stormy neonatal course (respiratory distress, prolonged oxygen, sepsis)',
        'Must be screened by an ophthalmologist within 30 days of birth (within 20 days if < 28 weeks)'
      ],
      note: 'Babies with ROP have normal-looking eyes externally. Blindness occurs silently if screening is delayed!'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Gentle Dilating Drops in NICU / OPD',
        desc: 'Mild pediatric dilating drops administered 45 minutes prior to evaluation.'
      },
      {
        step: '02',
        title: 'Indirect Ophthalmoscopy with Scleral Indentation',
        desc: 'Dr. Sandhya Gaur uses a specialized pediatric speculum and 28D lens to examine the peripheral retinal borders.'
      },
      {
        step: '03',
        title: 'Zone & Stage Classification',
        desc: 'Documenting vascularization line, presence of plus disease, and follow-up timeline.'
      },
      {
        step: '04',
        title: 'Immediate In-Clinic Laser / Anti-VEGF if Required',
        desc: 'Delivered promptly with pediatric pulse oximetry monitoring.'
      }
    ],
    whoShouldGetChecked: [
      'Preterm infants born < 34 weeks gestation',
      'Low birth weight newborns (< 2000 grams)',
      'Sick newborns > 34 weeks / > 2000g or infants who received prolonged incubator oxygen support in the NICU',
      'Pediatrician or neonatologist referrals for neonatal retinal check'
    ],
    faqs: [
      {
        q: 'Does ROP screening hurt the baby?',
        a: 'Topical anaesthetic drops are placed into the baby’s eyes before the examination. The baby may cry due to the bright light, but there is no lasting pain or harm.'
      },
      {
        q: 'Can ROP be cured completely?',
        a: 'Yes! When detected early through timely screening, over 95% of babies with ROP are successfully treated with laser or injections, developing normal visual acuity.'
      }
    ]
  },

  'cataract-surgery': {
    slug: 'cataract-surgery',
    id: 'services-cataract',
    title: 'Cataract Surgery (Micro-Incision Phaco & Premium IOLs)',
    shortTitle: 'Cataract Surgery (Phaco)',
    category: 'Cataract & Glaucoma',
    badge: 'Micro-Incision',
    badgeColor: 'blue',
    image: '/images/specialties/cataract-phaco.jpg',
    metaTitle: 'Micro-Incision Cataract Surgery in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Stitchless, topical-anaesthesia phacoemulsification with premium Toric, Multifocal and EDOF IOLs with Dr Sandhya Gaur in Bhopal.',
    preBookValue: 'Cataract Surgery (Phaco)',
    preBookButtonText: 'Pre-book a Slot for Cataract Surgery',
    heroLead: 'Stitchless, topical-anaesthesia micro-incision phacoemulsification (MICS) with advanced optical biometry and premium Toric and Multifocal intraocular lenses in Bhopal.',
    quickStats: [
      { label: 'Incision Size', value: '1.8 – 2.2 mm (Stitchless)' },
      { label: 'Anesthesia', value: 'Topical Drops (No Injection)' },
      { label: 'Discharge', value: 'Walk In, Walk Out in 2 Hours' },
      { label: 'IOL Options', value: 'Monofocal, Toric, Multifocal, EDOF' }
    ],
    overview: 'A cataract is the natural clouding of the eye’s crystalline lens, typically caused by ageing, diabetes, or trauma. At Nirvaya Eyecare, cataract surgery is performed using sutureless micro-incision phacoemulsification. The cloudy natural lens is gently dissolved using ultrasound energy and replaced with a foldable premium intraocular lens (IOL).',
    indications: [
      {
        title: 'Age-Related Senile Cataract',
        desc: 'Gradual foggy or yellowish vision, glare while night driving, and difficulty reading in dim light.'
      },
      {
        title: 'Cataract in Patients with Co-Existing Retina Disease',
        desc: 'Specialized surgical phaco for diabetics or high myopes, combining cataract removal with pre- or post-operative retinal laser and anti-VEGF protection.'
      },
      {
        title: 'Astigmatic Cataract (Toric IOL)',
        desc: 'Simultaneous correction of pre-existing cylindrical spectacle power to achieve crisp uncorrected distance clarity.'
      },
      {
        title: 'Presbyopia-Correcting Multifocal & EDOF Lenses',
        desc: 'Advanced optics providing continuous, spectacle-free vision for distance, computer dashboard, and reading.'
      }
    ],
    emergencySigns: {
      title: 'When Should a Cataract Be Operated?',
      signs: [
        'Whenever cloudiness begins interfering with your daily life, driving, or reading',
        'Do NOT wait for the cataract to "mature" or harden — modern surgery is safest when done early',
        'Overripe cataracts can cause severe lens-induced glaucoma and irreversible optic nerve damage'
      ],
      note: 'All procedures are performed under topical drops with zero bandages over the eye.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Optical Biometry & IOL Power Calculation',
        desc: 'Laser biometry calculating the exact focal length of your replacement lens.'
      },
      {
        step: '02',
        title: 'Dilated Retinal Evaluation',
        desc: 'Checking the health of the macula to ensure maximum visual potential post-surgery.'
      },
      {
        step: '03',
        title: 'Micro-Incision Phacoemulsification',
        desc: '10-minute outpatient procedure under numbing drops. Zero pain, zero stitches.'
      },
      {
        step: '04',
        title: 'Next-Day Clear Vision',
        desc: 'Patients resume reading and walking immediately, wearing protective glasses.'
      }
    ],
    whoShouldGetChecked: [
      'Adults over 50 experiencing foggy or cloudy eyesight',
      'Drivers troubled by starbursts or halos around oncoming headlights',
      'Patients needing frequent changes in their spectacle numbers',
      'Diabetics requiring early lens clearance for retinal monitoring'
    ],
    faqs: [
      {
        q: 'Is cataract surgery done under general anaesthesia?',
        a: 'No. Cataract surgery is performed under gentle topical eye drops. You remain awake, relaxed, and feel no pain. You return home within two hours.'
      },
      {
        q: 'Can a cataract grow back after surgery?',
        a: 'No, a cataract can never return. Occasionally, the natural membrane holding the new lens becomes hazy months or years later (PCO), which is cleared in 2 minutes with a painless in-clinic YAG laser.'
      }
    ]
  },

  'uveitis-care': {
    slug: 'uveitis-care',
    id: 'services-uveitis',
    title: 'Uveitis & Ocular Inflammation',
    shortTitle: 'Uveitis Care',
    category: 'Uveitis & Ocular Inflammation',
    badge: 'Complex Diagnostics',
    badgeColor: 'navy',
    image: '/images/specialties/uveitis-care.jpg',
    metaTitle: 'Uveitis Specialist in Bhopal | Nirvaya Eyecare Centre',
    metaDescription: 'Expert diagnosis and immunosuppressive management for anterior, intermediate, posterior and panuveitis with AIIMS-trained specialist Dr Sandhya Gaur.',
    preBookValue: 'Uveitis & Ocular Inflammation',
    preBookButtonText: 'Pre-book a Slot for Uveitis Care',
    heroLead: 'Specialized clinical diagnosis and tailored immunosuppressive therapy for complex ocular inflammation and autoimmune eye diseases in Bhopal.',
    quickStats: [
      { label: 'Sub-Specialty', value: 'Uveitis & Ocular Inflammation' },
      { label: 'Workup', value: 'Comprehensive Systemic Screening' },
      { label: 'Treatments', value: 'Targeted Biologics & Implants' },
      { label: 'Specialist', value: 'Dr. Sandhya Gaur (FVRS AIIMS)' }
    ],
    overview: 'Uveitis is inflammation of the uvea — the middle vascular layer of the eye including the iris, ciliary body, and choroid. It can affect adults and children, causing redness, pain, floaters, and severe vision loss. Causes range from systemic autoimmune disorders (ankylosing spondylitis, sarcoidosis, rheumatoid arthritis) to infectious agents (tuberculosis, toxoplasmosis, herpes). Precise diagnosis and controlled immunosuppressive therapy are vital.',
    indications: [
      {
        title: 'Anterior Uveitis (Iritis)',
        desc: 'Painful red eye with marked sensitivity to light, dull ache, and constricted pupil.'
      },
      {
        title: 'Intermediate & Posterior Uveitis',
        desc: 'Inflammation of the vitreous (vitritis) and choroid/retina (choroiditis), causing dense floaters and blurred vision.'
      },
      {
        title: 'Panuveitis & Retinal Vasculitis',
        desc: 'Inflammation involving all ocular layers, requiring urgent systemic corticosteroid and immunosuppressive control.'
      },
      {
        title: 'Uveitic Macular Edema',
        desc: 'Targeted intraocular steroid implants (Dexamethasone implant) to eliminate chronic inflammatory swelling.'
      }
    ],
    emergencySigns: {
      title: 'When to Suspect Uveitis Instead of Simple Pink Eye',
      signs: [
        'Deep, aching eye pain that worsens when focusing',
        'Marked sensitivity to light (photophobia)',
        'Pupil appearing irregular or smaller than the other eye',
        'Redness concentrated in a ring around the iris (ciliary flush)'
      ],
      note: 'Never self-medicate a red, painful eye. Uveitis requires exact dosing and slow tapering under specialist supervision.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Detailed Slit-Lamp Anterior Chamber Grading',
        desc: 'Quantifying inflammatory cells and flare with microscopic precision.'
      },
      {
        step: '02',
        title: 'Dilated Vitreoretinal & Fundus Fluorescein Angiography',
        desc: 'Checking for retinal vasculitis, snowballs, and macular edema.'
      },
      {
        step: '03',
        title: 'Etiological Laboratory & Radiological Workup',
        desc: 'Ruling out TB, HLA-B27, sarcoidosis, and systemic autoimmune markers.'
      },
      {
        step: '04',
        title: 'Targeted Immunomodulatory Tapering',
        desc: 'Stepwise medical management with careful monitoring of eye pressure and systemic health.'
      }
    ],
    whoShouldGetChecked: [
      'Patients with recurrent painful red eyes',
      'Individuals with joint pain, backache, or diagnosed autoimmune disorders',
      'Patients with unexplained floaters and hazy vision',
      'Children with juvenile idiopathic arthritis (JIA) requiring routine screening'
    ],
    faqs: [
      {
        q: 'Is uveitis contagious?',
        a: 'No. Uveitis is an internal inflammatory or autoimmune condition and is not contagious. It cannot be transmitted to family members.'
      },
      {
        q: 'Can uveitis recur after being cured?',
        a: 'Yes, autoimmune uveitis can recur, especially during periods of physical stress or illness. Recognizing early symptoms and starting treatment quickly prevents structural eye damage.'
      }
    ]
  },

  'comprehensive-ophthalmology': {
    slug: 'comprehensive-ophthalmology',
    id: 'services-comprehensive',
    title: 'Comprehensive Ophthalmology & Preventive Eye Check-up',
    shortTitle: 'Comprehensive Ophthalmology',
    category: 'Pediatric & General Eye Care',
    badge: 'General Ophthalmology',
    badgeColor: 'blue',
    image: '/images/specialties/comprehensive-eye.jpg',
    metaTitle: 'Comprehensive Eye Examination in Bhopal | Nirvaya Eyecare',
    metaDescription: 'Detailed annual eye check-ups, dilated retinal examinations, refractive precision and glaucoma screening at Nirvaya Eyecare Bhopal.',
    preBookValue: 'Comprehensive Eye Examination',
    preBookButtonText: 'Pre-book a Slot for Comprehensive Check-up',
    heroLead: 'Complete dilated anterior and posterior segment evaluations by AIIMS-trained ophthalmologist Dr. Sandhya Gaur for early detection and lifelong visual wellness.',
    quickStats: [
      { label: 'Evaluation Scope', value: 'Complete Dilated Examination' },
      { label: 'Refraction', value: 'Computerized Autorefraction' },
      { label: 'Glaucoma Check', value: 'Goldmann Applanation IOP' },
      { label: 'Retina Check', value: 'Direct & Indirect Ophthalmoscopy' }
    ],
    overview: 'Many of the most severe eye diseases — including diabetic retinopathy, glaucoma, and peripheral retinal tears — develop silently without early pain or visual blur. A comprehensive eye examination evaluates visual acuity, intraocular pressure, corneal clarity, lens clarity, and the dilated retina, establishing a baseline and catching issues before sight is compromised.',
    indications: [
      {
        title: 'Routine Annual Preventive Screening',
        desc: 'Baseline visual wellness checks for working adults, senior citizens, and children.'
      },
      {
        title: 'Precision Spectacle & Contact Lens Refraction',
        desc: 'Accurate measurement of spherical, cylindrical, and presbyopic powers for comfortable, strain-free vision.'
      },
      {
        title: 'Diabetic & Hypertensive Ocular Baseline',
        desc: 'Dilated fundus photography and documentation for patients with chronic medical conditions.'
      },
      {
        title: 'Second Opinions & Surgical Counseling',
        desc: 'Unbiased, evidence-based guidance on proposed retinal surgeries, cataract options, and laser suitability.'
      }
    ],
    emergencySigns: {
      title: 'Who Should Schedule an Annual Comprehensive Eye Exam?',
      signs: [
        'All individuals aged 40 and above (every 1 to 2 years)',
        'Every patient with Diabetes Mellitus (at least once annually)',
        'Anyone with high minus glasses power (risk of retinal thinning)',
        'School-going children experiencing eye strain or learning fatigue'
      ],
      note: 'Your retina and optic nerve cannot be seen in a mirror. We check both during every comprehensive visit.'
    },
    clinicalWorkflow: [
      {
        step: '01',
        title: 'Visual Acuity & Autorefraction',
        desc: 'Objective and subjective measurement of distance and near clarity.'
      },
      {
        step: '02',
        title: 'Slit-Lamp Bio-Microscopy',
        desc: 'Detailed examination of eyelids, tear film, cornea, iris, and crystalline lens.'
      },
      {
        step: '03',
        title: 'Goldmann Eye Pressure Measurement',
        desc: 'Accurate pressure check to ensure early detection of asymptomatic glaucoma.'
      },
      {
        step: '04',
        title: 'Dilated Indirect Ophthalmoscopy',
        desc: 'Full peripheral retina and macula inspection by Dr. Sandhya Gaur.'
      }
    ],
    whoShouldGetChecked: [
      'Adults seeking a dependable annual eye health evaluation',
      'Patients needing certified spectacle and driving fitness prescriptions',
      'Individuals with a family history of eye diseases',
      'Anyone experiencing unexplained headaches or eye fatigue'
    ],
    faqs: [
      {
        q: 'Why do my eyes need to be dilated for a check-up?',
        a: 'The pupil is the window into the back of your eye. Dilation opens this window wide, allowing the ophthalmologist to inspect 100% of the peripheral retina, macula, and optic nerve.'
      },
      {
        q: 'How long does the dilation last?',
        a: 'Dilation typically lasts between 3 to 4 hours. You may experience slight blurring of near reading vision and sensitivity to bright sunlight during this time.'
      }
    ]
  }
};

export const ALL_SERVICES = Object.values(SERVICES_DATA);

export function getServiceBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  if (cleanSlug === 'dry-eye-and-pediatric') {
    return SERVICES_DATA['dry-eye-care'];
  }
  return SERVICES_DATA[cleanSlug] || ALL_SERVICES.find((s) => s.id === cleanSlug || s.slug === cleanSlug) || null;
}
