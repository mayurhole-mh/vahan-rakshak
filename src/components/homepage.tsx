"use client";

import {
  Phone,
  MessageCircle,
  CheckCircle,
  Shield,
  Clock,
  MapPin,
  Users,
  Zap,
  Truck,
  IndianRupee,
  Star,
  Mail,
  ClipboardCheck,
  FileCheck,
  CreditCard,
  FileText,
  ArrowRightLeft,
  Stamp,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SectionTitle } from "@/components/section-title";
import { LeadForm } from "@/components/lead-form";
import {
  services,
  reviews,
  faqs,
  locations,
  siteConfig,
} from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  ClipboardCheck,
  FileCheck,
  MapPin,
  CreditCard,
  FileText,
  ArrowRightLeft,
  Stamp,
};

const whyChooseUs = [
  {
    icon: Zap,
    title: "Fast Processing",
    description:
      "Quick turnaround on all services. Most requests processed within 24-48 hours, saving you valuable time and keeping your vehicles on the road.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our team has years of experience handling commercial vehicle documentation across Maharashtra. We know the RTO processes inside out.",
  },
  {
    icon: Truck,
    title: "Doorstep Support",
    description:
      "We come to you. Whether it's GPS installation, document collection, or consultations, our team provides doorstep service across Pune.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description:
      "Competitive and transparent pricing with no hidden charges. We compare quotes from multiple providers to get you the best deal every time.",
  },
];

const statsData = [
  { icon: Shield, value: "1000+", label: "Vehicles Served" },
  { icon: Users, value: "50+", label: "Fleet Clients" },
  { icon: MapPin, value: "9+", label: "Locations" },
  { icon: Clock, value: "8+", label: "Services" },
];

