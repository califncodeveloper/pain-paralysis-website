import React from "react";
import { ShieldCheck, Users, Brain } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

/**
 * [PLACEHOLDER] Clinical Leadership pillars / team details.
 * Client will share additional leadership profiles and bios.
 */
const leadershipHighlights = [
  {
    title: "Neuro Rehabilitation Direction",
    description:
      "[PLACEHOLDER: Overview of clinical oversight for stroke, spinal cord injury, and robotic neuro rehabilitation programs.]",
    icon: Brain,
  },
  {
    title: "Evidence-Led Treatment Protocols",
    description:
      "[PLACEHOLDER: Overview of clinical quality standards, assessment reviews, and recovery tracking.]",
    icon: ShieldCheck,
  },
  {
    title: "Multidisciplinary Care Team",
    description:
      "[PLACEHOLDER: Overview of physiotherapists, rehabilitation specialists, and nursing team coordination.]",
    icon: Users,
  },
];

export const ClinicalLeadershipSection: React.FC = () => {
  return (
    <section
      id="clinical-leadership"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#105156]/10 scroll-mt-20 sm:scroll-mt-24"
      aria-labelledby="clinical-leadership-heading"
    >
      <Container wide>
        <SectionHeading
          eyebrow="Governance & Expertise"
          title="Clinical Leadership"
          description="Experienced clinical direction guiding advanced neuro rehabilitation, pain management, and spine care across every patient recovery plan."
          align="center"
          accent
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {leadershipHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#105156]/12 bg-[#F8FBFB] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-white hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-secondary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text/75 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
