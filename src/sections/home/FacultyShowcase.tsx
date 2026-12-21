"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FacultyCard from "@/components/cards/FacultyCard";

import { featuredFaculty } from "@/data/faculty";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function FacultyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current || reducedMotion) {
        return;
      }

      createRevealAnimations(sectionRef.current);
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
      className="faculty-showcase section-padding"
    >
      <Container>
        <div
          className="faculty-showcase-heading"
          data-reveal="up"
        >
          <SectionHeading
            title="Educators Who"
            accent="Inspire."
            description="Dedicated educators who encourage curiosity, nurture individual potential and make learning a meaningful experience."
          />

          <Link
            href="/faculty"
            className="button-outline"
          >
            Meet Our Faculty

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="faculty-showcase-grid">
          {featuredFaculty.map((member, index) => (
            <div
              key={member.id}
              data-reveal="up"
              data-reveal-delay={index * 0.1}
            >
              <FacultyCard member={member} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}