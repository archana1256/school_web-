"use client";

import { useRef } from "react";

import {
  BookOpen,
  Lightbulb,
  HeartHandshake,
  Users,
  Compass,
  GraduationCap,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const teachingPrinciples = [
  {
    title: "Conceptual Understanding",
    icon: BookOpen,
    description:
      "Helping students understand the principles behind academic concepts rather than relying solely on memorisation.",
  },
  {
    title: "Curiosity & Exploration",
    icon: Lightbulb,
    description:
      "Encouraging meaningful questions, independent investigation and the confidence to explore unfamiliar ideas.",
  },
  {
    title: "Individual Mentorship",
    icon: HeartHandshake,
    description:
      "Recognising individual learning needs and providing guidance that supports personal and academic development.",
  },
  {
    title: "Collaborative Learning",
    icon: Users,
    description:
      "Creating opportunities for discussion, teamwork and learning through shared experiences.",
  },
  {
    title: "Character Development",
    icon: Compass,
    description:
      "Promoting integrity, responsibility, empathy and thoughtful decision-making throughout school life.",
  },
  {
    title: "Continuous Development",
    icon: GraduationCap,
    description:
      "Encouraging educators to reflect on their teaching practices and explore meaningful approaches to education.",
  },
];

export default function TeachingPhilosophy() {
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
      className="teaching-philosophy section-padding"
    >
      <Container>
        <div data-reveal="up">
          <SectionHeading
            title="The Art"
            accent="of Teaching."
            align="center"
            description="Our educational philosophy places thoughtful teaching, meaningful relationships and the development of independent learners at the heart of education."
          />
        </div>

        <div className="teaching-philosophy-grid">
          {teachingPrinciples.map(
            (principle, index) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className="teaching-philosophy-item"
                  data-reveal="up"
                  data-reveal-delay={
                    (index % 3) * 0.08
                  }
                >
                  <Icon
                    size={38}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />

                  <h3>
                    {principle.title}
                  </h3>

                  <p>
                    {principle.description}
                  </p>
                </article>
              );
            }
          )}
        </div>

        <div
          className="teaching-philosophy-statement"
          data-reveal="up"
        >
          <div className="gold-divider" />

          <p>
            Great educators do more than
            impart knowledge. They inspire
            a lifelong desire to learn.
          </p>

          <div className="gold-divider" />
        </div>
      </Container>
    </section>
  );
}