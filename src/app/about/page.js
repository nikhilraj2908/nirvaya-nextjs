import { CLINIC_INFO } from '@/data/siteData';
import AboutContent from '@/components/about/AboutContent';

export const metadata = {
  title: 'About Nirvaya Eyecare Centre | Dr. Sandhya Gaur',
  description:
    'Learn about Nirvaya Eyecare Centre in Bhopal. Led by Dr. Sandhya Gaur (MD (AIIMS, New Delhi) · DNB · FVRS (Sadguru Netra Chikitsalaya, Chitrakoot) · FAICO Retina (Gold Medalist)) — a dedicated Day-Care eye institution with retina, cataract, diagnostics, optical, and pharmacy.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/about'
  },
  openGraph: {
    title: 'About Nirvaya Eyecare Centre Bhopal | Dr. Sandhya Gaur',
    description:
      'Retina, Vitreous & Uvea specialist — AIIMS-trained, fellowship-trained vitreoretinal surgeon. Specialized in 25G/27G sutureless vitrectomy, retinal detachment, and micro-incision cataract surgery.',
    url: 'https://nirvayaeyecare.com/about',
    siteName: 'Nirvaya Eyecare Centre',
    locale: 'en_IN',
    type: 'website'
  }
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Nirvaya Eyecare Centre',
    description:
      'Founded by Dr. Sandhya Gaur, Founder & Medical Director · Vitreoretina Surgeon — Bhopal, Nirvaya Eyecare Centre is Bhopal’s dedicated super-specialty vitreo-retina and micro-incision cataract day-care surgical center.',
    mainEntity: {
      '@type': 'MedicalBusiness',
      name: 'Nirvaya Eyecare Centre',
      founder: {
        '@type': 'Physician',
        name: 'Dr. Sandhya Gaur',
        jobTitle: 'Founder & Medical Director · Vitreoretina Surgeon',
        alumniOf: 'All India Institute of Medical Sciences (AIIMS, New Delhi)'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: CLINIC_INFO.addressLine1,
        addressLocality: CLINIC_INFO.city,
        addressRegion: CLINIC_INFO.state,
        postalCode: CLINIC_INFO.pincode,
        addressCountry: 'IN'
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutContent />
    </>
  );
}
