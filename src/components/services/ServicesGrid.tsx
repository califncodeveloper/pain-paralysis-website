import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Activity, ArrowRight } from "lucide-react";
import { equipmentServicesData } from "@/data/equipment-services";
import { Container, Section, SectionHeading } from "@/components/ui";

export const ServicesGrid: React.FC = () => {
  return (
    <Section
      id="services-catalog"
      background="secondary"
      spacing="default"
      className="scroll-mt-20 sm:scroll-mt-24 border-b border-white/10"
      aria-label="Hospital Equipment and Clinical Modalities"
    >
      <Container wide>
        <SectionHeading
          eyebrow="Equipment &amp; Modalities"
          title="Specialised Equipment &amp; Clinical Modalities"
          description="Explore the rehabilitation equipment and treatment modalities available at Pain &amp; Paralysis Hospital."
          theme="dark"
          align="center"
          accent
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-7">
          {equipmentServicesData.map((item, index) => (
            <div
              key={item.id}
              className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white/95 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_20px_40px_rgba(28,170,182,0.25)]"
            >
              <div
                className="h-1 w-full bg-transparent transition-colors duration-300 group-hover:bg-primary"
                aria-hidden="true"
              />

              {/* Placeholder Equipment Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary/20">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  priority={index < 4}
                />
                <div
                  className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-md"
                  aria-hidden="true"
                >
                  <Activity className="h-4 w-4 text-white" />
                </div>
                {item.isPlaceholderImage && (
                  <span className="absolute bottom-2.5 left-2.5 z-10 rounded-md bg-black/65 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-xs">
                    Placeholder photo
                  </span>
                )}
              </div>

              {/* Modality Content */}
              <div className="flex flex-1 flex-col p-5 bg-white text-secondary">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {item.category}
                </span>
                <h3 className="font-heading text-lg font-semibold leading-snug text-secondary">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 font-sans text-xs sm:text-sm leading-relaxed text-text/80">
                  {item.description}
                </p>

                <Link
                  href="/contact-us"
                  className="mt-4 flex items-center justify-between border-t border-black/[0.08] pt-3.5 text-xs sm:text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                  <span>Enquire About This Modality</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
