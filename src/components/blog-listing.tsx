"use client";

import { blogs } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function BlogListing() {
  return (
    <>
      <PageHero
        title="Blog & Guides"
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "Blog" },
        ]}
        description="Expert guides, tips, and insights about commercial vehicle insurance, compliance, GPS rules, and more."
      />

      {/* Blog Grid */}
      <section className="py-12 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.slug}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 overflow-hidden group cursor-pointer transition-all"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("navigate", {
                      detail: { page: "blog", slug: blog.slug },
                    })
                  )
                }
              >
                {/* Image Placeholder */}
                <div className="relative h-36 sm:h-48 lg:h-56 bg-gradient-to-br from-emerald-50 via-white to-amber-50 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-[#059669]/20" />
                  </div>
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                    <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#059669] text-white text-xs font-semibold">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 flex flex-col gap-2 sm:gap-3">
                  {/* Meta */}
                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {new Date(blog.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {blog.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold font-[family-name:var(--font-poppins-family)] text-foreground group-hover:text-[#059669] transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {blog.excerpt}
                  </p>

                  {/* Read More */}
                  <div className="flex items-center gap-1 text-[#059669] font-medium text-sm mt-auto pt-2 group-hover:gap-2 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 lg:py-28 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-56 sm:w-72 h-56 sm:h-72 bg-[#059669]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <p className="text-xs sm:text-sm font-semibold text-[#EAB308] uppercase tracking-widest mb-2 sm:mb-3">
            Need Help?
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins-family)] text-white mb-3 sm:mb-4">
            Have Questions About Commercial Vehicle Services?
          </h2>
          <p className="text-emerald-100/80 text-sm sm:text-lg mb-6 sm:mb-8">
            Our experts are ready to help you with insurance, GPS, Fastag, permits, and all
            commercial vehicle compliance needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-xl hover:shadow-2xl transition-all"
            >
              Call Now
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi Vahan Rakshak, I need help with commercial vehicle services")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}