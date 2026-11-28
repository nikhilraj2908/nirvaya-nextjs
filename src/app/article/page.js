import BlogListContent from '@/components/blog/BlogListContent';

export const metadata = {
  title: 'Clinical Eye Care Articles & Guides | Nirvaya Eyecare Bhopal',
  description:
    'Patient educational articles, surgical guides, and evidence-based eye health information by Dr Sandhya Gaur (MD AIIMS) at Nirvaya Eyecare Centre, Bhopal.',
  alternates: {
    canonical: 'https://nirvayaeyecare.com/article'
  },
  openGraph: {
    title: 'Clinical Articles & Patient Guides | Nirvaya Eyecare Centre Bhopal',
    description:
      'Explore clinical ophthalmology articles on vitreoretinal care, diabetic eye health, cataract surgery, and modern refractive solutions.',
    url: 'https://nirvayaeyecare.com/article',
    siteName: 'Nirvaya Eyecare Centre',
    locale: 'en_IN',
    type: 'website'
  }
};

export default function ArticleListPage() {
  return <BlogListContent />;
}
