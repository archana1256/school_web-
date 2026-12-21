import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { academicProgrammes } from "@/data/academics";

export default function ProgrammeGrid() {
  return (
    <section
      id="programmes"
      className="rw-programmes-section section-padding"
    >
      <Container>
        <SectionHeading
          title="An Education for"
          accent="Every Stage."
          description="From the earliest moments of discovery to the preparation for higher education, our academic programmes support every stage of a student's development."
          align="center"
        />

        <div className="rw-programmes-list">
          {academicProgrammes.map(
            (programme, index) => (
              <article
                key={programme.id}
                className={`rw-programme-row ${
                  index % 2 !== 0
                    ? "rw-programme-reverse"
                    : ""
                }`}
              >
                <div className="rw-programme-visual">
                  <div className="rw-programme-image">
                    <Image
                      src={programme.image}
                      alt={programme.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className="rw-programme-photograph"
                    />
                  </div>

                  <div
                    className="rw-programme-frame"
                    aria-hidden="true"
                  />
                </div>

                <div className="rw-programme-content">
                  <div className="gold-divider" />

                  <span className="rw-programme-level">
                    {programme.level}
                  </span>

                  <h3>{programme.title}</h3>

                  <p>{programme.description}</p>

                  <div className="rw-programme-highlights">
                    {programme.highlights.map(
                      (highlight) => (
                        <div
                          key={highlight}
                          className="rw-programme-highlight"
                        >
                          <Check
                            size={17}
                            strokeWidth={1.5}
                          />

                          <span>{highlight}</span>
                        </div>
                      )
                    )}
                  </div>

                  <Link
                    href={programme.href}
                    className="rw-programme-link"
                  >
                    Explore Programme

                    <ArrowUpRight size={19} />
                  </Link>
                </div>
              </article>
            )
          )}
        </div>
      </Container>
    </section>
  );
}