'use client';

import React, { useState } from 'react';
import SafeLink from '@/components/common/SafeLink';
import Container from '@/components/common/Container';
import ClinicHours from '@/components/common/ClinicHours';
import { CLINIC_INFO } from '@/data/siteData';
import { IS_PREVIEW, showPreviewToast } from '@/lib/preview';
import { bookAppointment, trackEvent } from '@/services/api';
import {
  MapPin,
  Phone,
  Calendar,
  Send,
  CheckCircle2,
  Navigation,
  MessageCircle,
  Building2,
  Car,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactContent() {
  const { isHindi, t } = useLanguage();
  const cp = t.contactPage;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    concern: '',
    message: '',
    consent: false
  });
  const [consentError, setConsentError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isUrgentFloaters = formData.concern === 'Floaters & Sudden Flashes';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (IS_PREVIEW) {
      showPreviewToast('Preview mode – submissions disabled');
      return;
    }
    if (!formData.consent) {
      setConsentError(
        isHindi
          ? 'आगे बढ़ने से पहले कृपया डेटा सहमति बॉक्स पर टिक करें।'
          : 'Please tick the consent checkbox to submit your inquiry.'
      );
      return;
    }

    setConsentError('');
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const res = await bookAppointment({
        patientName: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || null,
        specialty: formData.concern || 'Comprehensive Eye Checkup',
        preferredSlot: isUrgentFloaters ? 'Urgent Callback Requested' : 'Flexible Callback',
        reason: formData.message.trim(),
        consent: true,
        status: 'new',
        source: 'contact_enquiry'
      });

      trackEvent('appointment_booked', {
        source: 'contact_enquiry',
        specialty: formData.concern || 'Comprehensive Eye Checkup'
      });

      setSubmittedRef(res?.appointment?.bookingRef || '');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.message ||
          (isHindi
            ? 'पूछताछ सहेजने में त्रुटि हुई। कृपया सीधे फोन या WhatsApp पर संपर्क करें।'
            : 'Unable to submit your inquiry right now. Please call or WhatsApp our clinic desk directly.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    if (IS_PREVIEW) return;
    const text = encodeURIComponent(
      `Hello Nirvaya Eyecare Centre, I would like to inquire about consultation and clinic directions.\nName: ${
        formData.name || 'Patient'
      }\nPhone: ${formData.phone || 'Not provided'}\nConcern: ${
        formData.concern || 'General Eye Examination'
      }`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-[#0A1E3F] to-[#122B55] text-white pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#DFBF64_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#DFBF64]/10 blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DFBF64]/20 text-[#DFBF64] border border-[#DFBF64]/30">
              <MapPin className="w-3.5 h-3.5" />
              <span>{cp.badge}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {cp.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {cp.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <SafeLink
                href="/pre-book"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{cp.ctaPreBook}</span>
              </SafeLink>
              <SafeLink
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0A1E3F] font-semibold text-sm border border-white/20 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#DFBF64]" />
                <span>{cp.ctaCall} {CLINIC_INFO.phone}</span>
              </SafeLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Details & Info (Left 5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
                  {cp.deskEyebrow}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A1E3F] mt-1 tracking-tight">
                  {cp.deskTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {cp.deskSubtitle}
                </p>
              </div>

              {/* Cards */}
              <div className="space-y-4">
                {/* Address Card */}
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#0A1E3F]">{cp.addressCardTitle}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {t.clinic.addressLine1}, {t.clinic.addressLine2}
                      <br />
                      {t.clinic.city}, {t.clinic.state} — {t.clinic.pincode}
                    </p>
                    <p className="text-xs text-slate-500 pt-1">
                      {cp.landmarkLabel} {t.clinic.landmark}
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#0A1E3F]">{cp.phoneCardTitle}</h3>
                    <p className="text-sm text-slate-600">
                      {cp.generalOpd}{' '}
                      <a
                        href={`tel:${CLINIC_INFO.phoneRaw}`}
                        className="font-bold text-[#0A1E3F] hover:text-[#C59B27]"
                      >
                        {CLINIC_INFO.phone}
                      </a>
                    </p>
                    <p className="text-sm text-slate-600">
                      {cp.emergencyRetina}{' '}
                      <a
                        href={`tel:${CLINIC_INFO.phoneEmergency}`}
                        className="font-bold text-[#DC2626]"
                      >
                        {CLINIC_INFO.phoneEmergency}
                      </a>
                    </p>
                  </div>
                </div>

                {/* WhatsApp & Email Card */}
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#0A1E3F]">{cp.whatsappEmailTitle}</h3>
                    <p className="text-sm text-slate-600">
                      WhatsApp:{' '}
                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsappRaw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#059669] hover:underline"
                      >
                        {CLINIC_INFO.whatsapp}
                      </a>
                    </p>
                    <p className="text-sm text-slate-600">
                      Email:{' '}
                      <a
                        href={`mailto:${CLINIC_INFO.email}`}
                        className="font-semibold text-[#0A1E3F] hover:underline"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Timings Card */}
                <ClinicHours variant="contact" title={cp.hoursCardTitle} />
              </div>
            </div>

            {/* Inquiry Form (Right 7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-[#F8FAFC] p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
                <div className="mb-6 space-y-1">
                  <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
                    {cp.formEyebrow}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A1E3F]">
                    {cp.formTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {cp.formSubtitle}
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-white border border-emerald-200 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-heading text-xl font-bold text-[#0A1E3F]">
                      {cp.successTitle}
                    </h4>
                    {submittedRef && (
                      <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[#0A1E3F] font-mono text-xs font-bold border border-slate-200">
                        Ref: {submittedRef}
                      </div>
                    )}
                    {isUrgentFloaters && (
                      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-left text-xs text-rose-900 space-y-2 max-w-md mx-auto">
                        <div className="flex items-center gap-2 font-bold text-rose-800">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                          <span>{cp.urgentFloatersTitle}</span>
                        </div>
                        <p className="leading-relaxed">{cp.urgentFloatersDesc}</p>
                        <a
                          href={`tel:${CLINIC_INFO.phoneEmergency}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{cp.urgentCallNow} {CLINIC_INFO.phoneEmergency}</span>
                        </a>
                      </div>
                    )}
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {cp.successThankYou} <strong className="text-[#0A1E3F]">{formData.name}</strong>. {cp.successCallPrefix}{' '}
                      <strong className="text-[#0A1E3F]">{formData.phone}</strong> {cp.successCallSuffix}
                    </p>
                    <div className="pt-2 flex justify-center gap-3">
                      <button
                        onClick={handleWhatsAppDirect}
                        className="px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{cp.chatWhatsAppNow}</span>
                      </button>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setSubmittedRef('');
                          setSubmitError('');
                          setConsentError('');
                          setFormData((prev) => ({ ...prev, consent: false }));
                        }}
                        className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-all"
                      >
                        {cp.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-1.5">
                          {cp.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={cp.namePlaceholder}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3F] focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-1.5">
                          {cp.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder={cp.phonePlaceholder}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3F] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-1.5">
                          {cp.emailLabel}
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={cp.emailPlaceholder}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3F] focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-1.5">
                          {cp.concernLabel}
                        </label>
                        <select
                          value={formData.concern}
                          onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3F] focus:border-transparent transition-all"
                        >
                          {cp.concernOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {isUrgentFloaters && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 space-y-2.5"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          <div className="space-y-1 text-xs sm:text-sm">
                            <p className="font-bold text-rose-900">{cp.urgentFloatersTitle}</p>
                            <p className="text-rose-800 leading-relaxed text-xs">{cp.urgentFloatersDesc}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5 pl-7">
                          <a
                            href={`tel:${CLINIC_INFO.phoneEmergency}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{cp.urgentCallNow} {CLINIC_INFO.phoneEmergency}</span>
                          </a>
                          <a
                            href={`tel:${CLINIC_INFO.phoneRaw}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-rose-100 text-rose-900 border border-rose-300 text-xs font-bold transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{CLINIC_INFO.phone}</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-[#0A1E3F] uppercase tracking-wider mb-1.5">
                        {cp.messageLabel}
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={cp.messagePlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3F] focus:border-transparent transition-all resize-none"
                      />
                    </div>

                    {/* Required Consent Checkbox (Unticked by default) */}
                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={formData.consent}
                          onChange={(e) => {
                            setFormData({ ...formData, consent: e.target.checked });
                            if (e.target.checked) setConsentError('');
                          }}
                          className="mt-0.5 w-4 h-4 accent-[#0A1E3F] shrink-0 cursor-pointer"
                        />
                        <span className="text-xs text-slate-600 leading-relaxed">
                          {isHindi ? (
                            <>
                              मैं निर्वाया आईकेयर को अपॉइंटमेंट शेड्यूल करने और मेरी पूछताछ का उत्तर देने के लिए मेरा नाम, संपर्क विवरण व जांच जानकारी एकत्र करने की सहमति देता/देती हूं, जिसे हमारी{' '}
                              <SafeLink
                                href="/privacy-policy"
                                onClick={(e) => e.stopPropagation()}
                                className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                              >
                                गोपनीयता नीति (Privacy Policy)
                              </SafeLink>{' '}
                              और{' '}
                              <SafeLink
                                href="/terms"
                                onClick={(e) => e.stopPropagation()}
                                className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                              >
                                उपयोग की शर्तों (Terms of Use)
                              </SafeLink>{' '}
                              के अनुसार अधिकतम 1 वर्ष तक सुरक्षित रूप से संग्रहीत किया जाएगा।
                            </>
                          ) : (
                            <>
                              I consent to Nirvaya Eyecare collecting my name, contact details, and inquiry information to schedule appointments and respond to my query, stored securely for up to 1 year as detailed in our{' '}
                              <SafeLink
                                href="/privacy-policy"
                                onClick={(e) => e.stopPropagation()}
                                className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                              >
                                Privacy Policy
                              </SafeLink>{' '}
                              and{' '}
                              <SafeLink
                                href="/terms"
                                onClick={(e) => e.stopPropagation()}
                                className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                              >
                                Terms of Use
                              </SafeLink>
                              .
                            </>
                          )}
                        </span>
                      </label>
                      {consentError && (
                        <p className="text-xs text-red-600 font-semibold mt-1.5">{consentError}</p>
                      )}
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                        {submitError}
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 py-3.5 px-6 rounded-xl bg-[#0A1E3F] hover:bg-[#122B55] disabled:opacity-60 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#DFBF64]" />
                        <span>{isSubmitting ? t.common.loading : cp.submitBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppDirect}
                        className="py-3.5 px-6 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{cp.quickWhatsApp}</span>
                      </button>
                    </div>

                    <p className="text-[11.5px] text-slate-500 text-center pt-2">
                      {cp.privacyNote}{' '}
                      <SafeLink href="/privacy-policy" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
                        Privacy Policy
                      </SafeLink>{' '}
                      •{' '}
                      <SafeLink href="/terms" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
                        Terms of Use
                      </SafeLink>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Map & Route Guidance */}
      <section className="py-16 bg-[#F8FAFC]">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider">
              {cp.routeEyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A1E3F]">
              {cp.routeTitle}
            </h2>
            <p className="text-sm text-slate-600">
              {cp.routeSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A1E3F]/5 text-[#C59B27] flex items-center justify-center">
                <Navigation className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0A1E3F] text-base">{cp.routeNodes[0].title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {cp.routeNodes[0].desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A1E3F]/5 text-[#C59B27] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0A1E3F] text-base">{cp.routeNodes[1].title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {cp.routeNodes[1].desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A1E3F]/5 text-[#C59B27] flex items-center justify-center">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-[#0A1E3F] text-base">{cp.routeNodes[2].title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {cp.routeNodes[2].desc}
              </p>
            </div>
          </div>

          {/* Map Preview Box */}
          <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-white p-2">
            <iframe
              title="Nirvaya Eyecare Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117325.21558237728!2d77.34848348630718!3d23.228026199672052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c427f7fb2ec21%3A0xe5a3637e72a74c2e!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl w-full"
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
