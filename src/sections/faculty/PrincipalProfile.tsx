"use client";

import { useRef } from "react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";
import SchoolCrest from "@/components/branding/SchoolCrest";

import { principal } from "@/data/faculty";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function PrincipalProfile() {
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
      className="principal-profile section-padding"
      id="principal"
    >
      <Container>
        <div className="principal-profile-layout">
          <div
            className="principal-profile-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={principal.image}
              alt={`Illustrative portrait of ${principal.designation}`}
              className="principal-profile-image"
              imageClassName="principal-profile-portrait"
              sizes="(max-width: 900px) 100vw, 45vw"
            />

            <div
              className="principal-profile-border"
              aria-hidden="true"
            />

            <div className="principal-profile-caption">
              <h3>{principal.name}</h3>

              <p>{principal.designation}</p>
            </div>
          </div>

          <div
            className="principal-profile-content"
            data-reveal="right"
          >
            <SchoolCrest
              className="principal-profile-crest"
            />

            <div className="gold-divider" />

            <h2>
              Leadership with Purpose.

              <span>
                Education with Vision.
              </span>
            </h2>

            <blockquote>
              “Education is not simply about
              preparing for the future. It is
              about shaping it.”
            </blockquote>

            <p>
              At Ravenwood, we believe that
              education must extend beyond
              academic achievement. It should
              develop character, encourage
              curiosity and empower students
              to approach the world with
              confidence and compassion.
            </p>

            <p>
              Our responsibility as educators
              is to create an environment where
              every student feels encouraged
              to ask questions, explore new
              possibilities and discover their
              individual strengths.
            </p>

            <p>
              By bringing together meaningful
              teaching, contemporary learning
              opportunities and timeless values,
              we aim to prepare students not
              only for examinations, but for
              the responsibilities and
              opportunities of life.
            </p>

            <div className="principal-profile-signature">
              <h3>{principal.name}</h3>

              <span>
                {principal.designation}
              </span>

              <span>
                Ravenwood International School
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}