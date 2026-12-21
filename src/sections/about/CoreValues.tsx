"use client";

import { useRef } from "react";

import {
  BookOpen,
  ShieldCheck,
  HeartHandshake,
  Lightbulb,
  Users,
  Compass,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const values = [
  {
    title: "Excellence",
    icon: BookOpen,
    description:
      "Encouraging dedication, intellectual growth and the pursuit of meaningful achievement in every area of learning.",
  },
  {
    title: "Integrity",
    icon: ShieldCheck,
    description:
      "Developing honesty, ethical judgement and the confidence to make responsible decisions.",
  },
  {
    title: "Compassion",
    icon: HeartHandshake,
    description:
      "Fostering empathy, kindness and respect for the experiences and perspectives of others.",
  },
  {
    title: "Curiosity",
    icon: Lightbulb,
    description:
      "Inspiring students to question, investigate, experiment and discover possibilities beyond the familiar.",
  },
  {
    title: "Community",
    icon: Users,
    description:
      "Building meaningful relationships and a shared sense of belonging through collaboration and mutual respect.",
  },
  {
    title: "Responsibility",
    icon: Compass,
    description:
      "Helping students understand their choices, embrace accountability and contribute positively to society.",
  },
];

export default function CoreValues() {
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
      className="about-core-values section-padding"
    >
      <Container>
        <div data-reveal="up">
          <SectionHeading
            title="The Values"
            accent="That Define Us."
            align="center"
            description="Principles that guide our learning community, shape our decisions and influence the way we grow together."
          />
        </div>

        <div className="core-values-grid">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="core-value"
                data-reveal="up"
                data-reveal-delay={index * 0.08}
              >
                <Icon
                  size={38}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}