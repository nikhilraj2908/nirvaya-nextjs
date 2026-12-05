'use client';

import React from 'react';
import SafeLink from '@/components/common/SafeLink';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import { CLINIC_INFO } from '@/data/siteData';
import { useLanguage } from '@/context/LanguageContext';
import {
  ShieldCheck,
  Award,
  Heart,
  Calendar,
  CheckCircle2,
  Microscope,
  MapPin,
  ArrowRight,
  Phone
} from 'lucide-react';

const pillarIcons = [ShieldCheck, Award, Microscope, Heart];

export default function AboutContent() {
  const { t } = useLanguage();
  const a = t.aboutPage;

  return (
    <div className="min-h-screen bg-white">
      {/* Page Hero Header */}
      <section className="relative py-16 lg:py-24 bg-[#061226] text-white overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#061226] via-[#0A1E3F] to-[#061226] opacity-90" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#DFBF64]/10 blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <SafeLink href="/" className="hover:text-[#DFBF64] transition-colors">
              {t.common.home}
            </SafeLink>
            <span>/</span>
            <span className="text-[#DFBF64]">{a.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{a.badge}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {a.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {a.subtitle}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <SafeLink
                href="/pre-book"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{a.ctaConsult}</span>
              </SafeLink>
              <SafeLink
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-sm border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4 text-[#DFBF64]" />
                <span>{CLINIC_INFO.phone}</span>
              </SafeLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Founder Story & Clinical Philosophy */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                align="left"
                eyebrow={a.storyEyebrow}
                title={a.storyTitle}
                description={a.storyDesc}
                className="mb-0 max-w-3xl"
              />

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>{a.storyP1}</p>
                <p>
                  <strong className="text-[#0A1E3F]">{t.clinic.name}</strong> {a.storyP2Prefix}{' '}
                  <strong className="text-[#0A1E3F]">
                    {t.clinic.medicalDirector} ({t.clinic.qualifications})
                  </strong>{' '}
                  {a.storyP2Suffix}
                </p>
                <p>{a.storyP3}</p>
              </div>

              {/* Key Highlights list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {a.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: Clinical Director Spotlight */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-gradient-to-b from-[#0A1E3F] to-[#061226] text-white p-8 sm:p-10 shadow-xl border border-slate-700/80 overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#DFBF64]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C59B27]/25 text-[#DFBF64] border border-[#C59B27]/40">
                    <Award className="w-3.5 h-3.5" />
                    <span>{a.cardBadge}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#C59B27] to-[#DFBF64] p-0.5 shadow-lg shrink-0 overflow-hidden">
                      <img
                        src="/assets/dr-sandhya-gaur-portrait.jpg"
                        alt={t.clinic.medicalDirector}
                        className="w-full h-full object-cover object-top rounded-[14px]"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {t.clinic.medicalDirector}
                      </h3>
                      <p className="text-xs text-[#DFBF64] font-medium mt-1 leading-snug">
                        MD (AIIMS New Delhi) • DNB • FVRS • (FAICO Retina Gold Medalist)
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {a.cardRole}
                      </p>
                    </div>
                  </div>

                  <blockquote className="border-l-2 border-[#C59B27] pl-4 text-xs sm:text-sm italic text-slate-300 leading-relaxed">
                    &ldquo;{a.cardQuote}&rdquo;
                  </blockquote>

                  <div className="pt-4 border-t border-slate-700 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>{a.cardSpecLabel}</span>
                      <strong className="text-white">{a.cardSpecVal}</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>{a.cardPapersLabel}</span>
                      <strong className="text-[#DFBF64]">{a.cardPapersVal}</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>{a.cardFocusLabel}</span>
                      <strong className="text-white">{a.cardFocusVal}</strong>
                    </div>
                  </div>

                  <div className="pt-2">
                    <SafeLink
                      href="/doctors"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#DFBF64] hover:text-white transition-colors"
                    >
                      <span>{a.cardProfileLink}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </SafeLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Core Pillars Grid */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={a.pillarsEyebrow}
            title={a.pillarsTitle}
            description={a.pillarsDesc}
            className="mb-12 max-w-3xl"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {a.pillars.map((p, idx) => {
              const Icon = pillarIcons[idx] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-[#DFBF64]/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0A1E3F]/5 text-[#C59B27] border border-[#C59B27]/20 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0A1E3F] mb-2 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Journey & Milestones */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={a.milestonesEyebrow}
            title={a.milestonesTitle}
            description={a.milestonesDesc}
            className="mb-12 max-w-3xl"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {a.milestones.map((m, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C59B27] bg-[#FDF9EE] px-2.5 py-1 rounded border border-[#C59B27]/30 inline-block mb-3">
                  {m.year}
                </span>
                <h4 className="font-heading text-base font-bold text-[#0A1E3F] mb-2">
                  {m.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-[#0A1E3F] text-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#DFBF64]">
                {a.ctaEyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {a.ctaTitle}
              </h2>
              <p className="text-sm text-slate-300">
                {a.ctaDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <SafeLink
                href="/pre-book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.common.preBookSlot}</span>
              </SafeLink>
              <SafeLink
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-sm border border-white/20 transition-all cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#DFBF64]" />
                <span>{a.ctaFindClinic}</span>
              </SafeLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
