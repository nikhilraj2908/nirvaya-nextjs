import connectDB from '@/lib/db';
import { Blog } from '@/models';
import localBlogs from '@/data/blogs.json';
import BlogDetailContent from '@/components/blog/BlogDetailContent';

export const revalidate = 60; // Cache on Vercel Edge CDN with ISR

export function generateStaticParams() {
  return localBlogs.map((b) => ({
    slug: b.slug
  }));
}

async function getArticleData(slug) {
  const localMatch = localBlogs.find(
    (b) => b.slug.toLowerCase() === slug.toLowerCase() || b.id === slug
  );

  try {
    await connectDB();
    const blog = await Blog.findOne({
      $or: [{ slug: slug.toLowerCase() }, { id: slug }]
    }).lean();

    if (blog) {
      return {
        ...blog,
        ...(localMatch || {}),
        _id: blog._id.toString()
      };
    }
  } catch (err) {
    console.warn('[ArticleDetailPage] DB query fallback to local blogs:', err.message);
  }

  // Fallback to local JSON
  return localMatch || null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleData(slug);

  if (!article) {
    return {
      title: 'Article Not Found | Nirvaya Eyecare Centre Bhopal'
    };
  }

  return {
    title: `${article.title} | Dr. Sandhya Gaur | Nirvaya Eyecare Bhopal`,
    description: article.excerpt ? article.excerpt.substring(0, 155) : '',
    alternates: {
      canonical: `https://nirvayaeyecare.com/article/${article.slug}`
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://nirvayaeyecare.com/article/${article.slug}`,
      siteName: 'Nirvaya Eyecare Centre',
      locale: 'en_IN',
      type: 'article',
      publishedTime: article.publishedAt || article.createdAt,
      images: article.coverImage ? [{ url: article.coverImage, alt: article.coverAlt || article.title }] : []
    }
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = await getArticleData(slug);

  if (!article) {
    return <BlogDetailContent blog={null} />;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.updatedAt || article.createdAt,
    author: {
      '@type': 'Physician',
      name: article.author || 'Dr. Sandhya Gaur',
      honorificSuffix: 'MD Ophthalmology (AIIMS, New Delhi) · DNB · FVRS (Vitreoretina & Uvea) · FAICO (Retina & Vitreous) – Gold Medalist'
    },
    publisher: {
      '@type': 'MedicalOrganization',
      name: 'Nirvaya Eyecare Centre',
      url: 'https://nirvayaeyecare.com'
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://nirvayaeyecare.com/article/${article.slug}`
    },
    keywords: Array.isArray(article.tags) ? article.tags.join(', ') : article.tags
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailContent blog={article} />
    </>
  );
}
