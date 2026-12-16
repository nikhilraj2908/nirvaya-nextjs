import DoctorsContent from '@/components/doctors/DoctorsContent';
import { CLINIC_INFO } from '@/data/siteData';

export const metadata = {
  title: 'Our Medical Director | Dr. Sandhya Gaur — Nirvaya Eyecare Bhopal',
  description:
    'Meet our Medical Director, Dr. Sandhya Gaur (MD (AIIMS, New Delhi) · DNB · FVRS (Sadguru Netra Chikitsalaya, Chitrakoot) · FAICO Retina (Gold Medalist)), Founder & Medical Director · Vitreoretina Surgeon at Nirvaya Eyecare Centre, Bhopal. Consult for retinal detachment, diabetic eye disease, and cataract.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/doctors'
  },
  openGraph: {
    title: 'Dr. Sandhya Gaur — Founder & Medical Director · Vitreoretina Surgeon | Nirvaya Eyecare Bhopal',
    description:
      'MD (AIIMS, New Delhi) · DNB · FVRS (Sadguru Netra Chikitsalaya, Chitrakoot) · FAICO Retina (Gold Medalist). Retina, Vitreous & Uvea specialist — AIIMS-trained, fellowship-trained vitreoretinal surgeon.',
    url: 'https://nirvayaeyecare.com/doctors',
    siteName: 'Nirvaya Eyecare Centre',
    locale: 'en_IN',
    type: 'profile'
  }
};

export default function DoctorsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. Sandhya Gaur',
    jobTitle: 'Founder & Medical Director · Vitreoretina Surgeon',
    medicalSpecialty: [
      'Ophthalmology',
      'Vitreo-Retinal Surgery',
      'Cataract Surgery',
      'Diabetic Retinopathy Management'
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Dr. R.P. Centre for Ophthalmic Sciences, AIIMS, New Delhi'
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Sadguru Netra Chikitsalaya, Chitrakoot'
      }
    ],
    worksFor: {
      '@type': 'MedicalBusiness',
      name: 'Nirvaya Eyecare Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress: CLINIC_INFO.addressLine1,
        addressLocality: CLINIC_INFO.city,
        addressRegion: CLINIC_INFO.state,
        postalCode: CLINIC_INFO.pincode,
        addressCountry: 'IN'
      },
      telephone: CLINIC_INFO.phoneRaw
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DoctorsContent />
    </>
  );
}
