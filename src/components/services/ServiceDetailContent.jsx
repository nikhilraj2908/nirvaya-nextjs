'use client';

import React from 'react';
import Link from 'next/link';
import Container from '@/components/common/Container';
import { CLINIC_INFO } from '@/data/siteData';
import { ALL_SERVICES } from '@/data/servicesData';
import {
  Calendar,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Activity,
  UserCheck,
  HelpCircle,
  Stethoscope
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import servicesHi from '@/locales/services_hi.json';

export default function ServiceDetailContent({ service: rawService }) {
  const { isHindi, t } = useLanguage();

  if (!rawService) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center py-24">
        <Container>
          <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <h2 className="text-xl font-bold text-[#0A1E3F] mb-2">{t.serviceDetailPage.notFoundTitle}</h2>
            <p className="text-sm text-slate-500 mb-6">
              {t.serviceDetailPage.notFoundDesc}
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A1E3F] text-white text-xs font-bold hover:bg-[#16325C]"
            >
              <span>{t.serviceDetailPage.exploreAll}</span>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  const hiOverride = isHindi ? servicesHi.services[rawService.slug] : null;
  const service = hiOverride ? { ...rawService, ...hiOverride } : rawService;
  const isComingSoon = Boolean(rawService.comingSoon || service.comingSoon);

  const preBookUrl = `/pre-book?specialty=${encodeURIComponent(rawService.preBookValue || rawService.title)}`;
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
    `Hello Nirvaya Eyecare, I would like to enquire about ${rawService.title}.`
  )}`;

  const relatedServices = ALL_SERVICES.filter((s) => s.slug !== rawService.slug)
    .slice(0, 3)
    .map((rel) => {
      if (!isHindi) return rel;
      const relHi = servicesHi.services[rel.slug];
      return relHi ? { ...rel, ...relHi } : rel;
    });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#061226] text-white border-b border-slate-800 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#DFBF64]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <Link href="/" className="hover:text-[#DFBF64] transition-colors">
              {t.common.home}
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#DFBF64] transition-colors">
              {t.serviceDetailPage.breadcrumb}
            </Link>
            <span>/</span>
            <span className="text-[#DFBF64] truncate max-w-[200px] sm:max-w-none">
              {service.shortTitle || service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              {/* Category & Badge */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{service.category}</span>
                </span>
                {service.secondaryLabel && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#C59B27] text-white shadow-xs">
                    {service.secondaryLabel}
                  </span>
                )}
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15">
                  {service.badge}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                {service.title}
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl">
                {service.heroLead || service.overview}
              </p>

              {/* Primary Call to Actions */}
              {isComingSoon && (
                <div className="p-3.5 rounded-xl bg-amber-500/15 border border-[#DFBF64]/50 text-xs sm:text-sm text-amber-100 leading-relaxed max-w-2xl">
                  <strong className="text-[#DFBF64]">
                    {isHindi ? 'जल्द आ रहा है (आगामी चरण): ' : 'Coming Soon (Later Phase Service): '}
                  </strong>
                  {service.comingSoonMessage ||
                    (isHindi
                      ? 'यह सेवा हमारे अगले चरण में शुरू होगी और फिलहाल लॉन्च पर बुकिंग के लिए उपलब्ध नहीं है।'
                      : 'This service is planned for a later phase and is not open for booking yet.')}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3.5 relative z-20">
                {isComingSoon ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-700/80 text-slate-300 border border-slate-500/60 font-bold text-sm cursor-not-allowed"
                  >
                    <Clock className="w-4 h-4 text-[#DFBF64]" />
                    <span>{service.preBookButtonText || (isHindi ? 'जल्द आ रहा है — बुकिंग बंद' : 'Coming Soon — Booking Not Open')}</span>
                  </button>
                ) : (
                  <Link
                    href={preBookUrl}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{service.preBookButtonText || `${t.common.preBookSlot} — ${service.shortTitle || service.title}`}</span>
                  </Link>
                )}

                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-sm border border-white/20 transition-all cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#DFBF64]" />
                  <span>{t.serviceDetailPage.callOpd} {CLINIC_INFO.phone}</span>
                </a>

                {!isComingSoon && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.serviceDetailPage.whatsappEnquire}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Quick Clinical Snapshot Column */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-white space-y-4 shadow-xl">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10 text-xs font-bold uppercase tracking-wider text-[#DFBF64]">
                <Activity className="w-4 h-4" />
                <span>{t.serviceDetailPage.overviewHeading}</span>
              </div>

              <div className="space-y-3.5 text-xs">
                {service.quickStats &&
                  service.quickStats.map((stat, i) => (
                    <div key={i} className="flex items-start justify-between gap-3 border-b border-white/5 pb-2.5">
                      <span className="text-slate-400 font-medium">{stat.label}</span>
                      <span className="font-bold text-white text-right">{stat.value}</span>
                    </div>
                  ))}

                <div className="flex items-start justify-between gap-3 pt-1">
                  <span className="text-slate-400 font-medium">{t.serviceDetailPage.consultantLabel}</span>
                  <span className="font-bold text-[#DFBF64] text-right">{t.finalCTA.trust1}</span>
                </div>
              </div>

              <div className="pt-2 relative z-20">
                {isComingSoon ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-2.5 px-4 rounded-lg bg-slate-700 text-slate-300 font-bold text-xs text-center block cursor-not-allowed border border-slate-600"
                  >
                    {isHindi ? 'जल्द आ रहा है (बुकिंग बंद)' : 'Coming Soon (Booking Not Open)'}
                  </button>
                ) : (
                  <Link
                    href={preBookUrl}
                    className="w-full py-2.5 px-4 rounded-lg bg-white text-[#0A1E3F] font-bold text-xs text-center block hover:bg-slate-100 transition-colors shadow-xs cursor-pointer"
                  >
                    {t.serviceDetailPage.scheduleInitialBtn}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Main Content Body */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Main Column: In-depth Clinical Content */}
            <div className="lg:col-span-8 space-y-10">
              {/* Emergency Warning Callout Box (if applicable) */}
              {service.emergencySigns && (
                <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300/80 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-700" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="text-base sm:text-lg font-heading font-bold text-[#0A1E3F]">
                        {service.emergencySigns.title}
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {service.emergencySigns.signs.map((sign, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold mt-0.5">•</span>
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                      {service.emergencySigns.note && (
                        <p className="text-xs text-amber-900 font-medium pt-2 border-t border-amber-200/80 italic">
                          {service.emergencySigns.note}
                        </p>
                      )}
                      <div className="pt-2">
                        <a
                          href={`tel:${CLINIC_INFO.phoneRaw}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-950 underline underline-offset-4 cursor-pointer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{t.serviceDetailPage.emergencyDeskPrefix} {CLINIC_INFO.phone}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* What is this Condition / Procedure? */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C59B27]">
                  <Stethoscope className="w-4 h-4" />
                  <span>{t.serviceDetailPage.understandingEyebrow}</span>
                </div>
                <h2 className="text-2xl font-heading font-bold text-[#0A1E3F]">
                  {t.serviceDetailPage.understandingPrefix} {service.shortTitle || service.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {service.overview}
                </p>
              </div>

              {/* Specific Conditions Treated */}
              {service.indications && service.indications.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-heading font-bold text-[#0A1E3F]">
                        {t.serviceDetailPage.conditionsHeading}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        {t.serviceDetailPage.conditionsSub}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.indications.map((ind, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs hover:border-[#C59B27]/50 hover:shadow-md transition-all space-y-2 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start gap-2 mb-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <h3 className="text-sm font-bold text-[#0A1E3F] leading-snug">
                              {ind.title}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed pl-6">
                            {ind.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step-by-Step Clinical & Diagnostic Protocol */}
              {service.clinicalWorkflow && service.clinicalWorkflow.length > 0 && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C59B27] mb-1">
                      <Activity className="w-4 h-4" />
                      <span>{t.serviceDetailPage.patientExperienceEyebrow}</span>
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-[#0A1E3F]">
                      {t.serviceDetailPage.workflowHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      {t.serviceDetailPage.workflowSub}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {service.clinicalWorkflow.map((step, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#0A1E3F] text-[#DFBF64] font-bold text-xs flex items-center justify-center shrink-0 shadow-sm border border-[#C59B27]/40">
                          {step.step || `0${i + 1}`}
                        </div>
                        <div className="flex-1 space-y-1">
                          <h3 className="text-sm font-bold text-[#0A1E3F]">
                            {step.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Who Needs This Evaluation? / Candidacy Checklist */}
              {service.whoShouldGetChecked && service.whoShouldGetChecked.length > 0 && (
                <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
                    <UserCheck className="w-4 h-4 text-[#C59B27]" />
                    <span>{t.serviceDetailPage.riskGroupsEyebrow}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0A1E3F]">
                    {t.serviceDetailPage.whoHeading} {service.shortTitle || service.title}{isHindi ? '' : '?'}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.whoShouldGetChecked.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Frequently Asked Questions */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C59B27]">
                    <HelpCircle className="w-4 h-4" />
                    <span>{t.serviceDetailPage.patientQueriesEyebrow}</span>
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-[#0A1E3F]">
                    {t.serviceDetailPage.faqHeading}
                  </h2>

                  <div className="space-y-3">
                    {service.faqs.map((faq, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs space-y-2"
                      >
                        <h3 className="text-sm font-bold text-[#0A1E3F] flex items-start gap-2">
                          <span className="text-[#C59B27] font-extrabold">{isHindi ? 'प्र.' : 'Q.'}</span>
                          <span>{faq.q}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-5">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Conversion Banner */}
              <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#061226] via-[#0A1E3F] to-[#122B55] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#DFBF64]/40">
                <div className="space-y-1.5 text-center sm:text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#DFBF64]">
                    {t.serviceDetailPage.bannerEyebrow}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                    {t.serviceDetailPage.bannerTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
                    {t.serviceDetailPage.bannerDesc}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  {isComingSoon ? (
                    <button
                      type="button"
                      disabled
                      className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-slate-700 text-slate-300 border border-slate-500 font-bold text-xs sm:text-sm cursor-not-allowed whitespace-nowrap"
                    >
                      <span>{service.preBookButtonText || (isHindi ? 'जल्द आ रहा है — बुकिंग बंद' : 'Coming Soon — Booking Not Open')}</span>
                    </button>
                  ) : (
                    <Link
                      href={preBookUrl}
                      className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>{service.preBookButtonText || `${t.common.preBookSlot} — ${service.shortTitle || service.title}`}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: Doctor Card & Quick Booking Action */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
              {/* Doctor Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/dr-sandhya-gaur-portrait.jpg"
                      alt={t.clinic.medicalDirector}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0A1E3F]">
                      {t.clinic.medicalDirector}
                    </h3>
                    <p className="text-xs text-[#C59B27] font-semibold">
                      {t.doctor.designation}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                      {t.clinic.qualifications}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {t.serviceDetailPage.sidebarDoctorDesc}
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  {isComingSoon ? (
                    <button
                      type="button"
                      disabled
                      className="w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-500 border border-slate-200 font-bold text-xs text-center block cursor-not-allowed"
                    >
                      {service.preBookButtonText || (isHindi ? 'जल्द आ रहा है — बुकिंग बंद' : 'Coming Soon — Booking Not Open')}
                    </button>
                  ) : (
                    <Link
                      href={preBookUrl}
                      className="w-full py-3 px-4 rounded-xl bg-[#0A1E3F] hover:bg-[#16325C] text-white font-bold text-xs text-center block transition-all shadow-sm cursor-pointer"
                    >
                      {service.preBookButtonText || `${t.common.preBookSlot} — ${service.shortTitle || service.title}`}
                    </Link>
                  )}

                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs text-center block transition-colors cursor-pointer"
                  >
                    {t.serviceDetailPage.sidebarCall} {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Clinic Timings & Location Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
                  <Clock className="w-4 h-4 text-[#C59B27]" />
                  <span>{t.serviceDetailPage.clinicDetailsTitle}</span>
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">{t.clinic.timings.weekdays}</p>
                  <p className="text-slate-500">{t.clinic.fullAddress}</p>
                </div>
              </div>

              {/* Related Sub-Specialties */}
              {relatedServices.length > 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
                    {t.serviceDetailPage.relatedHeading}
                  </h4>
                  <div className="space-y-2.5">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="p-3 rounded-xl border border-slate-100 hover:border-[#C59B27]/40 hover:bg-slate-50 transition-all block group cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#0A1E3F] group-hover:text-[#C59B27] transition-colors">
                          <span>{rel.shortTitle || rel.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 block">
                          {rel.badge} • {rel.category}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
