"use client";

import { useState, useEffect, useRef } from "react";
import { services, locations } from "@/lib/data";
import { siteConfig } from "@/lib/data";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Phone, Menu, ChevronDown } from "lucide-react";
import Image from "next/image";

function navigateTo(page: string, slug?: string) {
  window.dispatchEvent(
    new CustomEvent("navigate", {
      detail: { page, slug },
    })
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const locationsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const handleLocationsEnter = () => {
    if (locationsTimeoutRef.current) clearTimeout(locationsTimeoutRef.current);
    setLocationsOpen(true);
  };

  const handleLocationsLeave = () => {
    locationsTimeoutRef.current = setTimeout(
      () => setLocationsOpen(false),
      150
    );
  };

  const handleNavClick = (page: string, slug?: string) => {
    setServicesOpen(false);
    setLocationsOpen(false);
    setMobileOpen(false);
    navigateTo(page, slug);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between">
          {/* Logo - Left Side */}
          <button
            onClick={() => handleNavClick("homepage")}
            className="flex items-center shrink-0"
          >
            <Image
              src="/logo.png"
              alt="Vahan Rakshak — Commercial Vehicle Services"
              width={160}
              height={103}
              priority
              className="h-11 sm:h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation + CTA - Right Side */}
          <div className="hidden lg:flex items-center gap-2 ml-auto">
            <NavLink onClick={() => handleNavClick("homepage")}>Home</NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button className="group relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors">
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#059669] w-0 group-hover:w-full transition-all duration-300" />
              </button>
              {servicesOpen && (
                <div className="absolute top-full right-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 animate-in fade-in-0 zoom-in-95 duration-200">
                  {services.map((service) => (
                    <button
                      key={service.slug}
                      onClick={() =>
                        handleNavClick("service", service.slug)
                      }
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#059669] transition-colors"
                    >
                      {service.shortTitle}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleLocationsEnter}
              onMouseLeave={handleLocationsLeave}
            >
              <button className="group relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors">
                Locations
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    locationsOpen ? "rotate-180" : ""
                  }`}
                />
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#059669] w-0 group-hover:w-full transition-all duration-300" />
              </button>
              {locationsOpen && (
                <div className="absolute top-full right-0 mt-1 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 animate-in fade-in-0 zoom-in-95 duration-200">
                  {locations.map((location) => (
                    <button
                      key={location.slug}
                      onClick={() =>
                        handleNavClick("location", location.slug)
                      }
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#059669] transition-colors"
                    >
                      {location.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <NavLink onClick={() => handleNavClick("blog")}>Blog</NavLink>
            <NavLink onClick={() => handleNavClick("contact")}>
              Contact Us
            </NavLink>

            {/* Call Now Button - Right aligned with nav items */}
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="ml-3 inline-flex items-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] text-white font-semibold px-5 h-9 text-sm rounded-full shadow-lg hover:shadow-xl transition-shadow items-center justify-center shrink-0"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#059669] to-[#10B981] text-white font-semibold px-4 h-8 text-xs rounded-full shadow-lg"
            >
              <Phone className="h-3 w-3" />
              Call
            </a>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className="p-2 text-gray-700 hover:text-[#059669] transition-colors">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 overflow-y-auto p-0">
                <SheetHeader className="border-b border-gray-100 px-6 py-5">
                  <SheetTitle className="text-left flex items-center gap-2">
                    <Image
                      src="/logo.png"
                      alt="Vahan Rakshak"
                      width={140}
                      height={90}
                      className="h-10 w-auto object-contain"
                    />
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col px-4 py-4 gap-1">
                  <MobileLink
                    onClick={() => handleNavClick("homepage")}
                  >
                    Home
                  </MobileLink>

                  {/* Mobile Services Accordion */}
                  <div>
                    <button
                      onClick={() =>
                        setMobileServicesOpen(!mobileServicesOpen)
                      }
                      className="flex w-full items-center justify-between px-3 py-3 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors"
                    >
                      Services
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-4 mb-2 border-l-2 border-emerald-100 pl-4">
                        {services.map((service) => (
                          <button
                            key={service.slug}
                            onClick={() =>
                              handleNavClick("service", service.slug)
                            }
                            className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-[#059669] transition-colors"
                          >
                            {service.shortTitle}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Mobile Locations Accordion */}
                  <div>
                    <button
                      onClick={() =>
                        setMobileLocationsOpen(!mobileLocationsOpen)
                      }
                      className="flex w-full items-center justify-between px-3 py-3 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors"
                    >
                      Locations
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileLocationsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileLocationsOpen && (
                      <div className="ml-4 mb-2 border-l-2 border-emerald-100 pl-4">
                        {locations.map((location) => (
                          <button
                            key={location.slug}
                            onClick={() =>
                              handleNavClick("location", location.slug)
                            }
                            className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-[#059669] transition-colors"
                          >
                            {location.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <MobileLink onClick={() => handleNavClick("blog")}>
                    Blog
                  </MobileLink>
                  <MobileLink onClick={() => handleNavClick("contact")}>
                    Contact Us
                  </MobileLink>

                  <div className="mt-4 px-3">
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] text-white font-semibold px-5 h-11 text-sm rounded-full shadow-lg"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );

  function NavLink({
    children,
    onClick,
  }: {
    children: React.ReactNode;
    onClick: () => void;
  }) {
    return (
      <button
        onClick={onClick}
        className="group relative px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors whitespace-nowrap"
      >
        {children}
        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#059669] w-0 group-hover:w-full transition-all duration-300" />
      </button>
    );
  }

  function MobileLink({
    children,
    onClick,
  }: {
    children: React.ReactNode;
    onClick: () => void;
  }) {
    return (
      <button
        onClick={onClick}
        className="w-full text-left px-3 py-3 text-sm font-medium text-gray-700 hover:text-[#059669] transition-colors rounded-lg hover:bg-emerald-50"
      >
        {children}
      </button>
    );
  }
}