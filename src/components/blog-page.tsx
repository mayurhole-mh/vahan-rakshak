"use client";

import { blogs, siteConfig } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { SectionTitle } from "@/components/section-title";
import {
  User,
  Calendar,
  Clock,
  MessageCircle,
  Facebook,
  Twitter,
  BookOpen,
} from "lucide-react";

interface BlogPageProps {
  slug: string;
}

export function BlogPage({ slug }: BlogPageProps) {
  const blog = blogs.find((b) => b.slug === slug);

  const relatedBlogs = blogs.filter((b) => b.slug !== slug);

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins-family)]">
            Article Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <button
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("navigate", { detail: { page: "homepage" } })
              )
            }
            className="bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold rounded-full px-8 py-3 shadow-xl transition-all"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleBlogClick = (b: (typeof blogs)[number]) => {
    window.dispatchEvent(
      new CustomEvent("navigate", {
        detail: { page: "blog", slug: b.slug },
      })
    );
  };

  const formattedDate = new Date(blog.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageHero
        title={blog.title}
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "Blog" },
          { label: blog.category },
        ]}
        description={blog.excerpt}
      />

      {/* ARTICLE SECTION */}
      <section className="bg-white py-10 sm:py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Author Info Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-100">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#059669] to-[#10B981] flex items-center justify-center shrink-0">
              <User className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-xs sm:text-sm">
              <span className="font-semibold text-foreground">
                {blog.author}
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                {blog.readTime}
              </span>
            </div>
          </div>

          {/* Blog Content */}
          <div
            className="text-gray-700 text-sm sm:text-base leading-relaxed [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:font-[family-name:var(--font-poppins-family)] [&_h2]:text-foreground [&_h2]:mt-8 sm:[&_h2]:mt-10 [&_h2]:mb-3 sm:[&_h2]:mb-4 [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-bold [&_h3]:font-[family-name:var(--font-poppins-family)] [&_h3]:text-foreground [&_h3]:mt-6 sm:[&_h3]:mt-8 [&_h3]:mb-2 sm:[&_h3]:mb-3 [&_p]:mb-3 sm:[&_p]:mb-4 [&_ul]:ml-4 sm:[&_ul]:ml-6 [&_ul]:mb-3 sm:[&_ul]:mb-4 [&_ul]:list-disc [&_ol]:ml-4 sm:[&_ol]:ml-6 [&_ol]:mb-3 sm:[&_ol]:mb-4 [&_ol]:list-decimal [&_li]:mb-1.5 sm:[&_li]:mb-2 [&_strong]:font-semibold [&_strong]:text-foreground [&_img]:rounded-xl [&_img]:my-4"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Share Buttons */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-100">
            <p className="text-sm font-semibold text-gray-700 mb-3 sm:mb-4">
              Share this article
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-[#25D366] text-[#25D366] hover:text-white flex items-center justify-center transition-all"
                aria-label="Share on WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-blue-50 hover:bg-[#1877F2] text-[#1877F2] hover:text-white flex items-center justify-center transition-all"
                aria-label="Share on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-sky-50 hover:bg-[#1DA1F2] text-[#1DA1F2] hover:text-white flex items-center justify-center transition-all"
                aria-label="Share on Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED BLOGS */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Related Articles"
            title="Read More"
            description="Explore more articles and guides about commercial vehicle services."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {relatedBlogs.map((b) => {
              const bDate = new Date(b.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              });
              return (
                <button
                  key={b.slug}
                  onClick={() => handleBlogClick(b)}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  {/* Image placeholder */}
                  <div className="h-36 sm:h-48 bg-gradient-to-br from-emerald-100 to-amber-50 flex items-center justify-center">
                    <BookOpen className="h-10 w-10 sm:h-12 sm:w-12 text-[#059669]/30 group-hover:text-[#059669]/60 transition-colors" />
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-emerald-50 text-[#059669] text-xs font-semibold">
                        {b.category}
                      </span>
                      <span className="text-gray-400 text-xs">{bDate}</span>
                    </div>
                    <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2 group-hover:text-[#059669] transition-colors line-clamp-2">
                      {b.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                      {b.excerpt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}