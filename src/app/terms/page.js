import Link from 'next/link';
import Container from '@/components/common/Container';
import { CLINIC_INFO } from '@/data/siteData';
import {
  FileText,
  ShieldAlert,
  Calendar,
  Scale,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const metadata = {
  title: 'Terms of Use | Nirvaya Eyecare Centre Bhopal',
  description:
    'Terms of Use for Nirvaya Eyecare Centre website, online appointment pre-booking, educational eye health content, and screening disclaimer.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/terms'
  }
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero Banner */}
      <section className="relative py-14 lg:py-20 bg-[#061226] text-white border-b border-slate-800">
        <Container>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5 font-medium">
            <Link href="/" className="hover:text-[#DFBF64] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#DFBF64]">Terms of Use</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40">
              <FileText className="w-3.5 h-3.5" />
              <span>Website &amp; Scheduling Terms</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Terms of Use
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              By accessing this website, submitting an appointment pre-booking or inquiry form, or using our online vision screening check, you agree to the terms outlined below by Nirvaya Eyecare Centre (<strong className="text-white">{CLINIC_INFO.legalEntity}</strong>).
            </p>
            <p className="text-xs text-slate-400">
              Last updated: December 2026 • Jurisdiction: Bhopal, Madhya Pradesh, India
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            {/* 1. Medical Disclaimer */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  1. Informational Content &amp; Screening Disclaimer
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                All clinical articles, service overviews, and eye-care guides published on this website are provided strictly for patient education and informational awareness. They do not establish a doctor–patient relationship or replace an in-person clinical eye examination.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our online Near Vision Check is a preliminary computer-assisted screening tool, not a medical diagnosis. If you experience sudden vision loss, new flashes or floaters, acute eye pain, or ocular trauma, seek immediate in-clinic emergency evaluation.
              </p>
            </div>

            {/* 2. Appointment Requests & Availability */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  2. Appointment Pre-Booking &amp; Service Availability
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                <li>
                  Online OPD slot reservations and contact callbacks are subject to clinical schedule verification by our front-desk team. Emergency retinal and trauma cases may receive priority triage.
                </li>
                <li>
                  Services marked as <strong>Coming Soon</strong> (such as future laser refractive procedures) are informational previews for upcoming phases and are not open for booking until officially launched.
                </li>
                <li>
                  Treatment plans, diagnostic evaluations, and estimated procedure costs are discussed transparently in person prior to any intervention.
                </li>
              </ul>
            </div>

            {/* 3. Data & Consent */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  3. User Data, Retention &amp; Consent
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Contact and inquiry details submitted through our forms are collected only with your explicit consent for appointment scheduling and consultation response, and stored securely for up to 1 year (or longer if legally required for clinical records). For complete details on consent withdrawal and Grievance Officer contact, please read our{' '}
                <Link href="/privacy-policy" className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]">
                  Privacy Policy
                </Link>.
              </p>
            </div>

            {/* 4. Governing Law */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  4. Intellectual Property &amp; Governing Law
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                All branding, original clinical summaries, graphics, and educational materials on this website belong to {CLINIC_INFO.legalEntity} / Nirvaya Eyecare Centre and may not be republished commercially without prior written permission. These Terms of Use are governed by the laws of India, with jurisdiction in Bhopal, Madhya Pradesh.
              </p>
            </div>

            {/* Footer nav links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-bold">
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1.5 text-[#0A1E3F] hover:text-[#C59B27] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                <span>Read Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/pre-book"
                className="inline-flex items-center gap-1.5 text-[#0A1E3F] hover:text-[#C59B27] transition-colors"
              >
                <span>Pre-book an Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
