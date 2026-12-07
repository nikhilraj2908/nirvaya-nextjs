import Link from 'next/link';
import Container from '@/components/common/Container';
import { CLINIC_INFO } from '@/data/siteData';
import {
  ShieldCheck,
  Database,
  Clock,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  FileText,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy & DPDP Notice | Nirvaya Eyecare Centre Bhopal',
  description:
    'Privacy Policy and Digital Personal Data Protection (DPDP) notice for Nirvaya Eyecare Centre, Bhopal — details on patient data collection, 1-year retention, consent withdrawal, and Grievance Officer contact.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/privacy-policy'
  }
};

export default function PrivacyPolicyPage() {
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
            <span className="text-[#DFBF64]">Privacy Policy</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>DPDP Act 2023 Compliance</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Privacy Policy
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Nirvaya Eyecare Centre (<strong className="text-white">M/s Nirvaya Health</strong>) respects patient confidentiality and handles personal and clinical inquiry information responsibly under India&apos;s Digital Personal Data Protection (DPDP) Act, 2023.
            </p>
            <p className="text-xs text-slate-400">
              Last updated: December 2026 • Applicable to website inquiries, pre-booking slots, and screening records
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            {/* 1. Data Collected & Purpose */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  1. Data Collected &amp; Purpose
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                When you submit an appointment pre-booking request, contact inquiry, or optional callback form on our website, we collect only the information needed to coordinate your care:
              </p>

              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>
                  <strong>Identity &amp; Contact Details:</strong> Your full name, mobile phone number, and optional email address.
                </li>
                <li>
                  <strong>Eye-Care Inquiry &amp; Appointment Information:</strong> Preferred consultation date/slot, selected clinical specialty, symptom notes, or screening band summary (when voluntarily submitted).
                </li>
              </ul>

              <div className="p-4 rounded-xl bg-[#FDF9EE] border border-[#DFBF64]/50 text-xs sm:text-sm text-[#0A1E3F]">
                <strong>Sole Purpose:</strong> Your information is used strictly for <strong>appointment scheduling, front-desk callback coordination, and medical consultation preparation</strong>. We never sell, rent, or use patient contact data for third-party advertising.
              </div>
            </div>

            {/* 2. Retention Period */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  2. Data Storage &amp; Retention Period
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Website inquiry records, pre-booking submissions, and front-desk callback logs are stored securely in access-controlled systems for <strong>up to 1 year</strong> from the date of submission or last follow-up, unless a longer retention duration is required by applicable Indian clinical, medico-legal, or statutory medical record regulations for active treated patients.
              </p>
            </div>

            {/* 3. Right to Withdraw Consent & Deletion */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1E3F]">
                  3. Right to Withdraw Consent &amp; Request Deletion
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Providing consent on our website forms is voluntary. Even after giving consent, you have the right under the DPDP Act, 2023 to withdraw your consent, ask what contact/inquiry details we hold, request corrections, or ask for erasure of your personal data at any time.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
                <p className="font-bold text-[#0A1E3F]">How to withdraw consent or request data deletion:</p>
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>
                    Send an email to our Grievance Officer (contact details below) with the subject line{' '}
                    <strong className="text-[#0A1E3F]">&ldquo;Withdraw Consent / Data Deletion Request&rdquo;</strong>.
                  </li>
                  <li>
                    Include your full name and the mobile number used during booking or inquiry so we can verify your record accurately.
                  </li>
                  <li>
                    Once verified, we will process consent withdrawal and erase non-statutory website inquiry records within a reasonable timeframe (typically within 7 working days), except where retention is mandated by medical record laws.
                  </li>
                </ol>
              </div>
            </div>

            {/* 4. Grievance Officer */}
            <div className="bg-gradient-to-br from-[#0A1E3F] to-[#122B55] text-white rounded-2xl border border-[#DFBF64]/40 p-6 sm:p-8 shadow-lg space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C59B27]/20 text-[#DFBF64] border border-[#DFBF64]/40 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#DFBF64] block">
                    DPDP Redressal Contact
                  </span>
                  <h2 className="font-heading text-xl font-bold text-white">
                    4. Grievance Officer
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                For questions about this Privacy Policy, consent withdrawal, correction requests, or data-handling grievances, please contact our designated Grievance Officer:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 text-xs sm:text-sm">
                <div className="space-y-2">
                  <p className="font-bold text-[#DFBF64]">Grievance Officer — Nirvaya Eyecare Centre, Bhopal</p>
                  <p className="text-slate-200 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#DFBF64] shrink-0 mt-0.5" />
                    <span>
                      {CLINIC_INFO.legalEntity}, {CLINIC_INFO.fullAddress}
                    </span>
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-slate-200 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#DFBF64] shrink-0" />
                    <span>
                      <strong>Email (Placeholder for final clinic ID):</strong>{' '}
                      <span className="underline text-[#DFBF64]">[grievance-officer@nirvayahealth.com]</span>
                      {' '}(or <a href={`mailto:${CLINIC_INFO.email}`} className="underline hover:text-white">{CLINIC_INFO.email}</a>)
                    </span>
                  </p>
                  <p className="text-slate-200 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#DFBF64] shrink-0" />
                    <span>
                      <strong>Phone (Placeholder for direct desk):</strong>{' '}
                      <span className="text-[#DFBF64]">[+91-755-XXXXXXX]</span>
                      {' '}(Clinic OPD Desk: <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="underline hover:text-white">{CLINIC_INFO.phone}</a>)
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Footer nav links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-bold">
              <Link
                href="/terms"
                className="inline-flex items-center gap-1.5 text-[#0A1E3F] hover:text-[#C59B27] transition-colors"
              >
                <FileText className="w-4 h-4 text-[#C59B27]" />
                <span>Read Terms of Use</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[#0A1E3F] hover:text-[#C59B27] transition-colors"
              >
                <span>Back to Contact &amp; Inquiries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
