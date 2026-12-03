/**
 * Application constants and site-wide metadata definitions.
 */

export const SITE_CONFIG = {
  name: "Pain and Paralysis Hospital",
  description:
    "Advanced Neuro Rehabilitation, Robotic Neuro Care, and Physiotherapy Hospital in Chennai.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://painandparalysis.com",
  ogImage: "/images/common/og-image.jpg",
  contact: {
    phone: "+91 80155 59609",
    secondaryPhone: "+91 96771 33564",
    email: "info@painandparalysis.com",
    address: "Chennai, Tamil Nadu - 600092",
  },
} as const;

export const ROUTES = {
  home: "/",
  aboutUs: "/about-us",
  services: "/services",
  tipsArticles: "/tips-articles",
  gallery: "/gallery",
  faqs: "/faqs",
} as const;

