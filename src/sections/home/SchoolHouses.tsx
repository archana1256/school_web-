"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import HouseCard from "@/components/cards/HouseCard";

import { houses } from "@/data/houses";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function SchoolHouses() {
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
      className="school-houses section-padding"
    >
      <Container>
        <SectionHeading
          title="Four Houses."
          accent="One Community."
          description="Our house system celebrates individuality while fostering friendship, teamwork, leadership and a shared sense of belonging."
          align="center"
          className="school-houses-heading"
        />

        <div className="school-houses-grid">
          {houses.map((house, index) => (
            <div
              key={house.id}
              data-reveal="up"
              data-reveal-delay={index * 0.1}
            >
              <HouseCard house={house} />
            </div>
          ))}
        </div>

        <div className="school-houses-footer">
          <Link
            href="/houses"
            className="button-outline"
          >
            Discover Our Houses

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