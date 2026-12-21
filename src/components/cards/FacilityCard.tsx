import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import ImageReveal from "@/components/ui/ImageReveal";

import type { Facility } from "@/types/facility";

interface FacilityCardProps {
  facility: Facility;
}

export default function FacilityCard({
  facility,
}: FacilityCardProps) {
  return (
    <article className="facility-card">
      <Link
        href={facility.href}
        className="facility-image-link"
        aria-label={`Explore ${facility.title}`}
      >
        <ImageReveal
          src={facility.image}
          alt={facility.imageAlt}
          className="facility-card-image"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>

      <div className="facility-card-content">
        <h3>
          {facility.title}
        </h3>

        <p>
          {facility.description}
        </p>

        <Link
          href={facility.href}
          className="editorial-link"
        >
          Explore Facility

          <ArrowUpRight
            size={17}
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </article>
  );
}