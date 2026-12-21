import React from "react";
import { Microscope, Activity, ScanLine, ClipboardCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

/**
 * [PLACEHOLDER] Clinical Investigation items.
 * Replace titles, descriptions, and icons once the client confirms exact diagnostic equipment.
 */
const investigationItems = [
  {
    title: "Neurological Assessment",
    description:
      "[PLACEHOLDER: Brief overview of neurological screening and reflex/motor evaluation protocols.]",
    icon: ClipboardCheck,
  },
  {
    title: "Gait & Movement Analysis",
    description:
      "[PLACEHOLDER: Brief overview of balance, posture, and walking-pattern assessment.]",
    icon: Activity,
  },
  {
    title: "Diagnostic Imaging Review",
    description:
      "[PLACEHOLDER: Brief overview of MRI/radiology correlation and clinical investigation.]",
    icon: ScanLine,
  },
  {
    title: "Neuromuscular Testing",
    description:
      "[PLACEHOLDER: Brief overview of EMG/nerve conduction or other diagnostic evaluations.]",
    icon: Microscope,
  },
];

export const ClinicalInvestigationSection: React.FC = () => {
  return (
    <section
      id="clinical-investigation"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FBFB] border-t border-[#105156]/10 scroll-mt-20 sm:scroll-mt-24"
      aria-labelledby="clinical-investigation-heading"
    >
      <Container wide>
        <SectionHeading
          eyebrow="Diagnostics & Assessment"
          title="Clinical Investigation"
          description="[PLACEHOLDER: Intro line describing how diagnostic investigations guide personalised neuro rehabilitation and pain management plans — to be confirmed by client.]"
          align="center"
          accent
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {investigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#105156]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary mb-2">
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
