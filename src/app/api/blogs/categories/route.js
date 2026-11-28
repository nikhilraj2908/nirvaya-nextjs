import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Blog } from '@/models';
import localBlogs from '@/data/blogs.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    const categories = await Blog.distinct('category', { status: 'published' });
    if (categories && categories.length > 0) {
      return NextResponse.json({
        success: true,
        categories: ['All', ...categories.filter(Boolean)]
      });
    }
  } catch (err) {
    console.warn('[api/blogs/categories] DB fallback to local categories:', err.message);
  }

  // Local fallback categories derived from blogs.json
  const uniqueCats = Array.from(new Set(localBlogs.map((b) => b.category).filter(Boolean)));
  return NextResponse.json({
    success: true,
    categories: ['All', ...uniqueCats]
  });
}
