'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import SafeLink from '@/components/common/SafeLink';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import ClinicHours from '@/components/common/ClinicHours';
import { CLINIC_INFO } from '@/data/siteData';
import { getDoctors } from '@/services/api';
import {
  Award,
  BookOpen,
  BriefcaseMedical,
  Calendar,
  Clock,
  Eye,
  Phone,
  GraduationCap,
  FileText,
  UserCheck,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function DoctorsContent() {
  const { t } = useLanguage();
  const dp = t.doctorsPage;
  const [doctorsList, setDoctorsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await getDoctors();
        if (res && res.doctors) {
          setDoctorsList(res.doctors);
        }
      } catch (err) {
        console.warn('Using local doctor fallback data:', err.message);
      } finally {
        setLoading(false);
      }
    }
    loadDoctors();
  }, []);

  const surgicalExpertise = dp.surgicalExpertise;
  const credentialsList = dp.credentials;

  const publicationsSample = [
    'Gaur S, Singh DV, Sharma A. Spontaneous resolution of parafoveal macular hole post YAG hyaloidotomy in a case of Valsalva retinopathy. European Journal of Ophthalmology, 2023.',
    'Gaur S, Dhull C, Khokhar SK. Intra-operative aberrometry versus conventional biometry for intraocular lens power calculation: a prospective observational study. Indian Journal of Ophthalmology, 2023.',
    'Singh DV, Reddy RR, Sharma A, Gaur S, Sharma YR. Impact of inverted internal limiting membrane-flap technique on structural restoration of macular holes. Indian Journal of Ophthalmology, 2023.',
    'Gaur S, Singh DV, Reddy RR, Sharma A. Bilateral neovascular age-related macular degeneration: unilateral regression following endophthalmitis. BMJ Case Reports, 2022.'
  ];

  const secondaryDoctors = doctorsList.filter(
    (d) => !d.name.toLowerCase().includes('sandhya gaur')
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="relative py-16 lg:py-24 bg-[#061226] text-white border-b border-slate-800">
        <Container>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <SafeLink href="/" className="hover:text-[#DFBF64] transition-colors">
              {t.common.home}
            </SafeLink>
            <span>/</span>
            <SafeLink href="/doctors" className="hover:text-[#DFBF64] transition-colors">
              {dp.breadcrumbParent}
            </SafeLink>
            <span>/</span>
            <span className="text-[#DFBF64]">{dp.breadcrumb}</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40 animate-fade-in-up stagger-1">
              <Award className="w-3.5 h-3.5" />
              <span>{dp.badge}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 animate-fade-in-up stagger-2">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-[#C59B27] to-[#DFBF64] p-1 shadow-xl shrink-0 overflow-hidden">
                <img
                  src="/assets/dr-sandhya-gaur-portrait.jpg"
                  alt={t.clinic.medicalDirector}
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <div>
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                  {t.clinic.medicalDirector}
                </h1>
                <p className="text-sm sm:text-base text-[#DFBF64] font-medium leading-relaxed mt-1.5">
                  {dp.heroQualifications}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal animate-fade-in-up stagger-4">
              {dp.heroDesc}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4 animate-fade-in-up stagger-5">
              <SafeLink
                href="/pre-book"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{dp.ctaPreBook}</span>
              </SafeLink>
              <SafeLink
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-sm border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4 text-[#DFBF64]" />
                <span>{dp.ctaCall}</span>
              </SafeLink>
              <SafeLink
                href="/research"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#DFBF64]" />
                <span>{dp.ctaPapers}</span>
              </SafeLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Profile & Academic Qualifications */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Bio Column */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                align="left"
                eyebrow={dp.bioEyebrow}
                title={dp.bioTitle}
                className="mb-0 max-w-3xl"
              />

              {/* Double Pedigree: Photo-backed AIIMS & Chitrakoot Training Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'aiims',
                    image: '/assets/aiims-new-delhi.jpg',
                    alt: 'Dr R.P. Centre for Ophthalmic Sciences, AIIMS New Delhi',
                    imgClass: 'object-cover object-top',
                    location: dp.aiimsYearsLocation,
                    tag: dp.aiimsYearsTag,
                    TitleIcon: GraduationCap,
                    title: dp.aiimsYearsTitle,
                    role: dp.aiimsYearsRole,
                    institute: dp.aiimsYearsInstitute,
                    NoteIcon: FileText,
                    note: dp.aiimsYearsNote
                  },
                  {
                    id: 'chitrakoot',
                    image: '/assets/snc-chitrakoot.jpg',
                    alt: 'Sadguru Netra Chikitsalaya, Chitrakoot',
                    imgClass: 'object-cover object-center',
                    location: dp.chitrakootYearsLocation,
                    tag: dp.chitrakootYearsTag,
                    TitleIcon: Eye,
                    title: dp.chitrakootYearsTitle,
                    role: dp.chitrakootYearsRole,
                    institute: dp.chitrakootYearsInstitute,
                    NoteIcon: BriefcaseMedical,
                    note: dp.chitrakootYearsNote
                  }
                ].map((card) => {
                  const CardTitleIcon = card.TitleIcon;
                  const CardNoteIcon = card.NoteIcon;
                  return (
                    <div
                      key={card.id}
                      className="rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-[#C59B27]/50 transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      <div className="relative w-full h-44 bg-slate-100 overflow-hidden shrink-0">
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                          className={card.imgClass}
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider text-[#0A1E3F] shadow-xs">
                          {card.location}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                            {card.tag}
                          </span>

                          <div className="flex items-center gap-2">
                            <CardTitleIcon className="w-4 h-4 text-[#0A1E3F] shrink-0" />
                            <h3 className="font-heading text-base font-bold text-[#0A1E3F] leading-snug">
                              {card.title}
                            </h3>
                          </div>

                          <p className="text-xs font-bold text-[#0A1E3F] mt-2 leading-snug">
                            {card.role}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            {card.institute}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                          <CardNoteIcon className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                          <span>{card.note}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FDF9EE] border border-[#DFBF64]/60 text-xs sm:text-sm text-[#0A1E3F] leading-relaxed">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#DFBF64] to-[#B38A1F] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Award className="w-4 h-4" />
                </span>
                <p>
                  {dp.faicoMedalPrefix}{' '}
                  <strong className="font-bold">{dp.faicoMedalHighlight}</strong>{' '}
                  {dp.faicoMedalSuffix}
                </p>
              </div>

              {/* Degrees Grid */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
                  {dp.qualificationsHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {credentialsList.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0A1E3F] mb-1">
                        <GraduationCap className="w-4 h-4 text-[#C59B27] shrink-0" />
                        <span>{item.degree}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-snug">{item.institute}</p>
                      <span className="text-[11px] text-[#8C6D1F] font-semibold mt-1 block">
                        {item.highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Clinical Philosophy & OPD Timings */}
            <div className="lg:col-span-5 space-y-6">
              {/* OPD Schedule Box */}
              <ClinicHours
                variant="dark"
                title={dp.opdBoxTitle}
                policyTitle={dp.policyTitle}
                policyDesc={dp.policyDesc}
                ctaLabel={dp.reserveSlot}
                ctaHref="/pre-book"
              />

              {/* Research and Papers Card */}
              <div className="bg-slate-50 rounded-2xl p-7 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
                    <FileText className="w-4 h-4 text-[#C59B27]" />
                    <span>{dp.researchCardTitle}</span>
                  </div>
                  <SafeLink
                    href="/research"
                    className="text-xs font-bold text-[#C59B27] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{dp.viewAll}</span>
                    <ArrowRight className="w-3 h-3" />
                  </SafeLink>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {dp.researchCardDesc}
                </p>

                <div className="space-y-4 pt-3 border-t border-slate-200/70 text-xs text-slate-700">
                  {publicationsSample.map((pub, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0" />
                      <span className="italic text-slate-600 leading-relaxed">{pub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Dynamic Clinical Team Section (if additional specialists in MongoDB) */}
      {secondaryDoctors.length > 0 && (
        <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
          <Container>
            <SectionHeading
              align="left"
              eyebrow={dp.teamEyebrow}
              title={dp.teamTitle}
              description={dp.teamDesc}
              className="mb-12 max-w-3xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {secondaryDoctors.map((doc) => (
                <div
                  key={doc.id || doc._id}
                  className="rounded-2xl p-6 sm:p-7 bg-[#F8FAFC] border border-slate-200 hover:border-[#DFBF64] transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-sky-100 text-sky-800 mb-2">
                          <UserCheck className="w-3 h-3" />
                          <span>{doc.designation}</span>
                        </div>
                        <h3 className="font-heading text-xl font-bold text-[#0A1E3F]">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#8C6D1F] mt-0.5">
                          {doc.qualification}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs text-slate-500 block">{dp.experienceWord}</span>
                        <strong className="text-sm font-bold text-[#0A1E3F]">
                          {doc.experienceYears}{dp.yearsWord}
                        </strong>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {doc.biography}
                    </p>

                    {/* Specialties Pills */}
                    {doc.specialties && doc.specialties.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                          {dp.expertiseLabel}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {doc.specialties.map((spec, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2.5 py-1 rounded-md text-[11px] bg-white border border-slate-200 text-[#0A1E3F] font-medium"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* OPD Days */}
                    {doc.availableDays && (
                      <div className="text-xs text-slate-600 pt-2 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                        <span>
                          {dp.opdDaysLabel}{' '}
                          <strong className="text-[#0A1E3F]">{doc.availableDays.join(', ')}</strong>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    {doc.consultationFee ? (
                      <span className="text-xs text-slate-500">
                        {dp.feeLabel} ₹{doc.consultationFee}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500" />
                    )}
                    <SafeLink
                      href="/pre-book"
                      className="px-4 py-2 rounded-lg bg-[#0A1E3F] hover:bg-[#16325C] text-white text-xs font-bold transition-all"
                    >
                      {t.common.preBookSlot}
                    </SafeLink>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Surgical Competencies Grid */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={dp.surgicalEyebrow}
            title={dp.surgicalTitle}
            description={dp.surgicalDesc}
            className="mb-12 max-w-3xl"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surgicalExpertise.map((spec, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-[#DFBF64]/80 shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-100 flex items-center justify-center mb-4 font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0A1E3F] mb-2">
                  {spec.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
