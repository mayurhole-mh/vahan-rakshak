"use client";

import { locations, services, siteConfig } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { SectionTitle } from "@/components/section-title";
import { LeadForm } from "@/components/lead-form";
import {
  Shield,
  ClipboardCheck,
  FileCheck,
  MapPin,
  CreditCard,
  FileText,
  ArrowRightLeft,
  Stamp,
  Phone,
  MessageCircle,
  MapPinned,
  Zap,
  TruckIcon,
  IndianRupee,
  Clock,
  Users,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Shield,
  ClipboardCheck,
  FileCheck,
  MapPin,
  CreditCard,
  FileText,
  ArrowRightLeft,
  Stamp,
};

interface LocationPageProps {
  slug: string;
}

export function LocationPage({ slug }: LocationPageProps) {
  const location = locations.find((l) => l.slug === slug);

  if (!location) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <MapPinned className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins-family)]">
            Location Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The location you&apos;re looking for doesn&apos;t exist.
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

  const otherLocations = locations.filter((l) => l.slug !== slug);

  const handleServiceClick = (s: (typeof services)[number]) => {
    window.dispatchEvent(
      new CustomEvent("navigate", {
        detail: { page: "service", slug: s.slug },
      })
    );
  };

  const handleLocationClick = (l: (typeof locations)[number]) => {
    window.dispatchEvent(
      new CustomEvent("navigate", {
        detail: { page: "location", slug: l.slug },
      })
    );
  };

  return (
    <>
      <PageHero
        title={`Commercial Vehicle Services in ${location.name}`}
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "Locations" },
          { label: location.fullName },
        ]}
        description={`Complete commercial vehicle services in ${location.fullName} — insurance, GPS, Fastag, passing, fitness, permits, RC transfer & NOC.`}
      />

      {/* ABOUT THIS LOCATION */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <p className="text-xs sm:text-sm font-semibold text-[#059669] uppercase tracking-widest mb-2 sm:mb-3">
                About {location.name}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-4 sm:mb-6">
                Serving {location.fullName} & Surrounding Areas
              </h2>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                {location.description}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#059669] uppercase tracking-widest mb-2 sm:mb-3">
                Areas We Serve
              </p>
              <div className="flex flex-wrap gap-2">
                {location.areas.map((area, index) => (
                  <span
                    key={index}
                    className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-emerald-50 text-[#059669] text-xs sm:text-sm font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES AVAILABLE */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Our Services"
            title={`Services Available in ${location.name}`}
            description="Complete range of commercial vehicle services at your doorstep."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {services.map((s) => {
              const Icon = iconMap[s.icon] || Shield;
              return (
                <button
                  key={s.slug}
                  onClick={() => handleServiceClick(s)}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-5 sm:p-6 text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#059669] transition-colors">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#059669] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                    {s.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Why Choose Us"
            title={`Why Choose Us in ${location.name}`}
            description="We bring local expertise and professional service to every vehicle owner."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: MapPinned,
                title: "Local Expertise",
                description: "Deep knowledge of local RTO procedures, regulations, and requirements specific to your area.",
              },
              {
                icon: Zap,
                title: "Quick Turnaround",
                description: "Efficient processing with minimal delays. Most services completed faster than industry average.",
              },
              {
                icon: TruckIcon,
                title: "Doorstep Service",
                description: "We come to you — document collection, GPS installation, and consultation at your location.",
              },
              {
                icon: IndianRupee,
                title: "Affordable Pricing",
                description: "Transparent and competitive pricing with no hidden charges. Best value for your money.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-5 sm:p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3 sm:mb-4">
                  <item.icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#059669]" />
                </div>
                <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            label="Our Track Record"
            title={`Trusted in ${location.name}`}
            description="Numbers that speak for our commitment to quality service."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Clock, value: "5+", label: "Years of Service" },
              { icon: TruckIcon, value: "1000+", label: "Vehicles Served" },
              { icon: Users, value: "500+", label: "Satisfied Clients" },
              { icon: ThumbsUp, value: "98%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 sm:p-8 text-center border border-white/10"
              >
                <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 text-[#FBBF24] mx-auto mb-2 sm:mb-4" />
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-[family-name:var(--font-poppins-family)]">
                  {stat.value}
                </p>
                <p className="text-emerald-100/80 text-xs sm:text-sm mt-1 sm:mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#059669] uppercase tracking-widest mb-2 sm:mb-3">
                Get Started Today
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-3 sm:mb-4">
                Need Commercial Vehicle Services in {location.name}?
              </h2>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
                Fill in your details and our team will get back to you within 30
                minutes. Or reach us directly via phone or WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold rounded-full px-6 sm:px-8 py-3 shadow-xl transition-all text-sm sm:text-base"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteConfig.phone}
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full px-6 sm:px-8 py-3 transition-all font-bold text-sm sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
            <div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* OTHER LOCATIONS */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Other Locations"
            title="We Serve Across Pune District"
            description="Find our services in these locations near you."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {otherLocations.map((loc) => (
              <button
                key={loc.slug}
                onClick={() => handleLocationClick(loc)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-5 sm:p-6 text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#059669] transition-colors">
                  <MapPinned className="h-6 w-6 sm:h-7 sm:w-7 text-[#059669] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2">
                  {loc.fullName}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                  {loc.areas.slice(0, 4).join(" • ")}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}