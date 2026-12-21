"use client";

import { useRef } from "react";

import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function GalleryStory() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const reducedMotion =
    useReducedMotion();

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
      className="gallery-story section-padding"
    >
      <Container>
        <div className="gallery-story-layout">
          <div
            className="gallery-story-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={images.campus.building}
              alt="Illustrative academic campus architecture"
              className="gallery-story-main-image"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div className="gallery-story-secondary">
              <ImageReveal
                src={images.campus.gardens}
                alt="Landscaped academic gardens"
                className="gallery-story-secondary-image"
                sizes="(max-width: 900px) 50vw, 25vw"
              />
            </div>

            <div
              className="gallery-story-frame"
              aria-hidden="true"
            />
          </div>

          <div
            className="gallery-story-content"
            data-reveal="right"
          >
            <div className="gold-divider" />

            <h2>
              Some Things Are Better

              <span>
                Experienced in Person.
              </span>
            </h2>

            <p>
              Photographs capture moments.
              A visit reveals the character
              of a place.
            </p>

            <p>
              Explore the learning spaces,
              discover the campus environment
              and experience the atmosphere
              that makes school life
              meaningful.
            </p>

            <div className="gallery-story-actions">
              <Link
                href="/admissions#campus-visit"
                className="button-primary"
              >
                Arrange a Campus Visit

                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/campus"
                className="editorial-link"
              >
                Discover Our Campus

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}