'use client';

import React, { useState } from 'react';
import SafeLink from '@/components/common/SafeLink';
import Button from '@/components/common/Button';
import {
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Eye,
  AlertCircle,
  ArrowRight,
  Phone,
  Check,
  ChevronDown,
  ChevronUp,
  Zap,
  Award,
  Activity,
  FileCheck,
  Glasses,
  Layers,
  Compass,
  MessageSquare
} from 'lucide-react';
import { CLINIC_INFO } from '@/data/siteData';

export default function RefractiveSurgeryGuide() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  const refractiveConditions = [
    {
      title: 'Myopia',
      subtitle: 'Near-Sightedness / Minus Power',
      desc: 'Difficulty seeing distant objects clearly. The eyeball is slightly longer than normal, causing light rays to focus in front of the retina rather than directly on it.',
      badge: 'Minus Power',
      icon: Eye
    },
    {
      title: 'Hyperopia',
      subtitle: 'Far-Sightedness / Plus Power',
      desc: 'Difficulty with near vision and focusing. The eyeball is slightly shorter, causing light rays to focus behind the retina, leading to eye strain and headaches after near work.',
      badge: 'Plus Power',
      icon: Compass
    },
    {
      title: 'Astigmatism',
      subtitle: 'Cylindrical Curvature Irregularity',
      desc: 'The cornea is curved unevenly (shaped more like an oval rugby ball than a round soccer ball), causing light to distort across multiple focal points at all distances.',
      badge: 'Cylindrical',
      icon: Layers
    },
    {
      title: 'Presbyopia',
      subtitle: 'Age 40+ Reading Power',
      desc: 'Natural, age-related hardening of the crystalline lens inside the eye, reducing its ability to flex for near reading, requiring reading glasses or bifocals.',
      badge: 'Age 40+ Reading',
      icon: Glasses
    }
  ];

  const procedures = [
    {
      id: 'femto-lasik',
      number: '01',
      name: 'Blade-Free Femtosecond LASIK',
      tag: 'Most Proven & Popular',
      tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      summary:
        'The global gold standard in laser vision correction. An ultra-fast femtosecond laser creates a micro-thin, protective corneal flap in seconds. An excimer laser then precisely reshapes the underlying corneal bed, correcting your exact prescription before the flap is gently repositioned to heal naturally without stitches.',
      recovery: '⚡ 24-Hour Visual Recovery',
      highlights: [
        'Rapid visual recovery: Most patients experience clear vision within 24 hours',
        'Virtually painless procedure with high predictability',
        'Corrects myopia (up to -8.00 D), hyperopia, and astigmatism',
        'Outpatient procedure: 10 to 15 minutes for both eyes'
      ]
    },
    {
      id: 'contoura-vision',
      number: '02',
      name: 'Contoura® Vision (Topography-Guided LASIK)',
      tag: 'Ultra High-Definition 22,000 Points',
      tagColor: 'bg-amber-50 text-amber-800 border-amber-200',
      summary:
        'The next-generation evolution of LASIK. While standard LASIK corrects your spectacle prescription, Contoura Vision maps 22,000 unique elevation points across your corneal surface, treating your eye like a unique optical fingerprint to eliminate microscopic surface irregularities.',
      recovery: '⚡ 24-Hour Recovery & Sharper Night Vision',
      highlights: [
        'Maps 22,000 unique elevation points on your corneal surface',
        'Corrects both refractive prescription and micro-irregularities of the cornea',
        'Provides sharper, high-definition visual quality beyond standard 20/20',
        'Significantly reduces night driving glare, halos, and starbursts',
        'Ideal for patients with astigmatism or demanding visual professions'
      ]
    },
    {
      id: 'presbyond',
      number: '03',
      name: 'PRESBYOND® Laser Blended Vision',
      tag: 'Freedom for Adults 40+',
      tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      summary:
        'Engineered specifically for adults aged 40 and above who want complete freedom from reading glasses and bifocals. One eye is tuned predominantly for distance vision and the other for reading, with a customized intermediate "blended zone" between them that the brain naturally fuses into seamless, continuous vision.',
      recovery: '⚡ Clear Vision at Distance, Computer & Reading',
      highlights: [
        'Reduces or eliminates dependence on reading glasses and progressive bifocals',
        'Customized intermediate blended zone ensures seamless binocular focus',
        'Can correct distance myopia or hyperopia at the same time',
        'A contact lens simulation trial is conducted prior to confirm comfort'
      ]
    },
    {
      id: 'smile',
      number: '04',
      name: 'SMILE® (Small Incision Lenticule Extraction)',
      tag: 'Flapless & Keyhole',
      tagColor: 'bg-cyan-50 text-cyan-800 border-cyan-200',
      summary:
        'A minimally invasive, flapless keyhole laser procedure. A high-precision femtosecond laser carves a micro-thin disc of tissue (lenticule) inside the intact cornea, which is gently removed through a microscopic 2 to 4 mm incision without creating any corneal flap.',
      recovery: '⚡ Rapid Healing & Preserved Corneal Strength',
      highlights: [
        'No corneal flap created; preserves biomechanical corneal strength',
        'Ideal for contact sport athletes, martial artists, and uniformed defense personnel',
        'Significantly lower incidence of postoperative dry eye symptoms',
        'Microscopic keyhole incision (only 2 to 4 mm)'
      ]
    },
    {
      id: 'prk',
      number: '05',
      name: 'PRK / Trans-PRK (Surface Laser Ablation)',
      tag: 'Thin Cornea Solution',
      tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
      summary:
        'An advanced surface ablation technique where the excimer laser reshapes the surface of the cornea without creating a flap. An excellent, safe option for patients whose corneas are naturally thinner or who have surface curvature irregularities where creating a flap is inadvisable.',
      recovery: '⚡ Visual Recovery Takes 4–5 Days',
      highlights: [
        'Zero risk of flap dislocation or flap-related complications',
        'Safest laser option for naturally thin corneas',
        'Ideal for military cadets, police trainees, and adventure athletes',
        'Therapeutic bandage contact lens protects the eye during 3–4 days of epithelial healing'
      ]
    },
    {
      id: 'icl',
      number: '06',
      name: 'ICL (Implantable Collamer Lens)',
      tag: 'High Myopia & Reversible',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
      summary:
        'A micro-thin, highly biocompatible phakic intraocular lens implanted inside the eye, directly behind the iris and in front of your natural crystalline lens. It works in harmony with your natural eye optics, correcting extreme prescriptions while leaving the cornea completely untouched.',
      recovery: '⚡ Rapid 24-Hour Clarity & 100% Reversible',
      highlights: [
        'Ideal for very high myopia (-8.00 D to -18.00 D) or corneas too thin for laser',
        'Leaves the natural corneal tissue completely intact and untouched',
        'Provides exceptional HD night vision with built-in UV protection',
        '100% reversible: Can be safely removed or replaced if vision needs ever change'
      ]
    }
  ];

  const comparisonData = [
    {
      name: 'Femto LASIK',
      tech: 'Dual Laser (Femto + Excimer)',
      flap: 'Micro-thin Flap',
      recovery: '24 Hours',
      bestFor: 'General Myopia, Hyperopia & Astigmatism'
    },
    {
      name: 'Contoura Vision',
      tech: 'Topography-Guided (22,000 Pts)',
      flap: 'Micro-thin Flap',
      recovery: '24 Hours',
      bestFor: 'High Definition & Low Night Driving Glare'
    },
    {
      name: 'PRESBYOND',
      tech: 'Laser Blended Binocular Fusion',
      flap: 'Micro-thin Flap',
      recovery: '24–48 Hours',
      bestFor: 'Adults Aged 40+ (Reading & Distance)'
    },
    {
      name: 'SMILE',
      tech: 'Single Femtosecond Keyhole',
      flap: 'Flapless (2-4mm Incision)',
      recovery: '24–48 Hours',
      bestFor: 'Contact Sports, Athletes & Uniformed Services'
    },
    {
      name: 'PRK',
      tech: 'Surface Excimer Ablation',
      flap: 'Zero Flap (Surface)',
      recovery: '4–5 Days',
      bestFor: 'Naturally Thin Corneas & High Impact Lifestyles'
    },
    {
      name: 'ICL Implant',
      tech: 'Phakic Collamer Lens',
      flap: 'No Corneal Cutting',
      recovery: '24 Hours',
      bestFor: 'High Myopia (-8D to -18D) or Very Thin Corneas'
    }
  ];

  const diagnostics = [
    {
      title: 'Pentacam® Corneal Topography & Tomography',
      desc: 'Generates comprehensive 3D elevation maps of the front and back corneal surfaces, measuring curvature variations down to single microns and definitively ruling out subclinical keratoconus.',
      badge: '3D Elevation & Curvature'
    },
    {
      title: 'Optical & Ultrasonic Pachymetry',
      desc: 'Measures total corneal thickness across multiple zones to calculate your post-procedure residual stromal bed (RSB) with zero safety compromises.',
      badge: 'Corneal Thickness Safety'
    },
    {
      title: 'Pupillometry & Tear Film Analysis',
      desc: 'Evaluates your pupil diameter in dim/mesopic conditions to prevent night halos and assesses tear break-up time (TBUT) to optimize ocular surface hydration before surgery.',
      badge: 'Night Glare & Dry Eye Prevention'
    },
    {
      title: 'Dilated Peripheral Retina Examination',
      desc: 'Fellowship-trained vitreoretinal evaluation of your peripheral retina. Highly myopic eyes frequently have peripheral lattice thinning or retinal holes, which we treat with barrage laser prior to refractive surgery.',
      badge: 'Retinal Safety Verification'
    }
  ];

  const faqs = [
    {
      q: 'Is refractive laser surgery painful?',
      a: 'No. Topical anesthetic eye drops are administered before the procedure begins, numbing the surface of the eye completely within seconds. There are no injections around the eye and no needles. You may feel a mild sensation of gentle pressure for approximately 15 to 20 seconds during corneal docking, but patients experience no pain.'
    },
    {
      q: 'Are laser refractive surgery results permanent?',
      a: 'Yes. The corneal reshaping performed by the laser permanently alters the optical focusing power of the eye. However, natural biological aging changes—such as presbyopia (needing reading glasses after age 40) or cataracts in senior years—occur within the internal lens of the eye and may still occur later in life as part of normal aging.'
    },
    {
      q: 'How soon can I return to laptop work and daily routine?',
      a: 'Most patients who undergo Femto LASIK, Contoura Vision, SMILE, or ICL notice substantially clearer vision by the next morning and can comfortably return to office desk work, laptop use, and driving within 2 to 3 days. PRK patients experience a slightly longer recovery window of 4 to 5 days while the surface epithelium regenerates.'
    },
    {
      q: 'What if my cornea is too thin for standard LASIK?',
      a: 'If your pre-surgery Pentacam tomography reveals naturally thin corneas or subtle surface irregularities, you are not disqualified from freedom from glasses. Dr. Sandhya Gaur will evaluate you for PRK (surface ablation that preserves deeper corneal thickness) or ICL (Implantable Collamer Lens), which leaves the cornea completely untouched.'
    },
    {
      q: 'Will I need reading glasses after age 40?',
      a: 'Standard LASIK corrects distance vision. After age 40, everyone naturally experiences presbyopia (the natural stiffening of the eye\'s crystalline lens). For adults aged 40 and above, PRESBYOND® Laser Blended Vision is specifically designed to provide clear vision for both distance and reading without needing reading glasses.'
    }
  ];

  return (
    <div className="space-y-12">
      {/* At-a-Glance Executive Strip */}
      <section id="at-a-glance" className="bg-[#0A1E3F] text-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DFBF64] mb-3">
          <Sparkles className="w-4 h-4 text-[#C59B27]" />
          <span>Refractive Surgery at a Glance</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-white mb-6">
          Precision Laser Vision Correction: Freedom from Eyeglasses & Contacts
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-medium mb-1">
              <Clock className="w-3.5 h-3.5 text-[#DFBF64]" />
              <span>Duration</span>
            </div>
            <div className="text-lg font-bold text-white">10–15 Mins</div>
            <div className="text-[11px] text-slate-400">Both eyes treated</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-medium mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Anesthesia</span>
            </div>
            <div className="text-lg font-bold text-white">Topical Drops</div>
            <div className="text-[11px] text-slate-400">Zero needles, no pain</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-medium mb-1">
              <Activity className="w-3.5 h-3.5 text-[#DFBF64]" />
              <span>Discharge</span>
            </div>
            <div className="text-lg font-bold text-white">Same-Day</div>
            <div className="text-[11px] text-slate-400">Walk in & home same day</div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-medium mb-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Recovery</span>
            </div>
            <div className="text-lg font-bold text-white">24–72 Hours</div>
            <div className="text-[11px] text-slate-400">Back to desk work fast</div>
          </div>
        </div>
      </section>

      {/* What is Refractive Surgery & Conditions Grid */}
      <section id="what-is-refractive-surgery" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        {/* Question Header */}
        <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50/70 p-5 sm:p-6 border-b border-slate-100 flex items-start gap-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A1E3F] text-white text-xs font-extrabold uppercase tracking-wider shrink-0 shadow-2xs">
            <span className="text-[#DFBF64] font-bold">?</span>
            <span>QUESTION</span>
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0A1E3F] leading-snug">
              What is Refractive Surgery and What Conditions Does It Correct?
            </h2>
            <div className="text-xs text-slate-500 mt-1">Clinical Definition & Optics Overview</div>
          </div>
        </div>

        {/* Visual Separator Bar */}
        <div className="px-5 sm:px-6 pt-3 pb-1 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-bold uppercase tracking-wider">
            <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" />
            <span>CLINICAL ANSWER</span>
          </span>
          <div className="h-px bg-slate-200/90 flex-1"></div>
        </div>

        {/* Answer Content */}
        <div className="p-5 sm:p-6 pt-3 space-y-6">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Refractive surgery encompasses modern corneal laser and intraocular procedures designed
            to permanently correct or substantially reduce your dependence on eyeglasses and contact
            lenses. By reshaping the microscopic focusing curve of the cornea or placing an advanced
            implantable lens, light rays focus sharply onto your retina for effortless natural
            clarity. It treats four primary optical errors:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {refractiveConditions.map((cond, idx) => {
              const Icon = cond.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 shadow-2xs hover:shadow-md hover:bg-white transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-[#0A1E3F]/5 text-[#0A1E3F] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#0A1E3F]" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white text-slate-700 border border-slate-200">
                      {cond.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A1E3F]">{cond.title}</h3>
                  <div className="text-xs font-semibold text-[#C59B27] mb-2">{cond.subtitle}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{cond.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Procedures Showcase */}
      <section id="procedures" className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
            Surgical Techniques
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0A1E3F] mt-1">
            Overview of Modern Vision Correction Procedures
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            At Nirvaya Eyecare Centre, each patient receives an individualized surgical plan based on
            corneal thickness, topography, pupil dynamics, and lifestyle requirements.
          </p>
        </div>

        <div className="space-y-5">
          {procedures.map((proc) => (
            <div
              key={proc.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs hover:shadow-md transition-shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#0A1E3F] text-white text-xs font-extrabold flex items-center justify-center">
                    {proc.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F]">
                    {proc.name}
                  </h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${proc.tagColor}`}>
                  {proc.tag}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-4">{proc.summary}</p>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-4">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Clinical Highlights & Advantages</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {proc.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-[#0A1E3F]">
                <span className="text-slate-500 font-medium">Recovery Profile:</span>
                <span className="text-[#C59B27] font-bold">{proc.recovery}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Matrix Table */}
      <section id="comparison-matrix" className="space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
            Clinical Comparison
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-[#0A1E3F] mt-1">
            Procedure Comparison Matrix
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Quick reference guide comparing corneal incision, visual recovery, and optimal candidacy.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0A1E3F] text-white font-bold text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Procedure</th>
                <th className="py-3.5 px-4">Technology</th>
                <th className="py-3.5 px-4">Flap Status</th>
                <th className="py-3.5 px-4">Visual Recovery</th>
                <th className="py-3.5 px-4">Best Suited For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="py-3.5 px-4 font-bold text-[#0A1E3F] whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{row.tech}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-700">{row.flap}</td>
                  <td className="py-3.5 px-4 text-[#C59B27] font-bold whitespace-nowrap">
                    {row.recovery}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 font-medium">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Candidacy Checklist */}
      <section id="candidacy" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        {/* Question Header */}
        <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50/70 p-5 sm:p-6 border-b border-slate-100 flex items-start gap-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A1E3F] text-white text-xs font-extrabold uppercase tracking-wider shrink-0 shadow-2xs">
            <span className="text-[#DFBF64] font-bold">?</span>
            <span>QUESTION</span>
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-[#0A1E3F] leading-snug">
              Are You a Good Candidate for Laser Vision Correction?
            </h2>
            <div className="text-xs text-slate-500 mt-1">Suitability Assessment & Safety Eligibility</div>
          </div>
        </div>

        {/* Visual Separator Bar */}
        <div className="px-5 sm:px-6 pt-3 pb-1 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-bold uppercase tracking-wider">
            <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" />
            <span>CLINICAL ANSWER</span>
          </span>
          <div className="h-px bg-slate-200/90 flex-1"></div>
        </div>

        {/* Answer Content */}
        <div className="p-5 sm:p-6 pt-3 space-y-6">
          <p className="text-sm text-slate-700 leading-relaxed">
            Not every eye is suitable for corneal laser surgery. Comprehensive suitability testing
            ensures safety, precision, and lifelong visual satisfaction. Your candidacy is
            evaluated against standard clinical benchmarks:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-2xs">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Ideal Candidate Criteria</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-emerald-950">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Age 18 or older:</strong> Eye growth and refractive development must be
                    fully stabilized.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Stable spectacle power:</strong> Your prescription must have remained
                    stable without major changes for at least 12 months.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Healthy corneas & eyes:</strong> No active corneal infection, severe dry
                    eye disease, glaucoma, or keratoconus.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Non-pregnant & not nursing:</strong> Hormonal shifts during pregnancy
                    temporarily alter corneal curvature and hydration.
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-2xs">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-4">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span>Mandatory Pre-Evaluation Rules</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-amber-950">
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Stop Soft Contact Lenses:</strong> Discontinue soft lenses at least 7 days
                    prior to your Pentacam corneal topography.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Stop Rigid Gas Permeable (RGP) Lenses:</strong> Discontinue hard or RGP
                    lenses for 2 to 3 weeks to allow corneas to regain natural curvature.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Retinal Screening Clearance:</strong> Any peripheral retinal tears or
                    lattice thinning must be treated with laser barrage first.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic Evaluation Suite */}
      <section id="diagnostics" className="space-y-5">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
            Diagnostic Precision
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0A1E3F] mt-1">
            The Essential Pre-Surgery Diagnostic Suite
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Before recommending any laser technique, Dr. Sandhya Gaur conducts an exhaustive 90-minute
            diagnostic protocol to verify safety and accuracy down to single microns.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {diagnostics.map((diag, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#0A1E3F]/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-7 h-7 rounded-lg bg-[#C59B27]/10 text-[#C59B27] text-xs font-bold flex items-center justify-center">
                  0{idx + 1}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">
                  {diag.badge}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0A1E3F] mb-1.5">{diag.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{diag.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Surgery Day & Recovery Roadmap */}
      <section id="surgery-day-recovery" className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
            Patient Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0A1E3F] mt-1">
            Surgery Day & Recovery Roadmap
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            From arrival to your first morning of 20/20 vision — here is what to expect on procedure day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 relative">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#0A1E3F] text-white mb-2">
              STEP 1
            </span>
            <h4 className="text-sm font-bold text-[#0A1E3F] mb-1">Arrival & Preparation</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Arrive at the laser suite. Topical numbing drops are applied. No needle injections, no
              general anesthesia.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 relative">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#C59B27] text-white mb-2">
              STEP 2
            </span>
            <h4 className="text-sm font-bold text-[#0A1E3F] mb-1">Laser Reshaping</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Takes just 10 to 15 minutes for both eyes. You focus gently on a green blinking target
              light while laser delivers treatment.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 relative">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#0A1E3F] text-white mb-2">
              STEP 3
            </span>
            <h4 className="text-sm font-bold text-[#0A1E3F] mb-1">Same-Day Return</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Short rest in the recovery lounge. Protective eye shields fitted. Head home within 1 to 2
              hours to rest.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 relative">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-700 text-white mb-2">
              STEP 4
            </span>
            <h4 className="text-sm font-bold text-[#0A1E3F] mb-1">Rapid Clarity</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Wake up next morning with clear vision. Day-1 checkup with Dr. Gaur. Resume laptop work
              within 2 to 3 days.
            </p>
          </div>
        </div>

        {/* Post-Op Care Quick Cards */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800">
          <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
            <span>Essential Post-Operative Precautions</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            <div className="bg-white p-3 rounded-xl border border-slate-200/70">
              <strong className="text-[#0A1E3F] block mb-1">Eye Protection</strong>
              Wear protective sunglasses outdoors; avoid rubbing or touching your eyes for 2 weeks.
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200/70">
              <strong className="text-[#0A1E3F] block mb-1">Water & Makeup</strong>
              Keep direct shower spray out of eyes for 7 days; avoid swimming and eye cosmetics for 3
              weeks.
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200/70">
              <strong className="text-[#0A1E3F] block mb-1">Eye Drops Schedule</strong>
              Instill prescribed antibiotic and lubricating eye drops exactly as instructed by Dr.
              Gaur.
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section id="faqs" className="space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
            Patient Questions
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-[#0A1E3F] mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs transition-all hover:border-[#0A1E3F]/30"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0A1E3F] hover:text-[#C59B27] transition-colors cursor-pointer bg-gradient-to-r from-slate-50/70 via-white to-slate-50/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#0A1E3F] text-white text-[11px] font-extrabold uppercase tracking-wider shrink-0 flex items-center gap-1 shadow-2xs">
                      <span className="text-[#DFBF64]">?</span>
                      <span>QUESTION</span>
                    </span>
                    <span className="font-heading font-extrabold text-[#0A1E3F] text-sm sm:text-base">
                      {faq.q}
                    </span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#C59B27] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 space-y-3 border-t border-slate-100">
                    {/* Visual Separator */}
                    <div className="pt-2 flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[10px] font-bold uppercase tracking-wider">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>CLINICAL ANSWER</span>
                      </span>
                      <div className="h-px bg-slate-200/80 flex-1"></div>
                    </div>

                    {/* Answer Body */}
                    <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {faq.a}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Doctor Consultation & Suitability Pre-booking Card */}
      <section className="bg-gradient-to-r from-[#061226] via-[#0A1E3F] to-[#16325C] text-white rounded-3xl p-6 sm:p-9 shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#C59B27] text-white">
              Consultation & Suitability Evaluation
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-white leading-tight">
              Experience the World with Natural 20/20 Clarity
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Book your comprehensive Pentacam tomography and suitability evaluation with Dr.
              Sandhya Gaur (MD AIIMS) at Nirvaya Eyecare Centre, Bhopal. Discover which procedure is
              safest for your eyes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <Button
              variant="gold"
              size="lg"
              href="/pre-book?specialty=refractive-surgery"
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto font-bold shadow-md"
            >
              Pre-book Evaluation
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              icon={Phone}
              iconPosition="left"
              className="w-full sm:w-auto bg-white/10 text-white border-white/20 hover:bg-white/20 whitespace-nowrap inline-flex items-center"
            >
              Call OPD
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
