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
  GraduationCap,
  Calendar,
  CheckCircle2,
  Microscope,
  MapPin,
  ArrowRight,
  Phone,
  Glasses,
  Pill,
  Building2,
  Users,
  Stethoscope,
  Eye,
  HeartHandshake,
  Activity
} from 'lucide-react';

const pedigreeIcons = [GraduationCap, Eye];
const facilityIcons = [Microscope, Glasses, Pill, Building2];
const teamIcons = [Eye, Stethoscope, Activity, HeartHandshake, Users];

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
                <p>{a.storyP2}</p>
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

            {/* Right Card: Lead Specialist Spotlight */}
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
                        alt={a.cardName || t.clinic.medicalDirector}
                        className="w-full h-full object-cover object-top rounded-[14px]"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {a.cardName || t.clinic.medicalDirector}
                      </h3>
                      <p className="text-xs text-[#DFBF64] font-medium mt-1 leading-snug">
                        {a.cardQualifications || t.clinic.qualifications}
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

      {/* Founder's Double Pedigree */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={a.pedigreeEyebrow}
            title={a.pedigreeTitle}
            description={a.pedigreeDesc}
            className="mb-12 max-w-3xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {(a.pedigreeCards || []).map((card, idx) => {
              const Icon = pedigreeIcons[idx] || GraduationCap;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 hover:border-[#DFBF64]/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0A1E3F]/5 text-[#C59B27] border border-[#C59B27]/20 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A1E3F] mb-3 leading-snug">
                      {card.institution}{' '}
                      <span className="text-[#C59B27] font-semibold">· {card.tag}</span>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="text-[#0A1E3F] font-semibold">{card.takeawayLabel}</strong>{' '}
                    {card.takeawayText}
                  </div>
                </div>
              );
            })}
          </div>

          {a.pedigreeLink && (
            <div className="mt-8">
              <SafeLink
                href="/doctors"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1E3F] hover:text-[#C59B27] transition-colors"
              >
                <span>{a.pedigreeLink}</span>
                <ArrowRight className="w-4 h-4 text-[#C59B27]" />
              </SafeLink>
            </div>
          )}
        </Container>
      </section>

      {/* Institutional Care Beyond Retina: Diagnostics, Optical & Pharmacy */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={a.facilitiesEyebrow}
            title={a.facilitiesTitle}
            description={a.facilitiesDesc}
            className="mb-12 max-w-3xl"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(a.facilities || []).map((item, idx) => {
              const Icon = facilityIcons[idx] || Building2;
              return (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/80 hover:border-[#C59B27]/60 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-[#8C6D1F] border border-[#C59B27]/30">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#0A1E3F] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Our Multidisciplinary Team */}
      <section className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
        <Container>
          <SectionHeading
            align="left"
            eyebrow={a.teamEyebrow}
            title={a.teamTitle}
            description={a.teamDesc}
            className="mb-10 max-w-3xl"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(a.teamRoles || []).map((role, idx) => {
              const Icon = teamIcons[idx] || Users;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-[#0A1E3F]/30 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0A1E3F]/5 text-[#0A1E3F] border border-slate-200 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#C59B27]" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {role.badge}
                      </span>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">
                      {role.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {role.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {a.teamLeadNote && (
            <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#0A1E3F] text-slate-200 text-xs sm:text-sm flex items-center gap-3 border border-slate-800">
              <ShieldCheck className="w-5 h-5 text-[#DFBF64] shrink-0" />
              <span>{a.teamLeadNote}</span>
            </div>
          )}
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
