"use client";

import { useRef } from "react";

import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { facilities } from "@/data/facilities";

import { useGSAP } from "@/lib/gsap";

import { useReducedMotion } from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function FacilitiesGrid() {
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
      className="campus-facilities section-padding"
      id="facilities"
    >
      <Container>
        <div data-reveal="up">
          <SectionHeading
            title="Spaces"
            accent="That Inspire."
            align="center"
            description="Thoughtfully designed environments that support academic learning, creativity, physical development and meaningful experiences beyond the classroom."
          />
        </div>

        <div className="campus-facilities-grid">
          {facilities.map((facility, index) => {
            const isWide =
              facility.slug === "library" ||
              facility.slug === "gardens";

            return (
              <article
                key={facility.id}
                className={`
                  campus-facility-item
                  ${
                    isWide
                      ? "campus-facility-wide"
                      : ""
                  }
                `}
                data-reveal="up"
                data-reveal-delay={
                  (index % 2) * 0.1
                }
              >
                <Link
                  href={facility.href}
                  className="campus-facility-link"
                >
                  <Image
                    src={facility.image}
                    alt={facility.imageAlt}
                    fill
                    sizes={
                      isWide
                        ? "100vw"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="campus-facility-image"
                  />

                  <div
                    className="campus-facility-overlay"
                    aria-hidden="true"
                  />

                  <div className="campus-facility-content">
                    <div className="gold-divider" />

                    <h3>{facility.title}</h3>

                    <p>{facility.description}</p>

                    <span className="campus-facility-action">
                      Explore Facility

                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}