"use client";

import { useRef } from "react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";
import SchoolCrest from "@/components/branding/SchoolCrest";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function OurStory() {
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
      className="about-story section-padding"
    >
      <Container>
        <div className="about-story-grid">
          <div
            className="about-story-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={images.about.history}
              alt="Historic educational architecture"
              className="about-story-image"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div
              className="about-story-image-border"
              aria-hidden="true"
            />
          </div>

          <div
            className="about-story-content"
            data-reveal="right"
          >
            <SchoolCrest className="about-story-crest" />

            <div className="gold-divider" />

            <h2>
              Rooted in Purpose.

              <span>
                Inspired by Possibility.
              </span>
            </h2>

            <p>
              Ravenwood International School is built
              around the belief that education should
              develop not only intellectual ability,
              but also character, curiosity and a
              lifelong appreciation for learning.
            </p>

            <p>
              Our educational philosophy brings
              together the enduring values of
              traditional schooling and the
              possibilities of modern education.
              We believe that a strong academic
              foundation should be complemented by
              creativity, exploration and meaningful
              practical experiences.
            </p>

            <p>
              From the classroom to the laboratory,
              the library to the playing field,
              every learning environment is an
              opportunity for students to discover
              their abilities and develop their
              individual potential.
            </p>

            <div className="about-story-motto">
              Knowledge. Character. Discovery.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}