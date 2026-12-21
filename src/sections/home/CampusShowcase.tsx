"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import FacilityCard from
  "@/components/cards/FacilityCard";

import {
  featuredFacilities,
} from "@/data/facilities";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function CampusShowcase() {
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
      className="campus-showcase section-padding"
    >
      <Container>
        <div
          className="campus-showcase-heading"
          data-reveal="up"
        >
          <SectionHeading
            title="An Environment"
            accent="Built to Inspire."
            description="Discover thoughtfully designed spaces where academic learning, creativity and exploration come together."
          />

          <Link
            href="/campus"
            className="button-outline"
          >
            Explore Our Campus

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="campus-showcase-grid">
          {featuredFacilities.map(
            (facility, index) => (
              <div
                key={facility.id}
                data-reveal="up"
                data-reveal-delay={
                  index * 0.1
                }
              >
                <FacilityCard
                  facility={facility}
                />
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  );
}