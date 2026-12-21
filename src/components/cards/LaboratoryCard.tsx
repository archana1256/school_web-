import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import type { Laboratory } from "@/types/laboratory";

import { cn } from "@/lib/utils";

interface LaboratoryCardProps {
  laboratory: Laboratory;
  className?: string;
}

export default function LaboratoryCard({
  laboratory,
  className,
}: LaboratoryCardProps) {
  return (
    <article
      className={cn(
        "rw-laboratory-card",
        className
      )}
    >
      <Link
        href={laboratory.href}
        className="rw-laboratory-card-image-link"
        aria-label={`Explore ${laboratory.title}`}
        tabIndex={-1}
      >
        <div className="rw-laboratory-card-image">
          <Image
            src={laboratory.image}
            alt={laboratory.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="rw-laboratory-card-photograph"
          />

          <div className="rw-laboratory-card-overlay" />

          <span
            className="rw-laboratory-image-arrow"
            aria-hidden="true"
          >
            <ArrowUpRight
              size={24}
              strokeWidth={1.4}
            />
          </span>
        </div>
      </Link>

      <div className="rw-laboratory-card-content">
        <div className="gold-divider" />

        <h3>
          <Link href={laboratory.href}>
            {laboratory.title}
          </Link>
        </h3>

        <p>{laboratory.description}</p>

        {laboratory.highlights.length > 0 && (
          <div className="rw-laboratory-highlights">
            {laboratory.highlights
              .slice(0, 3)
              .map((highlight) => (
                <span key={highlight}>
                  {highlight}
                </span>
              ))}
          </div>
        )}

        <Link
          href={laboratory.href}
          className="rw-laboratory-card-link"
        >
          Explore Laboratory

          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </article>
  );
}