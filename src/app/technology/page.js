import { CLINIC_INFO } from '@/data/siteData';
import TechnologyContent from '@/components/technology/TechnologyContent';

export const metadata = {
  title: 'Technology & Class 100 HEPA OT | Nirvaya Eyecare Centre Bhopal',
  description:
    'Explore cutting-edge ophthalmic technology at Nirvaya: Alcon Constellation vitrectomy, Carl Zeiss Lumera surgical microscope, SD-OCT, 532nm retinal laser, and Class 100 HEPA laminar airflow OT.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/technology'
  },
  openGraph: {
    title: 'Advanced Eye Care Infrastructure & OT | Nirvaya Eyecare Bhopal',
    description:
      'Zero-tolerance sterility, Class 100 HEPA modular OT, and micron-level optical precision for sutureless vitrectomy and cataract surgery.',
    url: 'https://nirvayaeyecare.com/technology',
    siteName: 'Nirvaya Eyecare Centre',
    locale: 'en_IN',
    type: 'website'
  }
};

export default function TechnologyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'State-of-the-Art Surgical & Diagnostic Infrastructure',
    description:
      'High-precision ophthalmic infrastructure and Class 100 HEPA cleanroom OT at Nirvaya Eyecare Centre, Bhopal.',
    provider: {
      '@type': 'MedicalBusiness',
      name: 'Nirvaya Eyecare Centre',
      telephone: CLINIC_INFO.phoneRaw,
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
      <TechnologyContent />
    </>
  );
}
