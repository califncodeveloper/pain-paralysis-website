import React from "react";
import {
  ArrowRight,
  BedDouble,
  Brain,
  HeartPulse,
  CheckCircle2,
  Activity,
  Stethoscope,
} from "lucide-react";
import { Container, Button, SectionHeading } from "@/components/ui";

/**
 * 4 Key Points shown under the section heading
 * (Replace placeholder 4th item once confirmed by client)
 */
const keyHighlights = [
  "Robotic Neuro Rehabilitation",
  "Advanced Physiotherapy",
  "Chiropractic",
  "[PLACEHOLDER: 4th key point — to be confirmed]",
];

/**
 * 3 Focus Areas (replacing the old filter tabs & 10+ service cards)
 * Layout follows client's handwritten home page sketch (Image 1).
 */
const focusAreas = [
  {
    id: "inpatient-specialty-care",
    title: "Inpatient Specialty Care",
    description:
      "Dedicated inpatient rehabilitation accommodations offering structured daily therapy, nursing support, and coordinated recovery.",
    icon: BedDouble,
  },
  {
    id: "neurological-advanced-rehab",
    title: "Neurological & Advanced Rehabilitation",
    description:
      "Technology-assisted neuro recovery programs designed for stroke, spinal cord injury, and complex neurological conditions.",
    icon: Brain,
  },
  {
    id: "pain-management",
    title: "Pain Management",
    description:
      "Non-surgical pain management and spine care protocols focused on relieving chronic discomfort and restoring mobility.",
    icon: HeartPulse,
  },
];

/**
 * Conditions We Treat
 * Core 4 from brief + additional 3 from client's handwritten sketch (Image 1).
 * Easy to add/remove items here during upcoming revision rounds.
 */
const conditionsWeTreat = [
  {
    title: "Stroke Rehabilitation",
    description: "Structured motor recovery and gait retraining after stroke.",
    icon: Brain,
  },
  {
    title: "Spinal Cord Injury",
    description: "Intensive neurological rehabilitation for strength and independence.",
    icon: Activity,
  },
  {
    title: "Parkinsonism",
    description: "Balance, posture, and mobility training tailored to movement disorders.",
    icon: Stethoscope,
  },
  {
    title: "Post-operative Care",
    description: "Guided rehabilitation supporting safe recovery after surgery.",
    icon: HeartPulse,
  },
  {
    title: "Orthopedic Rehabilitation",
    description: "Joint, muscle, and spine recovery for injury and mobility restoration.",
    icon: CheckCircle2,
  },
  {
    title: "Accident Brain Injury Care",
    description: "Multidisciplinary neurological care for traumatic brain injury recovery.",
    icon: Brain,
  },
  {
    title: "Pain Management",
    description: "Conservative, non-surgical care for acute and chronic pain conditions.",
    icon: HeartPulse,
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden scroll-mt-20 sm:scroll-mt-24"
    >
      <Container wide>
        {/* B. Section Heading & Intro Line (kept exactly as requested) */}
        <SectionHeading
          eyebrow="Hospital Care & Specialised Services"
          title="Hospital and Specialised Rehabilitation Services"
          description="Comprehensive robotic neuro rehabilitation, advanced physiotherapy, inpatient facility and non-surgical pain management programs in Chennai."
          align="center"
          accent
        />

        {/* 4 Key Points (replacing old "Robotic Neuro Physiotherapy" bullet) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {keyHighlights.map((point, index) => (
            <div
              key={point}
              className="flex items-center gap-3 rounded-2xl border border-[#105156]/12 bg-[#F8FBFB] px-4 py-3.5 text-sm font-semibold text-secondary shadow-xs"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-bold">
                {index + 1}
              </span>
              <span className="leading-snug">{point}</span>
            </div>
          ))}
        </div>

        {/* D. 3 Focus Areas */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {focusAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.id}
                className="group rounded-3xl border border-[#105156]/12 bg-white p-7 sm:p-8 shadow-[0_8px_30px_rgba(16,81,86,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_rgba(28,170,182,0.12)]"
              >
                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-secondary mb-3">
                  {area.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-text/80 leading-relaxed font-sans">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* E. Conditions We Treat */}
        <div className="mt-16 lg:mt-20 pt-14 border-t border-[#105156]/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              Specialised Care
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-secondary">
              Conditions We Treat
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-text/75 font-sans">
              Targeted rehabilitation programs for neurological, spinal, orthopedic, and post-operative recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {conditionsWeTreat.map((condition) => {
              const Icon = condition.icon;
              return (
                <div
                  key={condition.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#105156]/10 bg-[#F8FBFB] p-5 transition-all hover:border-primary/35 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-secondary leading-snug mb-1">
                      {condition.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-text/75 leading-relaxed font-sans">
                      {condition.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* F. Single Prominent "Explore Our Main Services" Button */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <Button
            href="/services"
            variant="primary"
            size="lg"
            rounded="full"
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="font-semibold px-8 sm:px-10 shadow-lg hover:shadow-xl"
          >
            Explore Our Main Services
          </Button>
        </div>
      </Container>
    </section>
  );
};
