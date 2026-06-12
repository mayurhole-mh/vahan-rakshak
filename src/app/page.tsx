"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Homepage } from "@/components/homepage";
import { ServicePage } from "@/components/service-page";
import { LocationPage } from "@/components/location-page";
import { BlogPage } from "@/components/blog-page";
import { BlogListing } from "@/components/blog-listing";
import { AboutPage } from "@/components/about-page";
import { ContactPage } from "@/components/contact-page";
import { services, locations, blogs } from "@/lib/data";

type PageType =
  | { type: "homepage" }
  | { type: "service"; slug: string }
  | { type: "location"; slug: string }
  | { type: "blog"; slug: string }
  | { type: "blog-listing" }
  | { type: "about" }
  | { type: "contact" };

function resolvePage(page: PageType): PageType {
  if (page.type === "service") {
    const exists = services.find((s) => s.slug === page.slug);
    if (!exists) return { type: "homepage" };
  }
  if (page.type === "location") {
    const exists = locations.find((l) => l.slug === page.slug);
    if (!exists) return { type: "homepage" };
  }
  if (page.type === "blog") {
    const exists = blogs.find((b) => b.slug === page.slug);
    if (!exists) return { type: "blog-listing" };
  }
  return page;
}

export default function Page() {
  const [currentPage, setCurrentPage] = useState<PageType>({ type: "homepage" });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isInitial = useRef(true);

  const navigate = useCallback((e: Event) => {
    const detail = (e as CustomEvent).detail;
    if (!detail?.page) return;
    let newPage: PageType;
    switch (detail.page) {
      case "service":
        newPage = { type: "service", slug: detail.slug };
        break;
      case "location":
        newPage = { type: "location", slug: detail.slug };
        break;
      case "blog":
        newPage = { type: "blog", slug: detail.slug };
        break;
      case "blog-listing":
        newPage = { type: "blog-listing" };
        break;
      case "about":
        newPage = { type: "about" };
        break;
      case "contact":
        newPage = { type: "contact" };
        break;
      default:
        newPage = { type: "homepage" };
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(resolvePage(newPage));
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  }, []);

  useEffect(() => {
    window.addEventListener("navigate", navigate);
    return () => window.removeEventListener("navigate", navigate);
  }, [navigate]);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash || hash === "/") {
        setCurrentPage({ type: "homepage" });
        return;
      }
      if (hash.startsWith("/services/")) {
        const slug = hash.replace("/services/", "");
        setCurrentPage(resolvePage({ type: "service", slug }));
        return;
      }
      if (hash.startsWith("/locations/")) {
        const slug = hash.replace("/locations/", "");
        setCurrentPage(resolvePage({ type: "location", slug }));
        return;
      }
      if (hash.startsWith("/blog/")) {
        const slug = hash.replace("/blog/", "");
        setCurrentPage(resolvePage({ type: "blog", slug }));
        return;
      }
      if (hash === "/blog") {
        setCurrentPage({ type: "blog-listing" });
        return;
      }
      if (hash === "/about") {
        setCurrentPage({ type: "about" });
        return;
      }
      if (hash === "/contact") {
        setCurrentPage({ type: "contact" });
        return;
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (isInitial.current) {
      isInitial.current = false;
      return;
    }
    let hash = "/";
    switch (currentPage.type) {
      case "service":
        hash = `/services/${currentPage.slug}`;
        break;
      case "location":
        hash = `/locations/${currentPage.slug}`;
        break;
      case "blog":
        hash = `/blog/${currentPage.slug}`;
        break;
      case "blog-listing":
        hash = "/blog";
        break;
      case "about":
        hash = "/about";
        break;
      case "contact":
        hash = "/contact";
        break;
    }
    window.history.replaceState(null, "", `#${hash}`);
  }, [currentPage]);

  return (
    <div className={`transition-opacity duration-200 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
      {currentPage.type === "homepage" && <Homepage />}
      {currentPage.type === "service" && <ServicePage slug={currentPage.slug} />}
      {currentPage.type === "location" && <LocationPage slug={currentPage.slug} />}
      {currentPage.type === "blog" && <BlogPage slug={currentPage.slug} />}
      {currentPage.type === "blog-listing" && <BlogListing />}
      {currentPage.type === "about" && <AboutPage />}
      {currentPage.type === "contact" && <ContactPage />}
    </div>
  );
}