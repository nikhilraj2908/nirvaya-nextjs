import BlogListContent from '@/components/blog/BlogListContent';
import localBlogs from '@/data/blogs.json';
import connectDB from '@/lib/db';
import { Blog } from '@/models';

export const revalidate = 60; // Cache on Vercel Edge CDN with ISR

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

async function getInitialBlogs() {
  try {
    await connectDB();
    const blogs = await Blog.find({ status: 'published' })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();

    if (blogs && blogs.length > 0) {
      return blogs.map((b) => ({
        ...b,
        _id: b._id.toString()
      }));
    }
  } catch (err) {
    console.warn('[ArticleListPage] DB fallback to local blogs:', err.message);
  }

  return localBlogs;
}

export default async function ArticleListPage() {
  const initialBlogs = await getInitialBlogs();
  const initialCategories = [
    'All',
    ...Array.from(new Set(initialBlogs.map((b) => b.category).filter(Boolean)))
  ];

  return <BlogListContent initialBlogs={initialBlogs} initialCategories={initialCategories} />;
}
