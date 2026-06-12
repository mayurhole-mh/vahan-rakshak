"use client";

import { PageHero } from "@/components/page-hero";
import { SectionTitle } from "@/components/section-title";
import {
  Truck,
  Target,
  Eye,
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  Zap,
  Users,
  MapPinned,
  Layers,
  ThumbsUp,
  Clock,
  type LucideIcon,
} from "lucide-react";

export function AboutPage() {
  return (
    <>
      <PageHero
        title="About Vahan Rakshak"
        breadcrumb={[
          { label: "Home", page: "homepage" },
          { label: "About Us" },
        ]}
        description="Your trusted partner for all commercial vehicle services in Maharashtra."
      />

      {/* OUR STORY */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#059669] uppercase tracking-widest mb-2 sm:mb-3">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-poppins-family)] text-foreground mb-4 sm:mb-6">
                Making Commercial Vehicle Services Simple
              </h2>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                Vahan Rakshak was founded with a simple mission — to make
                commercial vehicle services accessible, affordable, and
                hassle-free for every vehicle owner in Maharashtra. We understand
                that managing commercial vehicles involves navigating complex RTO
                procedures, insurance paperwork, and compliance requirements that
                can be overwhelming for business owners and individual operators
                alike. Our team of experienced professionals brings decades of
                combined expertise in commercial vehicle documentation,
                insurance, and compliance. We have served over 1000 vehicle owners
                across Pune district and continue to expand our services to all
                of Maharashtra. What sets us apart is our commitment to doorstep
                service, transparent pricing, and quick turnaround times. We
                don&apos;t just process paperwork — we become your trusted partner
                in keeping your commercial vehicles road-legal and your business
                running smoothly.
              </p>
            </div>
            <div className="rounded-2xl sm:rounded-3xl shadow-2xl bg-gradient-to-br from-emerald-100 to-amber-50 h-56 sm:h-72 lg:h-80 flex items-center justify-center">
              <Truck className="h-16 w-16 sm:h-20 sm:w-20 text-[#059669]/40" />
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            label="Our Purpose"
            title="Mission & Vision"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {/* Mission Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/20">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#059669]/20 flex items-center justify-center mb-4 sm:mb-6">
                <Target className="h-6 w-6 sm:h-7 sm:w-7 text-[#10B981]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-poppins-family)] text-white mb-3 sm:mb-4">
                Our Mission
              </h3>
              <p className="text-emerald-100/80 leading-relaxed text-sm sm:text-base lg:text-lg">
                To provide hassle-free, affordable, and doorstep commercial
                vehicle services to every operator in Maharashtra, ensuring
                complete compliance and peace of mind.
              </p>
            </div>
            {/* Vision Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/20">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#EAB308]/20 flex items-center justify-center mb-4 sm:mb-6">
                <Eye className="h-6 w-6 sm:h-7 sm:w-7 text-[#FBBF24]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-poppins-family)] text-white mb-3 sm:mb-4">
                Our Vision
              </h3>
              <p className="text-emerald-100/80 leading-relaxed text-sm sm:text-base lg:text-lg">
                To become Maharashtra&apos;s most trusted and comprehensive
                commercial vehicle services platform, setting the standard for
                quality and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Core Values"
            title="What We Stand For"
            description="Our values guide everything we do — from how we serve our clients to how we grow our business."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Trust & Transparency",
                description:
                  "We believe in complete transparency in pricing, processes, and communication. No hidden fees, no surprises.",
              },
              {
                icon: GraduationCap,
                title: "Expert Knowledge",
                description:
                  "Our team brings decades of expertise in RTO procedures, insurance, and compliance. We stay updated on every regulation change.",
              },
              {
                icon: HeartHandshake,
                title: "Customer First",
                description:
                  "Every decision we make is guided by what's best for our customers. Your convenience and satisfaction are our top priorities.",
              },
              {
                icon: Zap,
                title: "Quick Turnaround",
                description:
                  "We understand that time is money for commercial vehicle operators. We optimize every process for the fastest possible completion.",
              },
            ].map((value, index) => {
              const Icon = value.icon as LucideIcon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-5 sm:p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3 sm:mb-4">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#059669]" />
                  </div>
                  <h3 className="font-[family-name:var(--font-poppins-family)] text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY VAHAN RAKSHAK - STATS */}
      <section className="bg-gray-50 py-12 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="By The Numbers"
            title="Why Vahan Rakshak"
            description="Our track record speaks for itself."
          />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: Truck, value: "1000+", label: "Vehicles Served" },
              { icon: Users, value: "50+", label: "Fleet Clients" },
              { icon: MapPinned, value: "9+", label: "Locations" },
              { icon: Layers, value: "8+", label: "Services Offered" },
              { icon: Clock, value: "5+", label: "Years Experience" },
              { icon: ThumbsUp, value: "98%", label: "Satisfaction Rate" },
            ].map((stat, index) => {
              const Icon = stat.icon as LucideIcon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-5 sm:p-6 lg:p-8 text-center hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#059669]" />
                  </div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#059669] font-[family-name:var(--font-poppins-family)]">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}