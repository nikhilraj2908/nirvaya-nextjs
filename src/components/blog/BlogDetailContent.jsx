'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import SafeLink from '@/components/common/SafeLink';
import {
  Clock,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Share2,
  Check,
  Tag,
  Phone,
  ShieldCheck,
  BookOpen,
  MessageSquare,
  Activity,
  AlertTriangle
} from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { CLINIC_INFO } from '@/data/siteData';
import localBlogs from '@/data/blogs.json';
import { useLanguage } from '@/context/LanguageContext';
import blogsHi from '@/locales/blogs_hi.json';

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function BlogDetailContent({ blog: rawBlog }) {
  const { isHindi, t } = useLanguage();
  const ap = t.articlesPage;
  const [copied, setCopied] = useState(false);

  const blog = useMemo(() => {
    if (!rawBlog) return null;
    if (!isHindi || !rawBlog.slug || !blogsHi.articles?.[rawBlog.slug]) {
      return rawBlog;
    }
    const hiArticle = blogsHi.articles[rawBlog.slug];
    return {
      ...rawBlog,
      title: hiArticle.title || rawBlog.title,
      category: hiArticle.category || blogsHi.categories?.[rawBlog.category] || rawBlog.category,
      excerpt: hiArticle.excerpt || rawBlog.excerpt,
      body: hiArticle.body || rawBlog.body
    };
  }, [rawBlog, isHindi]);

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSocialShare = (platform) => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(blog?.title || 'Nirvaya Eyecare Article');

    const urls = {
      whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`
    };

    if (urls[platform]) {
      window.open(urls[platform], '_blank', 'noopener,noreferrer,width=720,height=600');
    }
  };

  // Dynamically extract headings for "On this page" TOC and inject scroll-mt-28 ids
  const blogBody = blog?.body || '';
  const { processedBody, headings } = useMemo(() => {
    if (!blogBody) return { processedBody: '', headings: [] };
    const hList = [];
    const processed = blogBody.replace(
      /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
      (match, levelStr, attrs, innerText) => {
        const level = parseInt(levelStr, 10);
        const cleanText = innerText.replace(/<[^>]+>/g, '').trim();
        const existingIdMatch = attrs.match(/\bid="([^"]*)"/i);
        const id =
          (existingIdMatch && existingIdMatch[1]) ||
          slugify(cleanText) ||
          `section-${hList.length + 1}`;
        hList.push({ id, text: cleanText, level });

        const cleanId = id;
        const existingClassMatch = attrs.match(/\bclass="([^"]*)"/i);
        let newAttrs = attrs.replace(/\bid="[^"]*"/gi, '').trim();
        if (existingClassMatch) {
          const combinedClass = `scroll-mt-28 ${existingClassMatch[1]}`.trim();
          newAttrs = newAttrs.replace(/\bclass="[^"]*"/i, `class="${combinedClass}"`);
        } else {
          newAttrs = `class="scroll-mt-28" ${newAttrs}`.trim();
        }
        return `<h${levelStr} id="${cleanId}" ${newAttrs}>${innerText}</h${levelStr}>`;
      }
    );
    return { processedBody: processed, headings: hList };
  }, [blogBody]);

  const relatedArticles = useMemo(() => {
    if (!rawBlog) return [];
    return localBlogs
      .filter((b) => b.slug !== rawBlog.slug)
      .slice(0, 3)
      .map((rel) => {
        if (!isHindi || !rel.slug || !blogsHi.articles?.[rel.slug]) {
          return rel;
        }
        const hiRel = blogsHi.articles[rel.slug];
        return {
          ...rel,
          title: hiRel.title || rel.title,
          category: hiRel.category || blogsHi.categories?.[rel.category] || rel.category,
          excerpt: hiRel.excerpt || rel.excerpt
        };
      });
  }, [rawBlog, isHindi]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-28 text-center">
        <Container>
          <div className="max-w-md mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-[#0A1E3F] mb-2 font-heading">{ap.notFoundTitle}</h2>
            <p className="text-sm text-slate-500 mb-6">
              {ap.notFoundDesc}
            </p>
            <SafeLink
              href="/article"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1E3F] text-white text-xs font-bold hover:bg-[#16325C] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ap.backToAll}</span>
            </SafeLink>
          </div>
        </Container>
      </div>
    );
  }

  const prebookUrl = `/pre-book?specialty=${encodeURIComponent(rawBlog?.category || 'general')}`;
  const formattedDate = blog.publishedAt
    ? new Date(blog.publishedAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : ap.recentDate;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 1. Elevated Split Hero Header (Inspired by Aarambh armsconsulting.in) */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#061226] text-white">
        <Container>
          <div className="py-10 sm:py-14 md:py-16">
            {/* Back to all articles link */}
            <SafeLink
              href="/article"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#DFBF64] transition-colors hover:text-white mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{ap.backToAll}</span>
            </SafeLink>

            {/* Split Hero Grid: Left Content / Right Featured Image Card */}
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                {/* Meta Chips */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-medium bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    <Calendar className="h-3.5 w-3.5 text-[#DFBF64]" />
                    {formattedDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    <Clock className="h-3.5 w-3.5 text-[#DFBF64]" />
                    {blog.readingMinutes || 5} {ap.minRead}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {ap.medicallyVerified}
                  </span>
                </div>

                {/* Category Badge */}
                {blog.category && (
                  <div className="mb-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#DFBF64]">
                      {blog.category}
                    </span>
                  </div>
                )}

                {/* Large Impact Title */}
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] text-white tracking-tight">
                  {blog.title}
                </h1>

                {/* Subtitle / Excerpt */}
                {blog.excerpt && (
                  <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300 font-normal">
                    {blog.excerpt}
                  </p>
                )}

                {/* Author Information Strip in Hero */}
                <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-800">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-md">
                    <Image
                      src="/assets/dr-sandhya-gaur-portrait.jpg"
                      alt={t.clinic.medicalDirector}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">
                        {isHindi ? t.clinic.medicalDirector : (blog.author || t.clinic.medicalDirector)}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C59B27]/20 text-[#DFBF64] font-semibold border border-[#C59B27]/30">
                        MD AIIMS
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {ap.heroRole}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Featured Image Card with Soft Ambient Glow */}
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-[#C59B27]/15 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-900 shadow-2xl aspect-[16/10] group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={blog.coverImage || '/images/specialties/vitreoretinal-surgery.jpg'}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061226]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#C59B27] text-white shadow-md">
                      {blog.category}
                    </span>
                    <span className="text-xs text-white/90 font-medium bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      {t.clinic.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Two-Column Editorial Layout (Left Scrolls, Right Fixed/Sticky) */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Article Content (8 cols, scrolls naturally) */}
            <main className="lg:col-span-8 space-y-8 min-w-0">
              {/* Main Article Content Card */}
              <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200/90 shadow-2xs">
                <article
                  className="article-content prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ __html: processedBody }}
                />
              </div>

                {/* Consultation Banner for Direct Appointment Booking */}
                <div className="mt-12 bg-[#0A1E3F] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#DFBF64]">
                      {ap.clinicalConsultation}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white">
                      {ap.haveQuestionsTitle}
                    </h3>
                    <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                      {ap.haveQuestionsDesc}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                    <Button
                      variant="gold"
                      size="md"
                      href={prebookUrl}
                      icon={ArrowRight}
                      iconPosition="right"
                      className="font-bold whitespace-nowrap"
                    >
                      {t.common.preBookSlot}
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      icon={Phone}
                      iconPosition="left"
                      className="bg-white/10 text-white border-white/30 hover:bg-white/20 whitespace-nowrap inline-flex items-center"
                    >
                      {ap.callHospital}
                    </Button>
                  </div>
                </div>

              {/* Tags Strip */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="p-4 bg-white rounded-2xl border border-slate-200/90 flex flex-wrap items-center gap-2 shadow-2xs">
                  <span className="text-xs font-bold text-slate-600 mr-1 flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>{ap.tagsLabel}</span>
                  </span>
                  {blog.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#0A1E3F]/5 text-[#0A1E3F] border border-[#0A1E3F]/10 hover:bg-[#0A1E3F]/10 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Social Share Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                <span className="text-xs font-bold text-slate-700">{ap.shareLabel}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Share on WhatsApp"
                    onClick={() => handleSocialShare('whatsapp')}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Share on LinkedIn"
                    onClick={() => handleSocialShare('linkedin')}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Share on Twitter"
                    onClick={() => handleSocialShare('twitter')}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 border border-slate-200 hover:bg-[#0A1E3F] hover:text-white transition-colors cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Copy article link"
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-slate-700 border border-slate-200 hover:border-[#C59B27] text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Share2 className="h-3.5 w-3.5 text-[#C59B27]" />
                    )}
                    <span>{copied ? ap.copied : ap.copyLink}</span>
                  </button>
                </div>
              </div>

              {/* Author Profile Box */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs">
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-md">
                    <Image
                      src="/assets/dr-sandhya-gaur-portrait.jpg"
                      alt={t.clinic.medicalDirector}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C59B27]">
                      {ap.aboutSurgeon}
                    </span>
                    <h3 className="mt-1 text-xl font-heading font-extrabold text-[#0A1E3F]">
                      {t.clinic.medicalDirector}{' '}
                      <span className="text-sm font-normal text-slate-500">
                        ({t.clinic.qualifications})
                      </span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-3xl">
                      {ap.surgeonBio}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Button
                        variant="gold"
                        size="sm"
                        href={prebookUrl}
                        icon={ArrowRight}
                        iconPosition="right"
                        className="font-bold text-xs"
                      >
                        {t.common.preBookConsultation}
                      </Button>
                      <SafeLink
                        href="/about"
                        className="text-xs font-semibold text-[#0A1E3F] hover:text-[#C59B27] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{ap.readCredentials}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </SafeLink>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* Right Column: Sticky Hospital & Surgeon Sidebar (4 cols, fixed on scroll) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* 1. "On this page" TOC widget */}
              {headings.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-[#C59B27]" />
                    <h2 className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider">
                      {ap.onThisPage}
                    </h2>
                  </div>
                  <div className="h-0.5 w-8 bg-[#C59B27] rounded-full mb-4" />
                  <nav>
                    <ul className="space-y-2.5 text-xs">
                      {headings.map((h, idx) => (
                        <li key={`${h.id}-${idx}`} className={h.level === 3 ? 'pl-3.5' : ''}>
                          <a
                            href={`#${h.id}`}
                            className="group flex items-start gap-2.5 text-slate-600 hover:text-[#0A1E3F] font-medium leading-snug transition-colors"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B27]/70 group-hover:bg-[#C59B27] transition-colors" />
                            <span className="line-clamp-2">{h.text}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              {/* 2. Doctor Profile Card (Merged from Old Right) */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs text-center sm:text-left">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-sm mx-auto sm:mx-0">
                    <Image
                      src="/assets/dr-sandhya-gaur-portrait.jpg"
                      alt={t.clinic.medicalDirector}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
                      {ap.consultingSurgeon}
                    </div>
                    <h3 className="text-base font-heading font-extrabold text-[#0A1E3F]">
                      {t.clinic.medicalDirector}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium">
                      {t.clinic.qualifications}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {ap.sidebarSurgeonBio}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <Button
                    variant="gold"
                    size="md"
                    href={prebookUrl}
                    className="w-full font-bold shadow-xs text-xs justify-center"
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    {t.common.preBookConsultation}
                  </Button>

                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
                      `${ap.whatsappInquiryPrefix} ${blog.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 rounded-md text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{ap.inquireWhatsapp}</span>
                  </a>
                </div>
              </div>

              {/* 3. Clinical Fact Sheet (Centre Key Details) */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
                <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#C59B27]" />
                  <span>{ap.factSheetTitle}</span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700 divide-y divide-slate-100">
                  <div className="flex justify-between items-center pt-2 first:pt-0">
                    <span className="text-slate-500">{ap.consultantRow}</span>
                    <span className="font-bold text-[#0A1E3F]">{ap.consultantShort}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">{ap.facilityRow}</span>
                    <span className="font-bold text-[#0A1E3F]">{ap.facilityVal}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">{ap.opdRow}</span>
                    <span className="font-bold text-[#0A1E3F]">{ap.opdVal}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">{ap.emergencyRow}</span>
                    <span className="font-bold text-emerald-700">{ap.emergencyVal}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">{ap.locationRow}</span>
                    <span className="font-bold text-[#0A1E3F]">{ap.locationVal}</span>
                  </div>
                </div>
              </div>

              {/* 4. Direct OPD Helpline (Call Hospital) */}
              <div className="bg-[#061226] text-white rounded-2xl p-5 shadow-2xs border border-slate-800">
                <div className="text-xs font-bold text-[#DFBF64] uppercase tracking-wider mb-2">
                  {ap.directHelpline}
                </div>
                <div className="text-base font-bold text-white mb-1">{ap.immediateQuestionsTitle}</div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {ap.immediateQuestionsDesc}
                </p>
                <div className="space-y-2">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="w-full py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors border border-white/20"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DFBF64]" />
                    <span>{t.common.call} {CLINIC_INFO.phone}</span>
                  </a>
                </div>
              </div>

              {/* 5. Related Clinical Guides (Sidebar List) */}
              {relatedArticles.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
                  <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3">
                    {ap.relatedGuides}
                  </div>
                  <div className="space-y-3">
                    {relatedArticles.map((rel, idx) => (
                      <SafeLink
                        key={idx}
                        href={`/article/${rel.slug}`}
                        className="group block p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all"
                      >
                        <div className="text-[11px] font-bold text-[#C59B27] mb-0.5">
                          {rel.category}
                        </div>
                        <h4 className="text-xs font-bold text-[#0A1E3F] group-hover:text-[#C59B27] transition-colors line-clamp-2 leading-snug">
                          {rel.title}
                        </h4>
                        <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{rel.readingMinutes || 5} {ap.minRead}</span>
                        </div>
                      </SafeLink>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>

      {/* 3. "Related Reading" Section (Styled exactly like armsconsulting.in) */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-slate-200/80 bg-slate-50/80 py-14 md:py-20 mt-8">
          <Container>
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B27]">
                    {ap.continueExploring}
                  </span>
                  <h2 className="mt-2 font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0A1E3F] tracking-tight">
                    {ap.relatedGuides}
                  </h2>
                </div>
                <SafeLink
                  href="/article"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1E3F] hover:text-[#C59B27] transition-colors group"
                >
                  <span>{ap.viewAllArticles}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </SafeLink>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <SafeLink
                    key={rel.slug}
                    href={`/article/${rel.slug}`}
                    className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C59B27]/40 flex flex-col"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={rel.coverImage || '/images/specialties/vitreoretinal-surgery.jpg'}
                        alt={rel.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0A1E3F] shadow-xs backdrop-blur-sm">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading text-base sm:text-lg font-bold text-[#0A1E3F] leading-snug transition-colors group-hover:text-[#C59B27]">
                          {rel.title}
                        </h3>
                        {rel.excerpt && (
                          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {rel.excerpt}
                          </p>
                        )}
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#C59B27]" />
                          {rel.readingMinutes || 5} {ap.minRead}
                        </span>
                        <span className="font-semibold text-[#0A1E3F] group-hover:text-[#C59B27] inline-flex items-center gap-1">
                          {ap.readGuide} <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </SafeLink>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
