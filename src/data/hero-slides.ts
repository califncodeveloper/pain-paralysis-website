import type { HeroSlideItem } from "@/types";

/**
 * Home Page Hero Slider — 3 Auto-Rotating Slides
 * Swap `image` paths below once the client sends final real photos.
 */
export const heroSlidesData: HeroSlideItem[] = [
  {
    id: "hero-slide-neuro-rehab",
    slideNumber: 1,
    heading: "Advanced Neuro Rehabilitation",
    supportingText:
      "Robotic neuro recovery and specialised rehabilitation for stroke, spinal cord injury, and neurological conditions.",
    buttonLabel: "Book Your Consultation",
    destinationRoute: "/contact-us",
    // [PLACEHOLDER IMAGE] Swap with final Neuro Rehabilitation photo
    image: "/images/services/neuro-physiotherapy.webp",
    imageAlt:
      "Neuro Rehabilitation therapy placeholder photo — replace with final hospital Neuro Rehabilitation image",
  },
  {
    id: "hero-slide-pain-management",
    slideNumber: 2,
    heading: "Pain Management",
    supportingText:
      "Targeted, non-surgical pain relief programs designed to reduce chronic pain and restore daily comfort.",
    buttonLabel: "Book Your Consultation",
    destinationRoute: "/contact-us",
    // [PLACEHOLDER IMAGE] Swap with final Pain Management photo
    image: "/images/hero/hero-slide-02.webp",
    imageAlt:
      "Pain Management treatment placeholder photo — replace with final hospital Pain Management image",
  },
  {
    id: "hero-slide-spine-care",
    slideNumber: 3,
    heading: "Spine Care",
    supportingText:
      "Precision spinal decompression, chiropractic care, and advanced physiotherapy for lasting spine health.",
    buttonLabel: "Book Your Consultation",
    destinationRoute: "/contact-us",
    // [PLACEHOLDER IMAGE] Swap with final Spine Care photo
    image: "/images/hero/hero-slide-01.webp",
    imageAlt:
      "Spine Care treatment placeholder photo — replace with final hospital Spine Care image",
  },
];
