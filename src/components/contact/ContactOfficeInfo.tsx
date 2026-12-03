import React from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui";
import { clinicContactInfo } from "@/data/navigation";

export const ContactOfficeInfo: React.FC = () => {
  const renderFacilityImage = () => (
    <div className="relative aspect-[2.06/1] w-full overflow-hidden rounded-xl border border-secondary/10 bg-surface shadow-xs group">
      <Image
        src={clinicContactInfo.facilityImage || "/images/common/clinic-exterior.webp"}
        alt="Pain and Paralysis Hospital facility in Chennai"
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-secondary/90 text-white text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded backdrop-blur-xs flex items-center gap-1.5 shadow-xs">
        <Building2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
        <span>Pain &amp; Paralysis Hospital • Chennai</span>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl bg-white border border-secondary/15 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between h-full">
      <div>
        {/* Card Eyebrow & Title */}
        <div className="border-b border-secondary/10 pb-5 mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
            Hospital Contact Details
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-secondary">
            Pain &amp; Paralysis Hospital Chennai
          </h2>

          {/* Mobile Image */}
          <div className="block lg:hidden my-4">
            {renderFacilityImage()}
          </div>

          <p className="text-sm text-charcoal/80 font-sans mt-2 leading-relaxed">
            Specializing in Advanced Neuro Rehabilitation, Robotic Neuro Care, Advanced Physiotherapy, and Inpatient Specialty Care in Chennai.
          </p>
        </div>

        {/* Desktop Facility Preview */}
        <div className="hidden lg:block mb-6">
          {renderFacilityImage()}
        </div>

        {/* Structured Contact Details List */}
        <div className="space-y-5">
          {/* Physical Address */}
          <div className="flex items-start gap-3.5">
            <div
              className="p-2.5 rounded-lg bg-surface text-primary shrink-0 mt-0.5 border border-secondary/10"
              aria-hidden="true"
            >
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs uppercase font-semibold text-charcoal/60 tracking-wider">
                Location
              </span>
              <a
                href={clinicContactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-[15px] font-sans text-secondary font-medium hover:text-primary transition-colors duration-200 mt-0.5 block leading-relaxed"
                aria-label={`View hospital address on Google Maps: ${clinicContactInfo.address}`}
              >
                {clinicContactInfo.address}
              </a>
            </div>
          </div>

          {/* Telephone Lines */}
          <div className="flex items-start gap-3.5">
            <div
              className="p-2.5 rounded-lg bg-surface text-primary shrink-0 mt-0.5 border border-secondary/10"
              aria-hidden="true"
            >
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs uppercase font-semibold text-charcoal/60 tracking-wider">
                Telephone Numbers
              </span>
              <div className="mt-1 space-y-1">
                <a
                  href={`tel:${clinicContactInfo.phone}`}
                  className="text-base sm:text-lg font-semibold text-primary hover:text-secondary transition-colors block"
                  aria-label={`Call Pain and Paralysis Hospital at ${clinicContactInfo.phoneDisplay}`}
                >
                  {clinicContactInfo.phoneDisplay}
                </a>
                {clinicContactInfo.secondaryPhone && (
                  <a
                    href={`tel:${clinicContactInfo.secondaryPhone}`}
                    className="text-base sm:text-lg font-semibold text-primary hover:text-secondary transition-colors block"
                    aria-label={`Call Pain and Paralysis Hospital at ${clinicContactInfo.secondaryPhoneDisplay}`}
                  >
                    {clinicContactInfo.secondaryPhoneDisplay}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="flex items-start gap-3.5">
            <div
              className="p-2.5 rounded-lg bg-surface text-primary shrink-0 mt-0.5 border border-secondary/10"
              aria-hidden="true"
            >
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-xs uppercase font-semibold text-charcoal/60 tracking-wider">
                Hospital Hours
              </span>
              <div className="mt-1 space-y-0.5 text-sm font-sans text-secondary">
                <p className="font-medium">{clinicContactInfo.workingHours}</p>
                {clinicContactInfo.sundayHours && (
                  <p className="text-charcoal/80 text-xs sm:text-sm">
                    {clinicContactInfo.sundayHours}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 pt-6 border-t border-secondary/10">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            href={clinicContactInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            className="flex-1 justify-center inline-flex items-center gap-2"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Button>

          <Button
            href={`tel:${clinicContactInfo.phone}`}
            variant="outline"
            size="md"
            className="flex-1 justify-center inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Hospital</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
