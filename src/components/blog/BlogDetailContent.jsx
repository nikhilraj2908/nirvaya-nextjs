'use client';

import React, { useState } from 'react';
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
  UserCheck,
  MapPin,
  ChevronRight,
  Sparkles,
  BookOpen,
  MessageSquare,
  HelpCircle,
  Activity
} from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { CLINIC_INFO } from '@/data/siteData';
import localBlogs from '@/data/blogs.json';
import RefractiveSurgeryGuide from './RefractiveSurgeryGuide';

export default function BlogDetailContent({ blog }) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator
        .share({
          title: blog?.title,
          url: typeof window !== 'undefined' ? window.location.href : ''
        })
        .catch(() => {});
    } else if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-28 text-center">
        <Container>
          <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-[#0A1E3F] mb-2">Article Not Found</h2>
            <p className="text-sm text-slate-500 mb-6">
              The requested clinical article may have been relocated or updated.
            </p>
            <SafeLink
              href="/article"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A1E3F] text-white text-xs font-bold hover:bg-[#16325C]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Articles</span>
            </SafeLink>
          </div>
        </Container>
      </div>
    );
  }

  const isRefractiveSurgery =
    blog.slug === 'refractive-surgery-freedom-from-glasses-lasik-smile-icl';

  const relatedArticles = localBlogs
    .filter((b) => b.slug !== blog.slug)
    .slice(0, 3);

  const prebookUrl = isRefractiveSurgery
    ? '/pre-book?specialty=refractive-surgery'
    : `/pre-book?specialty=${encodeURIComponent(blog.category || 'general')}`;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Editorial Header */}
      <section className="bg-[#061226] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-800">
        <Container>
          <div className="max-w-6xl mx-auto">
            {/* Breadcrumb Navigation */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-6">
              <SafeLink href="/" className="hover:text-white transition-colors">
                Home
              </SafeLink>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <SafeLink href="/article" className="hover:text-white transition-colors">
                Articles
              </SafeLink>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[#DFBF64] font-semibold">{blog.category}</span>
            </div>

            {/* Meta Tags Bar */}
            <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
              <span className="px-3 py-1 rounded-full font-bold bg-[#C59B27] text-white shadow-2xs">
                {blog.category}
              </span>
              <span className="text-slate-300 flex items-center gap-1.5 font-medium bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                <Clock className="w-3.5 h-3.5 text-[#DFBF64]" />
                {blog.readingMinutes || 6} min read
              </span>
              <span className="text-slate-300 flex items-center gap-1.5 font-medium bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                <Calendar className="w-3.5 h-3.5 text-[#DFBF64]" />
                {blog.publishedAt
                  ? new Date(blog.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })
                  : 'Recent'}
              </span>
              <span className="text-emerald-400 flex items-center gap-1.5 font-bold bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                Medically Verified
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-heading font-extrabold text-white leading-tight mb-6 max-w-4xl">
              {blog.title}
            </h1>

            {/* Author & Verification Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-md">
                  <Image
                    src="/assets/dr-sandhya-gaur-portrait.jpg"
                    alt={blog.author || 'Dr. Sandhya Gaur'}
                    width={44}
                    height={44}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    <span>{blog.author || 'Dr. Sandhya Gaur'}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C59B27]/20 text-[#DFBF64] font-semibold border border-[#C59B27]/30">
                      MD AIIMS
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Senior Vitreoretinal Consultant & Eye Surgeon • Nirvaya Eyecare Bhopal
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="gold"
                  size="sm"
                  href={prebookUrl}
                  icon={ArrowRight}
                  iconPosition="right"
                  className="font-bold shadow-sm"
                >
                  Pre-book Consultation
                </Button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 transition-colors cursor-pointer border border-white/10"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5 text-[#DFBF64]" />
                  )}
                  <span>{copied ? 'Link Copied' : 'Share'}</span>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Two-Column Editorial Layout */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Article Content (8 cols) */}
            <main className="lg:col-span-8 space-y-8">
              {isRefractiveSurgery ? (
                /* Dedicated High-End Refractive Surgery Guide */
                <RefractiveSurgeryGuide />
              ) : (
                /* Universal Upgraded Editorial Article Container */
                <div className="space-y-8">
                  {/* Excerpt Lead Card */}
                  {blog.excerpt && (
                    <div className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200/90 shadow-2xs text-sm sm:text-base text-slate-700 leading-relaxed font-medium border-l-4 border-l-[#C59B27]">
                      {blog.excerpt}
                    </div>
                  )}

                  {/* Body Content with Styled Typography or Structured Q&A Cards */}
                  {((blog.body || '').includes('rounded-2xl bg-white') ||
                    (blog.body || '').includes('not-prose')) ? (
                    <div
                      className="space-y-6"
                      dangerouslySetInnerHTML={{ __html: blog.body || blog.content || '' }}
                    />
                  ) : (
                    <article
                      className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200/90 shadow-2xs prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-[#0A1E3F] prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:font-bold prose-h3:mt-8 prose-h3:mb-3 prose-h3:pb-2 prose-h3:border-b prose-h3:border-slate-100 prose-h4:text-lg prose-h4:font-bold prose-h4:text-[#0A1E3F] prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-li:my-1 prose-blockquote:border-l-4 prose-blockquote:border-l-[#C59B27] prose-blockquote:bg-amber-50/40 prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-strong:text-[#0A1E3F] prose-strong:font-bold"
                      dangerouslySetInnerHTML={{ __html: blog.body || blog.content || '' }}
                    />
                  )}

                  {/* Consultation Banner for Standard Articles */}
                  <div className="bg-[#0A1E3F] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                    <div className="space-y-1 text-center sm:text-left">
                      <div className="text-xs font-bold uppercase tracking-widest text-[#DFBF64]">
                        Clinical Consultation
                      </div>
                      <h3 className="text-xl font-heading font-bold text-white">
                        Have Questions Regarding Your Eyes?
                      </h3>
                      <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                        Consult directly with Dr. Sandhya Gaur at Nirvaya Eyecare Centre, Bhopal.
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
                        Pre-book Slot
                      </Button>
                      <Button
                        variant="secondary"
                        size="md"
                        href={`tel:${CLINIC_INFO.phoneRaw}`}
                        icon={Phone}
                        iconPosition="left"
                        className="bg-white/10 text-white border-white/30 hover:bg-white/20 whitespace-nowrap inline-flex items-center"
                      >
                        Call Hospital
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tags Strip */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="p-4 bg-white rounded-2xl border border-slate-200/90 flex flex-wrap items-center gap-2 shadow-2xs">
                  <Tag className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="text-xs font-bold text-slate-500 mr-2">Keywords:</span>
                  {blog.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </main>

            {/* Right Column: Sticky Hospital & Surgeon Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Doctor Profile Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs text-center sm:text-left">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0 shadow-sm mx-auto sm:mx-0">
                    <Image
                      src="/assets/dr-sandhya-gaur-portrait.jpg"
                      alt="Dr. Sandhya Gaur"
                      width={56}
                      height={56}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
                      Operating Surgeon
                    </div>
                    <h3 className="text-base font-heading font-extrabold text-[#0A1E3F]">
                      Dr. Sandhya Gaur
                    </h3>
                    <div className="text-xs text-slate-500 font-medium">
                      MD (AIIMS), FVRS, FAICO
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Senior Vitreoretinal Consultant & Eye Surgeon with 10+ years of clinical excellence
                  from AIIMS New Delhi, specializing in advanced laser refractive surgery and retinal
                  care.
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
                    Pre-book Evaluation
                  </Button>

                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
                      `Hello Nirvaya Eyecare, I am inquiring about ${blog.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 rounded-md text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Procedure / Treatment Quick Fact Sheet */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
                <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#C59B27]" />
                  <span>Clinical Fact Sheet</span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700 divide-y divide-slate-100">
                  <div className="flex justify-between items-center pt-2 first:pt-0">
                    <span className="text-slate-500">Procedure Time</span>
                    <span className="font-bold text-[#0A1E3F]">10–15 Minutes</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">Anesthesia</span>
                    <span className="font-bold text-[#0A1E3F]">Topical Drops (No Needles)</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">Discharge</span>
                    <span className="font-bold text-[#0A1E3F]">Same-Day (Day Care)</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">OPD Timings</span>
                    <span className="font-bold text-[#0A1E3F]">Mon–Sat, 10 AM – 7 PM</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-slate-500">Location</span>
                    <span className="font-bold text-[#0A1E3F]">BMHRC Campus, Bhopal</span>
                  </div>
                </div>
              </div>

              {/* On This Page: Interactive Jump Links (Refractive Surgery) */}
              {isRefractiveSurgery && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
                  <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#C59B27]" />
                    <span>On This Page</span>
                  </div>
                  <nav className="space-y-1.5 text-xs">
                    <a
                      href="#at-a-glance"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Quick Highlights & Metrics
                    </a>
                    <a
                      href="#what-is-refractive-surgery"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Refractive Conditions Explained
                    </a>
                    <a
                      href="#procedures"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • The 6 Surgical Procedures
                    </a>
                    <a
                      href="#comparison-matrix"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Procedure Comparison Matrix
                    </a>
                    <a
                      href="#candidacy"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Are You a Good Candidate?
                    </a>
                    <a
                      href="#diagnostics"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Pre-Surgery Diagnostic Suite
                    </a>
                    <a
                      href="#surgery-day-recovery"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Surgery Day & Recovery
                    </a>
                    <a
                      href="#faqs"
                      className="block py-1 px-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-[#0A1E3F] font-medium"
                    >
                      • Frequently Asked Questions
                    </a>
                  </nav>
                </div>
              )}

              {/* Direct Hospital Contact Card */}
              <div className="bg-[#061226] text-white rounded-2xl p-5 shadow-2xs border border-slate-800">
                <div className="text-xs font-bold text-[#DFBF64] uppercase tracking-wider mb-2">
                  Direct OPD Helpline
                </div>
                <div className="text-base font-bold text-white mb-1">Have Immediate Questions?</div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Our clinical team is available to guide you through procedure suitability and slot
                  booking.
                </p>
                <div className="space-y-2">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="w-full py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DFBF64]" />
                    <span>Call {CLINIC_INFO.phone}</span>
                  </a>
                </div>
              </div>

              {/* Related Clinical Guides */}
              {relatedArticles.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
                  <div className="text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-3">
                    Related Clinical Guides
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
                          <Clock className="w-3 h-3" />
                          <span>{rel.readingMinutes || 5} min read</span>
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
    </div>
  );
}
