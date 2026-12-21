import Link from "next/link";
import Image from "next/image";

import { ArrowUpRight } from "lucide-react";

import type {
  AcademicProgramme,
} from "@/types/academic";

interface AcademicCardProps {
  programme: AcademicProgramme;
}

export default function AcademicCard({
  programme,
}: AcademicCardProps) {
  return (
    <Link
      href={programme.href}
      className="academic-card"
    >
      <Image
        src={programme.image}
        alt={programme.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
        className="academic-card-image"
      />

      <div
        className="academic-card-overlay"
        aria-hidden="true"
      />

      <div className="academic-card-content">
        <span className="academic-card-level">
          {programme.level}
        </span>

        <h3>
          {programme.title}
        </h3>

        <p>
          {programme.description}
        </p>

        <div className="academic-card-link">
          <span>
            Explore Programme
          </span>

          <ArrowUpRight
            size={19}
            strokeWidth={1.5}
          />
        </div>
      </div>
    </Link>
  );
}