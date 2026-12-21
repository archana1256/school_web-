"use client";

import { useRef } from "react";

import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const learningExperiences = [
  {
    id: "research",
    title: "Scientific Research",
    description:
      "Encouraging students to ask meaningful questions, investigate scientific principles, evaluate observations and develop evidence-based conclusions.",
    image: images.labs.science,
    imageAlt:
      "Illustrative scientific research and laboratory equipment",
    href: "/innovation/science",
    linkLabel: "Explore Scientific Learning",
  },
  {
    id: "engineering",
    title: "Design & Engineering",
    description:
      "Connecting imagination with practical problem-solving through design thinking, programming, engineering concepts and technological exploration.",
    image: images.labs.innovation,
    imageAlt:
      "Illustrative engineering and technology workspace",
    href: "/innovation/robotics-ai",
    linkLabel: "Explore Technology",
  },
  {
    id: "creative-expression",
    title: "Creative Expression",
    description:
      "Providing opportunities to explore artistic disciplines, communicate original ideas and develop confidence through creative experimentation.",
    image: images.labs.creativeArts,
    imageAlt:
      "Illustrative creative arts materials and workspace",
    href: "/innovation/creative-arts",
    linkLabel: "Explore Creative Arts",
  },
];

export default function CreativeLearning() {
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
      className="creative-learning section-padding"
    >
      <Container>
        <div data-reveal="up">
          <SectionHeading
            title="From Ideas"
            accent="to Possibilities."
            description="Meaningful learning extends beyond understanding concepts. It involves applying knowledge, exploring new perspectives and developing the confidence to create."
          />
        </div>

        <div className="creative-learning-grid">
          {learningExperiences.map(
            (experience, index) => (
              <article
                key={experience.id}
                className="creative-learning-item"
                data-reveal="up"
                data-reveal-delay={index * 0.1}
              >
                <ImageReveal
                  src={experience.image}
                  alt={experience.imageAlt}
                  className="creative-learning-image"
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                />

                <div className="creative-learning-content">
                  <div className="gold-divider" />

                  <h3>{experience.title}</h3>

                  <p>
                    {experience.description}
                  </p>

                  <Link
                    href={experience.href}
                    className="editorial-link"
                  >
                    {experience.linkLabel}

                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            )
          )}
        </div>

        <div
          className="creative-learning-statement"
          data-reveal="up"
        >
          <div
            className="creative-statement-line"
            aria-hidden="true"
          />

          <p>
            The purpose of education is not
            merely to discover what exists,
            but to imagine what could be.
          </p>

          <div
            className="creative-statement-line"
            aria-hidden="true"
          />
        </div>
      </Container>
    </section>
  );
}