"use client";

import { services, locations, siteConfig } from "@/lib/data";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import Image from "next/image";

function navigateTo(page: string, slug?: string) {
  window.dispatchEvent(
    new CustomEvent("navigate", {
      detail: { page, slug },
    })
  );
}

export function Footer() {
  return (
    <footer className="bg-[#047857] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => navigateTo("homepage")}
              className="inline-block mb-3 sm:mb-4"
            >
              <Image
                src="/logo.png"
                alt="Vahan Rakshak"
                width={160}
                height={103}
                className="h-10 sm:h-14 w-auto object-contain brightness-0 invert"
              />
            </button>
            <p className="text-emerald-100/70 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 max-w-xs">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-[family-name:var(--font-poppins-family)] text-sm sm:text-base font-semibold text-white mb-3 sm:mb-5">
              Our Services
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <button
                    onClick={() => navigateTo("service", service.slug)}
                    className="text-emerald-100/70 hover:text-[#FBBF24] transition-colors text-xs sm:text-sm text-left"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations Column */}
          <div>
            <h3 className="font-[family-name:var(--font-poppins-family)] text-sm sm:text-base font-semibold text-white mb-3 sm:mb-5">
              Locations
            </h3>
            <ul className="space-y-1.5 sm:space-y-2.5">
              {locations.map((location) => (
                <li key={location.slug}>
                  <button
                    onClick={() => navigateTo("location", location.slug)}
                    className="text-emerald-100/70 hover:text-[#FBBF24] transition-colors text-xs sm:text-sm text-left"
                  >
                    {location.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-[family-name:var(--font-poppins-family)] text-sm sm:text-base font-semibold text-white mb-3 sm:mb-5">
              Contact Us
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2.5 sm:gap-3">
                <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24] mt-0.5 shrink-0" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-emerald-100/70 hover:text-[#FBBF24] transition-colors text-xs sm:text-sm"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3">
                <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-emerald-100/70 hover:text-[#FBBF24] transition-colors text-xs sm:text-sm break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 sm:gap-3">
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#FBBF24] mt-0.5 shrink-0" />
                <span className="text-emerald-100/70 text-xs sm:text-sm leading-relaxed">
                  {siteConfig.address}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <p className="text-center text-emerald-100/60 text-xs sm:text-sm">
            © {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved. | {siteConfig.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}