'use client';

import React, { useState } from 'react';
import SafeLink from '@/components/common/SafeLink';
import { CLINIC_INFO } from '@/data/siteData';
import Container from '@/components/common/Container';
import Logo from '@/components/common/Logo';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ExternalLink,
  X
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Footer() {
  const { t } = useLanguage();
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="bg-[#061226] text-white border-t border-slate-800 pt-16 pb-24 lg:pb-12 text-xs sm:text-sm">
      <Container>
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-4 space-y-4">
            <Logo type="round" size="md" />

            <p className="text-slate-300 text-xs leading-relaxed pt-2">
              {t.footer.tagline}
            </p>

            <div className="pt-2 text-[11px] text-slate-400 space-y-1">
              <p>{t.footer.legalEntityLabel} <span className="text-slate-200 font-semibold">{t.clinic.legalEntity}</span></p>
              <p>{t.footer.medicalDirectorLabel} <span className="text-[#DFBF64] font-semibold">{t.clinic.medicalDirector}</span></p>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-3">
              <SafeLink
                href={CLINIC_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#DFBF64] hover:text-[#0A1E3F] text-slate-300 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </SafeLink>
              <SafeLink
                href={CLINIC_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#DFBF64] hover:text-[#0A1E3F] text-slate-300 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </SafeLink>
              <SafeLink
                href={CLINIC_INFO.social.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                <span>{t.footer.googleBusinessProfile}</span>
                <ExternalLink className="w-3 h-3 text-[#DFBF64]" />
              </SafeLink>
            </div>
          </div>

          {/* Column 2: Clinical Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {t.footer.clinicalSpecialtiesTitle}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <SafeLink href="/services#services-vitreoretinal" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[0]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services#services-injections" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[1]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services#services-lasers" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[2]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services#services-rop" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[3]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services#services-cataract" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[4]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services#services-lasik" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.specialtiesLinks[5]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services" className="hover:text-[#DFBF64] transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#DFBF64]" />
                  {t.footer.viewAllSpecialties}
                </SafeLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Patient Resources & Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {t.footer.patientCareTitle}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <SafeLink href="/about" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[0]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/doctors" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[1]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/services" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[2]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/technology" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[3]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/contact" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[4]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/article" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[5]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/research" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[6]}
                </SafeLink>
              </li>
              <li>
                <SafeLink href="/faq" className="hover:text-[#DFBF64] transition-colors">
                  {t.footer.patientCareLinks[7]}
                </SafeLink>
              </li>
              <li>
                <SafeLink
                  href="/pre-book"
                  className="hover:text-[#DFBF64] text-amber-300 font-bold block pt-1"
                >
                  {t.footer.preBookSlot}
                </SafeLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact, Timings & Emergency (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {t.footer.clinicContactHoursTitle}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  {t.clinic.addressLine1}, {t.clinic.addressLine2}, {t.clinic.city} - {t.clinic.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DFBF64] shrink-0" />
                <SafeLink href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.phone}
                </SafeLink>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <SafeLink href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </SafeLink>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{t.footer.timingsMain}</p>
                  <p className="text-[11px] text-slate-400">{t.footer.timingsSunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical & Statutory Disclaimer */}
        <div className="py-6 border-b border-slate-800 text-[11px] text-slate-400 leading-relaxed space-y-1.5">
          <p>
            <strong className="text-slate-300">{t.footer.disclaimerTitle}</strong> {t.footer.disclaimerText}
          </p>
          <p>
            {t.footer.dpdpNotice}
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>
            © 2026 {t.clinic.legalEntity}. {t.footer.allRightsReserved}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-slate-200 transition-colors underline cursor-pointer"
            >
              {t.footer.privacyPolicy}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-slate-200 transition-colors underline cursor-pointer"
            >
              {t.footer.termsOfUse}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLegalModal('disclaimer')}
              className="hover:text-slate-200 transition-colors underline cursor-pointer"
            >
              {t.footer.patientCharter}
            </button>
          </div>
        </div>

        {/* Legal Modal */}
        {legalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg bg-white text-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-bold text-[#0A1E3F] mb-3 capitalize">
                {legalModal === 'privacy' && t.footer.legalModals.privacyTitle}
                {legalModal === 'terms' && t.footer.legalModals.termsTitle}
                {legalModal === 'disclaimer' && t.footer.legalModals.disclaimerTitle}
              </h3>
              <div className="text-xs text-slate-600 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                <p>{t.footer.legalModals.p1}</p>
                <p>{t.footer.legalModals.p2}</p>
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="px-4 py-2 rounded-xl bg-[#0A1E3F] text-white text-xs font-semibold cursor-pointer"
                >
                  {t.footer.close}
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </footer>
  );
}
