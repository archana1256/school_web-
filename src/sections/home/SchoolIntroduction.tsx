"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";
import SchoolCrest from "@/components/branding/SchoolCrest";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function SchoolIntroduction() {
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
      className="school-introduction section-padding"
    >
      <Container className="school-introduction-grid">
        {/* Architectural Photograph */}

        <div
          className="introduction-image-wrapper"
          data-reveal="left"
        >
          <ImageReveal
            src={images.brand.heritage}
            alt="Traditional academic architecture"
            className="introduction-main-image"
          />

          <div
            className="introduction-image-border"
            aria-hidden="true"
          />
        </div>

        {/* Editorial Content */}

        <div className="introduction-content">
          <SchoolCrest
            className="introduction-crest"
          />

          <div
            className="gold-divider"
            data-reveal="fade"
          />

          <h2
            className="introduction-heading"
            data-reveal="up"
          >
            Rooted in tradition.

            <span>
              Ready for tomorrow.
            </span>
          </h2>

          <p
            className="introduction-lead"
            data-reveal="up"
            data-reveal-delay="0.1"
          >
            Education is more than the
            pursuit of knowledge. It is
            the discovery of who we are
            and who we can become.
          </p>

          <div
            className="introduction-description"
            data-reveal="up"
            data-reveal-delay="0.15"
          >
            <p>
              At Ravenwood International School,
              we bring together the enduring
              values of traditional education
              and the possibilities of a modern,
              rapidly evolving world.
            </p>

            <p>
              Through thoughtful teaching,
              advanced learning environments,
              creative exploration and meaningful
              experiences, we encourage students
              to become independent thinkers,
              compassionate individuals and
              confident lifelong learners.
            </p>
          </div>

          <Link
            href="/about"
            className="editorial-link"
            data-reveal="up"
          >
            Discover Ravenwood

            <ArrowUpRight
              size={19}
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}