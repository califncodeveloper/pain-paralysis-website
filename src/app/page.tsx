import type { Metadata } from "next";
import {
  HeroSlider,
  ServicesSection,
  AboutSection,
  ClinicalInvestigationSection,
  WhatWeDoSection,
  ClinicalLeadershipSection,
  TeamSection,
} from "@/components/home";

export const metadata: Metadata = {
  title: "Pain & Paralysis Hospital | Advanced Neuro Rehabilitation, Pain Management & Spine Care",
  description:
    "Pain & Paralysis Hospital in Virugambakkam, Chennai — specialising in Advanced Neuro Rehabilitation, Pain Management, Spine Care, and Robotic Neuro Recovery.",
  alternates: {
    canonical: "https://painandparalysis.com",
  },
};

/**
 * Home Page Section Order:
 * A. Hero Image Slider (Neuro Rehabilitation / Pain Management / Spine Care)
 * B–F. Hospital & Specialised Rehabilitation Services (4 key points, 3 focus areas, Conditions We Treat, Explore Our Main Services CTA)
 * G. Why Pain and Paralysis
 * I. Clinical Investigation (placed immediately after Why Pain and Paralysis)
 * H. Our Treatment Methodology
 * J. Clinical Leadership
 * K. Meet Our Doctor (followed by existing Footer)
 */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <AboutSection />
      <ClinicalInvestigationSection />
      <WhatWeDoSection />
      <ClinicalLeadershipSection />
      <TeamSection />
    </>
  );
}
