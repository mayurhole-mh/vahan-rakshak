"use client";

import { faqs, siteConfig } from "@/lib/data";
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
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

export function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "Contact Us" },
        ]}
        description="Get in touch with Vahan Rakshak for all your commercial vehicle needs."
      />

      {/* CONTACT INFO + FORM */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* LEFT - Contact Cards */}
            <div className="space-y-4 sm:space-y-5 order-2 lg:order-1">
              <div className="mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm font-semibold text-[#059669] uppercase tracking-widest mb-2 sm:mb-3">
                  Get In Touch
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-3 sm:mb-4">
                  We&apos;d Love to Hear From You
                </h2>
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                  Have a question about our services? Need a quick quote? Want
                  to schedule a doorstep visit? Reach out to us through any of
                  these channels and we&apos;ll respond within 30 minutes during
                  business hours.
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {/* Phone */}
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">Phone</h3>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-gray-600 hover:text-[#059669] transition-colors text-sm sm:text-base"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">
                      WhatsApp
                    </h3>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-[#059669] transition-colors text-sm sm:text-base"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">Email</h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-gray-600 hover:text-[#059669] transition-colors text-sm sm:text-base break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">
                      Office Address
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground mb-0.5 sm:mb-1 text-sm sm:text-base">
                      Business Hours
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Mon - Sat: 9:00 AM - 7:00 PM
                    </p>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Sun: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT - Lead Form */}
            <div className="order-1 lg:order-2">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Visit Us"
            title="Find Our Office"
            description="Located conveniently near Swargate Bus Stand in Pune."
          />
          <div className="rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vahan Rakshak Office Location"
              className="w-full h-64 sm:h-80 lg:h-96"
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="FAQs"
            title="Have Questions?"
            description="Find answers to the most commonly asked questions about our services."
          />
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`contact-faq-${index}`}>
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
      </section>
    </>
  );
}