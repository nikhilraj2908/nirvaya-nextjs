'use client';

import React, { useState, useEffect, useMemo } from 'react';
import SafeLink from '@/components/common/SafeLink';
import { Search, Clock, ArrowRight, User, BookOpen, FileText } from 'lucide-react';
import Container from '@/components/common/Container';
import { getBlogs, getBlogCategories } from '@/services/api';
import { useLanguage } from '@/context/LanguageContext';
import blogsHi from '@/locales/blogs_hi.json';

export default function BlogListContent({ initialBlogs = [], initialCategories = [] }) {
  const { isHindi, t } = useLanguage();
  const ap = t.articlesPage;
  const [allBlogs, setAllBlogs] = useState(initialBlogs);
  const [categories, setCategories] = useState(
    initialCategories.length > 0
      ? initialCategories
      : ['All', ...Array.from(new Set(initialBlogs.map((b) => b.category).filter(Boolean)))]
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(initialBlogs.length === 0);

  // Only fetch from API if initial pre-rendered articles were not provided
  useEffect(() => {
    if (initialBlogs.length > 0) return;

    let isMounted = true;

    Promise.all([getBlogs({}), getBlogCategories()])
      .then(([blogsRes, catsRes]) => {
        if (!isMounted) return;
        if (blogsRes && blogsRes.success) {
          const fetched = blogsRes.blogs || [];
          setAllBlogs(fetched);
          if (!(catsRes && catsRes.success && catsRes.categories?.length)) {
            setCategories(['All', ...Array.from(new Set(fetched.map((b) => b.category).filter(Boolean)))]);
          }
        }
        if (catsRes && catsRes.success && catsRes.categories?.length) {
          setCategories(catsRes.categories);
        }
      })
      .catch((err) => {
        console.warn('Error fetching blogs from API:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [initialBlogs.length]);

  const blogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allBlogs
      .filter((blog) => {
        const matchesCategory =
          selectedCategory === 'All' ||
          (blog.category && blog.category.toLowerCase() === selectedCategory.toLowerCase());

        const hiData = isHindi && blog.slug ? blogsHi.articles?.[blog.slug] : null;
        const matchesSearch =
          !query ||
          (blog.title && blog.title.toLowerCase().includes(query)) ||
          (blog.excerpt && blog.excerpt.toLowerCase().includes(query)) ||
          (blog.category && blog.category.toLowerCase().includes(query)) ||
          (hiData?.title && hiData.title.toLowerCase().includes(query)) ||
          (hiData?.excerpt && hiData.excerpt.toLowerCase().includes(query)) ||
          (hiData?.category && hiData.category.toLowerCase().includes(query)) ||
          (Array.isArray(blog.tags) && blog.tags.some((t) => t.toLowerCase().includes(query)));

        return matchesCategory && matchesSearch;
      })
      .map((blog) => {
        if (!isHindi || !blog.slug || !blogsHi.articles?.[blog.slug]) {
          return blog;
        }
        const hiArticle = blogsHi.articles[blog.slug];
        return {
          ...blog,
          title: hiArticle.title || blog.title,
          category: hiArticle.category || blogsHi.categories?.[blog.category] || blog.category,
          excerpt: hiArticle.excerpt || blog.excerpt
        };
      });
  }, [allBlogs, selectedCategory, searchQuery, isHindi]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero Header */}
      <section className="relative py-16 lg:py-24 bg-[#061226] text-white border-b border-slate-800">
        <Container>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 font-medium">
            <SafeLink href="/" className="hover:text-[#DFBF64] transition-colors">
              {t.common.home}
            </SafeLink>
            <span>/</span>
            <span className="text-[#DFBF64]">{ap.breadcrumb}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#C59B27]/20 text-[#DFBF64] border border-[#C59B27]/40 mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{ap.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
              {ap.title}
            </h1>

            <p className="mt-3.5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {ap.subtitlePrefix}{' '}
              <span className="text-[#DFBF64] font-medium">{ap.subtitleAuthor}</span>
            </p>
          </div>
        </Container>
      </section>

      {/* Main Filter & Articles Grid */}
      <section className="py-12 sm:py-16">
        <Container>
          {/* Controls: Search & Category Chips */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 pb-2 md:pb-0">
              {(categories.length > 0
                ? categories
                : [
                    'All',
                    ...Array.from(new Set(allBlogs.map((b) => b.category).filter(Boolean)))
                  ]
              ).map((cat, idx) => {
                const catName = typeof cat === 'string' ? cat : (cat?.name || String(cat || ''));
                const displayCatName = isHindi ? (blogsHi.categories?.[catName] || catName) : catName;
                const count = typeof cat === 'object' && cat?.count !== undefined ? `(${cat.count})` : '';

                return (
                  <button
                    key={catName || `cat-${idx}`}
                    type="button"
                    onClick={() => setSelectedCategory(catName)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === catName
                        ? 'bg-[#0A1E3F] text-white shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {displayCatName} {count}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                placeholder={ap.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#C59B27] focus:border-transparent text-slate-800 placeholder-slate-400"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-10 h-10 border-3 border-[#C59B27] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-slate-500">{ap.loadingText}</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 p-8 max-w-md mx-auto">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#0A1E3F]">{ap.emptyTitle}</h3>
              <p className="text-sm text-slate-500 mt-1">
                {ap.emptyDesc}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-[#0A1E3F] text-white text-xs font-bold rounded-lg hover:bg-[#16325C]"
              >
                {ap.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <article
                  key={blog.id || blog.slug}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#C59B27]/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Header Image or Category Banner */}
                    <div className="relative h-48 bg-[#0A1E3F] overflow-hidden">
                      {blog.coverImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={blog.coverImage}
                          alt={blog.coverAlt || blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061226]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#C59B27] text-white shadow-xs">
                          {blog.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-slate-400 mb-2.5 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {blog.readingMinutes || 5} {ap.minRead}
                        </span>
                        <span>•</span>
                        <span>
                          {blog.publishedAt
                            ? new Date(blog.publishedAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })
                            : ap.recentDate}
                        </span>
                      </div>

                      <h2 className="text-xl font-heading font-bold text-[#0A1E3F] group-hover:text-[#C59B27] transition-colors leading-snug mb-3">
                        <SafeLink href={`/article/${blog.slug}`}>
                          {blog.title}
                        </SafeLink>
                      </h2>

                      <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        {blog.excerpt || ap.defaultExcerpt}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <User className="w-3.5 h-3.5 text-[#C59B27]" />
                      <span className="truncate max-w-[140px]">
                        {isHindi ? t.clinic.medicalDirector : (blog.author || t.clinic.medicalDirector)}
                      </span>
                    </div>

                    <SafeLink
                      href={`/article/${blog.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B27] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>{ap.readArticle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </SafeLink>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