export function Homepage() {
  const handleNavigate = (page: string, slug: string) => {
    window.dispatchEvent(
      new CustomEvent("navigate", { detail: { page, slug } })
    );
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <main>
      {/* ========== 1. HERO SECTION ========== */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-amber-50 pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#059669]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-3 h-3 bg-[#059669]/30 rounded-full animate-bounce-subtle" />
        <div className="absolute top-40 left-20 w-2 h-2 bg-[#EAB308]/40 rounded-full animate-bounce-subtle [animation-delay:0.5s]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* LEFT COLUMN */}
            <div className="animate-slide-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white rounded-full shadow-md px-4 py-2 text-sm font-medium text-gray-700 mb-6 sm:mb-8">
                <CheckCircle className="w-4 h-4 text-[#059669]" />
                <span className="hidden sm:inline">Trusted by 1000+ Vehicle Owners in Maharashtra</span>
                <span className="sm:hidden">Trusted by 1000+ Owners</span>
              </div>

              {/* H1 */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-[family-name:var(--font-poppins-family)] leading-tight text-foreground">
                One Stop Solution For Commercial Vehicles
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-xl text-gray-600 mt-4 sm:mt-6 max-w-xl leading-relaxed">
                Insurance, GPS, Fastag, Passing, Fitness and Permit Services
                Across Pune District.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#EAB308] text-[#EAB308] hover:bg-[#EAB308] hover:text-white font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Now
                </a>
              </div>

              {/* Stats row - highlighted cards */}
              <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl px-3 py-3 sm:px-5 sm:py-4 text-center shadow-lg border border-emerald-100">
                  <span className="block text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#059669] to-[#10B981] bg-clip-text text-transparent font-[family-name:var(--font-poppins-family)] leading-tight">
                    1000+
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-1">Vehicles</p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl px-3 py-3 sm:px-5 sm:py-4 text-center shadow-lg border border-emerald-100">
                  <span className="block text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#059669] to-[#10B981] bg-clip-text text-transparent font-[family-name:var(--font-poppins-family)] leading-tight">
                    50+
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-1">
                    Fleet Clients
                  </p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl px-3 py-3 sm:px-5 sm:py-4 text-center shadow-lg border border-emerald-100">
                  <span className="block text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#059669] to-[#10B981] bg-clip-text text-transparent font-[family-name:var(--font-poppins-family)] leading-tight">
                    9+
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-1">Locations</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - Lead Form */}
            <div className="animate-slide-up [animation-delay:0.2s] mt-4 lg:mt-0">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ========== 2. STATS SECTION ========== */}
      <section className="relative z-10 bg-gray-50 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 px-4 sm:px-8 py-8 sm:py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
              {statsData.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-emerald-50 to-amber-50 flex items-center justify-center shrink-0">
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-[#059669]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold bg-gradient-to-r from-[#059669] to-[#10B981] bg-clip-text text-transparent font-[family-name:var(--font-poppins-family)]">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-500 truncate">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3. WHY CHOOSE US SECTION ========== */}
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Why Choose Us"
            title="Trusted By Vehicle Owners Across Maharashtra"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {whyChooseUs.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-5 sm:p-6 flex flex-col gap-3 sm:gap-4 group"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-[#059669]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-[family-name:var(--font-poppins-family)] text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== 4. SERVICES SECTION ========== */}
      <section className="bg-gray-50 py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Our Services"
            title="Complete Commercial Vehicle Solutions"
            description="From insurance to NOC, we handle everything your commercial vehicle needs."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon] || Shield;
              return (
                <div
                  key={service.slug}
                  onClick={() =>
                    handleNavigate("service", service.slug)
                  }
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-5 sm:p-6 flex flex-col gap-3 sm:gap-4 h-full group cursor-pointer"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white shadow-lg mx-auto flex items-center justify-center mb-2 sm:mb-4 border border-gray-100 group-hover:shadow-xl transition-shadow duration-300">
                    <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-[#059669]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-[family-name:var(--font-poppins-family)] text-center text-foreground">
                    {service.shortTitle}
                  </h3>
                  <p className="text-gray-600 text-sm text-center line-clamp-3">
                    {service.description}
                  </p>
                  <p className="text-[#059669] font-medium text-sm text-center mt-auto">
                    Learn More →
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== 5. REVIEWS SECTION ========== */}
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Customer Reviews"
            title="What Our Clients Say"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 p-5 sm:p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-[#EAB308] text-[#EAB308]"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center shrink-0">
                    <span className="text-[#059669] font-bold text-sm">
                      {getInitials(review.name)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold font-[family-name:var(--font-poppins-family)] text-foreground truncate">
                      {review.name}
                    </p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 6. FAQ SECTION ========== */}
      <section className="bg-gray-50 py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="FAQs"
            title="Frequently Asked Questions"
          />
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border-gray-200"
                >
                  <AccordionTrigger className="text-sm sm:text-base font-medium text-gray-700 hover:no-underline hover:text-[#059669] transition-colors text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 text-sm leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ========== 7. CTA SECTION ========== */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 py-16 sm:py-24 lg:py-28 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#059669]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            label="Get Started Today"
            title="Need Commercial Vehicle Services?"
            description="Contact us now for a free consultation."
            light
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6 sm:mt-8">
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ========== 8. CONTACT SECTION ========== */}
      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle label="Contact Us" title="Get In Touch" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* LEFT: Contact Info Cards */}
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Phone */}
              <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#059669]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="text-base sm:text-lg font-bold text-foreground">
                    {siteConfig.phone}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#059669]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">WhatsApp</p>
                  <p className="text-base sm:text-lg font-bold text-foreground">
                    {siteConfig.phone}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#059669]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-base sm:text-lg font-bold text-foreground break-all">
                    {siteConfig.email}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#059669]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="text-sm sm:text-base font-bold text-foreground leading-relaxed">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Google Maps */}
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl min-h-[250px] sm:min-h-[350px] lg:min-h-[400px]">
              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "250px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vahan Rakshak Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== 9. LOCATIONS SECTION ========== */}
      <section className="bg-gray-50 py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Service Areas"
            title="We Serve Across Pune District"
            description="Providing commercial vehicle services in major locations. We also serve all of Maharashtra."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {locations.map((location) => (
              <div
                key={location.slug}
                onClick={() =>
                  handleNavigate("location", location.slug)
                }
                className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl p-4 sm:p-5 text-center cursor-pointer group"
              >
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#059669] mx-auto mb-1.5 sm:mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-sm sm:text-base font-bold font-[family-name:var(--font-poppins-family)] group-hover:text-[#059669] transition-colors text-foreground">
                  {location.name}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 group-hover:text-[#059669] transition-colors mt-0.5 sm:mt-1">
                  View Services →
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}