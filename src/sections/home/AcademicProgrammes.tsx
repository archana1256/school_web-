"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import AcademicCard from
  "@/components/cards/AcademicCard";

import {
  academicProgrammes,
} from "@/data/academics";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function AcademicProgrammes() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        !sectionRef.current ||
        reducedMotion
      ) {
        return;
      }

      createRevealAnimations(
        sectionRef.current
      );
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="academic-programmes section-padding"
    >
      <Container>
        <SectionHeading
          title="Learning at"
          accent="Every Stage."
          description="A thoughtfully structured educational journey that supports every stage of a student's intellectual, creative and personal development."
          align="center"
          className="academic-section-heading"
        />

        <div className="academic-programmes-grid">
          {academicProgrammes.map(
            (programme, index) => (
              <div
                key={programme.id}
                data-reveal="up"
                data-reveal-delay={
                  index * 0.1
                }
              >
                <AcademicCard
                  programme={programme}
                />
              </div>
            )
          )}
        </div>

        <div className="academic-section-footer">
          <Link
            href="/academics"
            className="button-outline"
          >
            Discover Our Academics

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}