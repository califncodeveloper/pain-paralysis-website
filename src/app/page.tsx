import type { Metadata } from "next";
import {
  HeroSection,
  ServicesSection,
  AboutSection,
  TeamSection,
  WhatWeDoSection,
  BeforeAfterSection,
  TestimonialsSection,
  LocationSection,
  FAQSection,
} from "@/components/home";

export const metadata: Metadata = {
  title: "Pain & Paralysis Hospital | Advanced Neuro Rehabilitation & Physiotherapy Chennai",
  description:
    "Pain & Paralysis Hospital in Chennai specializing in Advanced Neuro Rehabilitation, Robotic Neuro Care, Advanced Physiotherapy, and Inpatient Specialty Care.",
  alternates: {
    canonical: "https://painandparalysis.com",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TeamSection />
      <WhatWeDoSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <LocationSection />
      <FAQSection />
    </>
  );
}
