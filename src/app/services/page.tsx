import type { Metadata } from "next";
import {
  ServicesHero,
  ServicesGrid,
  ServicesCTA,
} from "@/components/services";

export const metadata: Metadata = {
  title: "Specialised Hospital and Clinical Modalities",
  description:
    "Explore the rehabilitation equipment and clinical modalities available at Pain & Paralysis Hospital in Chennai.",
  alternates: {
    canonical: "https://painandparalysis.com/services",
  },
  openGraph: {
    title: "Specialised Hospital and Clinical Modalities | Pain & Paralysis Hospital",
    description:
      "From Pain to Power – Explore Hospital Services, equipment, and clinical modalities at Pain & Paralysis Hospital in Chennai.",
    url: "https://painandparalysis.com/services",
    siteName: "Pain & Paralysis Hospital",
    images: [
      {
        url: "/images/services/spine-decompression.webp",
        width: 455,
        height: 533,
        alt: "Pain and Paralysis Hospital equipment and clinical modalities",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServicesCTA
        heading="Discuss Your Hospital & Consultation Options"
        description="Have questions about our rehabilitation equipment, robotic neuro care, or pain management modalities? Contact our hospital team in Chennai to schedule a consultation."
      />
    </>
  );
}
