import React from "react";
import Image from "next/image";
import { ArrowRight, Award } from "lucide-react";
import { Container, Button, Badge } from "@/components/ui";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: "Robotic Neuro Rehabilitation",
      desc: "Technology-assisted neuro recovery protocols designed for stroke, paralysis, and complex neurological rehabilitation.",
    },
    {
      title: "Advanced Physiotherapy & Spine Care",
      desc: "Targeted physiotherapy, non-surgical spinal decompression, and joint restoration tailored to your clinical assessment.",
    },
    {
      title: "Dedicated Inpatient Specialty",
      desc: "Structured hospital-based recovery providing scheduled therapy sessions, nursing support, and coordinated rehabilitation.",
    },
  ];

  // Visual Image Composition (Shared between Desktop column & Mobile in-between title/desc)
  const renderVisualMedia = (isMobile = false) => (
    <div className={`relative mx-auto w-full ${isMobile ? "max-w-md sm:max-w-lg" : "max-w-[480px] lg:max-w-none"}`}>
      {/* Main Image Framing */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(16,81,86,0.14)] border border-[#105156]/12 bg-white aspect-[4/3.5] sm:aspect-[4/4.8] group">
        <Image
          src="/images/about/clinic-procedure.webp"
          alt="Clinical spine procedure and neuro rehabilitation at Pain and Paralysis Hospital"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Floating Bottom Trust Chip */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/60 shadow-lg">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <span className="font-heading font-semibold text-secondary text-xs sm:text-sm block">
                Pain &amp; Paralysis Hospital
              </span>
              <span className="text-[11px] sm:text-xs text-text/75 block">
                Neuro Rehabilitation &amp; Physiotherapy • Chennai
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Accent Background Frame */}
      <div
        className="absolute -bottom-4 -left-4 -z-10 w-full h-full rounded-3xl border-2 border-primary/25 hidden sm:block pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#F8FBFB] relative overflow-hidden" id="about">
      {/* Background visual accents */}
      <div
        className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container wide>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-center">
          {/* Desktop Left Column: Visual Composition (5 cols on lg, hidden on mobile/tablet) */}
          <div className="hidden lg:block lg:col-span-5 relative">
            {renderVisualMedia(false)}
          </div>

          {/* Right Column: Editorial Narrative & Pillars (7 cols on lg, 12 cols on mobile) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6">
            {/* Section Tag */}
            <Badge variant="primary" dot size="md">
              About Our Hospital
            </Badge>

            {/* Section Heading */}
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-semibold leading-[1.18] tracking-tight text-secondary">
              A Specialized Clinical Path to Restoring Spine &amp; Neurological Function.
            </h2>

            {/* Mobile / Tablet Image: Positioned strictly between Section Title and Description */}
            <div className="block lg:hidden w-full my-3 sm:my-5">
              {renderVisualMedia(true)}
            </div>

            {/* Lead Prose (Description) */}
            <p className="text-sm sm:text-base text-text/80 leading-relaxed font-sans">
              Pain &amp; Paralysis Hospital in Chennai delivers structured hospital-based inpatient care, advanced robotic neuro rehabilitation, and specialized physiotherapy focused on helping patients recover mobility, functional independence, and quality of life.
            </p>

            {/* 3 Core Value Pillars */}
            <div className="space-y-4 pt-2 w-full">
              {pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="bg-white p-4 sm:p-5 rounded-2xl border border-[#105156]/8 shadow-sm flex items-start gap-4 transition-all hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1CAAB6]/10 text-primary flex items-center justify-center shrink-0 mt-0.5 font-heading font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-base sm:text-lg text-secondary mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text/75 leading-relaxed font-sans">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Button
                href="/about-us"
                variant="primary"
                size="md"
                rounded="full"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="font-semibold shadow-md"
              >
                Learn More About Our Hospital
              </Button>

              <Button
                href="/contact-us"
                variant="outline"
                size="md"
                rounded="full"
                className="border-primary/40 text-secondary hover:bg-primary/5"
              >
                Book Your Consultation
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
