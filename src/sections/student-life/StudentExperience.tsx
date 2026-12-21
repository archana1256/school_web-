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

export default function StudentExperience() {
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
      className="student-experience section-padding"
    >
      <Container>
        <div className="student-experience-layout">
          <div
            className="student-experience-content"
            data-reveal="left"
          >
            <div className="gold-divider" />

            <h2>
              More Than an Education.

              <span>
                An Experience for Life.
              </span>
            </h2>

            <p>
              Education extends far beyond
              textbooks and examinations.
              It is also about discovering
              interests, building friendships
              and developing the confidence
              to explore the world around us.
            </p>

            <p>
              At Ravenwood, student life
              is designed to encourage
              participation, independence
              and meaningful experiences
              through sporting activities,
              creative expression and
              collaborative learning.
            </p>

            <p>
              Every student is encouraged
              to discover their individual
              strengths while becoming an
              active and responsible member
              of the school community.
            </p>

            <Link
              href="/houses"
              className="button-outline"
            >
              Discover Our School Houses

              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div
            className="student-experience-visual"
            data-reveal="right"
          >
            <ImageReveal
              src={images.studentLife.clubs}
              alt="Illustrative students collaborating and sharing experiences"
              className="student-experience-image"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div
              className="student-experience-frame"
              aria-hidden="true"
            />

            <div className="student-experience-caption">
              <p>
                Discover your interests.
                Develop your character.
                Find your community.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}