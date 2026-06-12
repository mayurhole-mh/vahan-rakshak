"use client";

import { services, siteConfig } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { SectionTitle } from "@/components/section-title";
import { LeadForm } from "@/components/lead-form";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  CheckCircle2,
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
  Truck,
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

interface ServicePageProps {
  slug: string;
}

export function ServicePage({ slug }: ServicePageProps) {
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <Truck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins-family)]">
            Service Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The service you&apos;re looking for doesn&apos;t exist.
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

  const ServiceIcon = iconMap[service.icon] || Shield;
  const relatedServices = services.filter((s) => s.slug !== slug);

  const handleServiceClick = (s: (typeof services)[number]) => {
    window.dispatchEvent(
      new CustomEvent("navigate", {
        detail: { page: "service", slug: s.slug },
      })
    );
  };

  return (
    <>
      <PageHero
        title={service.title}
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "Services" },
          { label: service.title },
        ]}
        description={service.description}
      />

      {/* SERVICE DETAIL SECTION */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-8 sm:space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-4 sm:mb-6">
                  About {service.title}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                  {service.description} At Vahan Rakshak, we have a dedicated team
                  of professionals who specialize in {service.shortTitle.toLowerCase()}{" "}
                  for all types of commercial vehicles including trucks, buses,
                  tempos, autos, tankers, and trailers. Our experts handle the
                  entire process from documentation to completion, ensuring you
                  have a hassle-free experience. We serve clients across Pune
                  district and all of Maharashtra with doorstep service and
                  transparent pricing.
                </p>
              </div>

              {/* Features Grid */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-4 sm:mb-6">
                  What&apos;s Included
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {service.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 sm:gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#059669] shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Section */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-6 sm:mb-8">
                  How It Works
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex gap-3 sm:gap-4">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#059669] to-[#10B981] text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground text-sm sm:text-base">
                          Step {index + 1}
                        </h3>
                        <p className="text-gray-600 mt-1 text-sm sm:text-base">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Section */}
              {service.faqs && service.faqs.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-6 sm:mb-8">
                    Frequently Asked Questions
                  </h2>
                  <Accordion type="single" collapsible className="w-full">
                    {service.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`faq-${index}`}>
                        <AccordionTrigger className="text-left text-sm sm:text-base text-foreground font-medium hover:no-underline">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 text-sm leading-relaxed">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN - Sticky (desktop only) */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 space-y-4 sm:space-y-6">
                <LeadForm />

                {/* Need Help Card */}
                <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 border border-gray-100">
                  <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
                    Need Help?
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 sm:mb-5">
                    Our team is ready to assist you with any queries about {service.shortTitle.toLowerCase()}.
                  </p>
                  <div className="space-y-3">
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white font-bold rounded-full px-5 sm:px-6 py-3 shadow-lg transition-all w-full text-sm sm:text-base"
                    >
                      <Phone className="h-4 w-4" />
                      Call Us Now
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full px-5 sm:px-6 py-3 transition-all w-full font-bold text-sm sm:text-base"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES SECTION */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Other Services"
            title="Explore More Services"
            description="We offer a complete range of commercial vehicle services to keep your business running smoothly."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {relatedServices.map((s) => {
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
    </>
  );
}