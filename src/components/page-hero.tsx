"use client";

import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  page?: string;
  slug?: string;
}

interface PageHeroProps {
  title: string;
  breadcrumb: BreadcrumbItem[];
  description?: string;
}

export function PageHero({ title, breadcrumb, description }: PageHeroProps) {
  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.page) {
      window.dispatchEvent(
        new CustomEvent("navigate", {
          detail: { page: item.page, slug: item.slug },
        })
      );
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-amber-50 pt-28 sm:pt-32 pb-10 sm:pb-16 overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute -top-20 -right-20 w-60 sm:w-80 h-60 sm:h-80 bg-[#059669]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 sm:w-60 h-40 sm:h-60 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
          <ol className="flex items-center flex-wrap gap-0.5 sm:gap-1 text-xs sm:text-sm text-gray-500">
            {breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1;
              return (
                <li key={index} className="flex items-center gap-0.5 sm:gap-1">
                  {index > 0 && (
                    <ChevronRight className="h-3 sm:h-3.5 w-3 sm:w-3.5 text-gray-400 shrink-0" />
                  )}
                  {isLast ? (
                    <span className="text-gray-700 font-medium truncate max-w-[200px] sm:max-w-none">
                      {item.label}
                    </span>
                  ) : (
                    <button
                      onClick={() => handleBreadcrumbClick(item)}
                      className="text-[#059669] hover:underline transition-colors shrink-0"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Title */}
        <h1 className="font-[family-name:var(--font-poppins-family)] text-2xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight max-w-3xl">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="text-sm sm:text-xl text-gray-600 mt-3 sm:mt-4 max-w-3xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}