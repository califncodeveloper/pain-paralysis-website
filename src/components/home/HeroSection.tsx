import React from "react";
import Image from "next/image";
import {
  Calendar,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui";
import { clinicContactInfo } from "@/data/navigation";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 bg-gradient-to-b from-[#0a3134] via-[#105156] to-[#072427] text-white overflow-hidden">
      {/* Subtle ambient lighting layers */}
      <div
        className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#1CAAB6]/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-[#07CCEC]/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle geometric pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">
          {/* Left Column: Clinical Authority & Storytelling (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 lg:space-y-7">
            {/* Clinical Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent text-xs font-semibold tracking-wider uppercase shadow-lg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
              </span>
              <span className="text-white/95">Pain &amp; Paralysis Hospital</span>
              <span className="text-accent/60">•</span>
              <span className="text-accent">Chennai</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-semibold leading-[1.12] tracking-tight text-white m-0">
              Advanced Neuro Rehabilitation &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-teal-200 to-white drop-shadow-sm">
                Advanced Physiotherapy
              </span>{" "}
              Hospital
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-teal-100/90 leading-relaxed font-sans max-w-2xl">
              Specialized inpatient and outpatient care dedicated to neurological recovery, robotic neuro rehabilitation, advanced physiotherapy, and non-surgical pain relief—helping patients restore strength, mobility, and independence.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 w-full sm:w-auto">
              <Button
                href="/contact-us"
                variant="primary"
                size="lg"
                rounded="full"
                icon={<Calendar className="w-5 h-5 text-white" />}
                iconPosition="left"
                className="font-semibold bg-gradient-to-r from-primary to-[#07CCEC] shadow-[0_8px_32px_rgba(7,204,236,0.4)] text-center justify-center hover:scale-[1.03] hover:shadow-[0_12px_40px_rgba(28,170,182,0.5)] border border-white/25 transition-all duration-300"
              >
                Book Your Consultation
              </Button>

              <Button
                href="/services"
                variant="outline"
                size="lg"
                rounded="full"
                icon={<ArrowRight className="w-5 h-5 text-accent" />}
                iconPosition="right"
                className="border-white/40 !text-white hover:bg-white/10 hover:border-white text-center justify-center backdrop-blur-md shadow-md transition-all duration-300"
              >
                Explore Hospital Services
              </Button>
            </div>

            {/* Quick Contact Numbers */}
            <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-teal-100/90 backdrop-blur-sm">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Call Hospital:</span>
                <a
                  href={`tel:${clinicContactInfo.phone}`}
                  className="font-semibold text-white hover:text-accent underline transition-colors"
                >
                  {clinicContactInfo.phoneDisplay}
                </a>
                {clinicContactInfo.secondaryPhone && (
                  <>
                    <span className="text-white/40">|</span>
                    <a
                      href={`tel:${clinicContactInfo.secondaryPhone}`}
                      className="font-semibold text-white hover:text-accent underline transition-colors"
                    >
                      {clinicContactInfo.secondaryPhoneDisplay}
                    </a>
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Right Column: Clean Authentic Clinical Photograph (5 cols) */}
          <div className="lg:col-span-5 relative w-full">
            {/* Soft Ambient Depth Glow behind frame */}
            <div
              className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-accent/15 to-transparent rounded-3xl blur-2xl opacity-70 pointer-events-none"
              aria-hidden="true"
            />

            {/* Authentic Architectural Photo Frame */}
            <div className="relative mx-auto max-w-[540px] lg:max-w-none rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.55)] border border-white/20 bg-white/5 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3]">
              <Image
                src="/images/hero/hero-slide-02.webp"
                alt="Pain and Paralysis Hospital neuro rehabilitation and physiotherapy facility in Chennai"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                className="object-cover object-center"
              />
              {/* Subtle natural gradient for deep rich contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0a2729]/40 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
