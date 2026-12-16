import { getServiceBySlug, SERVICES_DATA, ALL_SERVICES } from '@/data/servicesData';
import ServiceDetailContent from '@/components/services/ServiceDetailContent';
import { CLINIC_INFO } from '@/data/siteData';

export const revalidate = 300; // Cache on Vercel Edge CDN for 5 minutes

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found | Nirvaya Eyecare Centre Bhopal'
    };
  }

  return {
    title: service.metaTitle || `${service.title} in Bhopal | Nirvaya Eyecare`,
    description:
      service.metaDescription ||
      `Expert ${service.title} by Dr. Sandhya Gaur, Founder & Medical Director · Vitreoretina Surgeon — Bhopal, at Nirvaya Eyecare Centre, Danish kunj road.`,
    alternates: {
      canonical: `https://nirvayaeyecare.com/services/${service.slug}`
    },
    openGraph: {
      title: service.title,
      description: service.heroLead || service.overview,
      url: `https://nirvayaeyecare.com/services/${service.slug}`,
      siteName: 'Nirvaya Eyecare Centre',
      locale: 'en_IN',
      type: 'website',
      images: service.image ? [{ url: service.image, alt: service.title }] : []
    }
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return <ServiceDetailContent service={null} />;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title,
    procedureType: service.category,
    description: service.overview,
    bodyLocation: 'Eye',
    followup: 'Day-care outpatient review with operating ophthalmologist',
    performer: {
      '@type': 'Physician',
      name: 'Dr. Sandhya Gaur',
      jobTitle: 'Founder & Medical Director · Vitreoretina Surgeon',
      honorificSuffix: 'MD (AIIMS, New Delhi) · DNB · FVRS (Sadguru Netra Chikitsalaya, Chitrakoot) · FAICO Retina (Gold Medalist)'
    },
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
      <ServiceDetailContent service={service} />
    </>
  );
}
