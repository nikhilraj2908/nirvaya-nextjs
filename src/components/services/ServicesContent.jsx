'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import SafeLink from '@/components/common/SafeLink';
import Container from '@/components/common/Container';
import { SPECIALTIES, CLINIC_INFO } from '@/data/siteData';
import {
  ShieldCheck,
  Calendar,
  Phone,
  ArrowRight,
  Search,
  SlidersHorizontal,
  MessageCircle
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import servicesHi from '@/locales/services_hi.json';

export default function ServicesContent() {
  const { isHindi, t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Retina & Vitreous',
    'Cornea & Refractive Surgery',
    'Cataract & Glaucoma',
    'Pediatric & General Eye Care',
    'Uveitis & Ocular Inflammation'
  ];

  const filtered = SPECIALTIES.filter((spec) => {
    const matchesCategory =
      selectedFilter === 'All' ||
      spec.category.toLowerCase() === selectedFilter.toLowerCase();

    const hiOverride = isHindi ? servicesHi.specialties[spec.id] : null;
    const displaySpec = hiOverride ? { ...spec, ...hiOverride } : spec;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      displaySpec.title.toLowerCase().includes(query) ||
      spec.title.toLowerCase().includes(query) ||
      (displaySpec.shortDescription && displaySpec.shortDescription.toLowerCase().includes(query)) ||
      (displaySpec.symptoms && displaySpec.symptoms.some((s) => s.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Header Banner */}
      <section className="relative py-12 lg:py-16 bg-[#061226] text-white border-b border-slate-800">
        <Container>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5 font-medium">
            <SafeLink href="/" className="hover:text-[#DFBF64] transition-colors">
              {t.common.home}
            </SafeLink>
            <span>/</span>
            <span className="text-[#DFBF64]">{t.servicesPage.breadcrumb}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t.servicesPage.badgePrefix} ({SPECIALTIES.length} {t.servicesPage.badgeSuffix})</span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {t.servicesPage.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                {t.servicesPage.heroLeadPrefix}{' '}
                <span className="text-[#DFBF64] font-medium">
                  {t.clinic.medicalDirector} ({isHindi ? 'MD AIIMS नई दिल्ली' : 'MD AIIMS New Delhi'})
                </span>{' '}
                {t.servicesPage.heroLeadSuffix}
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <SafeLink
                href="/pre-book"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.servicesPage.ctaBook}</span>
              </SafeLink>
              <SafeLink
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-xs sm:text-sm border border-white/20 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-[#DFBF64]" />
                <span>{CLINIC_INFO.phone}</span>
              </SafeLink>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Interactive Directory Grid */}
      <section className="py-10 sm:py-14">
        <Container>
          {/* Controls Bar: Category Chips + Search Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 pb-1 md:pb-0">
              {categories.map((cat) => {
                const count =
                  cat === 'All'
                    ? SPECIALTIES.length
                    : SPECIALTIES.filter((s) => s.category.toLowerCase() === cat.toLowerCase()).length;
                const displayCat = isHindi ? (servicesHi.categories[cat] || cat) : cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      selectedFilter === cat
                        ? 'bg-[#0A1E3F] text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span>{displayCat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        selectedFilter === cat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder={t.servicesPage.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 text-xs border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#C59B27] focus:bg-white text-slate-800 placeholder-slate-400 transition-all"
              />
            </div>
          </div>

          {/* Results Counter if searching */}
          {searchQuery && (
            <div className="mb-4 text-xs text-slate-500 font-medium flex items-center justify-between">
              <span>
                {t.servicesPage.foundPrefix} {filtered.length} {filtered.length === 1 ? t.servicesPage.specialtySingular : t.servicesPage.specialtyPlural} {t.servicesPage.matchingLabel} &quot;{searchQuery}&quot;
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[#C59B27] hover:underline font-bold"
              >
                {t.servicesPage.clearSearch}
              </button>
            </div>
          )}

          {/* Grid Layout: Clean, Prestigious Medical Cards */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 p-8 max-w-md mx-auto">
              <SlidersHorizontal className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-[#0A1E3F]">{t.servicesPage.emptyTitle}</h3>
              <p className="text-xs text-slate-500 mt-1">{t.servicesPage.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-[#0A1E3F] text-white text-xs font-bold rounded-lg hover:bg-[#16325C]"
              >
                {t.servicesPage.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filtered.map((rawSpec) => {
                const hiOverride = isHindi ? servicesHi.specialties[rawSpec.id] : null;
                const spec = hiOverride ? { ...rawSpec, ...hiOverride } : rawSpec;
                const serviceSlug = rawSpec.slug || rawSpec.id.replace('services-', '');
                const preBookUrl = `/pre-book?specialty=${encodeURIComponent(rawSpec.title)}`;
                const detailsUrl = `/services/${serviceSlug}`;

                return (
                  <div
                    key={rawSpec.id}
                    id={rawSpec.id}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-[#DFBF64]/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group scroll-mt-28"
                  >
                    <div>
                      {/* Clinical Image Header */}
                      <div className="relative h-48 w-full bg-slate-900 overflow-hidden shrink-0">
                        <Image
                          src={spec.image || '/images/specialties/vitreoretinal-surgery.jpg'}
                          alt={spec.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061226]/75 via-[#061226]/20 to-transparent pointer-events-none" />

                        {/* Floating Top Badges */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#061226]/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                            {spec.category}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-xs ${
                              rawSpec.comingSoon
                                ? 'bg-slate-800 text-[#DFBF64] border border-[#DFBF64]/50'
                                : 'text-white bg-[#C59B27]'
                            }`}
                          >
                            {spec.secondaryLabel || spec.badge}
                          </span>
                        </div>
                      </div>

                      {/* Card Content Body */}
                      <div className="p-5 sm:p-6 space-y-3.5">
                        {/* Title */}
                        <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] group-hover:text-[#C59B27] transition-colors leading-snug">
                          {spec.title}
                        </h3>

                        {/* Description */}
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal line-clamp-3">
                          {spec.shortDescription || spec.description}
                        </p>

                        {/* Common Signs & Indications */}
                        {spec.symptoms && spec.symptoms.length > 0 && (
                          <div className="pt-3 border-t border-slate-100 space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                              {t.servicesPage.indicationsLabel}
                            </span>
                            <div className="space-y-1.5">
                              {spec.symptoms.slice(0, 3).map((symp, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] shrink-0" />
                                  <span className="truncate">{symp}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Footer: Coming Soon Disabled State vs Pre-book */}
                    <div className="p-5 sm:p-6 pt-0 mt-auto">
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        {rawSpec.comingSoon ? (
                          <span
                            aria-disabled="true"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-500 border border-slate-200 text-xs font-bold cursor-not-allowed select-none"
                          >
                            <span>{isHindi ? 'जल्द आ रहा है' : 'Coming Soon'}</span>
                          </span>
                        ) : (
                          <SafeLink
                            href={preBookUrl}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A1E3F] hover:bg-[#16325C] text-white text-xs font-bold transition-all shadow-xs"
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#DFBF64]" />
                            <span>{t.servicesPage.preBookBtn}</span>
                          </SafeLink>
                        )}

                        <div className="flex items-center gap-3">
                          {!rawSpec.comingSoon && (
                            <SafeLink
                              href={`https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
                                `Hello Nirvaya Eyecare, I would like to enquire about ${rawSpec.title}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Enquire about ${spec.title} on WhatsApp`}
                              className="text-slate-400 hover:text-emerald-600 transition-colors p-1"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </SafeLink>
                          )}

                          <SafeLink
                            href={detailsUrl}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0A1E3F] hover:text-[#C59B27] transition-colors group/link"
                          >
                            <span>{t.servicesPage.detailsBtn}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C59B27] group-hover/link:translate-x-0.5 transition-transform" />
                          </SafeLink>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
